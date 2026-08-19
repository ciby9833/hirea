#!/usr/bin/env bash
#
# 服务器更新脚本：拉代码 -> 装依赖 -> 构建 -> 平滑重启
# 用法：cd /var/www/hirea && ./scripts/deploy.sh
#
# 构建失败会直接退出，PM2 里的旧版本继续对外服务，不会造成停机。

set -euo pipefail

APP_NAME="${APP_NAME:-hirea}"
BRANCH="${BRANCH:-main}"

cd "$(dirname "$0")/.."
echo "==> 项目目录：$(pwd)"

echo "==> 拉取 $BRANCH 最新代码"
git fetch origin "$BRANCH"
git reset --hard "origin/$BRANCH"

echo "==> 安装依赖"
npm ci

echo "==> 构建生产版本"
npm run build

echo "==> 重启应用"
if pm2 describe "$APP_NAME" > /dev/null 2>&1; then
  pm2 reload "$APP_NAME" --update-env
else
  pm2 start npm --name "$APP_NAME" -- start
  pm2 save
fi

echo "==> 部署完成"
pm2 status "$APP_NAME"
