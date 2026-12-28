import telcExamImg from '../../assets/images/newsroom_telc_exam_1798463382339.jpg';
import goetheExamImg from '../../assets/images/newsroom_goethe_exam_1798463383063.jpg';
import oesdExamImg from '../../assets/images/newsroom_oesd_exam_1798463385281.jpg';
import officeVisaImg from '../../assets/images/newsroom_office_visa_1798392849907.jpg';
import ausbildungCraftImg from '../../assets/images/newsroom_ausbildung_craft_1798392851590.jpg';
import trainCommuteImg from '../../assets/images/newsroom_train_commute_1798392851630.jpg';
import cityhallDigitalImg from '../../assets/images/newsroom_cityhall_digital_1798392851613.jpg';
import audioLearningImg from '../../assets/images/newsroom_audio_learning_1798392851547.jpg';
import universityStudyImg from '../../assets/images/newsroom_university_study_1798392853359.jpg';
import type { NewsroomArticle } from '../../types/newsroom';
import {
  getDefaultNewsroomImageForCategory,
  NEWSROOM_DEFAULT_IMAGE_PATHS,
} from '../../utils/newsroomLogic';

const BUNDLED_IMAGE_MAP: Record<string, string> = {
  [NEWSROOM_DEFAULT_IMAGE_PATHS.telcExam]: telcExamImg,
  [NEWSROOM_DEFAULT_IMAGE_PATHS.goetheExam]: goetheExamImg,
  [NEWSROOM_DEFAULT_IMAGE_PATHS.oesdExam]: oesdExamImg,
  [NEWSROOM_DEFAULT_IMAGE_PATHS.officeVisa]: officeVisaImg,
  [NEWSROOM_DEFAULT_IMAGE_PATHS.ausbildungCraft]: ausbildungCraftImg,
  [NEWSROOM_DEFAULT_IMAGE_PATHS.trainCommute]: trainCommuteImg,
  [NEWSROOM_DEFAULT_IMAGE_PATHS.cityhallDigital]: cityhallDigitalImg,
  [NEWSROOM_DEFAULT_IMAGE_PATHS.audioLearning]: audioLearningImg,
  [NEWSROOM_DEFAULT_IMAGE_PATHS.universityStudy]: universityStudyImg,
};

/**
 * Resolves the editorial 16:9 cover image for any Newsroom article:
 * - Maps bundled `/src/assets/images/...` paths to Vite-hashed production asset URLs
 * - Supports custom `https://...` URLs entered by Prof. Khalid
 * - Falls back automatically to a matching category editorial photo when omitted
 */
export function resolveNewsroomArticleImageSrc(article: NewsroomArticle): string {
  const raw = (article.imageUrl ?? '').trim();
  if (raw) {
    if (BUNDLED_IMAGE_MAP[raw]) {
      return BUNDLED_IMAGE_MAP[raw];
    }
    return raw;
  }
  const fallbackKey = getDefaultNewsroomImageForCategory(article.category);
  return BUNDLED_IMAGE_MAP[fallbackKey] ?? officeVisaImg;
}
