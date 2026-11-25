import type {
  VipExamProvider,
  VipGreetingLang,
  VipProviderGuidance,
  VipTopicData,
  VipTopicId,
} from '../types/vip';
import { VIP_TOPICS_PART_1 } from './vipTopicsPart1';
import { VIP_TOPICS_PART_2 } from './vipTopicsPart2';

export const VIP_TOPICS: VipTopicData[] = [
  ...VIP_TOPICS_PART_1,
  ...VIP_TOPICS_PART_2,
];

export const VIP_PROVIDER_GUIDANCE: Record<VipExamProvider, VipProviderGuidance> = {
  telc: {
    provider: 'telc',
    label: 'telc Deutsch',
    b1FormatName: 'telc Deutsch B1 (Zertifikat Deutsch)',
    b2FormatName: 'telc Deutsch B2',
    readingNote:
      'Typisch bei telc: Globalverstehen (Überschriften zuordnen), Detailverstehen, selektives Verstehen (Anzeigen) plus Sprachbausteine Teil 1 & 2.',
    writingNote:
      'Bei telc B1: Persönliche/halbformelle E-Mail (ca. 30 Min.). Bei telc B2: Wahl zwischen Beschwerde oder Bitte um Informationen (ca. 30 Min., mind. 150 Wörter).',
    speakingNote:
      'Bei telc sprechen zwei Teilnehmende gemeinsam: Teil 1 Präsentation/Kontaktaufnahme, Teil 2 Diskussion über einen Text/Standpunkt, Teil 3 Gemeinsam etwas planen.',
    listeningNote:
      'Global-, Detail- und selektives Verstehen (Alltagsgespräche, Interviews, Durchsagen – meist einmaliges oder zweimaliges Hören).',
    scoringTip:
      'Zum Bestehen der telc-Prüfung benötigen Sie mindestens 60 % im schriftlichen Teil UND mindestens 60 % im mündlichen Teil.',
  },
  goethe: {
    provider: 'goethe',
    label: 'Goethe-Zertifikat',
    b1FormatName: 'Goethe-Zertifikat B1 (Modular)',
    b2FormatName: 'Goethe-Zertifikat B2 (Modular)',
    readingNote:
      'Bei Goethe sind alle vier Module (Lesen, Hören, Schreiben, Sprechen) einzeln ablegbar. Lesen umfasst Blogs, Zeitungsartikel, Kommentare und Regeln.',
    writingNote:
      'Goethe B1: Persönliche E-Mail + Forumsbeitrag + kurze formelle Mitteilung. Goethe B2: Forumsbeitrag (mind. 150 Wörter) + formelle Nachricht im Berufs-/Alltagskontext (mind. 100 Wörter).',
    speakingNote:
      'Goethe B1: Gemeinsam planen + Vortrag mit Rückfragen. Goethe B2: Strukturierter Vortrag (ca. 4 Min.) + engagierte Pro/Contra-Diskussion.',
    listeningNote:
      'Ansagen, Vorträge, Alltagsgespräche und Radiodiskussionen mit unterschiedlichen Sprecherrollen und Meinungszuordnungen.',
    scoringTip:
      'Jedes Modul des Goethe-Zertifikats wird einzeln mit 0–100 Punkten bewertet; ab 60 Punkten ist das jeweilige Modul bestanden.',
  },
  oesd: {
    provider: 'oesd',
    label: 'ÖSD Zertifikat',
    b1FormatName: 'ÖSD Zertifikat B1',
    b2FormatName: 'ÖSD Zertifikat B2',
    readingNote:
      'ÖSD prüft Standardsprache im gesamten DACH-Raum (Deutschland, Österreich, Schweiz) mit alltags- und berufsnahen Zeitungs- und Sachtexten.',
    writingNote:
      'ÖSD B1: Persönliche Nachricht + Meinungsäußerung + formelle Nachricht. ÖSD B2: Formelle E-Mail (Beschwerde/Anfrage) plus strukturierte Stellungnahme.',
    speakingNote:
      'ÖSD legt großen Wert auf natürliche Kommunikation, präzise Situationsangemessenheit und klare Argumentation in Monolog und Dialog.',
    listeningNote:
      'Authentische Hörtexte mit realistischem Sprechtempo sowie Varietäten aus dem deutschsprachigen Raum.',
    scoringTip:
      'Klare Textgliederung, korrekte Anredeformen und flüssige Redemittel sichern beim ÖSD zuverlässig hohe Punktzahlen.',
  },
};

export interface VipGreetingCopy {
  lang: VipGreetingLang;
  label: string;
  dir: 'ltr' | 'rtl';
  badge: string;
  heading: string;
  lead: string;
  paragraphs: string[];
  highlights: { title: string; detail: string }[];
  signature: string;
}

export const VIP_PROF_KHALID_GREETINGS: Record<VipGreetingLang, VipGreetingCopy> = {
  de: {
    lang: 'de',
    label: 'Deutsch',
    dir: 'ltr',
    badge: 'Persönliche Einladung von Prof. Khalid',
    heading: 'Herzlich willkommen in der VIP-Prüfungsvorbereitung B1 & B2',
    lead: 'Schön, dass Sie den nächsten Schritt zu Ihrem offiziellen B1- oder B2-Zertifikat (telc · Goethe · ÖSD) mit persönlicher Begleitung gehen möchten.',
    paragraphs: [
      'Viele Prüflinge scheitern nicht an mangelndem Fleiß, sondern weil ihnen klares Feedback zu ihren eigenen Texten, typischen Prüfungsfallen und der mündlichen Strategie fehlt. Genau hier setzt mein VIP-Programm an.',
      'Nach Ihrer VIP-Anmeldung und persönlichen Freischaltung erhalten Sie Zugang zur kompletten VIP-Prüfungsbibliothek mit allen 10 prüfungsrelevanten Themen für B1 und B2 – inklusive Musterlösungen, Schreib-Checker, Sprechkarten, Hörverstehen und direkter 1-zu-1-Beratung sowie individueller Fehlerkorrektur durch mich.',
    ],
    highlights: [
      {
        title: 'Persönliche 1-zu-1-Prüfungsberatung',
        detail: 'Individueller Lern- und Zeitplan abgestimmt auf Ihr Prüfungsdatum (telc, Goethe oder ÖSD).',
      },
      {
        title: 'Individuelle Fehlerkorrektur',
        detail: 'Reichen Sie Ihre Briefe & Stellungnahmen direkt im VIP-Bereich zur persönlichen Korrektur ein.',
      },
      {
        title: 'Exklusive B1/B2-Prüfungsbibliothek',
        detail: 'Alle 10 Hauptthemen mit Lesen, Sprachbausteinen, Schreiben, Sprechen (Teil 1–3) & Hören.',
      },
    ],
    signature: 'Ich freue mich darauf, Sie erfolgreich bis zur bestandenen Prüfung zu begleiten — Prof. Khalid',
  },
  ar: {
    lang: 'ar',
    label: 'العربية',
    dir: 'rtl',
    badge: 'ترحيب خاص من الأستاذ خالد',
    heading: 'أهلاً بك في التحضير الخاص VIP لامتحانات B1 و B2',
    lead: 'يسعدني جداً اهتمامك بالتحضير المكثّف والموجّه للحصول على شهادة B1 أو B2 الرسمية (telc · Goethe · ÖSD) مع مرافقة شخصية خطوة بخطوة.',
    paragraphs: [
      'كثير من المتعلمين يبذلون مجهوداً كبيراً، لكن النجاح المضمون في الامتحان يتطلب معرفة دقيقة بنظام التصحيح، وتصحيحاً فردياً للأخطاء الكتابية والشفهية، وتدريباً على المواضيع العشرة الأكثر تكراراً في الامتحانات الرسمية.',
      'بعد إرسال طلب التسجيل في خدمة VIP وتفعيل حسابك من قبلي، ستحصل على وصول كامل إلى مكتبة امتحانات VIP الحصرية لمستويي B1 و B2، بالإضافة إلى الاستشارة الفردية المباشرة (1-إلى-1) وتصحيح رسائلك ومواضيعك الكتابية بشكل شخصي.',
    ],
    highlights: [
      {
        title: 'استشارة امتحانية فردية (1-إلى-1)',
        detail: 'خطة مراجعة شخصية مصممة حسب تاريخ امتحانك ونوع الشهادة (telc أو Goethe أو ÖSD).',
      },
      {
        title: 'تصحيح شخصي للأخطاء',
        detail: 'أرسل رسائلك ونصوصك مباشرة من بوابة VIP لتحصل على ملاحظات وتصحيح الأستاذ خالد.',
      },
      {
        title: 'مكتبة امتحانات B1 و B2 الحصرية',
        detail: 'جميع المواضيع العشرة الأساسية: قراءة وقواعد، كتابة، محادثة (الأقسام 1–3) واستماع.',
      },
    ],
    signature: 'أتطلع لمرافقتك حتى تجتاز الامتحان بثقة ونجاح — الأستاذ خالد',
  },
  fr: {
    lang: 'fr',
    label: 'Français',
    dir: 'ltr',
    badge: 'Message personnel du Prof. Khalid',
    heading: 'Bienvenue dans la Préparation VIP aux Examens B1 & B2',
    lead: 'Je suis ravi de vous accompagner personnellement vers la réussite de votre examen officiel d’allemand B1 ou B2 (telc · Goethe · ÖSD).',
    paragraphs: [
      'Réussir un examen officiel ne dépend pas seulement du vocabulaire, mais d’une méthode rigoureuse, de la maîtrise des critères d’évaluation et d’une correction individualisée de vos productions écrites et orales.',
      'Après votre inscription VIP et validation personnelle, vous accédez à la bibliothèque complète des 10 thèmes incontournables B1 & B2 (compréhension écrite, Sprachbausteine, expression écrite avec corrigés, expression orale parties 1–3 et compréhension orale) ainsi qu’à un accompagnement individuel 1-à-1.',
    ],
    highlights: [
      {
        title: 'Conseil personnalisé 1-à-1',
        detail: 'Stratégie et calendrier adaptés à votre date d’examen (telc, Goethe ou ÖSD).',
      },
      {
        title: 'Correction individuelle des textes',
        detail: 'Envoyez vos lettres et essais directement depuis l’espace VIP pour un retour détaillé.',
      },
      {
        title: 'Bibliothèque exclusive B1 & B2',
        detail: 'Les 10 thèmes clés complets avec exercices interactifs, modèles et audio allemand.',
      },
    ],
    signature: 'Au plaisir de vous guider vers la réussite de votre certificat — Prof. Khalid',
  },
};

export function getVipTopicById(id: VipTopicId): VipTopicData {
  return VIP_TOPICS.find((t) => t.id === id) ?? VIP_TOPICS[0];
}
