"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: string;
};

export function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const current = pathname === href;

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`text-sm transition-colors hover:text-zinc-950 dark:hover:text-white ${
        current
          ? "font-semibold text-zinc-950 dark:text-white"
          : "text-zinc-600 dark:text-zinc-400"
      }`}
    >
      {children}
    </Link>
  );
}
