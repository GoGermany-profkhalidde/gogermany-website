import {
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  Film,
  Loader2,
  Play,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { STARTER_VIDEO_LESSONS } from '../../data/starterVideoLessons';
import type {
  VideoLessonLevel,
  VideoSceneType,
  VideoStudioLesson,
} from '../../types/videoStudio';
import { loadLessonSceneAudioMap } from '../../utils/videoSceneAudioStore';
import {
  deleteVideoStudioLessonFromFirestore,
  listAllVideoStudioLessonsAdmin,
  saveVideoStudioLessonToFirestore,
  toggleVideoStudioLessonPublished,
} from '../../utils/videoStudioFirestore';
import {
  buildCustomVideoLessonFromForm,
  VALID_VIDEO_LEVELS,
  type VideoBuilderFormInput,
  type VideoBuilderSentenceInput,
} from '../../utils/videoStudioLogic';
import { VideoStudioPlayerView } from '../learningCenter/VideoStudioPlayerView';
import { SceneAudioControl } from './SceneAudioControl';

interface AdminVideoStudioPanelProps {
  legacyToken?: string | null;
}

const EMPTY_FORM: VideoBuilderFormInput = {
  level: 'B1',
  titleDe: '',
  titleAr: '',
  subtitleDe: '',
  introSentenceDe: '',
  introExplanationAr: '',
  grammarHeadingDe: '',
  grammarFormulaDe: '',
  grammarPointsDe: ['', '', ''],
  grammarExplanationAr: '',
  sentences: [
    { fullDe: '', highlightDe: '', noteDe: '', ar: '' },
    { fullDe: '', highlightDe: '', noteDe: '', ar: '' },
    { fullDe: '', highlightDe: '', noteDe: '', ar: '' },
    { fullDe: '', highlightDe: '', noteDe: '', ar: '' },
  ],
  examplesExplanationAr: '',
  examBadgeDe: '',
  examTipTitleDe: '',
  examTipBodyDe: '',
  examMistakeDe: '',
  examCorrectDe: '',
  examExplanationAr: '',
  quizQuestionDe: '',
  quizQuestionAr: '',
  quizOptions: ['', '', ''],
  quizCorrectIndex: 0,
  quizExplanationDe: '',
  quizExplanationAr: '',
  sceneAudio: {},
  published: true,
};

const QUICK_TEMPLATES: { label: string; form: VideoBuilderFormInput }[] = [
  {
    label: 'Dativ & Akkusativ (A2)',
    form: {
      level: 'A2',
      titleDe: 'Dativ und Akkusativ einfach unterscheiden',
      titleAr: 'التمييز البسيط بين حالتي الجر (Dativ) والنصب (Akkusativ)',
      subtitleDe: 'Wem? vs. Wen/Was? – mit den wichtigsten A2-Verben und Artikeln',
      introSentenceDe: 'Heute lernst du auf Niveau A2, wie du Dativ und Akkusativ im Alltag sicher unterscheidest.',
      introExplanationAr: 'في هذا الدرس ستتعلم الطريقة الأسهل للتمييز بين حالتي الجر (Dativ) والنصب (Akkusativ) في اللغة الألمانية.',
      grammarHeadingDe: 'Dativ (Wem?) vs. Akkusativ (Wen oder Was?)',
      grammarFormulaDe: 'Subjekt + Verb + Dativ (Person: dem/der/dem) + Akkusativ (Sache: den/die/das)',
      grammarPointsDe: [
        'Akkusativ ändert nur maskulin: der -> den, ein -> einen (Wen oder was?).',
        'Dativ ändert alle Artikel: der -> dem, die -> der, das -> dem, Plural -> den + n (Wem?).',
        'Wichtige Dativ-Verben: helfen, danken, gefallen, gehören, schmecken.',
      ],
      grammarExplanationAr: 'في حالة النصب (Akkusativ) يتغير المذكر فقط (der -> den). أما في حالة الجر (Dativ) فتتغير جميع الأدوات، وهناك أفعال تأخذ دائماً Dativ مثل helfen و danken.',
      sentences: [
        {
          fullDe: 'Ich schenke meinem Bruder ein neues Buch.',
          highlightDe: 'meinem Bruder',
          noteDe: 'Wem? -> Dativ (Person)',
          ar: 'أهدي أخي كتاباً جديداً.',
        },
        {
          fullDe: 'Wir kaufen heute den großen Tisch.',
          highlightDe: 'den großen Tisch',
          noteDe: 'Wen/Was? -> Akkusativ (der -> den)',
          ar: 'نشتري اليوم الطاولة الكبيرة.',
        },
        {
          fullDe: 'Prof. Khalid hilft dem Schüler bei der Grammatik.',
          highlightDe: 'dem Schüler',
          noteDe: 'helfen immer mit Dativ!',
          ar: 'يساعد الأستاذ خالد الطالب في القواعد.',
        },
        {
          fullDe: 'Ich danke dir für deine schnelle Hilfe.',
          highlightDe: 'dir',
          noteDe: 'danken + Dativ (du -> dir)',
          ar: 'أشكرك على مساعدتك السريعة.',
        },
      ],
      examplesExplanationAr: 'لاحظ أن الشخص المستفيد يأتي عادة في حالة Dativ، بينما الشيء يأتي في حالة Akkusativ.',
      examBadgeDe: 'Goethe & telc A2 · Grammatik & Schreiben',
      examTipTitleDe: 'Prüfungs-Tipp: Dativ-Verben auswendig merken!',
      examTipBodyDe: 'Nach „helfen“, „danken“ und „gefallen“ steht IMMER der Dativ – niemals der Akkusativ.',
      examMistakeDe: 'Falsch: Ich helfe dich gern. Ich danke dich.',
      examCorrectDe: 'Richtig: Ich helfe dir gern. Ich danke dir.',
      examExplanationAr: 'تذكر دائماً أن الفعلين helfen و danken يأخذان حالة Dativ (dir / Ihnen) وليس Akkusativ.',
      quizQuestionDe: 'Welcher Satz ist grammatisch richtig?',
      quizQuestionAr: 'أي جملة صحيحة من الناحية القواعدية؟',
      quizOptions: ['Ich danke dich sehr.', 'Ich danke dir sehr.', 'Ich danke du sehr.'],
      quizCorrectIndex: 1,
      quizExplanationDe: 'Perfekt! „danken“ verlangt immer den Dativ -> dir.',
      quizExplanationAr: 'ممتاز! الفعل danken يتطلب دائماً حالة Dativ ولذلك نختار dir.',
      published: true,
    },
  },
  {
    label: 'Modalverben im Alltag (A1)',
    form: {
      level: 'A1',
      titleDe: 'Modalverben im Alltag (können, müssen, möchten, wollen)',
      titleAr: 'الأفعال المساعدة في الحياة اليومية (المستوى A1)',
      subtitleDe: 'Satzklammer auf A1: Modalverb auf Position 2 + Infinitiv ganz am Ende',
      introSentenceDe: 'Heute trainierst du die wichtigsten deutschen Modalverben für deinen Alltag in Deutschland.',
      introExplanationAr: 'الأفعال المساعدة (können / müssen / möchten / wollen) هي الأكثر استخداماً في المحادثة اليومية في ألمانيا.',
      grammarHeadingDe: 'Satzklammer mit Modalverben',
      grammarFormulaDe: 'Subjekt (Pos. 1) + Modalverb konjugiert (Pos. 2) + ... + Infinitiv (ENDE)',
      grammarPointsDe: [
        'Bei ich und er/sie/es haben Modalverben KEINE Endung: ich kann, er muss, sie will.',
        'Das zweite Verb steht unverändert im Infinitiv ganz am Satzende.',
        '„möchten“ ist die höfliche Form beim Einkaufen und im Restaurant.',
      ],
      grammarExplanationAr: 'الفعل المساعد يأتي مصرفاً في الموقع الثاني، والفعل الرئيسي يأتي في صيغة المصدر (Infinitiv) في نهاية الجملة تماماً.',
      sentences: [
        {
          fullDe: 'Ich kann schon sehr gut Deutsch sprechen.',
          highlightDe: 'kann ... sprechen',
          noteDe: 'können = Fähigkeit',
          ar: 'أستطيع بالفعل التحدث بالألمانية بشكل جيد جداً.',
        },
        {
          fullDe: 'Morgen muss ich pünktlich zur Arbeit gehen.',
          highlightDe: 'muss ... gehen',
          noteDe: 'müssen = Pflicht',
          ar: 'غداً يجب أن أذهب إلى العمل في الوقت المحدد.',
        },
        {
          fullDe: 'Ich möchte bitte einen Kaffee bestellen.',
          highlightDe: 'möchte ... bestellen',
          noteDe: 'möchten = höflicher Wunsch',
          ar: 'أود من فضلك أن أطلب قهوة.',
        },
      ],
      examplesExplanationAr: 'انظر كيف بقي الفعل الرئيسي في المصدر في نهاية كل جملة ألمانية.',
      examBadgeDe: 'Goethe & telc A1 · Sprechen & Schreiben',
      examTipTitleDe: 'Prüfungs-Tipp: Infinitiv immer ans Satzende stellen!',
      examTipBodyDe: 'Im mündlichen A1-Teil klingen deine Bitten sofort höflich, wenn du „Kann ich bitte...?“ oder „Ich möchte gern...“ nutzt.',
      examMistakeDe: 'Falsch: Ich kann sprechen Deutsch gut.',
      examCorrectDe: 'Richtig: Ich kann gut Deutsch sprechen.',
      examExplanationAr: 'لا تضع الفعل الثاني مباشرة بعد الفعل المساعد؛ ضعه دائماً في نهاية الجملة.',
      quizQuestionDe: 'Welcher Satz hat die richtige Wortstellung?',
      quizQuestionAr: 'أي جملة لها ترتيب كلمات صحيح؟',
      quizOptions: [
        'Ich muss heute lernen für die Prüfung.',
        'Ich muss heute für die Prüfung lernen.',
        'Ich heute muss für die Prüfung lernen.',
      ],
      quizCorrectIndex: 1,
      quizExplanationDe: 'Genau! „muss“ steht auf Position 2 und „lernen“ ganz am Ende.',
      quizExplanationAr: 'صحيح! الفعل المساعد muss في الموقع الثاني والمصدر lernen في آخر الجملة.',
      published: true,
    },
  },
  {
    label: 'Passiv im Präsens (B1)',
    form: {
      level: 'B1',
      titleDe: 'Passiv im Präsens & Präteritum (werden + Partizip II)',
      titleAr: 'المبني للمجهول (Passiv) في المضارع والماضي – المستوى B1',
      subtitleDe: 'Wann die Handlung wichtiger ist als die Person – perfekt für B1 & Beruf',
      introSentenceDe: 'Heute lernst du, wie du das Passiv auf Niveau B1 klar und fehlerfrei bildest.',
      introExplanationAr: 'نستخدم المبني للمجهول في الألمانية عندما يكون الفعل أو العملية أهم من الشخص الذي قام بها، وهو مهم جداً في مستوى B1 والعمل.',
      grammarHeadingDe: 'Passiv-Formel: werden + Partizip II',
      grammarFormulaDe: 'Subjekt + werden (Präsens/Präteritum) + ... + Partizip II (Satzende)',
      grammarPointsDe: [
        'Präsens Passiv: Das Paket wird geliefert. Die Patienten werden betreut.',
        'Präteritum Passiv: Der Vertrag wurde gestern unterschrieben.',
        'Wenn man die handelnde Person nennt, benutzt man „von + Dativ“.',
      ],
      grammarExplanationAr: 'لصياغة المبني للمجهول نستخدم الفعل «werden» مصرفاً في الموقع الثاني مع التصريف الثالث (Partizip II) في نهاية الجملة.',
      sentences: [
        {
          fullDe: 'Im Krankenhaus werden die Patienten rund um die Uhr betreut.',
          highlightDe: 'werden ... betreut',
          noteDe: 'Präsens Passiv (Plural)',
          ar: 'في المستشفى يتم الاعتناء بالمرضى على مدار الساعة.',
        },
        {
          fullDe: 'Der Ausbildungsvertrag wird vom Arbeitgeber unterschrieben.',
          highlightDe: 'wird ... unterschrieben',
          noteDe: 'von + Dativ (vom Arbeitgeber)',
          ar: 'يتم توقيع عقد التكوين المهني من طرف رب العمل.',
        },
        {
          fullDe: 'Mein Antrag wurde gestern erfolgreich geprüft.',
          highlightDe: 'wurde ... geprüft',
          noteDe: 'Präteritum Passiv',
          ar: 'تم فحص طلبي بنجاح يوم أمس.',
        },
      ],
      examplesExplanationAr: 'استخدم المبني للمجهول لوصف إجراءات العمل أو الخطوات الرسمية بأسلوب احترافي في مستوى B1.',
      examBadgeDe: 'telc & Goethe B1 · Lesen & Schreiben',
      examTipTitleDe: 'Prüfungs-Tipp: „wird“ vs. „wurde“ genau unterscheiden!',
      examTipBodyDe: 'Für Gegenwart nutzt du „wird / werden“, für Vergangenheit „wurde / wurden“ – das Partizip II am Ende bleibt immer gleich.',
      examMistakeDe: 'Falsch: Das Haus ist gestern gebaut geworden.',
      examCorrectDe: 'Richtig: Das Haus wurde gestern gebaut.',
      examExplanationAr: 'في الماضي البسيط للمبني للمجهول نستخدم «wurde + Partizip II» مباشرة بشكل بسيط وواضح.',
      quizQuestionDe: 'Welche Passiv-Form im Präsens ist korrekt?',
      quizQuestionAr: 'أي صيغة للمبني للمجهول في المضارع صحيحة؟',
      quizOptions: [
        'Die E-Mail wird sofort beantwortet.',
        'Die E-Mail hat sofort beantwortet.',
        'Die E-Mail werden sofort beantwortet.',
      ],
      quizCorrectIndex: 0,
      quizExplanationDe: 'Stark! Singular „Die E-Mail“ -> „wird“ + Partizip II „beantwortet“.',
      quizExplanationAr: 'ممتاز! الفاعل مفرد (Die E-Mail) لذلك نستخدم «wird» مع التصريف الثالث «beantwortet».',
      published: true,
    },
  },
];

function lessonToForm(lesson: VideoStudioLesson): VideoBuilderFormInput {
  const sentences: VideoBuilderSentenceInput[] = lesson.examples.sentences.map((s) => ({
    fullDe: s.fullDe,
    highlightDe: s.highlightDe,
    noteDe: s.noteDe ?? '',
    ar: s.ar,
  }));
  while (sentences.length < 4) {
    sentences.push({ fullDe: '', highlightDe: '', noteDe: '', ar: '' });
  }
  const points = [...lesson.grammar.rulePointsDe];
  while (points.length < 3) points.push('');
  const options: [string, string, string] = [
    lesson.quiz.options[0] ?? '',
    lesson.quiz.options[1] ?? '',
    lesson.quiz.options[2] ?? '',
  ];

  return {
    id: lesson.id,
    level: lesson.level,
    titleDe: lesson.titleDe,
    titleAr: lesson.titleAr,
    subtitleDe: lesson.subtitleDe,
    subtitleAr: lesson.subtitleAr,
    introSentenceDe: lesson.intro.narrationDe[lesson.intro.narrationDe.length - 1] ?? lesson.intro.taglineDe,
    introExplanationAr: lesson.intro.explanationAr,
    grammarHeadingDe: lesson.grammar.headingDe,
    grammarFormulaDe: lesson.grammar.formulaDe,
    grammarPointsDe: points.slice(0, 3),
    grammarExplanationAr: lesson.grammar.explanationAr,
    sentences: sentences.slice(0, 4),
    examplesExplanationAr: lesson.examples.explanationAr,
    examBadgeDe: lesson.examTip.examBadgeDe,
    examTipTitleDe: lesson.examTip.tipTitleDe,
    examTipBodyDe: lesson.examTip.tipBodyDe,
    examMistakeDe: lesson.examTip.mistakeDe,
    examCorrectDe: lesson.examTip.correctDe,
    examExplanationAr: lesson.examTip.explanationAr,
    quizQuestionDe: lesson.quiz.questionDe,
    quizQuestionAr: lesson.quiz.questionAr,
    quizOptions: options,
    quizCorrectIndex: lesson.quiz.correctIndex,
    quizExplanationDe: lesson.quiz.explanationDe,
    quizExplanationAr: lesson.quiz.explanationAr,
    sceneAudio: lesson.sceneAudio ? { ...lesson.sceneAudio } : {},
    published: lesson.published,
  };
}

export function AdminVideoStudioPanel(_props: AdminVideoStudioPanelProps) {
  const [form, setForm] = useState<VideoBuilderFormInput>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [loadingList, setLoadingList] = useState(true);
  const [savedLessons, setSavedLessons] = useState<VideoStudioLesson[]>([]);
  const [previewLesson, setPreviewLesson] = useState<VideoStudioLesson | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadSavedLessons = async () => {
    setLoadingList(true);
    try {
      const list = await listAllVideoStudioLessonsAdmin();
      setSavedLessons(list);
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    void loadSavedLessons();
  }, []);

  const updateSentence = (idx: number, patch: Partial<VideoBuilderSentenceInput>) => {
    setForm((prev) => ({
      ...prev,
      sentences: prev.sentences.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  };

  const updateRulePoint = (idx: number, value: string) => {
    setForm((prev) => ({
      ...prev,
      grammarPointsDe: prev.grammarPointsDe.map((p, i) => (i === idx ? value : p)),
    }));
  };

  const updateQuizOption = (idx: 0 | 1 | 2, value: string) => {
    setForm((prev) => {
      const next: [string, string, string] = [...prev.quizOptions] as [string, string, string];
      next[idx] = value;
      return { ...prev, quizOptions: next };
    });
  };

  const updateSceneAudio = (sceneType: VideoSceneType, dataUrl: string | undefined) => {
    setForm((prev) => {
      const nextAudio = { ...(prev.sceneAudio ?? {}) };
      if (dataUrl) {
        nextAudio[sceneType] = dataUrl;
      } else {
        delete nextAudio[sceneType];
      }
      return { ...prev, sceneAudio: nextAudio };
    });
  };

  const handleApplyTemplate = (templateForm: VideoBuilderFormInput) => {
    setEditingId(null);
    setForm({ ...templateForm, id: undefined });
    setError(null);
    setFeedback('Vorlage geladen! Du kannst jeden Satz anpassen und direkt speichern.');
  };

  const handleResetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
    setFeedback(null);
  };

  const handlePreviewDraft = () => {
    if (form.titleDe.trim().length < 2) {
      setError('Bitte gib mindestens einen deutschen Titel ein, um die Live-Vorschau zu starten.');
      return;
    }
    setError(null);
    const draft = buildCustomVideoLessonFromForm({
      ...form,
      id: editingId ?? form.id,
    });
    setPreviewLesson(draft);
  };

  const handleSaveLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.titleDe.trim().length < 2) {
      setError('Bitte gib einen Titel auf Deutsch für die Video-Lektion ein.');
      return;
    }
    const validSentences = form.sentences.filter((s) => s.fullDe.trim().length >= 2);
    if (validSentences.length === 0) {
      setError('Bitte trage mindestens einen deutschen Beispielsatz in Szene 3 ein.');
      return;
    }

    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      const isNew = !editingId;
      const built = buildCustomVideoLessonFromForm({
        ...form,
        id: editingId ?? undefined,
      });
      const { lesson: saved, savedToCloud } = await saveVideoStudioLessonToFirestore(built, isNew);
      setSavedLessons((prev) => [saved, ...prev.filter((item) => item.id !== saved.id)]);
      setPreviewLesson(saved);
      setEditingId(null);
      setForm(EMPTY_FORM);
      setFeedback(
        savedToCloud
          ? `Video-Lektion „${saved.titleDe}“ (${saved.level}) wurde in Firestore gespeichert und ist ab sofort für alle Schüler im Video-Lernstudio abspielbar!`
          : `Video-Lektion „${saved.titleDe}“ (${saved.level}) wurde lokal gespeichert und ist sofort im Video-Lernstudio abspielbar.`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Die Video-Lektion konnte nicht gespeichert werden.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEditLesson = async (lesson: VideoStudioLesson) => {
    setEditingId(lesson.id);
    const baseForm = lessonToForm(lesson);
    const localAudio = await loadLessonSceneAudioMap(lesson.id).catch(() => ({}));
    setForm({
      ...baseForm,
      sceneAudio: { ...(baseForm.sceneAudio ?? {}), ...localAudio },
    });
    setError(null);
    setFeedback(`Du bearbeitest jetzt „${lesson.titleDe}“.`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTogglePublished = async (lesson: VideoStudioLesson) => {
    setError(null);
    setFeedback(null);
    const nextState = !lesson.published;
    await toggleVideoStudioLessonPublished(lesson.id, nextState);
    setSavedLessons((prev) =>
      prev.map((item) => (item.id === lesson.id ? { ...item, published: nextState } : item))
    );
    if (previewLesson?.id === lesson.id) {
      setPreviewLesson({ ...previewLesson, published: nextState });
    }
    setFeedback(
      nextState
        ? `„${lesson.titleDe}“ ist jetzt für alle Schüler sichtbar.`
        : `„${lesson.titleDe}“ wurde als Entwurf verborgen.`
    );
  };

  const handleDelete = async (lesson: VideoStudioLesson) => {
    setError(null);
    setFeedback(null);
    await deleteVideoStudioLessonFromFirestore(lesson.id);
    setSavedLessons((prev) => prev.filter((item) => item.id !== lesson.id));
    if (previewLesson?.id === lesson.id) {
      setPreviewLesson(null);
    }
    if (editingId === lesson.id) {
      setEditingId(null);
      setForm(EMPTY_FORM);
    }
    setFeedback(`Video-Lektion „${lesson.titleDe}“ wurde gelöscht.`);
  };

  return (
    <div className="space-y-6" data-testid="admin-video-studio-panel">
      {/* Local Video-Builder Form Card (Zero External Server Dependency!) */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="bg-gradient-to-r from-[#0B1426] via-[#1E2B58] to-[#312E81] px-6 py-5 text-white">
          <div className="inline-flex items-center gap-2 rounded-lg bg-violet-400/20 border border-violet-300/40 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-violet-100">
            <Film className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
            <span>Video-Lernstudio Builder · 100 % Browser &amp; Firestore</span>
          </div>
          <h2 className="mt-2 font-display text-xl font-extrabold text-white">
            {editingId
              ? 'Video-Lektion bearbeiten'
              : '🎬 Neue Video-Lektion erstellen (A1–C2)'}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-200">
            Erstelle komplette, animierte 5-Szenen-Video-Lektionen mit deutscher Sprachausgabe (
            <code className="font-mono">de-DE</code>) und getrennter arabischer Erklärung – komplett
            ohne externen Medien-Server, sofort abspielbar auf gogermany.club!
          </p>
        </div>

        <form onSubmit={handleSaveLesson} className="p-6 space-y-6">
          {/* 1-Click Local Templates */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-100 bg-indigo-50/60 px-4 py-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-extrabold text-indigo-950 mr-1">
                Schnell-Vorlagen (1 Klick):
              </span>
              {QUICK_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.label}
                  type="button"
                  data-testid={`admin-video-template-${tpl.form.level}`}
                  onClick={() => handleApplyTemplate(tpl.form)}
                  className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-xs font-bold text-indigo-900 hover:border-indigo-500 hover:bg-indigo-100 transition cursor-pointer"
                >
                  + {tpl.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleResetForm}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Leeren</span>
            </button>
          </div>

          {/* Grunddaten */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-5">
              <label
                htmlFor="admin-video-title-de"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Titel (Deutsch) *
              </label>
              <input
                id="admin-video-title-de"
                data-testid="admin-video-title-de"
                type="text"
                required
                maxLength={140}
                value={form.titleDe}
                onChange={(e) => setForm((p) => ({ ...p, titleDe: e.target.value }))}
                placeholder="z. B. Dativ und Akkusativ einfach erklärt"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-900 focus:border-[#0B1426] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="md:col-span-5">
              <label
                htmlFor="admin-video-title-ar"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Titel (Arabisch · العنوان بالعربية)
              </label>
              <input
                id="admin-video-title-ar"
                data-testid="admin-video-title-ar"
                type="text"
                dir="rtl"
                lang="ar"
                maxLength={160}
                value={form.titleAr}
                onChange={(e) => setForm((p) => ({ ...p, titleAr: e.target.value }))}
                placeholder="مثال: شرح مبسط لحالتي الجر والنصب"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-900 focus:border-[#0B1426] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="admin-video-level"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Niveau *
              </label>
              <select
                id="admin-video-level"
                data-testid="admin-video-level-select"
                value={form.level}
                onChange={(e) =>
                  setForm((p) => ({ ...p, level: e.target.value as VideoLessonLevel }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus:border-[#0B1426] focus:bg-white focus:outline-none"
              >
                {VALID_VIDEO_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Szene 1 & 2 Grid */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Szene 1: Intro */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B1426]">
                Szene 1 · Intro (Begrüßung)
              </p>
              <input
                type="text"
                value={form.introSentenceDe}
                onChange={(e) => setForm((p) => ({ ...p, introSentenceDe: e.target.value }))}
                placeholder="Deutscher Begrüßungssatz (wird vorgelesen)"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
              <textarea
                rows={2}
                dir="rtl"
                lang="ar"
                value={form.introExplanationAr}
                onChange={(e) => setForm((p) => ({ ...p, introExplanationAr: e.target.value }))}
                placeholder="المقدمة والشرح بالعربية (تظهر أسفل اللوحة الألمانية)"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
              <SceneAudioControl
                sceneType="intro"
                sceneLabel="Szene 1 (Intro)"
                audioDataUrl={form.sceneAudio?.intro}
                onChange={(val) => updateSceneAudio('intro', val)}
              />
            </div>

            {/* Szene 2: Grammatik-Regel */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B1426]">
                Szene 2 · Grammatik-Regel
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={form.grammarHeadingDe}
                  onChange={(e) => setForm((p) => ({ ...p, grammarHeadingDe: e.target.value }))}
                  placeholder="Regel-Überschrift (DE)"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                />
                <input
                  type="text"
                  value={form.grammarFormulaDe}
                  onChange={(e) => setForm((p) => ({ ...p, grammarFormulaDe: e.target.value }))}
                  placeholder="Formel (z. B. Subjekt + Verb + ...)"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono text-slate-900"
                />
              </div>
              {form.grammarPointsDe.map((pt, idx) => (
                <input
                  key={idx}
                  type="text"
                  value={pt}
                  onChange={(e) => updateRulePoint(idx, e.target.value)}
                  placeholder={`Merkpunkt ${idx + 1} (DE)`}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                />
              ))}
              <textarea
                rows={2}
                dir="rtl"
                lang="ar"
                value={form.grammarExplanationAr}
                onChange={(e) => setForm((p) => ({ ...p, grammarExplanationAr: e.target.value }))}
                placeholder="شرح القاعدة بالعربية..."
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
              />
              <SceneAudioControl
                sceneType="grammar"
                sceneLabel="Szene 2 (Regel)"
                audioDataUrl={form.sceneAudio?.grammar}
                onChange={(val) => updateSceneAudio('grammar', val)}
              />
            </div>
          </div>

          {/* Szene 3: 3-4 Beispielsätze */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B1426]">
                Szene 3 · Beispielsätze (3–4 Sätze mit deutscher Sprachausgabe &amp; arabischer Übersetzung)
              </p>
              <span className="text-[11px] text-slate-500">
                Das „Markierte Wort“ wird im Video farblich hervorgehoben
              </span>
            </div>

            <div className="space-y-2.5">
              {form.sentences.map((sent, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-2 rounded-lg border border-slate-200 bg-white p-2.5 md:grid-cols-12"
                >
                  <div className="md:col-span-5">
                    <input
                      type="text"
                      data-testid={`admin-video-sentence-de-${idx}`}
                      value={sent.fullDe}
                      onChange={(e) => updateSentence(idx, { fullDe: e.target.value })}
                      placeholder={`Beispielsatz ${idx + 1} auf Deutsch${idx === 0 ? ' *' : ''}`}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <input
                      type="text"
                      value={sent.highlightDe}
                      onChange={(e) => updateSentence(idx, { highlightDe: e.target.value })}
                      placeholder="Farblich markieren (z. B. dem Lehrer)"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-4">
                    <input
                      type="text"
                      dir="rtl"
                      lang="ar"
                      value={sent.ar}
                      onChange={(e) => updateSentence(idx, { ar: e.target.value })}
                      placeholder={`الترجمة العربية للجملة ${idx + 1}`}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>

            <input
              type="text"
              dir="rtl"
              lang="ar"
              value={form.examplesExplanationAr}
              onChange={(e) => setForm((p) => ({ ...p, examplesExplanationAr: e.target.value }))}
              placeholder="ملاحظة عربية عامة حول الأمثلة (اختياري)..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
            />
            <SceneAudioControl
              sceneType="examples"
              sceneLabel="Szene 3 (Beispiele)"
              audioDataUrl={form.sceneAudio?.examples}
              onChange={(val) => updateSceneAudio('examples', val)}
            />
          </div>

          {/* Szene 4 & 5 Grid */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Szene 4: Prüfungs-Tipp */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B1426]">
                Szene 4 · Prüfungs-Tipp (Goethe / telc / ÖSD)
              </p>
              <input
                type="text"
                value={form.examTipTitleDe}
                onChange={(e) => setForm((p) => ({ ...p, examTipTitleDe: e.target.value }))}
                placeholder="Titel des Prüfungs-Tipps (DE)"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
              />
              <textarea
                rows={2}
                value={form.examTipBodyDe}
                onChange={(e) => setForm((p) => ({ ...p, examTipBodyDe: e.target.value }))}
                placeholder="Erklärung / Strategie für die Prüfung (DE)"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
              />
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={form.examMistakeDe}
                  onChange={(e) => setForm((p) => ({ ...p, examMistakeDe: e.target.value }))}
                  placeholder="Falsch: ..."
                  className="w-full rounded-lg border border-rose-200 bg-rose-50/50 px-3 py-1.5 text-xs text-slate-900"
                />
                <input
                  type="text"
                  value={form.examCorrectDe}
                  onChange={(e) => setForm((p) => ({ ...p, examCorrectDe: e.target.value }))}
                  placeholder="Richtig: ..."
                  className="w-full rounded-lg border border-emerald-200 bg-emerald-50/50 px-3 py-1.5 text-xs text-slate-900"
                />
              </div>
              <textarea
                rows={2}
                dir="rtl"
                lang="ar"
                value={form.examExplanationAr}
                onChange={(e) => setForm((p) => ({ ...p, examExplanationAr: e.target.value }))}
                placeholder="نصيحة الامتحان بالعربية..."
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
              />
              <SceneAudioControl
                sceneType="exam-tip"
                sceneLabel="Szene 4 (Prüfungs-Tipp)"
                audioDataUrl={form.sceneAudio?.['exam-tip']}
                onChange={(val) => updateSceneAudio('exam-tip', val)}
              />
            </div>

            {/* Szene 5: Abschluss-Quiz */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B1426]">
                Szene 5 · Interaktives Abschluss-Quiz
              </p>
              <input
                type="text"
                value={form.quizQuestionDe}
                onChange={(e) => setForm((p) => ({ ...p, quizQuestionDe: e.target.value }))}
                placeholder="Quizfrage auf Deutsch"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
              />
              <input
                type="text"
                dir="rtl"
                lang="ar"
                value={form.quizQuestionAr}
                onChange={(e) => setForm((p) => ({ ...p, quizQuestionAr: e.target.value }))}
                placeholder="سؤال الاختبار بالعربية"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
              />
              {([0, 1, 2] as const).map((idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="quiz-correct"
                    checked={form.quizCorrectIndex === idx}
                    onChange={() => setForm((p) => ({ ...p, quizCorrectIndex: idx }))}
                    aria-label={`Option ${String.fromCharCode(65 + idx)} als richtig markieren`}
                  />
                  <input
                    type="text"
                    value={form.quizOptions[idx]}
                    onChange={(e) => updateQuizOption(idx, e.target.value)}
                    placeholder={`Antwort ${String.fromCharCode(65 + idx)} (DE)`}
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                  />
                </div>
              ))}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={form.quizExplanationDe}
                  onChange={(e) => setForm((p) => ({ ...p, quizExplanationDe: e.target.value }))}
                  placeholder="Lösungserklärung (DE)"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                />
                <input
                  type="text"
                  dir="rtl"
                  lang="ar"
                  value={form.quizExplanationAr}
                  onChange={(e) => setForm((p) => ({ ...p, quizExplanationAr: e.target.value }))}
                  placeholder="توضيح الإجابة بالعربية"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                />
              </div>
              <SceneAudioControl
                sceneType="quiz"
                sceneLabel="Szene 5 (Quiz)"
                audioDataUrl={form.sceneAudio?.quiz}
                onChange={(val) => updateSceneAudio('quiz', val)}
              />
            </div>
          </div>

          {/* Form Submit Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              data-testid="admin-video-live-preview-btn"
              onClick={handlePreviewDraft}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-extrabold text-[#0B1426] hover:bg-slate-50 transition cursor-pointer"
            >
              <Play className="h-4 w-4 text-violet-600" aria-hidden="true" />
              <span>Live im Player testen</span>
            </button>

            <button
              type="submit"
              data-testid="admin-video-save-btn"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:from-violet-500 hover:via-indigo-500 hover:to-blue-500 disabled:opacity-50 transition cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Wird gespeichert...</span>
                </>
              ) : editingId ? (
                <>
                  <Save className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  <span>Änderungen speichern</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  <span>Video-Lektion speichern &amp; veröffentlichen</span>
                </>
              )}
            </button>
          </div>

          {feedback && (
            <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
              <span>{feedback}</span>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800">
              {error}
            </div>
          )}
        </form>
      </section>

      {/* Live Preview Stage */}
      {previewLesson && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-extrabold text-[#0B1426]">
              Live-Vorschau im Video-Player: {previewLesson.titleDe} ({previewLesson.level})
            </h3>
            <button
              type="button"
              onClick={() => setPreviewLesson(null)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Vorschau schließen
            </button>
          </div>
          <VideoStudioPlayerView previewLesson={previewLesson} />
        </section>
      )}

      {/* Saved Custom Video Lessons List */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div>
          <h3 className="font-display text-base font-extrabold text-[#0B1426]">
            Eigene gespeicherte Video-Lektionen ({savedLessons.length})
          </h3>
          <p className="text-xs text-slate-500">
            Alle veröffentlichten Videos erscheinen sofort im Video-Lernstudio für deine Schüler.
          </p>
        </div>

        {loadingList ? (
          <div className="flex items-center gap-2 py-4 text-xs text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Video-Bibliothek wird geladen...</span>
          </div>
        ) : savedLessons.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center space-y-1.5">
            <Film className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
            <p className="text-sm font-bold text-slate-700">
              Noch keine eigenen Video-Lektionen angelegt
            </p>
            <p className="text-xs text-slate-500">
              Wähle oben eine 1-Klick-Vorlage oder fülle die 5 Szenen direkt aus und klicke auf Speichern.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {savedLessons.map((lesson) => (
              <div
                key={lesson.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#0B1426] px-2 py-0.5 text-[11px] font-extrabold text-[#FBBF24]">
                      {lesson.level}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                        lesson.published
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {lesson.published ? 'Veröffentlicht' : 'Verborgen'}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{lesson.titleDe}</p>
                  <p dir="rtl" lang="ar" className="text-xs text-slate-600">
                    {lesson.titleAr}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPreviewLesson(lesson)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#162647] cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                    <span>Abspielen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleEditLesson(lesson)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Bearbeiten</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleTogglePublished(lesson)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    {lesson.published ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Verbergen</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Veröffentlichen</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(lesson)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Löschen</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* All 8 Built-in Offline Starter Videos Reference */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
        <h3 className="font-display text-sm font-extrabold text-[#0B1426]">
          {STARTER_VIDEO_LESSONS.length} integrierte Starter-Video-Lektionen (100 % offline &amp; sofort abspielbar)
        </h3>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {STARTER_VIDEO_LESSONS.map((lesson) => (
            <div
              key={lesson.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <span className="inline-block rounded bg-[#0B1426] px-1.5 py-0.5 text-[10px] font-extrabold text-[#FBBF24]">
                  {lesson.level}
                </span>
                <p className="mt-1 text-xs font-bold text-slate-900 truncate">{lesson.titleDe}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewLesson(lesson)}
                className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <Play className="h-3 w-3 text-violet-600" aria-hidden="true" />
                <span>Testen</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
