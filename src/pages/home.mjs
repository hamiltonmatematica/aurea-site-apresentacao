import { heroSection, approvedSection, ecosystemSection, inclusionsSection, raioXSection, coursesSection, packagesSection, conditionsSection, mentorsSection, weeklyLiveSection, spaceSection, teamCompactSection, finalCtaSection } from '../landing.mjs';

// Página de matrículas 2027: um caminho único, de cima para baixo.
export function homePage() {
  return [heroSection(), approvedSection(), ecosystemSection(), inclusionsSection(), raioXSection(), coursesSection(), packagesSection(), conditionsSection(), mentorsSection(), weeklyLiveSection(), spaceSection(), teamCompactSection(), finalCtaSection()].join('');
}
