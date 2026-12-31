import airportTravelImg from '../assets/images/exercise_airport_travel_1798727132604.jpg';
import bankServiceImg from '../assets/images/exercise_bank_service_1798728536677.jpg';
import cinemaCultureImg from '../assets/images/exercise_cinema_culture_1798728534670.jpg';
import familyKitchenImg from '../assets/images/exercise_family_kitchen_1798727134289.jpg';
import hotelRestaurantImg from '../assets/images/exercise_hotel_restaurant_1798728534767.jpg';
import housingNewspaperImg from '../assets/images/exercise_housing_newspaper_1798727131481.jpg';
import marketBikeImg from '../assets/images/exercise_market_bike_1798727134381.jpg';
import medicalCareImg from '../assets/images/exercise_medical_care_1798727129974.jpg';
import natureMapImg from '../assets/images/exercise_nature_map_1798727132795.jpg';
import sportLeisureImg from '../assets/images/exercise_sport_leisure_1798728537701.jpg';
import supermarketShoppingImg from '../assets/images/exercise_supermarket_shopping_1798728534384.jpg';
import weatherCoastImg from '../assets/images/exercise_weather_coast_1798728535669.jpg';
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
  '/src/assets/images/exercise_cinema_culture_1798728534670.jpg': cinemaCultureImg,
  '/src/assets/images/exercise_hotel_restaurant_1798728534767.jpg': hotelRestaurantImg,
  '/src/assets/images/exercise_supermarket_shopping_1798728534384.jpg': supermarketShoppingImg,
  '/src/assets/images/exercise_sport_leisure_1798728537701.jpg': sportLeisureImg,
  '/src/assets/images/exercise_weather_coast_1798728535669.jpg': weatherCoastImg,
  '/src/assets/images/exercise_bank_service_1798728536677.jpg': bankServiceImg,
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
 * Resolves a local workspace `/src/assets/images/...` path to its Vite-bundled production URL,
 * while passing through bespoke `data:image/svg+xml` URIs and custom `/images/exercises/...` paths directly.
 */
export function resolveExerciseImageSrc(imagePath: string): string {
  if (!imagePath) return oesdExamImg;
  if (imagePath.startsWith('data:image/')) return imagePath;
  if (BUNDLED_EXERCISE_IMAGES[imagePath]) {
    return BUNDLED_EXERCISE_IMAGES[imagePath];
  }
  if (imagePath.startsWith('/images/')) {
    return imagePath;
  }
  return oesdExamImg;
}
