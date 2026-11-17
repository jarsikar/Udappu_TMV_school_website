import { type SchemaTypeDefinition } from 'sanity';
import { noticeType } from './notice';
import { eventType } from './event';
import { achievementType } from './achievement';
import { siteSettingsType } from './siteSettings';
import { academicsPageType } from './academicsPage';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [noticeType, eventType, achievementType, siteSettingsType, academicsPageType],
};
