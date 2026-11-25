import { EXAM_PROVIDER_GUIDES } from '../data/learningCenter/examProvidersGuideData';
import {
  DIALOGUE_ROLEPLAY_ITEMS,
  ERROR_CORRECTION_EXERCISES,
  SPECIALIZED_MODULE_ENTRIES,
} from '../data/learningCenter/specializedModulesData';
import type {
  GlobalSearchResult,
  LearningCenterCategory,
  LearningCenterCmsTopic,
} from '../types/learningCenter';
import {
  ALL_GRAMMAR_TOPICS,
  ALL_IDIOM_ENTRIES,
  ALL_PREPOSITION_ENTRIES,
  ALL_REDEMITTEL_ENTRIES,
  ALL_SKILL_LESSONS,
  ALL_VERB_ENTRIES,
  ALL_VOCAB_ENTRIES,
  LEARNING_CENTER_CATEGORIES,
} from './learningCenterQuiz';
import { BUILTIN_THEMATIC_SEEDS, getAllThematicSeeds } from './thematicPackageBuilder';

function getCategoryLabel(cat: LearningCenterCategory): string {
  const found = LEARNING_CENTER_CATEGORIES.find((c) => c.id === cat);
  if (found) return found.labelDe;
  if (cat === 'praepositionen') return 'Präpositionen';
  if (cat === 'satzbau') return 'Satzbau';
  if (cat === 'pruefungstipps') return 'Prüfungsvorbereitung';
  return cat;
}

/**
 * Globale Suche über alle 30 Bereiche des Deutsch-Lernzentrums A1–C2
 * (Deutsch, Hocharabisch & marokkanische Darija).
 */
export function searchLearningCenterGlobally(
  rawQuery: string,
  maxResults = 24,
  cmsTopics: LearningCenterCmsTopic[] = []
): GlobalSearchResult[] {
  const q = rawQuery.trim().toLowerCase();
  if (q.length < 2) return [];

  const results: GlobalSearchResult[] = [];

  // 0. Themenbibliothek A1–C2 (inkl. Admin-CMS-Themen)
  for (const th of getAllThematicSeeds(cmsTopics)) {
    const haystack = [
      th.titleDe,
      th.titleAr,
      th.categoryDe,
      th.categoryAr,
      th.summaryDe,
      th.summaryAr,
      th.grammarFocusDe,
      ...th.vocab.map(([w, ar]) => `${w} ${ar}`),
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `res-th-${th.id}`,
        titleDe: th.titleDe,
        titleAr: th.titleAr,
        snippetDe: `${th.categoryDe} · ${th.summaryDe}`.slice(0, 120),
        category: 'themenbibliothek',
        categoryLabelDe: 'Themenbibliothek',
        level: th.level,
        itemId: th.id,
      });
    }
  }

  // 1. Grammatik
  for (const g of ALL_GRAMMAR_TOPICS) {
    const haystack = [
      g.titleDe,
      g.titleAr,
      g.summaryDe,
      g.explanationDe,
      g.explanationAr,
      g.explanationDarija ?? '',
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `res-gr-${g.id}`,
        titleDe: g.titleDe,
        titleAr: g.titleAr,
        snippetDe: g.summaryDe,
        category: 'grammatik',
        categoryLabelDe: 'Grammatik',
        level: g.level,
        itemId: g.id,
      });
    }
  }

  // 2. Wortschatz & Deutsch-Arabisches Wörterbuch
  for (const v of ALL_VOCAB_ENTRIES) {
    const haystack = [
      v.article ?? '',
      v.word,
      v.arTranslation,
      v.darijaTranslation ?? '',
      v.exampleDe,
      ...(v.synonyms ?? []),
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `res-voc-${v.id}`,
        titleDe: v.article ? `${v.article} ${v.word}` : v.word,
        titleAr: v.arTranslation,
        snippetDe: v.exampleDe,
        category: 'woerterbuch',
        categoryLabelDe: 'Wörterbuch / Wortschatz',
        level: v.level,
        itemId: v.id,
      });
    }
  }

  // 3. Verben
  for (const verb of ALL_VERB_ENTRIES) {
    const haystack = [
      verb.infinitive,
      verb.arTranslation,
      verb.darijaTranslation ?? '',
      verb.perfekt,
      verb.praeteritum,
      verb.verbType,
      verb.prepositionCase ?? '',
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `res-verb-${verb.id}`,
        titleDe: verb.infinitive,
        titleAr: verb.arTranslation,
        snippetDe: `${verb.verbType} · Perfekt: ${verb.perfekt}`,
        category: 'verben',
        categoryLabelDe: 'Verben',
        level: verb.level,
        itemId: verb.id,
      });
    }
  }

  // 4. Redemittel
  for (const rm of ALL_REDEMITTEL_ENTRIES) {
    const haystack = [rm.phraseDe, rm.meaningAr, rm.exampleDe].join(' ').toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `res-rm-${rm.id}`,
        titleDe: rm.phraseDe,
        titleAr: rm.meaningAr,
        snippetDe: rm.exampleDe,
        category: 'redemittel',
        categoryLabelDe: 'Redemittel',
        level: rm.level,
        itemId: rm.id,
      });
    }
  }

  // 5. Redewendungen & Umgangssprache
  for (const idiom of ALL_IDIOM_ENTRIES) {
    const haystack = [
      idiom.expressionDe,
      idiom.meaningDe,
      idiom.meaningAr,
      idiom.darijaMeaning ?? '',
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `res-id-${idiom.id}`,
        titleDe: idiom.expressionDe,
        titleAr: idiom.meaningAr,
        snippetDe: idiom.meaningDe,
        category: idiom.subcategory === 'umgangssprache' ? 'umgangssprache' : 'redewendungen',
        categoryLabelDe:
          idiom.subcategory === 'umgangssprache' ? 'Umgangssprache' : 'Redewendungen',
        level: idiom.level,
        itemId: idiom.id,
      });
    }
  }

  // 6. Präpositionen (öffnen im Grammatik-/Präpositionenbereich)
  for (const prep of ALL_PREPOSITION_ENTRIES) {
    const haystack = [prep.preposition, prep.governedCase, prep.meaningDe, prep.meaningAr]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `res-prep-${prep.id}`,
        titleDe: `${prep.preposition} (${prep.governedCase})`,
        titleAr: prep.meaningAr,
        snippetDe: prep.meaningDe,
        category: 'praepositionen',
        categoryLabelDe: 'Präpositionen',
        level: prep.level,
        itemId: prep.id,
      });
    }
  }

  // 7. Fertigkeiten (Sprechen, Schreiben, Lesen, Hören, Aussprache, Satzbau, Prüfungstipps)
  for (const sk of ALL_SKILL_LESSONS) {
    const haystack = [sk.titleDe, sk.titleAr, sk.explanationDe, sk.explanationAr]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      const targetCat: LearningCenterCategory =
        sk.category === 'pruefungstipps' ? 'pruefungsvorbereitung' : sk.category;
      results.push({
        id: `res-sk-${sk.id}`,
        titleDe: sk.titleDe,
        titleAr: sk.titleAr,
        snippetDe: sk.explanationDe.slice(0, 110),
        category: targetCat,
        categoryLabelDe: getCategoryLabel(targetCat),
        level: sk.level,
        itemId: sk.id,
      });
    }
  }

  // 8. Prüfungsleitfäden (telc, Goethe, ÖSD A1–C2)
  for (const guide of EXAM_PROVIDER_GUIDES) {
    const haystack = [
      guide.provider,
      guide.level,
      guide.officialNameDe,
      guide.officialNameAr,
      guide.overviewDe,
      guide.modelTask.titleDe,
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `res-ex-${guide.id}`,
        titleDe: guide.officialNameDe,
        titleAr: guide.officialNameAr,
        snippetDe: guide.overviewDe.slice(0, 110),
        category: guide.provider,
        categoryLabelDe: guide.provider.toUpperCase(),
        level: guide.level,
        itemId: guide.id,
      });
    }
  }

  // 9. Spezialisierte Module (Alltag DE, Ausbildung, Studium, Bewerbung, E-Mails, Debatten, Landeskunde, etc.)
  for (const mod of SPECIALIZED_MODULE_ENTRIES) {
    const haystack = [
      mod.titleDe,
      mod.titleAr,
      mod.badgeDe,
      mod.explanationDe,
      mod.explanationAr,
      mod.explanationDarija ?? '',
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `res-mod-${mod.id}`,
        titleDe: mod.titleDe,
        titleAr: mod.titleAr,
        snippetDe: mod.explanationDe.slice(0, 110),
        category: mod.category,
        categoryLabelDe: getCategoryLabel(mod.category),
        level: mod.level,
        itemId: mod.id,
      });
    }
  }

  // 10. Dialoge & Rollenspiele
  for (const dlg of DIALOGUE_ROLEPLAY_ITEMS) {
    const haystack = [dlg.titleDe, dlg.titleAr, dlg.situationDe, dlg.situationAr]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `res-dlg-${dlg.id}`,
        titleDe: dlg.titleDe,
        titleAr: dlg.titleAr,
        snippetDe: dlg.situationDe,
        category: 'dialoge-rollenspiele',
        categoryLabelDe: 'Dialoge & Rollenspiele',
        level: dlg.level,
        itemId: dlg.id,
      });
    }
  }

  // 11. Fehlerkorrektur
  for (const err of ERROR_CORRECTION_EXERCISES) {
    const haystack = [
      err.topicDe,
      err.topicAr,
      err.faultySentence,
      err.correctedSentence,
      err.explanationDe,
      err.explanationDarija,
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `res-err-${err.id}`,
        titleDe: `Fehlerkorrektur: ${err.topicDe}`,
        titleAr: err.topicAr,
        snippetDe: `${err.faultySentence} → ${err.correctedSentence}`,
        category: 'fehlerkorrektur',
        categoryLabelDe: 'Fehlerkorrektur',
        level: err.level,
        itemId: err.id,
      });
    }
  }

  return results.slice(0, maxResults);
}

/**
 * Hilfsfunktion zum Auflösen eines gespeicherten Favoriten- oder Notiz-Titels.
 */
export function resolveLearningItemMeta(itemId: string): {
  titleDe: string;
  titleAr: string;
  level: LearningCenterCategory extends string ? GlobalSearchResult['level'] : never;
  category: LearningCenterCategory;
} | null {
  const th = BUILTIN_THEMATIC_SEEDS.find((x) => x.id === itemId);
  if (th) return { titleDe: th.titleDe, titleAr: th.titleAr, level: th.level, category: 'themenbibliothek' };

  const g = ALL_GRAMMAR_TOPICS.find((x) => x.id === itemId);
  if (g) return { titleDe: g.titleDe, titleAr: g.titleAr, level: g.level, category: 'grammatik' };

  const sk = ALL_SKILL_LESSONS.find((x) => x.id === itemId);
  if (sk) {
    return {
      titleDe: sk.titleDe,
      titleAr: sk.titleAr,
      level: sk.level,
      category: sk.category === 'pruefungstipps' ? 'pruefungsvorbereitung' : sk.category,
    };
  }

  const mod = SPECIALIZED_MODULE_ENTRIES.find((x) => x.id === itemId);
  if (mod) return { titleDe: mod.titleDe, titleAr: mod.titleAr, level: mod.level, category: mod.category };

  const dlg = DIALOGUE_ROLEPLAY_ITEMS.find((x) => x.id === itemId);
  if (dlg) {
    return {
      titleDe: dlg.titleDe,
      titleAr: dlg.titleAr,
      level: dlg.level,
      category: 'dialoge-rollenspiele',
    };
  }

  const guide = EXAM_PROVIDER_GUIDES.find((x) => x.id === itemId);
  if (guide) {
    return {
      titleDe: guide.officialNameDe,
      titleAr: guide.officialNameAr,
      level: guide.level,
      category: guide.provider,
    };
  }

  const voc = ALL_VOCAB_ENTRIES.find((x) => x.id === itemId);
  if (voc) {
    return {
      titleDe: voc.article ? `${voc.article} ${voc.word}` : voc.word,
      titleAr: voc.arTranslation,
      level: voc.level,
      category: 'woerterbuch',
    };
  }

  return null;
}
