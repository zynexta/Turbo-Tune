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
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#292929] bg-[#161616] text-[#B6FF00]">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-xs font-medium text-[#B0B0B0]">{label}</dt>
        <dd className="mt-0.5 whitespace-pre-line break-words text-sm font-medium text-white">
          {href ? (
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="transition-colors hover:text-[#B6FF00]"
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
