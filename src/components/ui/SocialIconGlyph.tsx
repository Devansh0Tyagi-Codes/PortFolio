import { Github, Linkedin, Mail } from 'lucide-react';
import { SiCodechef, SiLeetcode } from 'react-icons/si';
import type { SocialLink } from '@/types/portfolio';

interface SocialIconGlyphProps {
  kind: SocialLink['kind'];
  className?: string;
}

export function SocialIconGlyph({ kind, className = 'h-4 w-4' }: SocialIconGlyphProps) {
  switch (kind) {
    case 'github':
      return <Github className={className} />;
    case 'linkedin':
      return <Linkedin className={className} />;
    case 'leetcode':
      return <SiLeetcode className={className} />;
    case 'codechef':
      return <SiCodechef className={className} />;
    case 'email':
      return <Mail className={className} />;
  }
}
