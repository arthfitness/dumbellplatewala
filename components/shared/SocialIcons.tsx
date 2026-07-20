import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

export function FacebookIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} {...props}>
      <path d="M13.5 21v-7.6h2.6l.4-3H13.5V8.4c0-.87.24-1.46 1.5-1.46h1.6V4.2C16.3 4.14 15.36 4 14.26 4c-2.3 0-3.87 1.4-3.87 3.98v2.42H7.8v3h2.59V21h3.11Z" />
    </svg>
  );
}

export function YoutubeIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} {...props}>
      <path d="M21.6 7.2s-.21-1.5-.87-2.16c-.83-.87-1.76-.87-2.19-.92C15.44 4 12 4 12 4h-.01s-3.44 0-6.53.12c-.43.05-1.36.05-2.19.92C2.6 5.7 2.4 7.2 2.4 7.2S2.18 8.95 2.18 10.7v1.6c0 1.75.22 3.5.22 3.5s.2 1.5.86 2.16c.83.87 1.92.84 2.4.94 1.74.17 7.34.22 7.34.22s3.44-.01 6.53-.13c.43-.05 1.36-.05 2.19-.92.66-.66.87-2.16.87-2.16s.22-1.75.22-3.5v-1.6c0-1.75-.22-3.5-.22-3.5ZM9.98 14.6V8.9l5.4 2.86-5.4 2.85Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={size} height={size} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedinIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} {...props}>
      <path d="M6.94 8.5H3.56V20.5H6.94V8.5ZM5.25 3.5A1.97 1.97 0 1 0 5.25 7.44 1.97 1.97 0 0 0 5.25 3.5ZM20.44 20.5H17.06V14.68C17.06 13.3 17.03 11.52 15.13 11.52C13.2 11.52 12.9 13.03 12.9 14.58V20.5H9.52V8.5H12.77V10.01H12.82C13.27 9.16 14.36 8.27 15.98 8.27C19.4 8.27 20.44 10.5 20.44 13.82V20.5Z" />
    </svg>
  );
}

export function WhatsappIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} {...props}>
      <path d="M17.47 14.38c-.29-.15-1.73-.86-2-.95-.27-.1-.46-.15-.66.14-.2.29-.75.95-.92 1.15-.17.19-.34.22-.63.07-.29-.15-1.22-.45-2.32-1.44-.86-.76-1.44-1.71-1.6-2-.17-.29-.02-.44.13-.59.13-.13.29-.34.44-.51.15-.17.19-.29.29-.48.1-.2.05-.36-.02-.51-.07-.15-.66-1.6-.91-2.18-.24-.58-.48-.5-.66-.5-.17 0-.36-.02-.56-.02-.19 0-.51.07-.78.36-.27.29-1.02 1-1.02 2.44s1.05 2.83 1.2 3.02c.15.2 2.06 3.14 4.99 4.4.7.3 1.24.48 1.67.61.7.22 1.34.19 1.84.12.56-.08 1.73-.71 1.98-1.39.24-.68.24-1.27.17-1.39-.07-.12-.27-.19-.56-.34Z" />
      <path d="M12.04 2.5c-5.24 0-9.5 4.26-9.5 9.5 0 1.68.44 3.3 1.28 4.72L2.5 21.5l4.9-1.28a9.46 9.46 0 0 0 4.64 1.22h.01c5.24 0 9.5-4.26 9.5-9.5s-4.26-9.44-9.51-9.44Zm0 17.3h-.01a7.84 7.84 0 0 1-3.99-1.09l-.29-.17-2.9.76.78-2.83-.19-.29a7.86 7.86 0 0 1-1.2-4.18c0-4.34 3.53-7.87 7.88-7.87 2.1 0 4.08.82 5.56 2.31a7.81 7.81 0 0 1 2.31 5.57c0 4.34-3.55 7.79-7.95 7.79Z" />
    </svg>
  );
}
