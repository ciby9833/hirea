# 部署指南

本文档覆盖两件事：**本地推送到 GitHub**，以及**服务器拉取代码并生产部署**。

仓库：`git@github.com:ciby9833/hirea.git`

---

## 一、推送到 GitHub

### 1.1 哪些文件不会被提交

`.gitignore` 已配置好，以下内容**不会**进仓库：

| 忽略项 | 说明 |
| --- | --- |
| `node_modules/` | 依赖，服务器上用 `npm ci` 重新安装 |
| `.next/`、`out/`、`build/` | 构建产物，服务器上重新构建 |
| `.env`、`.env.local`、`.env.production` | **真实密钥，绝不能提交** |
| `.claude/`、`.vscode/`、`.idea/` | 本地编辑器 / 工具配置 |
| `*.tsbuildinfo`、`next-env.d.ts` | TypeScript 自动生成 |
| `.DS_Store`、`*.pem`、`*.log` | 系统垃圾文件、证书、日志 |

唯一例外是 `.env.example`（用 `!.env.example` 显式放行）——它只有变量名没有值，用来告诉服务器该配哪些变量。

> ⚠️ 这个仓库目前是 **Public（公开）**。任何人都能看到代码。代码里只有公司公开的联系方式，没有密钥。但如果之后要放内部资料，记得先在 GitHub 上把仓库改成 Private。

### 1.2 首次推送

```bash
git remote add origin git@github.com:ciby9833/hirea.git
```

```bash
git push -u origin main
```

如果 SSH 没配好，会报 `Permission denied (publickey)`。两个解决办法，二选一：

**方案 A — 配置 SSH 密钥（推荐）**

```bash
ssh-keygen -t ed25519 -C "noelgfr@gmail.com" && cat ~/.ssh/id_ed25519.pub
```

把输出的公钥粘贴到 GitHub → Settings → SSH and GPG keys → New SSH key，然后验证：

```bash
ssh -T git@github.com
```

**方案 B — 改用 HTTPS**

```bash
git remote set-url origin https://github.com/ciby9833/hirea.git
```

之后 push 时用 GitHub 账号 + [Personal Access Token](https://github.com/settings/tokens) 作为密码（不是登录密码）。

### 1.3 日常改完代码后推送

```bash
git add -A && git commit -m "描述这次改了什么" && git push
```

推送前建议先本地自检，三条全绿再推：

```bash
npx tsc --noEmit && npm run lint && npm run build
```

---

## 二、服务器生产部署

### 2.1 服务器环境准备

要求：**Node.js 20.9 以上**（推荐 22 LTS）、Git、Nginx。以 Ubuntu 22.04/24.04 为例：

```bash
sudo apt update && sudo apt install -y git nginx curl
```

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt install -y nodejs
```

安装 PM2 做进程守护（负责开机自启、崩溃重启、日志）：

```bash
sudo npm install -g pm2
```

验证版本：

```bash
node -v && npm -v && pm2 -v
```

### 2.2 拉取代码

公开仓库直接用 HTTPS 克隆即可，不需要在服务器上配密钥：

```bash
sudo mkdir -p /var/www && sudo chown -R $USER:$USER /var/www && cd /var/www && git clone https://github.com/ciby9833/hirea.git
```

> 如果之后把仓库改成 Private，服务器需要一个**只读部署密钥**：在服务器执行 `ssh-keygen -t ed25519 -C "hirea-server"`，把 `~/.ssh/id_ed25519.pub` 加到 GitHub 仓库的 Settings → Deploy keys（**不要勾选 Allow write access**），然后改用 SSH 地址克隆。

### 2.3 配置环境变量

```bash
cd /var/www/hirea && cp .env.example .env.production && nano .env.production
```

至少要填这一项：

```
NEXT_PUBLIC_SITE_URL=https://你的正式域名
```

> ⚠️ **关键**：`NEXT_PUBLIC_SITE_URL` 是在**构建时**被写死进产物的，不是运行时读取的。改了它必须重新 `npm run build`，否则 canonical、hreflang、sitemap 里还是旧域名，SEO 会出问题。

联系表单要真正发邮件，再补上（这三项是运行时读取的，改完重启即可，不用重新构建）：

```
RESEND_API_KEY=re_xxxxxxxx
CONTACT_INBOX=hireagroupbhuana@gmail.com
CONTACT_FROM=HGB Website <noreply@你的域名>
```

设置文件权限，避免同机其他用户读到密钥：

```bash
chmod 600 .env.production
```

### 2.4 安装依赖并构建

```bash
cd /var/www/hirea && npm ci && npm run build
```

`npm ci` 严格按 `package-lock.json` 安装，比 `npm install` 更适合生产环境（可复现、不会擅自升级版本）。

### 2.5 用 PM2 启动

```bash
cd /var/www/hirea && pm2 start npm --name hirea -- start
```

设置开机自启（第一条会打印一行 `sudo env ...` 命令，把它复制出来执行）：

```bash
pm2 startup && pm2 save
```

常用运维命令：

```bash
pm2 status && pm2 logs hirea --lines 50
```

此时站点跑在 `http://127.0.0.1:3000`，但还不能被外网访问，需要 Nginx。

### 2.6 Nginx 反向代理

```bash
sudo nano /etc/nginx/sites-available/hirea
```

粘贴以下内容（把 `你的域名` 换成实际域名）：

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name 你的域名 www.你的域名;

    # 构建产物直接由 Nginx 发，带长期缓存，不打扰 Node 进程
    location /_next/static/ {
        alias /var/www/hirea/.next/static/;
        expires 1y;
        add_header Cache-Control "public, immutable";
        access_log off;
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        # Accept-Language 等其余请求头 Nginx 默认原样透传，语言自动识别依赖它，
        # 所以这里不要加任何会丢弃请求头的缓存层。
    }

    client_max_body_size 2m;
    gzip on;
    gzip_types text/plain text/css application/javascript application/json image/svg+xml;
    gzip_min_length 1024;
}
```

启用并重载：

```bash
sudo ln -sf /etc/nginx/sites-available/hirea /etc/nginx/sites-enabled/hirea && sudo nginx -t && sudo systemctl reload nginx
```

### 2.7 配置 HTTPS

```bash
sudo apt install -y certbot python3-certbot-nginx && sudo certbot --nginx -d 你的域名 -d www.你的域名
```

Certbot 会自动改写上面的 Nginx 配置、申请证书并设置自动续期。验证续期是否正常：

```bash
sudo certbot renew --dry-run
```

---

## 三、后续更新网站

改完代码推到 GitHub 后，在服务器上执行：

```bash
cd /var/www/hirea && ./scripts/deploy.sh
```

这个脚本做的事：拉最新代码 → 装依赖 → 构建 → 平滑重启 PM2。如果构建失败会**中止并保留旧版本继续运行**，不会把线上搞挂。

手动执行等价于：

```bash
cd /var/www/hirea && git pull && npm ci && npm run build && pm2 reload hirea
```

### 回滚

```bash
cd /var/www/hirea && git log --oneline -10
```

```bash
git checkout <想回到的commit号> && npm ci && npm run build && pm2 reload hirea
```

---

## 四、排查问题

| 现象 | 排查方向 |
| --- | --- |
| 502 Bad Gateway | Node 进程挂了 → `pm2 status`、`pm2 logs hirea` |
| 页面能开但语言识别不对 | Nginx 是否透传了 `Accept-Language`；浏览器 `hgb_locale` cookie 是否残留旧值 |
| sitemap / canonical 是错误域名 | `NEXT_PUBLIC_SITE_URL` 没设或设了没重新 build |
| 表单提交成功但收不到邮件 | 没配 `RESEND_API_KEY`，线索只写进了日志 → `pm2 logs hirea \| grep contact` |
| 改了代码但页面没变 | 忘了 `npm run build`；或浏览器缓存了 `_next/static` |
| 构建时内存不足被 kill | 服务器加 swap，或本地构建后只上传产物 |

查看实时日志：

```bash
pm2 logs hirea
```
