import { Github, Linkedin, Mail } from "lucide-react";
import { IconLink } from "@/app/components/shared/IconLink";

interface SocialLinkConfig {
  href: string;
  label: string;
  icon: typeof Github;
  external?: boolean;
}

const socialLinks: SocialLinkConfig[] = [
  {
    href: "https://github.com/Mijash-dev",
    label: "GitHub Profile",
    icon: Github,
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/mijash-gaunkuri-a619b121a",
    label: "LinkedIn Profile",
    icon: Linkedin,
    external: true,
  },
  {
    href: "mailto:Mijashgaunkuri@gmail.com",
    label: "Send Email",
    icon: Mail,
  },
];

interface SocialLinksProps {
  className?: string;
}

export function SocialLinks({ className }: SocialLinksProps) {
  return (
    <div className={className}>
      {socialLinks.map(({ href, label, icon: Icon, external }) => (
        <IconLink
          key={label}
          href={href}
          label={label}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          <Icon size={17} />
        </IconLink>
      ))}
    </div>
  );
}
