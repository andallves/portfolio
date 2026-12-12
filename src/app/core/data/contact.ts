export const CONTACT = {
  email: 'andrealves10a@gmail.com',
  phone: '(85) 9 9279-4032',
  whatsapp: 'https://wa.me/558592794032',
  linkedin: 'https://www.linkedin.com/in/andre-alves-pereira-02738114b/',
  linkedinName: 'Andre Alves Pereira',
  github: 'https://github.com/andallves',
  instagram: 'https://instagram.com/andallves',
  cv: 'assets/docs/Andre_Alves_Pereira_CV.pdf',
} as const;

export interface SocialLink {
  label: string;
  url: string;
  icon: 'linkedin' | 'github' | 'instagram';
}

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'LinkedIn', url: CONTACT.linkedin, icon: 'linkedin' },
  { label: 'GitHub', url: CONTACT.github, icon: 'github' },
  { label: 'Instagram', url: CONTACT.instagram, icon: 'instagram' },
];
