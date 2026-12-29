import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_NEWSROOM_ARTICLES } from '../data/newsroomDefaultArticles';
import type { NewsroomArticle, NewsroomArticleInput } from '../types/newsroom';
import {
  buildNewsroomShareLinks,
  filterNewsroomArticles,
  formatGermanNewsDate,
  getDefaultNewsroomImageForCategory,
  isValidHttpsUrl,
  isValidNewsroomImageUrl,
  mergeNewsroomArticles,
  NEWSROOM_CATEGORIES,
  NEWSROOM_SOURCE_BRANDS,
  resolveNewsroomSourceBrand,
  sanitizeNewsroomArticleInput,
  validateNewsroomArticleInput,
} from './newsroomLogic';
import {
  parsePublicRouteFromLocation,
  PUBLIC_ROUTE_PATHS,
  serializePublicRoutePath,
} from './publicRouteLogic';
import { shouldGateDirectLinkForGuest } from './guestDirectLinkWelcomeLogic';
import { isDirectUrlAllowedForUser } from './freemiumAccessLogic';

test('DEFAULT_NEWSROOM_ARTICLES covers all 6 categories (exams + Germany news) with valid bilingual content, sourceBrand, and 16:9 imageUrl', () => {
  assert.equal(DEFAULT_NEWSROOM_ARTICLES.length, 9);
  const byCat = {
    'telc-pruefungen': 0,
    'goethe-zertifikat': 0,
    oesd: 0,
    'ausbildung-arbeit-visum': 0,
    'alltag-gesellschaft': 0,
    'deutsch-lernen': 0,
  };
  const brands = new Set<string>();

  for (const item of DEFAULT_NEWSROOM_ARTICLES) {
    byCat[item.category] += 1;
    assert.equal(item.published, true);
    assert.ok(item.titleDe.length >= 10);
    assert.ok(item.summaryDe.length >= 40);
    assert.ok(item.contextAr.length >= 20);
    assert.ok(item.vocabulary.length >= 3 && item.vocabulary.length <= 5);
    for (const pair of item.vocabulary) {
      assert.ok(pair.de.trim().length > 0);
      assert.ok(pair.ar.trim().length > 0);
    }
    assert.equal(isValidHttpsUrl(item.sourceUrl), true);
    assert.ok(item.sourceBrand);
    brands.add(item.sourceBrand!);
    assert.ok(item.imageUrl && item.imageUrl.startsWith('/src/assets/images/newsroom_'));
    assert.equal(isValidNewsroomImageUrl(item.imageUrl), true);
  }

  assert.equal(byCat['telc-pruefungen'], 1);
  assert.equal(byCat['goethe-zertifikat'], 1);
  assert.equal(byCat.oesd, 1);
  assert.equal(byCat['ausbildung-arbeit-visum'], 2);
  assert.equal(byCat['alltag-gesellschaft'], 2);
  assert.equal(byCat['deutsch-lernen'], 2);
  assert.equal(NEWSROOM_CATEGORIES.length, 7);
  assert.equal(NEWSROOM_SOURCE_BRANDS.length, 8);
  assert.ok(brands.has('telc'));
  assert.ok(brands.has('goethe-institut'));
  assert.ok(brands.has('oesd'));
  assert.ok(brands.has('dw'));
  assert.ok(brands.has('tagesschau'));
  assert.ok(brands.has('zdfheute'));
  assert.ok(brands.has('make-it-in-germany'));
});

test('resolveNewsroomSourceBrand respects explicit brand and infers all 8 official exam & media sources cleanly', () => {
  assert.equal(resolveNewsroomSourceBrand('telc', 'dw.com', 'https://dw.com'), 'telc');
  assert.equal(resolveNewsroomSourceBrand(undefined, 'telc.net', 'https://www.telc.net/'), 'telc');
  assert.equal(
    resolveNewsroomSourceBrand(undefined, 'goethe.de', 'https://www.goethe.de/de/spr/prf.html'),
    'goethe-institut'
  );
  assert.equal(resolveNewsroomSourceBrand(undefined, 'osd.at', 'https://www.osd.at/'), 'oesd');
  assert.equal(resolveNewsroomSourceBrand('zdfheute', 'dw.com', 'https://dw.com'), 'zdfheute');
  assert.equal(resolveNewsroomSourceBrand(undefined, 'dw.com', 'https://learngerman.dw.com/de/'), 'dw');
  assert.equal(resolveNewsroomSourceBrand(undefined, 'tagesschau.de', 'https://www.tagesschau.de/inland'), 'tagesschau');
  assert.equal(resolveNewsroomSourceBrand(undefined, 'ZDFheute', 'https://www.zdf.de/nachrichten'), 'zdfheute');
  assert.equal(
    resolveNewsroomSourceBrand(undefined, 'make-it-in-germany.com', 'https://www.make-it-in-germany.com/de/'),
    'make-it-in-germany'
  );
  assert.equal(resolveNewsroomSourceBrand(undefined, 'gogermany.club', 'https://www.gogermany.club/newsroom'), 'gogermany');
});

test('isValidNewsroomImageUrl validates optional custom HTTPS URLs and bundled assets safely', () => {
  assert.equal(isValidNewsroomImageUrl(''), true);
  assert.equal(isValidNewsroomImageUrl(undefined), true);
  assert.equal(isValidNewsroomImageUrl('https://cdn.example.de/news-cover.jpg'), true);
  assert.equal(isValidNewsroomImageUrl(getDefaultNewsroomImageForCategory('telc-pruefungen')), true);
  assert.equal(isValidNewsroomImageUrl(getDefaultNewsroomImageForCategory('goethe-zertifikat')), true);
  assert.equal(isValidNewsroomImageUrl(getDefaultNewsroomImageForCategory('oesd')), true);
  assert.equal(isValidNewsroomImageUrl(getDefaultNewsroomImageForCategory('alltag-gesellschaft')), true);
  assert.equal(isValidNewsroomImageUrl('http://insecure.example.com/img.jpg'), false);
  assert.equal(isValidNewsroomImageUrl('javascript:alert(1)'), false);
  assert.equal(isValidNewsroomImageUrl('/src/assets/../secret.txt'), false);
});

test('filterNewsroomArticles filters by exam & news category, excludes drafts, and sorts newest first', () => {
  const draft: NewsroomArticle = {
    ...DEFAULT_NEWSROOM_ARTICLES[0],
    id: 'draft-1',
    published: false,
    publishedDate: '2026-12-31',
  };
  const all = filterNewsroomArticles([draft, ...DEFAULT_NEWSROOM_ARTICLES], 'alle');
  assert.equal(all.length, 9);
  assert.equal(all.some((a) => a.id === 'draft-1'), false);

  for (let i = 1; i < all.length; i += 1) {
    assert.ok(all[i - 1].publishedDate >= all[i].publishedDate);
  }

  const telcOnly = filterNewsroomArticles(DEFAULT_NEWSROOM_ARTICLES, 'telc-pruefungen');
  assert.equal(telcOnly.length, 1);
  assert.equal(telcOnly[0].sourceBrand, 'telc');

  const goetheOnly = filterNewsroomArticles(DEFAULT_NEWSROOM_ARTICLES, 'goethe-zertifikat');
  assert.equal(goetheOnly.length, 1);
  assert.equal(goetheOnly[0].sourceBrand, 'goethe-institut');

  const oesdOnly = filterNewsroomArticles(DEFAULT_NEWSROOM_ARTICLES, 'oesd');
  assert.equal(oesdOnly.length, 1);
  assert.equal(oesdOnly[0].sourceBrand, 'oesd');

  const ausbildung = filterNewsroomArticles(
    [draft, ...DEFAULT_NEWSROOM_ARTICLES],
    'ausbildung-arbeit-visum'
  );
  assert.equal(ausbildung.length, 2);
  assert.ok(ausbildung.every((a) => a.category === 'ausbildung-arbeit-visum'));

  const lernen = filterNewsroomArticles(DEFAULT_NEWSROOM_ARTICLES, 'deutsch-lernen');
  assert.equal(lernen.length, 2);
  assert.ok(lernen.every((a) => a.category === 'deutsch-lernen'));
});

test('mergeNewsroomArticles places newer Firestore items on top without duplicating IDs', () => {
  const customNewest: NewsroomArticle = {
    ...DEFAULT_NEWSROOM_ARTICLES[0],
    id: 'custom-newest',
    titleDe: 'Neue Meldung aus Berlin',
    publishedDate: '2026-12-27',
    isDefaultSeed: false,
  };
  const overrideSeed: NewsroomArticle = {
    ...DEFAULT_NEWSROOM_ARTICLES[1],
    titleDe: 'Aktualisierte Fassung',
    isDefaultSeed: false,
  };

  const merged = mergeNewsroomArticles(
    [customNewest, overrideSeed],
    DEFAULT_NEWSROOM_ARTICLES
  );
  assert.equal(merged.length, DEFAULT_NEWSROOM_ARTICLES.length + 1);
  assert.equal(merged[0].id, 'custom-newest');
  const updated = merged.find((a) => a.id === overrideSeed.id);
  assert.equal(updated?.titleDe, 'Aktualisierte Fassung');
});

test('validateNewsroomArticleInput validates required fields, vocab count, HTTPS source URLs, and optional imageUrl', () => {
  const validInput: NewsroomArticleInput = {
    titleDe: 'Neue Ausbildungsplätze in der Pflege 2026',
    summaryDe:
      'Kliniken in Deutschland bieten in diesem Jahr deutlich mehr Ausbildungsplätze mit Sprachbegleitung an.',
    contextAr: 'توفر المستشفيات الألمانية هذا العام المزيد من فرص التكوين المهني في التمريض مع دعم لغوي.',
    category: 'ausbildung-arbeit-visum',
    level: 'B1',
    publishedDate: '2026-04-15',
    vocabulary: [
      { de: 'der Ausbildungsplatz', ar: 'مقعد التكوين المهني' },
      { de: 'die Pflege', ar: 'التمريض' },
      { de: 'die Sprachbegleitung', ar: 'المرافقة اللغوية' },
    ],
    sourceBrand: 'make-it-in-germany',
    sourceName: 'make-it-in-germany.com',
    sourceUrl: 'https://www.make-it-in-germany.com/de/',
    imageUrl: 'https://cdn.example.de/pflege.jpg',
    published: true,
  };

  assert.equal(validateNewsroomArticleInput(validInput).valid, true);

  const badImageUrl = validateNewsroomArticleInput({
    ...validInput,
    imageUrl: 'javascript:alert(1)',
  });
  assert.equal(badImageUrl.valid, false);

  const badUrl = validateNewsroomArticleInput({
    ...validInput,
    sourceUrl: 'javascript:alert(1)',
  });
  assert.equal(badUrl.valid, false);

  const httpUrl = validateNewsroomArticleInput({
    ...validInput,
    sourceUrl: 'http://example.com/news',
  });
  assert.equal(httpUrl.valid, false);

  const tooFewVocab = validateNewsroomArticleInput({
    ...validInput,
    vocabulary: [
      { de: 'eins', ar: 'واحد' },
      { de: 'zwei', ar: 'اثنان' },
    ],
  });
  assert.equal(tooFewVocab.valid, false);

  const sanitized = sanitizeNewsroomArticleInput({
    ...validInput,
    vocabulary: [
      ...validInput.vocabulary,
      { de: 'vier', ar: 'أربعة' },
      { de: 'fünf', ar: 'خمسة' },
      { de: 'sechs', ar: 'ستة' },
    ],
  });
  assert.equal(sanitized.vocabulary.length, 5);
  assert.equal(sanitized.sourceBrand, 'make-it-in-germany');
});

test('formatGermanNewsDate and buildNewsroomShareLinks format cleanly', () => {
  assert.equal(formatGermanNewsDate('2026-04-08'), '08.04.2026');
  assert.equal(formatGermanNewsDate('invalid'), 'invalid');

  const links = buildNewsroomShareLinks('https://www.gogermany.club/newsroom');
  assert.ok(links.whatsapp.startsWith('https://wa.me/?text='));
  assert.ok(links.telegram.startsWith('https://t.me/share/url?'));
  assert.ok(links.whatsapp.includes('gogermany.club'));
});

test('/newsroom is 100% public and bypasses guest login walls across path, query, and hash', () => {
  assert.equal(PUBLIC_ROUTE_PATHS.newsroom, '/newsroom');
  assert.equal(serializePublicRoutePath({ kind: 'newsroom' }), '/newsroom');
  assert.deepEqual(parsePublicRouteFromLocation('/newsroom', '', ''), { kind: 'newsroom' });
  assert.deepEqual(parsePublicRouteFromLocation('/aktuelles', '', ''), { kind: 'newsroom' });
  assert.deepEqual(parsePublicRouteFromLocation('/nachrichten', '', ''), { kind: 'newsroom' });
  assert.deepEqual(parsePublicRouteFromLocation('/', '?view=newsroom', ''), { kind: 'newsroom' });
  assert.deepEqual(parsePublicRouteFromLocation('/', '', '#/newsroom'), { kind: 'newsroom' });

  assert.equal(
    shouldGateDirectLinkForGuest({
      isLoggedIn: false,
      pathname: '/newsroom',
      search: '',
      hash: '',
    }),
    false
  );
  assert.equal(
    isDirectUrlAllowedForUser(new URLSearchParams('view=newsroom'), null).allowed,
    true
  );
});
