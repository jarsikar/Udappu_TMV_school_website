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

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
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
