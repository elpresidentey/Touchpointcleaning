import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function Sparkle(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 3l1.7 4.6L18.5 9.3l-4.8 1.7L12 15.6l-1.7-4.6L5.5 9.3l4.8-1.7L12 3Z" />
      <path d="M19 15.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z" />
    </Icon>
  );
}

export function Check(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Icon>
  );
}

export function CheckCircle(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.5 12 2.3 2.3 4.7-4.8" />
    </Icon>
  );
}

export function ShieldCheck(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 3 5 6v5.5c0 4.4 2.9 8.1 7 9.5 4.1-1.4 7-5.1 7-9.5V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  );
}

export function BadgeCheck(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.5 12 2.3 2.3 4.7-4.8" />
    </Icon>
  );
}

export function GraduationCap(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9Z" />
      <path d="M6.5 11v4.6c0 1.6 2.5 2.9 5.5 2.9s5.5-1.3 5.5-2.9V11" />
      <path d="M21.5 9v5" />
    </Icon>
  );
}

export function Star(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m12 3.2 2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6L3.3 9.6l6-.9L12 3.2Z" />
    </Icon>
  );
}

export function Phone(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M21.5 16.7v2.8a2 2 0 0 1-2.2 2 19.5 19.5 0 0 1-8.5-3 19.2 19.2 0 0 1-5.9-5.9 19.5 19.5 0 0 1-3-8.6 2 2 0 0 1 2-2.2h2.8a2 2 0 0 1 2 1.7c.1.9.3 1.8.7 2.6a2 2 0 0 1-.4 2.1L7.8 9.7a15.5 15.5 0 0 0 5.9 5.9l1.3-1.2a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.8 2.1Z" />
    </Icon>
  );
}

export function WhatsApp(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20.5 11.6a8.5 8.5 0 0 1-12.4 7.6L3 20.8l1.7-5a8.5 8.5 0 1 1 15.8-4.2Z" />
      <path d="M9.2 8.9c.2-.4.4-.4.7-.4h.6c.2 0 .5 0 .7.5l.7 1.7c.1.3 0 .5-.1.7l-.4.5c.2.5.7 1 1.2 1.2l.5-.4c.2-.2.4-.2.6-.1l1.7.7c.3.1.5.4.5.7v.6c0 .4-.3.7-.7.7-.5 0-1 0-1.4-.1a6.8 6.8 0 0 1-4.2-4.2c-.1-.4-.1-.9 0-1.4.1-.3.3-.5.6-.6Z" />
    </Icon>
  );
}

export function Mail(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </Icon>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.5 12h15m-6-6 6 6-6 6" />
    </Icon>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </Icon>
  );
}

export function MapPin(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M19.5 10.3c0 5.1-7.5 10.7-7.5 10.7S4.5 15.4 4.5 10.3a7.5 7.5 0 1 1 15 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </Icon>
  );
}

export function Clock(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Icon>
  );
}

export function Leaf(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M19.5 4.5C11 4.5 4.5 9.5 4.5 16c0 1.7.5 3.2 1.3 4.5C7.8 15.5 12.6 12 18.5 10.6" />
      <path d="M4.5 20.5c2.5-4.4 6.5-7.5 11.5-9.5" />
    </Icon>
  );
}

export function SprayBottle(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9.5 3h5v3h-5z" />
      <path d="M7.5 6h9v12.5a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2V6Z" />
      <path d="M16.5 8.5h3v2h-3" />
      <path d="M10.5 11h3m-3 3h3" />
    </Icon>
  );
}

export function Bug(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8.5 6.5a3.5 3.5 0 0 1 7 0" />
      <rect x="7" y="6.5" width="10" height="12" rx="5" />
      <path d="M12 6.5v12M6.5 10H4m2.5 4H4m13.5-4H20m-2.5 4H20" />
      <path d="m7.5 7-2-2m11 2 2-2m-13 13-2 2m13-2 2 2" />
    </Icon>
  );
}

export function ClipboardCheck(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9 4.5h6v3H9z" />
      <path d="M7 6H5.5v14h13V6H17" />
      <path d="m9.5 13 2 2 3.2-3.4" />
    </Icon>
  );
}

export function Home(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m3 10.5 9-7 9 7V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />
    </Icon>
  );
}

export function Building2(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="5" y="3" width="14" height="18" rx="1.5" />
      <path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3" />
    </Icon>
  );
}

export function ChevronDown(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  );
}

export function QuoteMark(props: IconProps) {
  return (
    <Icon fill="currentColor" stroke="none" {...props}>
      <path d="M9.5 6.5c-2.5 1-4 3-4 5.8V17h5.5v-5.5H8.2c.2-1.4 1-2.3 2.3-2.8l-.9-2.2Zm9 0c-2.5 1-4 3-4 5.8V17h5.5v-5.5h-2.8c.2-1.4 1-2.3 2.3-2.8l-.9-2.2Z" />
    </Icon>
  );
}

export function Send(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m21 3-9 18-2.5-7.5L2 11l19-8Z" />
      <path d="m9.5 13.5 4-4" />
    </Icon>
  );
}

export function Pause(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9 5v14M15 5v14" />
    </Icon>
  );
}

export function Play(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m8 5 11 7-11 7V5Z" />
    </Icon>
  );
}
