import airportTravelImg from '../assets/images/exercise_airport_travel_1798727132604.jpg';
import familyKitchenImg from '../assets/images/exercise_family_kitchen_1798727134289.jpg';
import housingNewspaperImg from '../assets/images/exercise_housing_newspaper_1798727131481.jpg';
import marketBikeImg from '../assets/images/exercise_market_bike_1798727134381.jpg';
import medicalCareImg from '../assets/images/exercise_medical_care_1798727129974.jpg';
import natureMapImg from '../assets/images/exercise_nature_map_1798727132795.jpg';
import audioLearningImg from '../assets/images/newsroom_audio_learning_1798392851547.jpg';
import ausbildungCraftImg from '../assets/images/newsroom_ausbildung_craft_1798392851590.jpg';
import cityhallDigitalImg from '../assets/images/newsroom_cityhall_digital_1798392851613.jpg';
import goetheExamImg from '../assets/images/newsroom_goethe_exam_1798463383063.jpg';
import oesdExamImg from '../assets/images/newsroom_oesd_exam_1798463385281.jpg';
import officeVisaImg from '../assets/images/newsroom_office_visa_1798392849907.jpg';
import telcExamImg from '../assets/images/newsroom_telc_exam_1798463382339.jpg';
import trainCommuteImg from '../assets/images/newsroom_train_commute_1798392851630.jpg';
import universityStudyImg from '../assets/images/newsroom_university_study_1798392853359.jpg';

const BUNDLED_EXERCISE_IMAGES: Record<string, string> = {
  '/src/assets/images/exercise_housing_newspaper_1798727131481.jpg': housingNewspaperImg,
  '/src/assets/images/exercise_medical_care_1798727129974.jpg': medicalCareImg,
  '/src/assets/images/exercise_airport_travel_1798727132604.jpg': airportTravelImg,
  '/src/assets/images/exercise_nature_map_1798727132795.jpg': natureMapImg,
  '/src/assets/images/exercise_market_bike_1798727134381.jpg': marketBikeImg,
  '/src/assets/images/exercise_family_kitchen_1798727134289.jpg': familyKitchenImg,
  '/src/assets/images/newsroom_audio_learning_1798392851547.jpg': audioLearningImg,
  '/src/assets/images/newsroom_ausbildung_craft_1798392851590.jpg': ausbildungCraftImg,
  '/src/assets/images/newsroom_cityhall_digital_1798392851613.jpg': cityhallDigitalImg,
  '/src/assets/images/newsroom_goethe_exam_1798463383063.jpg': goetheExamImg,
  '/src/assets/images/newsroom_oesd_exam_1798463385281.jpg': oesdExamImg,
  '/src/assets/images/newsroom_office_visa_1798392849907.jpg': officeVisaImg,
  '/src/assets/images/newsroom_telc_exam_1798463382339.jpg': telcExamImg,
  '/src/assets/images/newsroom_train_commute_1798392851630.jpg': trainCommuteImg,
  '/src/assets/images/newsroom_university_study_1798392853359.jpg': universityStudyImg,
};

/**
 * Resolves a local workspace `/src/assets/images/...` path to its Vite-bundled production URL.
 */
export function resolveExerciseImageSrc(imagePath: string): string {
  return BUNDLED_EXERCISE_IMAGES[imagePath] ?? oesdExamImg;
}
