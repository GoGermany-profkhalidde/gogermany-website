import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  FileJson,
  Headphones,
  Image as ImageIcon,
  PenTool,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import { AdminJsonThemeSetModal } from '../examTraining/AdminJsonThemeSetModal';
import { auth } from '../../firebase';
import {
  EXAM_CENTER_LEVELS,
  getFormatsForLevel,
  PROVIDER_META,
} from '../../data/examCenter/formatsCatalog';
import { BUILT_IN_EXAMS } from '../../data/examCenter/examsLibrary';
import type {
  ExamCenterAttemptRecord,
  ExamCenterLevel,
  ExamCenterModelExam,
  ExamCenterProvider,
  ExamCenterQuestion,
  ExamCenterSection,
} from '../../types/examCenter';
import {
  deleteCustomAdminExam,
  fetchAllAttemptsForAdmin,
  fetchCustomAdminExams,
  saveCustomAdminExam,
  uploadAdminExamMedia,
} from '../../utils/examCenterStorage';

interface AdminExamCenterPanelProps {
  legacyToken?: string | null;
  adminEmail: string;
}

interface DraftQuestionForm {
  id: string;
  number: number;
  prompt: string;
  optionA: string;
  optionB: string;
  optionC: string;
  correctKey: 'a' | 'b' | 'c';
  points: number;
  evidenceQuote: string;
  whyCorrectDe: string;
  whyCorrectAr: string;
  grammarRuleDe: string;
  grammarRuleAr: string;
  typicalMistakeDe: string;
  typicalMistakeAr: string;
  studyTipDe: string;
  studyTipAr: string;
}

function createBlankQuestion(index: number): DraftQuestionForm {
  return {
    id: `q_${Date.now()}_${index}`,
    number: index + 1,
    prompt: '',
    optionA: '',
    optionB: '',
    optionC: '',
    correctKey: 'a',
    points: 5,
    evidenceQuote: '',
    whyCorrectDe: '',
    whyCorrectAr: '',
    grammarRuleDe: '',
    grammarRuleAr: '',
    typicalMistakeDe: '',
    typicalMistakeAr: '',
    studyTipDe: '',
    studyTipAr: '',
  };
}

function extractDraftQuestionsFromSection(section?: ExamCenterSection): DraftQuestionForm[] {
  if (!section || !section.questions || section.questions.length === 0) {
    return [createBlankQuestion(0)];
  }
  return section.questions.map((q, idx) => {
    const optA = q.options.find((o) => o.key === 'a')?.label ?? q.options[0]?.label ?? '';
    const optB = q.options.find((o) => o.key === 'b')?.label ?? q.options[1]?.label ?? '';
    const optC = q.options.find((o) => o.key === 'c')?.label ?? q.options[2]?.label ?? '';
    const ck = q.correctKey === 'b' || q.correctKey === 'c' ? q.correctKey : 'a';
    return {
      id: q.id,
      number: q.number || idx + 1,
      prompt: q.prompt,
      optionA: optA,
      optionB: optB,
      optionC: optC,
      correctKey: ck,
      points: q.points || 5,
      evidenceQuote: q.explanation.evidenceQuote || '',
      whyCorrectDe: q.explanation.reasonCorrectDe || '',
      whyCorrectAr: q.explanation.reasonCorrectAr || '',
      grammarRuleDe: q.explanation.grammarRuleDe || '',
      grammarRuleAr: q.explanation.grammarRuleAr || '',
      typicalMistakeDe: q.explanation.typicalMistakeDe || '',
      typicalMistakeAr: q.explanation.typicalMistakeAr || '',
      studyTipDe: q.explanation.studyTipDe || '',
      studyTipAr: q.explanation.studyTipAr || '',
    };
  });
}

function draftToExamQuestion(
  draft: DraftQuestionForm,
  index: number,
  passageId: string
): ExamCenterQuestion {
  const options = [
    { key: 'a', label: draft.optionA.trim() || 'Option A' },
    { key: 'b', label: draft.optionB.trim() || 'Option B' },
  ];
  if (draft.optionC.trim()) {
    options.push({ key: 'c', label: draft.optionC.trim() });
  }
  const safeCorrectKey =
    draft.correctKey === 'c' && !draft.optionC.trim() ? 'a' : draft.correctKey;

  return {
    id: draft.id || `q_${index + 1}`,
    number: index + 1,
    passageId,
    type: 'multiple-choice',
    prompt: draft.prompt.trim(),
    options,
    correctKey: safeCorrectKey,
    points: Math.max(1, Number(draft.points) || 5),
    explanation: {
      reasonCorrectDe:
        draft.whyCorrectDe.trim() ||
        'Die korrekte Lösung ergibt sich direkt aus der angegebenen Textstelle.',
      reasonCorrectAr:
        draft.whyCorrectAr.trim() ||
        'تتضح الإجابة الصحيحة مباشرةً من الدليل النصي المحدد في الفقرة.',
      whyOthersWrongDe:
        'Die anderen Antwortmöglichkeiten widersprechen dem Text oder enthalten Details, die dort nicht genannt werden.',
      whyOthersWrongAr:
        'الخيارات الأخرى تتعارض مع مضمون النص أو تحتوي على تفاصيل غير مذكورة فيه.',
      evidenceQuote: draft.evidenceQuote.trim(),
      difficultWords: [],
      grammarRuleDe:
        draft.grammarRuleDe.trim() ||
        'Achten Sie auf Schlüsselwörter, Synonyme und Verneinungen im Text.',
      grammarRuleAr:
        draft.grammarRuleAr.trim() ||
        'انتبه إلى الكلمات المفتاحية والمرادفات وأدوات النفي في النص.',
      typicalMistakeDe:
        draft.typicalMistakeDe.trim() ||
        'Viele Prüflinge wählen eine Antwort nur wegen eines einzelnen bekannten Wortes.',
      typicalMistakeAr:
        draft.typicalMistakeAr.trim() ||
        'يختار الكثير من الممتحَنين إجابةً بسبب وجود كلمة متشابهة دون التحقق من المعنى الكامل.',
      studyTipDe:
        draft.studyTipDe.trim() ||
        'Markieren Sie die genaue Textstelle vor dem Ankreuzen.',
      studyTipAr:
        draft.studyTipAr.trim() || 'ظلّل الدليل النصي الدقيق في النص قبل اختيار الإجابة.',
    },
  };
}

export const AdminExamCenterPanel: React.FC<AdminExamCenterPanelProps> = ({
  legacyToken,
  adminEmail,
}) => {
  const [subTab, setSubTab] = useState<'exams' | 'stats'>('exams');
  const [customExams, setCustomExams] = useState<ExamCenterModelExam[]>([]);
  const [attempts, setAttempts] = useState<ExamCenterAttemptRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState<'image' | 'audio' | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Editor state
  const [editorOpen, setEditorOpen] = useState(false);
  const [jsonThemeModalOpen, setJsonThemeModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [level, setLevel] = useState<ExamCenterLevel>('B1');
  const [provider, setProvider] = useState<ExamCenterProvider>('goethe');
  const [formatId, setFormatId] = useState<string>('goethe-b1');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [theme, setTheme] = useState('Alltag & Beruf');
  const [category, setCategory] = useState('Modelltest');
  const [difficulty, setDifficulty] = useState<'Einstieg' | 'Standard' | 'Anspruchsvoll'>('Standard');
  const [estimatedMinutes, setEstimatedMinutes] = useState(60);
  const [published, setPublished] = useState(true);

  // Reading section draft
  const [readingTitle, setReadingTitle] = useState('Teil 1 · Lesetext');
  const [readingInstructions, setReadingInstructions] = useState(
    'Lesen Sie den folgenden Text und wählen Sie bei jeder Aufgabe die richtige Lösung.'
  );
  const [readingText, setReadingText] = useState('');
  const [readingImageUrl, setReadingImageUrl] = useState('');
  const [readingQuestions, setReadingQuestions] = useState<DraftQuestionForm[]>([
    createBlankQuestion(0),
  ]);

  // Listening section draft (optional)
  const [includeListening, setIncludeListening] = useState(false);
  const [listeningTitle, setListeningTitle] = useState('Hörverstehen · Teil 1');
  const [listeningAudioUrl, setListeningAudioUrl] = useState('');
  const [listeningMaxReplays, setListeningMaxReplays] = useState(2);
  const [listeningTranscript, setListeningTranscript] = useState('');
  const [listeningQuestions, setListeningQuestions] = useState<DraftQuestionForm[]>([
    createBlankQuestion(0),
  ]);

  // Writing section draft (optional)
  const [includeWriting, setIncludeWriting] = useState(false);
  const [writingTitle, setWritingTitle] = useState('Schriftlicher Ausdruck');
  const [writingSituation, setWritingSituation] = useState('');
  const [writingInstructions, setWritingInstructions] = useState('');
  const [writingMinWords, setWritingMinWords] = useState(120);
  const [writingModelSolution, setWritingModelSolution] = useState('');

  // Stats filters
  const [statsLevelFilter, setStatsLevelFilter] = useState<ExamCenterLevel | 'all'>('all');
  const [statsProviderFilter, setStatsProviderFilter] = useState<ExamCenterProvider | 'all'>('all');

  const imageFileInputRef = useRef<HTMLInputElement | null>(null);
  const audioFileInputRef = useRef<HTMLInputElement | null>(null);

  const availableFormats = useMemo(() => {
    return getFormatsForLevel(level).filter((f) => f.provider === provider);
  }, [level, provider]);

  useEffect(() => {
    if (availableFormats.length > 0 && !availableFormats.some((f) => f.id === formatId)) {
      setFormatId(availableFormats[0].id);
    }
  }, [availableFormats, formatId]);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [examsList, attemptsList] = await Promise.all([
        fetchCustomAdminExams(true),
        fetchAllAttemptsForAdmin(),
      ]);
      setCustomExams(examsList);
      setAttempts(attemptsList);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Daten des Prüfungszentrums konnten nicht geladen werden.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const resetFormForNew = () => {
    setEditingId(null);
    setLevel('B1');
    setProvider('goethe');
    setFormatId('goethe-b1');
    setTitle('');
    setSubtitle('Original-Übungssatz von Prof. Khalid');
    setTheme('Alltag & Gesellschaft');
    setCategory('Modelltest');
    setDifficulty('Standard');
    setEstimatedMinutes(60);
    setPublished(true);
    setReadingTitle('Teil 1 · Lesetext');
    setReadingInstructions(
      'Lesen Sie den folgenden Text aufmerksam durch und wählen Sie bei jeder Aufgabe die passende Antwort.'
    );
    setReadingText('');
    setReadingImageUrl('');
    setReadingQuestions([createBlankQuestion(0)]);
    setIncludeListening(false);
    setListeningTitle('Hörverstehen · Teil 1');
    setListeningAudioUrl('');
    setListeningMaxReplays(2);
    setListeningTranscript('');
    setListeningQuestions([createBlankQuestion(0)]);
    setIncludeWriting(false);
    setWritingTitle('Schriftlicher Ausdruck');
    setWritingSituation('');
    setWritingInstructions('');
    setWritingMinWords(120);
    setWritingModelSolution('');
    setNotice(null);
    setError(null);
    setEditorOpen(true);
  };

  const openEditExam = (exam: ExamCenterModelExam) => {
    setEditingId(exam.id);
    setLevel(exam.level);
    setProvider(exam.provider);
    setFormatId(exam.formatId);
    setTitle(exam.title);
    setSubtitle(exam.subtitle || '');
    setTheme(exam.theme || 'Allgemein');
    setCategory(exam.category || 'Modelltest');
    setDifficulty(exam.difficulty || 'Standard');
    setEstimatedMinutes(exam.estimatedMinutes || 60);
    setPublished(exam.published);

    const lesenSec = exam.sections.find((s) => s.skill === 'lesen');
    const firstPassage = lesenSec?.passages?.[0];
    setReadingTitle(firstPassage?.title || lesenSec?.title || 'Teil 1 · Lesetext');
    setReadingInstructions(
      firstPassage?.instructions ||
        lesenSec?.subtitle ||
        'Lesen Sie den Text und wählen Sie die richtige Antwort.'
    );
    setReadingText(firstPassage?.paragraphs?.join('\n\n') || '');
    setReadingImageUrl(firstPassage?.imageUrl || '');
    setReadingQuestions(extractDraftQuestionsFromSection(lesenSec));

    const hoerenSec = exam.sections.find((s) => s.skill === 'hoeren');
    if (hoerenSec && hoerenSec.passages && hoerenSec.passages.length > 0) {
      const lp = hoerenSec.passages[0];
      setIncludeListening(true);
      setListeningTitle(lp.title || 'Hörverstehen · Teil 1');
      setListeningAudioUrl(lp.audioUrl || '');
      setListeningMaxReplays(lp.maxReplaysInExam || 2);
      setListeningTranscript(
        (lp.transcript || []).map((entry) => `${entry.speaker}: ${entry.line}`).join('\n')
      );
      setListeningQuestions(extractDraftQuestionsFromSection(hoerenSec));
    } else {
      setIncludeListening(false);
      setListeningAudioUrl('');
      setListeningTranscript('');
      setListeningQuestions([createBlankQuestion(0)]);
    }

    const schreibenSec = exam.sections.find((s) => s.skill === 'schreiben');
    const firstWriting = schreibenSec?.writingTasks?.[0];
    if (firstWriting) {
      setIncludeWriting(true);
      setWritingTitle(firstWriting.title || 'Schriftlicher Ausdruck');
      setWritingSituation(firstWriting.situation || '');
      setWritingInstructions(firstWriting.instructions || '');
      setWritingMinWords(firstWriting.minWords || 120);
      setWritingModelSolution(firstWriting.modelSolution || '');
    } else {
      setIncludeWriting(false);
      setWritingSituation('');
      setWritingInstructions('');
      setWritingModelSolution('');
    }

    setNotice(null);
    setError(null);
    setEditorOpen(true);
  };

  const resolveAdminBearerToken = async (): Promise<string> => {
    if (auth.currentUser) {
      try {
        return await auth.currentUser.getIdToken();
      } catch {
        // fall through
      }
    }
    if (legacyToken) return legacyToken;
    throw new Error('Bitte als Admin (Prof. Khalid) angemeldet sein, um Dateien hochzuladen.');
  };

  const handleUploadMedia = async (
    event: React.ChangeEvent<HTMLInputElement>,
    kind: 'image' | 'audio'
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setUploadingMedia(kind);
    setError(null);
    try {
      const bearer = await resolveAdminBearerToken();
      const uploaded = await uploadAdminExamMedia(file, bearer);
      if (kind === 'image') {
        setReadingImageUrl(uploaded.url);
        setNotice(`Bild erfolgreich hochgeladen (${Math.round(uploaded.sizeBytes / 1024)} KB).`);
      } else {
        setListeningAudioUrl(uploaded.url);
        setNotice(`Audiodatei erfolgreich hochgeladen (${Math.round(uploaded.sizeBytes / 1024)} KB).`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload fehlgeschlagen.');
    } finally {
      setUploadingMedia(null);
    }
  };

  const handleSaveExam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Bitte geben Sie einen Prüfungstitel ein.');
      return;
    }
    const validReadingQuestions = readingQuestions.filter((q) => q.prompt.trim().length > 0);
    if (!readingText.trim() && validReadingQuestions.length === 0 && !includeListening && !includeWriting) {
      setError('Bitte fügen Sie mindestens einen Lesetext mit Fragen, Hörverstehen oder eine Schreibaufgabe hinzu.');
      return;
    }

    setSaving(true);
    setError(null);
    setNotice(null);

    try {
      const examId =
        editingId ||
        `custom_${provider}_${level.toLowerCase()}_${Date.now().toString(36)}`;
      const sections: ExamCenterSection[] = [];

      if (readingText.trim() || validReadingQuestions.length > 0) {
        const passageId = `${examId}_p1`;
        const paragraphs = readingText
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean);
        const mappedQuestions = validReadingQuestions.map((q, idx) =>
          draftToExamQuestion(q, idx, passageId)
        );
        const maxPoints = mappedQuestions.reduce((acc, q) => acc + q.points, 0) || 20;
        sections.push({
          id: `${examId}_lesen`,
          skill: 'lesen',
          title: 'Lesen',
          subtitle: readingInstructions.trim() || 'Lesen Sie den Text und lösen Sie die Aufgaben.',
          durationMinutes: Math.max(10, Math.round(estimatedMinutes * 0.4)),
          maxPoints,
          passingPoints: Math.ceil(maxPoints * 0.6),
          passages: [
            {
              id: passageId,
              label: 'Teil 1 · Lesetext',
              genre: category.trim() || 'Sachtext',
              title: readingTitle.trim() || 'Lesetext',
              instructions: readingInstructions.trim(),
              paragraphs: paragraphs.length > 0 ? paragraphs : ['Kein Text angegeben.'],
              ...(readingImageUrl.trim() ? { imageUrl: readingImageUrl.trim() } : {}),
            },
          ],
          questions: mappedQuestions,
        });
      }

      if (includeListening) {
        const lpId = `${examId}_lp1`;
        const validListeningQ = listeningQuestions.filter((q) => q.prompt.trim().length > 0);
        const mappedListeningQ = validListeningQ.map((q, idx) =>
          draftToExamQuestion(q, idx, lpId)
        );
        const transcriptLines = listeningTranscript
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
          .map((line) => {
            const sep = line.indexOf(':');
            if (sep > 0 && sep < 30) {
              return {
                speaker: line.slice(0, sep).trim(),
                line: line.slice(sep + 1).trim(),
              };
            }
            return { speaker: 'Sprecher', line };
          });
        const hoerenMax = mappedListeningQ.reduce((acc, q) => acc + q.points, 0) || 15;
        sections.push({
          id: `${examId}_hoeren`,
          skill: 'hoeren',
          title: 'Hören',
          subtitle: 'Hören Sie den Hörtext und beantworten Sie die Fragen.',
          durationMinutes: Math.max(10, Math.round(estimatedMinutes * 0.3)),
          maxPoints: hoerenMax,
          passingPoints: Math.ceil(hoerenMax * 0.6),
          passages: [
            {
              id: lpId,
              label: 'Hörtext 1',
              genre: `${PROVIDER_META[provider].shortName} ${level} Hörbeitrag`,
              title: listeningTitle.trim() || 'Hörtext',
              instructions: 'Hören Sie den Hörtext aufmerksam an und wählen Sie die richtige Lösung.',
              paragraphs:
                transcriptLines.length > 0
                  ? transcriptLines.map((t) => `${t.speaker}: ${t.line}`)
                  : ['Bitte hören Sie die Audiodatei.'],
              maxReplaysInExam: Math.max(1, Math.min(3, listeningMaxReplays)),
              ...(listeningAudioUrl.trim() ? { audioUrl: listeningAudioUrl.trim() } : {}),
              transcript:
                transcriptLines.length > 0
                  ? transcriptLines
                  : [{ speaker: 'Ansage', line: 'Bitte hören Sie die Audiodatei.' }],
            },
          ],
          questions: mappedListeningQ,
        });
      }

      if (includeWriting && (writingSituation.trim() || writingInstructions.trim())) {
        const wDuration = Math.max(15, Math.round(estimatedMinutes * 0.3));
        sections.push({
          id: `${examId}_schreiben`,
          skill: 'schreiben',
          title: 'Schreiben',
          subtitle: writingInstructions.trim() || 'Verfassen Sie Ihren Text.',
          durationMinutes: wDuration,
          maxPoints: 20,
          passingPoints: 12,
          writingTasks: [
            {
              id: `${examId}_w1`,
              partLabel: 'Aufgabe 1',
              title: writingTitle.trim() || 'Schriftlicher Ausdruck',
              situation: writingSituation.trim() || 'Verfassen Sie einen strukturierten Text zum Thema.',
              instructions: writingInstructions.trim() || 'Gehen Sie auf alle Leitpunkte ein.',
              contentPoints: [
                'Alle inhaltlichen Punkte klar und logisch behandeln',
                'Passende Anrede, Struktur und Schlussformel verwenden',
                'Auf Grammatik, Satzbau und Wortschatz achten',
              ],
              minWords: Math.max(30, Number(writingMinWords) || 120),
              recommendedMinutes: wDuration,
              maxPoints: 20,
              register: level === 'A1' || level === 'A2' ? 'halbformell' : 'formell',
              modelSolution:
                writingModelSolution.trim() ||
                'Musterlösung wird vom Dozenten Prof. Khalid ergänzt.',
              criteriaNotesDe: [
                'Aufgabenbewältigung & Inhalt',
                'Kommunikative Gestaltung & Kohärenz',
                'Formale Richtigkeit (Grammatik & Orthografie)',
                'Wortschatz & Ausdruck',
              ],
              criteriaNotesAr: [
                'استيفاء جميع نقاط المهمة والمحتوى',
                'التنظيم والترابط النصي وأسلوب المخاطبة',
                'صحة القواعد والإملاء',
                'تنوع المفردات ودقة التعبير',
              ],
            },
          ],
        });
      }

      const examRecord: ExamCenterModelExam = {
        id: examId,
        formatId: availableFormats.some((f) => f.id === formatId)
          ? formatId
          : availableFormats[0]?.id || 'goethe-b1',
        provider,
        level,
        title: title.trim(),
        subtitle: subtitle.trim(),
        theme: theme.trim() || 'Allgemein',
        difficulty,
        category: category.trim() || 'Modelltest',
        estimatedMinutes: Math.max(5, Math.min(360, Number(estimatedMinutes) || 60)),
        published,
        isCustomAdminExam: true,
        createdBy: auth.currentUser?.uid || adminEmail,
        sections,
      };

      await saveCustomAdminExam(examRecord, !editingId);
      setNotice(
        editingId
          ? `Prüfung „${examRecord.title}“ wurde aktualisiert und in Firestore gespeichert.`
          : `Neue Prüfung „${examRecord.title}“ wurde erstellt und ${examRecord.published ? 'veröffentlicht' : 'als Entwurf gespeichert'}.`
      );
      setEditorOpen(false);
      setEditingId(null);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Prüfung konnte nicht gespeichert werden.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (exam: ExamCenterModelExam) => {
    setSaving(true);
    setError(null);
    try {
      const updated = { ...exam, published: !exam.published };
      await saveCustomAdminExam(updated, false);
      setNotice(
        updated.published
          ? `„${exam.title}“ ist jetzt für Schüler sichtbar (veröffentlicht).`
          : `„${exam.title}“ wurde deaktiviert (Entwurf).`
      );
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status konnte nicht geändert werden.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteExam = async (examId: string) => {
    setSaving(true);
    setError(null);
    try {
      await deleteCustomAdminExam(examId);
      setConfirmDeleteId(null);
      setNotice('Eigene Prüfung wurde dauerhaft gelöscht.');
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Löschen fehlgeschlagen.');
    } finally {
      setSaving(false);
    }
  };

  const updateQuestionField = (
    target: 'reading' | 'listening',
    idx: number,
    patch: Partial<DraftQuestionForm>
  ) => {
    const setter = target === 'reading' ? setReadingQuestions : setListeningQuestions;
    setter((prev) => prev.map((q, i) => (i === idx ? { ...q, ...patch } : q)));
  };

  const filteredAttempts = useMemo(() => {
    return attempts.filter((a) => {
      if (statsLevelFilter !== 'all' && a.level !== statsLevelFilter) return false;
      if (statsProviderFilter !== 'all' && a.provider !== statsProviderFilter) return false;
      return true;
    });
  }, [attempts, statsLevelFilter, statsProviderFilter]);

  const statsSummary = useMemo(() => {
    const total = filteredAttempts.length;
    const passed = filteredAttempts.filter((a) => a.passed).length;
    const avgPct =
      total > 0
        ? Math.round(filteredAttempts.reduce((acc, a) => acc + a.overallPercentage, 0) / total)
        : 0;
    return {
      total,
      passed,
      passRate: total > 0 ? Math.round((passed / total) * 100) : 0,
      avgPct,
    };
  }, [filteredAttempts]);

  return (
    <section
      aria-label="Prüfungszentrum A1–C2 Verwaltung"
      data-testid="admin-exam-center-panel"
      className="mt-6 space-y-6"
    >
      {/* Header & Sub-tab Bar */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#C81E1E]">
            Prof. Khalid · Prüfungszentrum A1–C2
          </p>
          <h2 className="mt-0.5 font-display text-xl font-bold text-[#111E36]">
            Goethe-Institut, telc &amp; ÖSD verwalten
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            {BUILT_IN_EXAMS.length} integrierte Modelltests (A1–C2) + {customExams.length} eigene
            Dozenten-Prüfungen in Firestore.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setSubTab('exams')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                subTab === 'exams'
                  ? 'bg-[#111E36] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Prüfungen ({customExams.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setSubTab('stats')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                subTab === 'stats'
                  ? 'bg-[#111E36] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Schüler-Ergebnisse ({attempts.length})</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => void loadData()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Neu laden</span>
          </button>

          {subTab === 'exams' && !editorOpen && (
            <>
              <button
                type="button"
                data-testid="admin-open-json-theme-btn"
                onClick={() => setJsonThemeModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#111E36] px-3.5 py-2 text-xs font-bold text-[#FBBF24] hover:bg-[#1B2E52] cursor-pointer"
              >
                <FileJson className="h-4 w-4" aria-hidden="true" />
                <span>Neues Themen-Set (JSON)</span>
              </button>
              <button
                type="button"
                data-testid="admin-create-exam-btn"
                onClick={resetFormForNew}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#DC2626]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Neue Prüfung erstellen</span>
              </button>
            </>
          )}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-[#C81E1E]"
        >
          {error}
        </div>
      )}
      {notice && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800"
        >
          {notice}
        </div>
      )}

      {/* SUB-TAB 1: EXAMS CRUD */}
      {subTab === 'exams' && (
        <>
          {editorOpen ? (
            <form
              onSubmit={(e) => void handleSaveExam(e)}
              className="space-y-6 rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#111E36]">
                    {editingId ? 'Prüfung bearbeiten' : 'Neue Prüfung erstellen (A1–C2)'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Ausschließlich Goethe-Institut, telc oder ÖSD · wird sicher in Firestore gespeichert.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Abbrechen</span>
                </button>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700">Sprachniveau *</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value as ExamCenterLevel)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                  >
                    {EXAM_CENTER_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">Prüfungsanbieter *</label>
                  <select
                    value={provider}
                    onChange={(e) => setProvider(e.target.value as ExamCenterProvider)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                  >
                    <option value="goethe">Goethe-Institut</option>
                    <option value="telc">telc</option>
                    <option value="oesd">ÖSD</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700">Offizielles Format *</label>
                  <select
                    value={formatId}
                    onChange={(e) => setFormatId(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                  >
                    {availableFormats.map((fmt) => (
                      <option key={fmt.id} value={fmt.id}>
                        {fmt.officialName} ({fmt.levels.join('–')})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700">Prüfungstitel *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="z. B. telc Deutsch B2 · Sondertraining Beruf & Pflege"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700">Untertitel / Hinweis</label>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="Kurze Beschreibung für Schüler"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">Thema</label>
                  <input
                    type="text"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">Kategorie</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">Schwierigkeit</label>
                  <select
                    value={difficulty}
                    onChange={(e) =>
                      setDifficulty(e.target.value as 'Einstieg' | 'Standard' | 'Anspruchsvoll')
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                  >
                    <option value="Einstieg">Einstieg</option>
                    <option value="Standard">Standard</option>
                    <option value="Anspruchsvoll">Anspruchsvoll</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">Dauer (Minuten)</label>
                  <input
                    type="number"
                    min={5}
                    max={360}
                    value={estimatedMinutes}
                    onChange={(e) => setEstimatedMinutes(Number(e.target.value) || 60)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#111E36]"
                />
                <span>Sofort im Prüfungszentrum veröffentlichen (für Schüler sichtbar)</span>
              </label>

              {/* SECTION A: READING */}
              <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="inline-flex items-center gap-2 text-sm font-bold text-[#111E36]">
                    <BookOpen className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                    <span>Lesen · Text, Bild &amp; Aufgaben</span>
                  </h4>
                  <div>
                    <input
                      ref={imageFileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={(e) => void handleUploadMedia(e, 'image')}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploadingMedia !== null}
                      onClick={() => imageFileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-60"
                    >
                      <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {uploadingMedia === 'image' ? 'Bild wird hochgeladen...' : 'Bild hochladen (optional)'}
                      </span>
                    </button>
                  </div>
                </div>

                {readingImageUrl && (
                  <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-2.5">
                    <img
                      src={readingImageUrl}
                      alt="Vorschau Lesetext"
                      className="h-16 w-24 rounded object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-mono text-slate-600">{readingImageUrl}</p>
                      <button
                        type="button"
                        onClick={() => setReadingImageUrl('')}
                        className="mt-1 text-xs font-bold text-[#C81E1E] hover:underline"
                      >
                        Bild entfernen
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">Überschrift Lesetext</label>
                    <input
                      type="text"
                      value={readingTitle}
                      onChange={(e) => setReadingTitle(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700">Arbeitsanweisung</label>
                    <input
                      type="text"
                      value={readingInstructions}
                      onChange={(e) => setReadingInstructions(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Lesetext (Absätze mit Leerzeile trennen)
                  </label>
                  <textarea
                    rows={5}
                    value={readingText}
                    onChange={(e) => setReadingText(e.target.value)}
                    placeholder="Fügen Sie hier den deutschen Lesetext ein..."
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-relaxed"
                  />
                </div>

                {/* Reading Questions Builder */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">
                      Aufgaben zum Lesetext ({readingQuestions.length})
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setReadingQuestions((prev) => [...prev, createBlankQuestion(prev.length)])
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-[#111E36] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#1E3259]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Aufgabe hinzufügen</span>
                    </button>
                  </div>

                  {readingQuestions.map((q, idx) => (
                    <div
                      key={q.id}
                      className="space-y-3 rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-[#111E36]">
                          Aufgabe {idx + 1}
                        </span>
                        {readingQuestions.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setReadingQuestions((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="text-xs font-semibold text-[#C81E1E] hover:underline"
                          >
                            Entfernen
                          </button>
                        )}
                      </div>

                      <input
                        type="text"
                        value={q.prompt}
                        onChange={(e) =>
                          updateQuestionField('reading', idx, { prompt: e.target.value })
                        }
                        placeholder="Frage / Aussage..."
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        <input
                          type="text"
                          value={q.optionA}
                          onChange={(e) =>
                            updateQuestionField('reading', idx, { optionA: e.target.value })
                          }
                          placeholder="Option a (oder Richtig)"
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                        />
                        <input
                          type="text"
                          value={q.optionB}
                          onChange={(e) =>
                            updateQuestionField('reading', idx, { optionB: e.target.value })
                          }
                          placeholder="Option b (oder Falsch)"
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                        />
                        <input
                          type="text"
                          value={q.optionC}
                          onChange={(e) =>
                            updateQuestionField('reading', idx, { optionC: e.target.value })
                          }
                          placeholder="Option c (optional)"
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600">
                            Richtige Antwort
                          </label>
                          <select
                            value={q.correctKey}
                            onChange={(e) =>
                              updateQuestionField('reading', idx, {
                                correctKey: e.target.value as 'a' | 'b' | 'c',
                              })
                            }
                            className="mt-0.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold"
                          >
                            <option value="a">a</option>
                            <option value="b">b</option>
                            <option value="c">c</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600">Punkte</label>
                          <input
                            type="number"
                            min={1}
                            max={50}
                            value={q.points}
                            onChange={(e) =>
                              updateQuestionField('reading', idx, {
                                points: Number(e.target.value) || 5,
                              })
                            }
                            className="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600">
                            Exaktes Textzitat (Belegstelle)
                          </label>
                          <input
                            type="text"
                            value={q.evidenceQuote}
                            onChange={(e) =>
                              updateQuestionField('reading', idx, {
                                evidenceQuote: e.target.value,
                              })
                            }
                            placeholder="Wörtliches Zitat aus dem Text"
                            className="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          value={q.whyCorrectDe}
                          onChange={(e) =>
                            updateQuestionField('reading', idx, { whyCorrectDe: e.target.value })
                          }
                          placeholder="Erklärung auf Deutsch (Warum richtig?)"
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                        />
                        <input
                          type="text"
                          dir="rtl"
                          value={q.whyCorrectAr}
                          onChange={(e) =>
                            updateQuestionField('reading', idx, { whyCorrectAr: e.target.value })
                          }
                          placeholder="الشرح بالعربية (لماذا هذه الإجابة صحيحة؟)"
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                        />
                        <input
                          type="text"
                          value={q.grammarRuleDe}
                          onChange={(e) =>
                            updateQuestionField('reading', idx, { grammarRuleDe: e.target.value })
                          }
                          placeholder="Grammatik-/Prüfungsregel (DE)"
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                        />
                        <input
                          type="text"
                          dir="rtl"
                          value={q.grammarRuleAr}
                          onChange={(e) =>
                            updateQuestionField('reading', idx, { grammarRuleAr: e.target.value })
                          }
                          placeholder="القاعدة أو الملاحظة بالعربية"
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION B: OPTIONAL LISTENING */}
              <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <label className="inline-flex items-center gap-2 text-sm font-bold text-[#111E36]">
                  <input
                    type="checkbox"
                    checked={includeListening}
                    onChange={(e) => setIncludeListening(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  <Headphones className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                  <span>Hörverstehen hinzufügen (MP3/WAV-Upload oder KI-Audio-Transkript)</span>
                </label>

                {includeListening && (
                  <div className="space-y-3 pt-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        ref={audioFileInputRef}
                        type="file"
                        accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/webm,audio/mp4"
                        onChange={(e) => void handleUploadMedia(e, 'audio')}
                        className="hidden"
                      />
                      <button
                        type="button"
                        disabled={uploadingMedia !== null}
                        onClick={() => audioFileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-60"
                      >
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {uploadingMedia === 'audio'
                            ? 'Audio wird hochgeladen...'
                            : 'Hördatei hochladen (MP3/WAV, max. 8 MB)'}
                        </span>
                      </button>

                      {listeningAudioUrl && (
                        <div className="flex flex-wrap items-center gap-2">
                          <audio controls src={listeningAudioUrl} className="h-9" />
                          <button
                            type="button"
                            onClick={() => setListeningAudioUrl('')}
                            className="text-xs font-bold text-[#C81E1E] hover:underline"
                          >
                            Entfernen
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700">Hörtext-Titel</label>
                        <input
                          type="text"
                          value={listeningTitle}
                          onChange={(e) => setListeningTitle(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          Max. Abspielversuche im Prüfungsmodus
                        </label>
                        <select
                          value={listeningMaxReplays}
                          onChange={(e) => setListeningMaxReplays(Number(e.target.value))}
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                        >
                          <option value={1}>1× (wie Goethe C1 / telc Teil 1)</option>
                          <option value={2}>2× (Standard Goethe / telc / ÖSD)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Transkript (Format: „Sprecher: Text“ pro Zeile — wird automatisch auch für
                        KI-Vorlesestimme genutzt)
                      </label>
                      <textarea
                        rows={4}
                        value={listeningTranscript}
                        onChange={(e) => setListeningTranscript(e.target.value)}
                        placeholder={'Moderatorin: Willkommen zu unserem Gespräch...\nGast: Vielen Dank für die Einladung...'}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700">
                          Hörfragen ({listeningQuestions.length})
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setListeningQuestions((prev) => [
                              ...prev,
                              createBlankQuestion(prev.length),
                            ])
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-[#111E36] px-2.5 py-1 text-xs font-bold text-white"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Hörfrage +</span>
                        </button>
                      </div>
                      {listeningQuestions.map((q, idx) => (
                        <div
                          key={q.id}
                          className="grid grid-cols-1 gap-2 rounded-lg border border-slate-200 bg-white p-3 sm:grid-cols-4"
                        >
                          <input
                            type="text"
                            value={q.prompt}
                            onChange={(e) =>
                              updateQuestionField('listening', idx, { prompt: e.target.value })
                            }
                            placeholder={`Hörfrage ${idx + 1}`}
                            className="rounded border border-slate-300 px-2.5 py-1.5 text-xs sm:col-span-4"
                          />
                          <input
                            type="text"
                            value={q.optionA}
                            onChange={(e) =>
                              updateQuestionField('listening', idx, { optionA: e.target.value })
                            }
                            placeholder="a)"
                            className="rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                          />
                          <input
                            type="text"
                            value={q.optionB}
                            onChange={(e) =>
                              updateQuestionField('listening', idx, { optionB: e.target.value })
                            }
                            placeholder="b)"
                            className="rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                          />
                          <input
                            type="text"
                            value={q.optionC}
                            onChange={(e) =>
                              updateQuestionField('listening', idx, { optionC: e.target.value })
                            }
                            placeholder="c) (opt.)"
                            className="rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                          />
                          <select
                            value={q.correctKey}
                            onChange={(e) =>
                              updateQuestionField('listening', idx, {
                                correctKey: e.target.value as 'a' | 'b' | 'c',
                              })
                            }
                            className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold"
                          >
                            <option value="a">Lösung: a</option>
                            <option value="b">Lösung: b</option>
                            <option value="c">Lösung: c</option>
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* SECTION C: OPTIONAL WRITING */}
              <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <label className="inline-flex items-center gap-2 text-sm font-bold text-[#111E36]">
                  <input
                    type="checkbox"
                    checked={includeWriting}
                    onChange={(e) => setIncludeWriting(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  <PenTool className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                  <span>Schreibaufgabe hinzufügen (inkl. KI-Korrektur &amp; Musterlösung)</span>
                </label>

                {includeWriting && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700">Titel</label>
                      <input
                        type="text"
                        value={writingTitle}
                        onChange={(e) => setWritingTitle(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700">Mindestwortzahl</label>
                      <input
                        type="number"
                        min={30}
                        max={600}
                        value={writingMinWords}
                        onChange={(e) => setWritingMinWords(Number(e.target.value) || 120)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700">Situation / Ausgangslage</label>
                      <textarea
                        rows={2}
                        value={writingSituation}
                        onChange={(e) => setWritingSituation(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700">Aufgabenstellung</label>
                      <textarea
                        rows={2}
                        value={writingInstructions}
                        onChange={(e) => setWritingInstructions(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700">Musterlösung</label>
                      <textarea
                        rows={4}
                        value={writingModelSolution}
                        onChange={(e) => setWritingModelSolution(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C81E1E] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#DC2626] disabled:opacity-60"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>{saving ? 'Wird gespeichert...' : 'Prüfung in Firestore speichern'}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="border-b border-slate-100 px-5 py-4 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#111E36]">
                  Eigene Dozenten-Prüfungen ({customExams.length})
                </h3>
                <span className="text-xs text-slate-500">
                  Zusätzlich stehen {BUILT_IN_EXAMS.length} integrierte Prüfungen (A1–C2) bereit.
                </span>
              </div>

              {loading ? (
                <div className="p-8 text-center text-sm text-slate-500">Lade Prüfungen...</div>
              ) : customExams.length === 0 ? (
                <div className="p-8 text-center space-y-3">
                  <Award className="mx-auto h-10 w-10 text-slate-300" aria-hidden="true" />
                  <p className="text-sm font-semibold text-slate-700">
                    Noch keine eigenen Dozenten-Prüfungen angelegt.
                  </p>
                  <p className="mx-auto max-w-md text-xs text-slate-500">
                    Klicken Sie auf „Neue Prüfung erstellen“, um eigene Goethe-, telc- oder
                    ÖSD-Prüfungen (A1–C2) inklusive Texten, Bildern, Hördateien und zweisprachigen
                    Erklärungen hinzuzufügen.
                  </p>
                  <button
                    type="button"
                    onClick={resetFormForNew}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#111E36] px-4 py-2 text-xs font-bold text-white hover:bg-[#1E3259]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Erste eigene Prüfung erstellen</span>
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {customExams.map((exam) => (
                    <div
                      key={exam.id}
                      className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded bg-[#111E36] px-2 py-0.5 text-[11px] font-bold text-[#FBBF24]">
                            {exam.level}
                          </span>
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                            {PROVIDER_META[exam.provider].shortName}
                          </span>
                          <span
                            className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                              exam.published
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {exam.published ? 'Veröffentlicht' : 'Entwurf / Deaktiviert'}
                          </span>
                        </div>
                        <p className="mt-1 font-display text-sm font-bold text-slate-900">
                          {exam.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {exam.theme} · {exam.estimatedMinutes} Min. · {exam.sections.length}{' '}
                          Prüfungsteil(e)
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditExam(exam)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                        >
                          <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Bearbeiten</span>
                        </button>
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => void handleTogglePublished(exam)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                        >
                          {exam.published ? (
                            <>
                              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Deaktivieren</span>
                            </>
                          ) : (
                            <>
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Veröffentlichen</span>
                            </>
                          )}
                        </button>
                        {confirmDeleteId === exam.id ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              disabled={saving}
                              onClick={() => void handleDeleteExam(exam.id)}
                              className="rounded-lg bg-[#C81E1E] px-2.5 py-1.5 text-xs font-bold text-white"
                            >
                              Endgültig löschen
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-semibold text-slate-600"
                            >
                              Abbrechen
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(exam.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-[#C81E1E] hover:bg-red-100"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Löschen</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* SUB-TAB 2: STUDENT ATTEMPTS & STATS */}
      {subTab === 'stats' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-slate-500">Abgaben gesamt</p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-[#111E36] tabular-nums">
                {statsSummary.total}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-slate-500">Bestanden</p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-emerald-700 tabular-nums">
                {statsSummary.passed}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-slate-500">Bestehensquote</p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-[#111E36] tabular-nums">
                {statsSummary.passRate}%
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-slate-500">Ø Gesamtergebnis</p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-[#C81E1E] tabular-nums">
                {statsSummary.avgPct}%
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5">
              <h3 className="text-sm font-bold text-[#111E36]">
                Letzte Prüfungsdurchläufe der Schüler
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Statistik nach Niveau filtern"
                  value={statsLevelFilter}
                  onChange={(e) =>
                    setStatsLevelFilter(e.target.value as ExamCenterLevel | 'all')
                  }
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold"
                >
                  <option value="all">Alle Niveaus</option>
                  {EXAM_CENTER_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Statistik nach Anbieter filtern"
                  value={statsProviderFilter}
                  onChange={(e) =>
                    setStatsProviderFilter(e.target.value as ExamCenterProvider | 'all')
                  }
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold"
                >
                  <option value="all">Alle Anbieter</option>
                  <option value="goethe">Goethe-Institut</option>
                  <option value="telc">telc</option>
                  <option value="oesd">ÖSD</option>
                </select>
              </div>
            </div>

            {filteredAttempts.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                Noch keine Prüfungsabgaben für die gewählten Filter vorhanden.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Teilnehmer</th>
                      <th className="px-4 py-3">Prüfung</th>
                      <th className="px-4 py-3">Niveau / Anbieter</th>
                      <th className="px-4 py-3">Modus</th>
                      <th className="px-4 py-3">Ergebnis</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAttempts.map((att) => (
                      <tr key={att.id} className="hover:bg-slate-50/60">
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {att.studentName || 'Teilnehmer'}
                        </td>
                        <td className="px-4 py-3 text-slate-700">{att.examTitle}</td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="rounded bg-[#111E36] px-1.5 py-0.5 font-bold text-[#FBBF24]">
                            {att.level}
                          </span>{' '}
                          <span className="font-semibold text-slate-600">
                            {PROVIDER_META[att.provider]?.shortName || att.provider}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {att.mode === 'exam' ? 'Prüfung' : 'Training'}
                        </td>
                        <td className="px-4 py-3 font-mono font-bold text-slate-900 tabular-nums">
                          {att.overallPercentage}% ({att.totalEarned}/{att.totalMax})
                        </td>
                        <td className="px-4 py-3">
                          {att.passed ? (
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 font-bold text-emerald-800">
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                              Bestanden
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded bg-red-100 px-2 py-0.5 font-bold text-[#C81E1E]">
                              <XCircle className="h-3 w-3" aria-hidden="true" />
                              Offen
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      <AdminJsonThemeSetModal
        isOpen={jsonThemeModalOpen}
        defaultProvider={provider === 'telc' || provider === 'goethe' || provider === 'oesd' ? provider : 'telc'}
        defaultLevel={level === 'A1' || level === 'A2' || level === 'B1' || level === 'B2' ? level : 'B2'}
        onClose={() => setJsonThemeModalOpen(false)}
        onSetsChanged={() =>
          setNotice('Neues JSON-Prüfungsset gespeichert und sofort im Prüfungstraining aktiv.')
        }
      />
    </section>
  );
};
