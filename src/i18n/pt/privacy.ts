import type { Catalog } from '..';

/** `src/pages/privacy.astro`, `src/pages/privacy/[app].astro`, `src/pages/child-safety/[app].astro` and the apps' cards. */
export const privacy: Catalog = {
  'Privacy policies': 'Políticas de privacidade',
  'Privacy policy': 'Política de privacidade',
  '{app} privacy policy': 'Política de privacidade: {app}',
  'Privacy policy for {app}: what data it handles, where it is kept and who to contact.':
    'Política de privacidade de {app}: que dados trata, onde ficam guardados e a quem perguntar.',
  'All privacy policies': 'Todas as políticas de privacidade',
  'Child safety standards': 'Normas de segurança infantil',
  '{app} child safety standards': 'Normas de segurança infantil: {app}',
  'Child safety standards for {app}: zero tolerance for child sexual abuse and exploitation, and how to report it.':
    'Normas de segurança infantil de {app}: tolerância zero para o abuso e a exploração sexual de crianças, e como denunciar.',
};
