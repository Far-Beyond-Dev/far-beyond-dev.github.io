import {
    IconBrandGithub,
    IconBrandDiscord,
    IconBrandX,
    IconBrandYoutube,
    IconBrandLinkedin,
  } from "@tabler/icons-react";
  
  const SocialIcon = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-neutral-400 hover:text-neutral-100 transition-colors"
      aria-label={label}
    >
      {icon}
    </a>
  );
  
  export const SocialLinks = () => (
    <div className="flex gap-4 pt-2">
      <SocialIcon href="https://github.com/Far-Beyond-Dev/Horizon" icon={<IconBrandGithub />} label="GitHub" />
      <SocialIcon href="https://discord.gg/NM4awJWGWu" icon={<IconBrandDiscord />} label="Discord" />
      <SocialIcon href="https://x.com/FarBeyondDev" icon={<IconBrandX />} label="X (Twitter)" />
      <SocialIcon href="https://www.youtube.com/@FarBeyondDev" icon={<IconBrandYoutube />} label="YouTube" />
      <SocialIcon href="https://www.linkedin.com/company/farbeyond-llc" icon={<IconBrandLinkedin />} label="LinkedIn" />
    </div>
  );
  
  export default SocialLinks;