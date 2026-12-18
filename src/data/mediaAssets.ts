import heroGermanClassImg from '../assets/images/hero_professional_german_class_1796986980523.webp';
import heroVirtualConversationImg from '../assets/images/hero_virtual_conversation_1796986984202.webp';
import courseGermanStudyImg from '../assets/images/course_german_study_1796986982842.webp';
import courseFrenchStudyImg from '../assets/images/course_french_study_1796986985076.webp';
import courseSpanishStudyImg from '../assets/images/course_spanish_study_1796986984676.webp';
import courseItalianStudyImg from '../assets/images/course_italian_study_1796986989773.webp';
import shortHarshithThumb from '../assets/images/short_harshith_a1.webp';
import shortMonikaThumb from '../assets/images/short_monika_a1.webp';
import shortAnubhuthiThumb from '../assets/images/short_anubhuthi_a1.webp';

export const MEDIA_ASSETS = {
  logoWebp: '/assets/aistudio/PA_Logo_ff895935.webp',
  logo: '/assets/aistudio/PA_Logo_ff895935.png',
  heroGermanClass: heroGermanClassImg,
  heroVirtualConversation: heroVirtualConversationImg,
  courseGermanStudy: courseGermanStudyImg,
  courseFrenchStudy: courseFrenchStudyImg,
  courseSpanishStudy: courseSpanishStudyImg,
  courseItalianStudy: courseItalianStudyImg,
  shortHarshithThumb,
  shortMonikaThumb,
  shortAnubhuthiThumb,
} as const;

export const MEDIA_DIMENSIONS = {
  logo: { width: 520, height: 93 },
  hero: { width: 1280, height: 714 },
  course: { width: 760, height: 567 },
  shortPoster: { width: 404, height: 720 },
} as const;
