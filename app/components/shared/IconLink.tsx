interface IconLinkProps {
  href: string;
  label: string;
  children: React.ReactNode;
  target?: string;
  rel?: string;
}

export function IconLink({ href, label, children, target, rel }: IconLinkProps) {
  return (
    <a
      href={href}
      aria-label={label}
      target={target}
      rel={rel}
      className="grid size-10 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition hover:-translate-y-0.5 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
    >
      {children}
    </a>
  );
}
