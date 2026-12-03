import type { TelcArchiveTopicCard } from '../../types/telcArchive';
import { TELC_ARCHIVE_B1_TOPICS } from './telcArchiveDataB1';
import { TELC_ARCHIVE_B2_LESEN } from './telcArchiveDataB2Lesen';
import { TELC_ARCHIVE_B2_SPRACH_HOEREN } from './telcArchiveDataB2SprachHoeren';

export const BUILT_IN_TELC_ARCHIVE_TOPICS: TelcArchiveTopicCard[] = [
  ...TELC_ARCHIVE_B2_LESEN,
  ...TELC_ARCHIVE_B2_SPRACH_HOEREN,
  ...TELC_ARCHIVE_B1_TOPICS,
];
