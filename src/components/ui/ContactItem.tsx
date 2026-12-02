import type { ReactNode } from "react";

interface ContactItemProps {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string | null;
  external?: boolean;
}

export function ContactItem({
  icon,
  label,
  value,
  href,
  external = false,
}: ContactItemProps) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#101417] text-[#B6F500]">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-xs font-medium text-[#B8B8B8]">{label}</dt>
        <dd className="mt-0.5 break-words text-sm font-medium text-white">
          {href ? (
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="transition-colors hover:text-[#B6F500]"
            >
              {value}
            </a>
          ) : (
            <span>{value}</span>
          )}
        </dd>
      </div>
    </div>
  );
}
