import type { SVGProps } from "react";
import type { ServiceSlug } from "@/lib/site";

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const ServiceIcon: Record<ServiceSlug, (props: IconProps) => React.ReactElement> = {
  eor: (props) => (
    <Base {...props}>
      <path d="M3 20a6 6 0 0 1 12 0" />
      <circle cx="9" cy="7" r="3.5" />
      <path d="M16.5 11.5 18 13l3.5-3.5" />
    </Base>
  ),
  hro: (props) => (
    <Base {...props}>
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      <circle cx="12" cy="12" r="3.5" />
    </Base>
  ),
  recruitment: (props) => (
    <Base {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m20 20-4.6-4.6" />
      <path d="M8 10.5h5M10.5 8v5" />
    </Base>
  ),
  "company-setup": (props) => (
    <Base {...props}>
      <path d="M3 21h18" />
      <path d="M5 21V6.5L12 3l7 3.5V21" />
      <path d="M9.5 21v-5h5v5" />
      <path d="M9.5 10h1M13.5 10h1" />
    </Base>
  ),
  visa: (props) => (
    <Base {...props}>
      <rect x="3" y="4" width="14" height="16" rx="2.5" />
      <path d="M7 9h6M7 13h4" />
      <path d="m15.5 16.5 2.2 2.2 3.8-4" />
    </Base>
  ),
  tax: (props) => (
    <Base {...props}>
      <rect x="4" y="3" width="16" height="18" rx="2.5" />
      <path d="M8 8h8M8 12h3M8 16h3" />
      <path d="M15 12.5v5M12.5 15h5" />
    </Base>
  ),
  "hr-consulting": (props) => (
    <Base {...props}>
      <path d="M12 3 4 6.5v5c0 5 3.4 8.4 8 9.5 4.6-1.1 8-4.5 8-9.5v-5Z" />
      <path d="m9 12 2 2 4-4" />
    </Base>
  ),
};

export function ArrowIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Base>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Base strokeWidth={2} {...props}>
      <path d="m4 12.5 5 5L20 6.5" />
    </Base>
  );
}

export function SparkIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 2.5c.9 4.6 2.4 6.1 7 7-4.6.9-6.1 2.4-7 7-.9-4.6-2.4-6.1-7-7 4.6-.9 6.1-2.4 7-7Z" />
      <path d="M18.5 15.5c.35 1.8.95 2.4 2.75 2.75-1.8.35-2.4.95-2.75 2.75-.35-1.8-.95-2.4-2.75-2.75 1.8-.35 2.4-.95 2.75-2.75Z" />
    </Base>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </Base>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </Base>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" />
    </Base>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.2 2" />
    </Base>
  );
}

export function ChevronIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m6 9 6 6 6-6" />
    </Base>
  );
}
