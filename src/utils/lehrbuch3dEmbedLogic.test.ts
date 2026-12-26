import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  LEHRBUCH_3D_EMBED_PATH,
  LEHRBUCH_3D_TAB_ID,
  LEHRBUCH_3D_TAB_LABEL,
  buildLehrbuch3dIframeSrc,
  getLehrbuch3dFrameClasses,
  isSpaFallbackDocument,
} from './lehrbuch3dEmbedLogic';

test('3D-Lehrbuch constants match exact requested label and embed path', () => {
  assert.equal(LEHRBUCH_3D_TAB_ID, 'lehrbuch-3d');
  assert.equal(LEHRBUCH_3D_TAB_LABEL, '3D-Lehrbuch (A1–C2 · erweitert)');
  assert.equal(
    LEHRBUCH_3D_EMBED_PATH,
    '/gogermany-gesamtbuch-a1-c2-3d-erweitert.html'
  );
});

test('buildLehrbuch3dIframeSrc returns exact path initially and appends cache-buster on reload', () => {
  assert.equal(
    buildLehrbuch3dIframeSrc(),
    '/gogermany-gesamtbuch-a1-c2-3d-erweitert.html'
  );
  assert.equal(
    buildLehrbuch3dIframeSrc(LEHRBUCH_3D_EMBED_PATH, 0),
    '/gogermany-gesamtbuch-a1-c2-3d-erweitert.html'
  );
  assert.equal(
    buildLehrbuch3dIframeSrc(LEHRBUCH_3D_EMBED_PATH, 3),
    '/gogermany-gesamtbuch-a1-c2-3d-erweitert.html?v=3'
  );
  assert.equal(
    buildLehrbuch3dIframeSrc('/gogermany-gesamtbuch-a1-c2-3d-erweitert.html?band=2', 2),
    '/gogermany-gesamtbuch-a1-c2-3d-erweitert.html?band=2&v=2'
  );
});

test('buildLehrbuch3dIframeSrc blocks external or protocol-relative URLs', () => {
  assert.equal(
    buildLehrbuch3dIframeSrc('https://evil.example/book.html', 1),
    '/gogermany-gesamtbuch-a1-c2-3d-erweitert.html?v=1'
  );
  assert.equal(
    buildLehrbuch3dIframeSrc('//evil.example/book.html', 0),
    '/gogermany-gesamtbuch-a1-c2-3d-erweitert.html'
  );
  assert.equal(
    buildLehrbuch3dIframeSrc('javascript:alert(1)', 0),
    '/gogermany-gesamtbuch-a1-c2-3d-erweitert.html'
  );
});

test('isSpaFallbackDocument detects accidental SPA self-nesting without blocking custom HTML', () => {
  // SPA fallback has #root and no 3D book marker -> true (prevent infinite recursion)
  assert.equal(
    isSpaFallbackDocument({ hasReactRoot: true, has3dBookMarker: false }),
    true
  );
  // Bundled standalone 3D HTML has marker and no #root -> false
  assert.equal(
    isSpaFallbackDocument({ hasReactRoot: false, has3dBookMarker: true }),
    false
  );
  // User-supplied standalone HTML on GitHub Pages without #root or custom marker -> false
  assert.equal(
    isSpaFallbackDocument({ hasReactRoot: false, has3dBookMarker: false }),
    false
  );
});

test('getLehrbuch3dFrameClasses returns distinct embedded and fullscreen layout classes', () => {
  const embedded = getLehrbuch3dFrameClasses('embedded');
  const fullscreen = getLehrbuch3dFrameClasses('fullscreen');

  assert.ok(embedded.stage.includes('h-[78vh]'));
  assert.ok(!embedded.wrapper.includes('fixed inset-0'));
  assert.ok(fullscreen.wrapper.includes('fixed inset-0'));
  assert.ok(fullscreen.stage.includes('flex-1'));
});

test('Navigation cleanup: DozentenStudioScreen keeps the 8 active tabs and removes the 4 retired tabs', () => {
  const studioSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/dozentenStudio/DozentenStudioScreen.tsx'),
    'utf8'
  );

  const expectedActiveTabs = [
    "{ id: 'grammatik', label: '1. Deutsche Grammatik (A–Z)' }",
    "{ id: 'verblisten', label: '2. Verblisten & Tabellen' }",
    "{ id: 'uebungen', label: '3. Online-Übungen (A1–C1)' }",
    "{ id: 'glossar', label: '4. Grammatik-Glossar (A–Z)' }",
    "{ id: 'telc-druck', label: '🖨️ telc-Prüfungen drucken (A1–B2)' }",
    "{ id: 'infografik-karten', label: '🎨 Infografik-Karten (A1–C1)' }",
    "{ id: 'ki-pruefer', label: '🎤 KI-Prüfer (Mündlich telc)' }",
    "{ id: 'kurse-editor', label: '📘 Eigene Kurse (A1–B2)' }",
  ];

  for (const tabEntry of expectedActiveTabs) {
    assert.ok(
      studioSource.includes(tabEntry),
      `Required Dozenten-Studio tab missing: ${tabEntry}`
    );
  }

  const removedTabs = [
    "id: 'diktate'",
    "id: 'wortschatz-taeglich'",
    "id: 'lehrbuch'",
    "id: 'lehrbuch-3d'",
  ];

  for (const removed of removedTabs) {
    assert.equal(
      studioSource.includes(removed),
      false,
      `Removed Dozenten-Studio tab still present: ${removed}`
    );
  }
});

test('Standalone HTML /public/gogermany-gesamtbuch-a1-c2-3d-erweitert.html exists and is non-recursive', () => {
  const htmlPath = path.resolve(
    process.cwd(),
    'public/gogermany-gesamtbuch-a1-c2-3d-erweitert.html'
  );
  assert.equal(fs.existsSync(htmlPath), true, 'Standalone 3D HTML file must exist in public/');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes('<!DOCTYPE html>'));
  assert.ok(html.includes('data-gogermany-3d-book="true"'));
  assert.ok(!html.includes('id="root"'), 'Standalone HTML must not contain SPA #root');
});
