import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { PLACEMENT_TEST_QUESTIONS } from '../data/learningCenter/proExpansionData';
import {
  buildCourseWhatsAppHref,
  buildPlacementWhatsAppHref,
  evaluateA1ToB2Placement,
  getA1ToB2PlacementQuestions,
  HOME_MAIN_TILES,
  LIVE_ONLINE_COURSES,
} from './homeLandingHubLogic';

test('HOME_MAIN_TILES enforces exact 3-tile order, German titles, Arabic subtitles, and descriptions', () => {
  assert.equal(HOME_MAIN_TILES.length, 3);

  assert.equal(HOME_MAIN_TILES[0].id, 'online-courses');
  assert.equal(HOME_MAIN_TILES[0].order, 1);
  assert.equal(HOME_MAIN_TILES[0].titleDe, 'Deutsch online lernen');
  assert.equal(HOME_MAIN_TILES[0].titleAr, 'تعلم الألمانية أونلاين');
  assert.equal(
    HOME_MAIN_TILES[0].descriptionDe,
    'Live-Gruppenkurse & Prüfungsvorbereitung mit Prof. Khalid'
  );

  assert.equal(HOME_MAIN_TILES[1].id, 'placement-test');
  assert.equal(HOME_MAIN_TILES[1].order, 2);
  assert.equal(HOME_MAIN_TILES[1].titleDe, 'Einstufungstest gratis');
  assert.equal(HOME_MAIN_TILES[1].titleAr, 'اختبار تحديد المستوى مجانًا');
  assert.equal(
    HOME_MAIN_TILES[1].descriptionDe,
    'Teste dein aktuelles Deutsch-Niveau (A1–B2) kostenlos in 5 Minuten'
  );

  assert.equal(HOME_MAIN_TILES[2].id, 'self-study');
  assert.equal(HOME_MAIN_TILES[2].order, 3);
  assert.equal(HOME_MAIN_TILES[2].titleDe, 'Deutsch selber lernen');
  assert.equal(HOME_MAIN_TILES[2].titleAr, 'تعلم الألمانية ذاتيًا');
  assert.equal(
    HOME_MAIN_TILES[2].descriptionDe,
    'A1–C2, telc/Goethe/ÖSD, Ausbildung-Studio & mündlicher Prüfer'
  );
});

test('getA1ToB2PlacementQuestions returns 12 calibrated questions (3 each for A1, A2, B1, B2)', () => {
  const qs = getA1ToB2PlacementQuestions(PLACEMENT_TEST_QUESTIONS);
  assert.equal(qs.length, 12);

  for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
    assert.equal(
      qs.filter((q) => q.level === level).length,
      3,
      `Expected 3 calibrated questions for ${level}`
    );
  }
  assert.equal(
    qs.some((q) => q.level === 'C1' || q.level === 'C2'),
    false
  );
});

test('evaluateA1ToB2Placement accurately recommends A1, A2, B1, and B2 based on answers', () => {
  const qs = getA1ToB2PlacementQuestions(PLACEMENT_TEST_QUESTIONS);

  // 0 correct -> A1
  const resA1 = evaluateA1ToB2Placement(qs, {});
  assert.equal(resA1.recommendedLevel, 'A1');
  assert.equal(resA1.totalCorrect, 0);
  assert.equal(resA1.totalQuestions, 12);
  assert.equal(resA1.levelBreakdown.length, 4);
  assert.equal(resA1.recommendedCourse.id, 'live-a1-a2-intensiv');

  // A1 mastered -> A2
  const a1Answers: Record<string, string> = {};
  for (const q of qs.filter((item) => item.level === 'A1')) {
    a1Answers[q.id] = q.correctAnswer;
  }
  const resA2 = evaluateA1ToB2Placement(qs, a1Answers);
  assert.equal(resA2.recommendedLevel, 'A2');
  assert.equal(resA2.totalCorrect, 3);
  assert.equal(resA2.recommendedCourse.id, 'live-a1-a2-intensiv');

  // A1 + A2 mastered -> B1
  const a1A2Answers = { ...a1Answers };
  for (const q of qs.filter((item) => item.level === 'A2')) {
    a1A2Answers[q.id] = q.correctAnswer;
  }
  const resB1 = evaluateA1ToB2Placement(qs, a1A2Answers);
  assert.equal(resB1.recommendedLevel, 'B1');
  assert.equal(resB1.recommendedCourse.id, 'live-b1-pruefung');

  // A1 + A2 + B1 mastered -> B2
  const upToB1Answers = { ...a1A2Answers };
  for (const q of qs.filter((item) => item.level === 'B1')) {
    upToB1Answers[q.id] = q.correctAnswer;
  }
  const resB2 = evaluateA1ToB2Placement(qs, upToB1Answers);
  assert.equal(resB2.recommendedLevel, 'B2');
  assert.equal(resB2.recommendedCourse.id, 'live-b2-beruf-telc');

  // All 12 correct -> B2 safely reached, ready for B2/C1
  const allCorrect: Record<string, string> = {};
  for (const q of qs) {
    allCorrect[q.id] = q.correctAnswer;
  }
  const resPerfect = evaluateA1ToB2Placement(qs, allCorrect);
  assert.equal(resPerfect.totalCorrect, 12);
  assert.equal(resPerfect.overallPercentage, 100);
  assert.equal(resPerfect.recommendedLevel, 'B2');
  assert.match(resPerfect.displayLevelLabelDe, /B2 sicher erreicht/);
  assert.equal(resPerfect.recommendedCourse.id, 'live-c1-hochschule');
});

test('WhatsApp registration and placement links encode course titles and scores safely', () => {
  assert.ok(LIVE_ONLINE_COURSES.length >= 4);

  const courseUrl = buildCourseWhatsAppHref(LIVE_ONLINE_COURSES[1].titleDe);
  assert.match(courseUrl, /^https:\/\/wa\.me\/212607949632\?text=/);
  assert.ok(
    decodeURIComponent(courseUrl).includes(LIVE_ONLINE_COURSES[1].titleDe)
  );

  const placementUrl = buildPlacementWhatsAppHref({
    recommendedLevel: 'B1',
    totalCorrect: 8,
    totalQuestions: 12,
    overallPercentage: 67,
  });
  assert.match(placementUrl, /^https:\/\/wa\.me\/212607949632\?text=/);
  assert.ok(decodeURIComponent(placementUrl).includes('8/12'));
  assert.ok(decodeURIComponent(placementUrl).includes('B1'));
});

test('Bestandsschutz: TwoPathHomeView preserves hero branding, welcome box, and all 4 existing tile testids', () => {
  const source = readFileSync(
    resolve(process.cwd(), 'src/components/dashboard/TwoPathHomeView.tsx'),
    'utf8'
  );

  // Unchanged brand header & hero elements
  assert.ok(
    source.includes('DEUTSCH LERNEN MIT PROF. KHALID · FREIGABE NACH BESTÄTIGUNG'),
    'Yellow kicker text must stay intact'
  );
  assert.ok(source.includes('Willkommen bei'), 'Willkommen bei heading must stay intact');
  assert.ok(source.includes('home-flag-divider'), '3-color divider must stay intact');
  assert.ok(source.includes('home-welcome-box'), 'Welcome box must stay intact');

  // All 4 existing tiles preserved inside the self-study subview
  assert.ok(source.includes('home-path-learn'), 'Tile 1 (Deutsch lernen) preserved');
  assert.ok(source.includes('home-path-exam'), 'Tile 2 (Prüfungsvorbereitung) preserved');
  assert.ok(source.includes('home-path-career'), 'Tile 3 (Ausbildung & Bewerbungs-Studio) preserved');
  assert.ok(source.includes('home-oral-examiner-tile'), 'Tile 4 (Mündlich telc Prüfer) preserved');

  // New 3 main start-page tiles + 16:9 banner photos + gradient overlay + back navigation present
  assert.ok(source.includes('HOME_MAIN_TILES'), 'Uses HOME_MAIN_TILES spec');
  assert.ok(source.includes('home-tile-photo-'), 'Renders realistic 16:9 photos in the 3 main tiles');
  assert.ok(source.includes('home-tile-photo-gradient-'), 'Includes subtle bottom dark gradient on tile photos');
  assert.ok(source.includes('object-cover object-center'), 'Uses object-cover object-center for tile photos');
  assert.ok(source.includes('self-study-back-btn'), 'Back button in self-study subview present');
  for (const tile of HOME_MAIN_TILES) {
    assert.ok(tile.imageAltDe.length > 15, `Tile ${tile.id} must have descriptive German alt text`);
    assert.ok(tile.imageSrc.startsWith('/assets/aistudio/'), `Tile ${tile.id} must reference local asset path`);
    const diskPath = resolve(process.cwd(), 'public', tile.imageSrc.replace(/^\/+/, ''));
    assert.ok(existsSync(diskPath), `Asset file must exist at ${diskPath}`);
  }
});
