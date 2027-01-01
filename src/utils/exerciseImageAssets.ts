import airportTravelImg from '../assets/images/exercise_airport_travel_1798727132604.jpg';
import archiveReadingRoomImg from '../assets/images/exercise_archive_reading_room_1798730669499.jpg';
import bankServiceImg from '../assets/images/exercise_bank_service_1798728536677.jpg';
import campingLakesideImg from '../assets/images/exercise_camping_lakeside_1798730663982.jpg';
import cinemaCultureImg from '../assets/images/exercise_cinema_culture_1798728534670.jpg';
import climbingHallImg from '../assets/images/exercise_climbing_hall_1798730666090.jpg';
import communityGardenImg from '../assets/images/exercise_community_garden_1798730664513.jpg';
import familyKitchenImg from '../assets/images/exercise_family_kitchen_1798727134289.jpg';
import hotelRestaurantImg from '../assets/images/exercise_hotel_restaurant_1798728534767.jpg';
import housingNewspaperImg from '../assets/images/exercise_housing_newspaper_1798727131481.jpg';
import marketBikeImg from '../assets/images/exercise_market_bike_1798727134381.jpg';
import medicalCareImg from '../assets/images/exercise_medical_care_1798727129974.jpg';
import musicRehearsalImg from '../assets/images/exercise_music_rehearsal_1798730668038.jpg';
import natureMapImg from '../assets/images/exercise_nature_map_1798727132795.jpg';
import poolThermeImg from '../assets/images/exercise_pool_therme_1798730664835.jpg';
import sportLeisureImg from '../assets/images/exercise_sport_leisure_1798728537701.jpg';
import supermarketShoppingImg from '../assets/images/exercise_supermarket_shopping_1798728534384.jpg';
import weatherCoastImg from '../assets/images/exercise_weather_coast_1798728535669.jpg';
import hoerenCafeConversationImg from '../assets/images/hoeren_cafe_conversation_1798821143056.jpg';
import hoerenMuseumTourImg from '../assets/images/hoeren_museum_tour_1798821141626.jpg';
import hoerenPanelDiscussionImg from '../assets/images/hoeren_panel_discussion_1798821142291.jpg';
import hoerenRadioStudioImg from '../assets/images/hoeren_radio_studio_1798821142231.jpg';
import hoerenVoicemailDeskImg from '../assets/images/hoeren_voicemail_desk_1798821141097.jpg';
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
  '/src/assets/images/exercise_pool_therme_1798730664835.jpg': poolThermeImg,
  '/src/assets/images/exercise_climbing_hall_1798730666090.jpg': climbingHallImg,
  '/src/assets/images/exercise_camping_lakeside_1798730663982.jpg': campingLakesideImg,
  '/src/assets/images/exercise_community_garden_1798730664513.jpg': communityGardenImg,
  '/src/assets/images/exercise_music_rehearsal_1798730668038.jpg': musicRehearsalImg,
  '/src/assets/images/exercise_archive_reading_room_1798730669499.jpg': archiveReadingRoomImg,
  '/src/assets/images/hoeren_radio_studio_1798821142231.jpg': hoerenRadioStudioImg,
  '/src/assets/images/hoeren_museum_tour_1798821141626.jpg': hoerenMuseumTourImg,
  '/src/assets/images/hoeren_voicemail_desk_1798821141097.jpg': hoerenVoicemailDeskImg,
  '/src/assets/images/hoeren_cafe_conversation_1798821143056.jpg': hoerenCafeConversationImg,
  '/src/assets/images/hoeren_panel_discussion_1798821142291.jpg': hoerenPanelDiscussionImg,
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
