import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function base(props: IconProps) {
  return {
    viewBox: "0 0 24 24",
    "aria-hidden": true,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    ...props,
  };
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5 10.5 15 16.5 9" />
    </svg>
  );
}

export function IconTick(props: IconProps) {
  return (
    <svg {...base({ strokeWidth: 2.4, ...props })}>
      <path d="M4.5 12.5 9 17 19.5 6.5" />
    </svg>
  );
}

export function IconUsers(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19c.6-2.6 2.8-4 5.5-4s4.9 1.4 5.5 4" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M16.2 15c1.6.3 2.9 1.3 3.5 3" />
    </svg>
  );
}

export function IconAward(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="9" r="5" />
      <path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5" />
    </svg>
  );
}

export function IconPin(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

export function IconPhone(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8 3.5h2.2l1.2 3-1.8 1.1a12 12 0 0 0 5.8 5.8l1.1-1.8 3 1.2V17a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 5 6.7 2 2 0 0 1 8 3.5z" />
    </svg>
  );
}

export function IconMail(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function IconChevron(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function IconArrow(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconTarget(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconChart(props: IconProps) {
  return (
    <svg viewBox="0 0 1024 1024" aria-hidden="true" fill="currentColor" {...props}>
      <g transform="translate(0 960) scale(1 -1)">
        <path d="M180 -62h-160q-7 0 -13.5 5.5t-6.5 14.5v311q0 8 5.5 14.5t14.5 6.5h160q8 0 14 -6t6 -15v-311q0 -9 -6 -14.5t-14 -5.5zM41 -23h120v272h-120v-272zM454 -64h-160q-7 0 -13.5 5.5t-6.5 14.5v432q0 7 5.5 13.5t14.5 6.5h160q7 0 13.5 -5.5t6.5 -14.5v-432q0 -7 -6.5 -13.5t-13.5 -6.5zM315 -23h120v390h-120v-390zM728 -62h-160q-7 0 -13.5 5.5t-6.5 14.5v622q0 7 5.5 13.5t14.5 6.5h160q7 0 13.5 -5.5t6.5 -14.5v-200q0 -8 -5.5 -14.5t-14.5 -6.5q-8 0 -14.5 5.5t-6.5 15.5v179h-120v-582h120v237q0 8 5.5 14t15.5 6q7 0 13.5 -5.5t6.5 -14.5v-256q0 -9 -5.5 -14.5t-14.5 -5.5zM728 273q-5 0 -8.5 1.5t-6.5 4.5t-4.5 6.5t-1.5 8.5q0 4 1.5 7.5t4.5 6.5t6.5 4.5t8.5 1.5q4 0 7.5 -1.5t6.5 -4.5t4.5 -6.5t1.5 -7.5q0 -5 -1.5 -8.5t-4.5 -6.5t-6.5 -4.5t-7.5 -1.5zM1002 -62h-160q-8 0 -14 5.5t-6 14.5v747q0 7 5.5 13.5t14.5 6.5h160q7 0 13.5 -5.5t6.5 -14.5v-747q0 -9 -5.5 -14.5t-14.5 -5.5zM863 -23h120v707h-120v-707zM100 580q-6 0 -11.5 4t-6.5 10q-2 8 2 15.5t12 9.5q2 0 73 21t186 63t261 105t298 148q6 5 14 3t12 -9q5 -8 2.5 -16t-10.5 -11q-80 -45 -159 -84q-79 -38 -152 -70.5t-139 -58.5q-65 -26 -118 -46q-115 -42 -186.5 -63t-73.5 -21h-1.5h-2.5zM899 866h-3.5t-4.5 2q-8 3 -10.5 11t0.5 16l10 24h-28q-8 0 -14.5 5.5t-6.5 15.5q0 7 5.5 13.5t15.5 6.5h59q4 0 8.5 -2.5t7.5 -5.5q3 -5 3.5 -9.5t-1.5 -9.5l-22 -55q-3 -4 -8.5 -8t-10.5 -4z" />
      </g>
    </svg>
  );
}

export function IconWhatsApp(props: IconProps) {
  return (
    <svg {...filled(props)}>
      <path d="M12 3.2A8.7 8.7 0 0 0 4.6 16.3L3.5 20.5l4.3-1.1A8.7 8.7 0 1 0 12 3.2zm4.7 12.3c-.2.6-1.1 1.1-1.6 1.1-.4 0-.9.2-3.1-.7-2.6-1.1-4.2-3.7-4.3-3.9-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.6.7 1.8.8 1.9.1.2.1.3 0 .5-.1.2-.2.3-.3.5l-.2.3c-.1.1-.2.3-.1.5.2.3.7 1.1 1.5 1.8 1 .9 1.9 1.2 2.2 1.3.2.1.4.1.5-.1.1-.2.6-.7.8-.9.2-.2.3-.2.6-.1.2.1 1.5.7 1.8.8.2.1.4.2.5.3.1.2.1.8-.1 1.4z" />
    </svg>
  );
}

export function IconTrophy(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4z" />
      <path d="M8 6H5.5A2.5 2.5 0 0 0 8 10.5M16 6h2.5A2.5 2.5 0 0 1 16 10.5" />
      <path d="M12 13v3M9 20h6M10 17h4" />
    </svg>
  );
}

function filled(props: IconProps) {
  return {
    viewBox: "0 0 24 24",
    "aria-hidden": true,
    fill: "currentColor",
    ...props,
  };
}

export function IconFacebook(props: IconProps) {
  return (
    <svg {...filled(props)}>
      <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-1c0-.6.4-1 1-1z" />
    </svg>
  );
}

export function IconInstagram(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconYouTube(props: IconProps) {
  return (
    <svg {...filled(props)}>
      <path d="M22 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 9 2 12.2 2 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM10 15.2V9.2l5.2 3-5.2 3z" />
    </svg>
  );
}

export function IconX(props: IconProps) {
  return (
    <svg {...filled(props)}>
      <path d="M17.8 3.5h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3-5.6 6.3H2.3l7.2-8.2L1.8 3.5h6.4l4.4 5.8 5.2-5.8zm-1.1 16.2h1.7L7.3 5.2H5.5l11.2 14.5z" />
    </svg>
  );
}

export function IconTikTok(props: IconProps) {
  return (
    <svg {...filled(props)}>
      <path d="M16.6 3h-3.1v12.3a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V9.5a5.8 5.8 0 1 0 5 5.8V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-4.3-4.4z" />
    </svg>
  );
}

export function IconTelegram(props: IconProps) {
  return (
    <svg {...filled(props)}>
      <path d="M21.4 4.2 2.9 11.3c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.8.8s.6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.5c.3-1.3-.5-1.9-1.3-1.5zM9.3 14l8.9-5.6c.4-.3.8-.1.5.2l-7.6 6.9-.3 3.2L9.3 14z" />
    </svg>
  );
}

export const socialIcons = {
  Instagram: IconInstagram,
  TikTok: IconTikTok,
  X: IconX,
  Facebook: IconFacebook,
  WhatsApp: IconWhatsApp,
  YouTube: IconYouTube,
  Telegram: IconTelegram,
};
