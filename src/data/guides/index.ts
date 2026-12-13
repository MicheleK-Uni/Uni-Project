import type { GuideCategoryDetail } from '../../types/guides';
import { bankingGuide } from './banking';
import { documentsGuide } from './documents';
import { everydayGuide } from './everyday';
import { healthGuide } from './health';
import { housingGuide } from './housing';
import { jobsStudyGuide } from './jobsStudy';
import { transportGuide } from './transport';
import { utilitiesGuide } from './utilities';

export const guideDetailsById: Record<string, GuideCategoryDetail> = {
  housing: housingGuide,
  documents: documentsGuide,
  transport: transportGuide,
  banking: bankingGuide,
  health: healthGuide,
  utilities: utilitiesGuide,
  everyday: everydayGuide,
  'jobs-study': jobsStudyGuide,
};

export const allGuideDetails: GuideCategoryDetail[] = [
  housingGuide,
  documentsGuide,
  transportGuide,
  bankingGuide,
  healthGuide,
  utilitiesGuide,
  everydayGuide,
  jobsStudyGuide,
];
