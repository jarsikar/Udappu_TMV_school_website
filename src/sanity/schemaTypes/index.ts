import { type SchemaTypeDefinition } from 'sanity';
import { noticeType } from './notice';
import { eventType } from './event';
import { achievementType } from './achievement';
import { siteSettingsType } from './siteSettings';
import { homePageType } from './homePage';
import { aboutPageType } from './aboutPage';
import { academicsPageType } from './academicsPage';
import { academicDivisionType } from './academicDivision';
import { schoolFacilityType } from './schoolFacility';
import { schoolClubType } from './schoolClub';
import { schoolSportType } from './schoolSport';
import { heroSectionType } from './heroSection';
import { statCardType } from './statCard';
import { principalSectionType } from './principalSection';
import { contactInfoType } from './contactInfo';
import { aboutHeaderVisionType } from './aboutHeaderVision';
import { mottoPillarType } from './mottoPillar';
import { historicalMilestoneType } from './historicalMilestone';
import { registryCardType } from './registryCard';
import { schoolAnthemType } from './schoolAnthem';
import { contactMessageType } from './contactMessage';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    contactMessageType,
    heroSectionType,
    statCardType,
    principalSectionType,
    contactInfoType,
    aboutHeaderVisionType,
    mottoPillarType,
    historicalMilestoneType,
    registryCardType,
    schoolAnthemType,
    homePageType,
    aboutPageType,
    noticeType,
    eventType,
    achievementType,
    siteSettingsType,
    academicsPageType,
    academicDivisionType,
    schoolFacilityType,
    schoolClubType,
    schoolSportType,
  ],
};
