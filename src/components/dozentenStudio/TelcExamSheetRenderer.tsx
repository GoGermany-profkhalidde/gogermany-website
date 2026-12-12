import type {
  PrintableExamModule,
  PrintableHoerenModule,
  PrintableLesenModule,
  PrintableMuendlichModule,
  PrintableSchreibenModule,
  PrintableSprachbausteineModule,
  TelcExamPrintDocumentModel,
  TelcOralRubricModel,
} from '../../types/telcExamPrintCenter';
import { LOGO_SRC } from '../BrandLogo';

interface TelcExamSheetRendererProps {
  doc: TelcExamPrintDocumentModel;
  variant: 'preview' | 'print';
}

function StudentHoerenSection({ mod }: { mod: PrintableHoerenModule }) {
  return (
    <section className="gg-telc-section">
      <div className="gg-telc-section-bar">
        <h2 className="gg-telc-section-title">{mod.partTitleDe}</h2>
        <span className="gg-telc-section-meta">
          {mod.maxPlays === 2 ? '2× abspielbar' : '1× abspielbar'}
        </span>
      </div>
      <p className="gg-telc-instruction">{mod.instructionDe}</p>

      {/* Hören Teil 1: A2 Telefonnotizen (blank gaps) OR B1 Globalverstehen (Richtig/Falsch checkboxes) */}
      {mod.moduleId === 'hoeren-1' && (
        <div className="gg-telc-q-list">
          {mod.questions.map((q) => (
            <div key={q.number} className="gg-telc-q-item gg-telc-avoid-break">
              <div className="gg-telc-q-prompt">
                <strong>Aufgabe {q.number}:</strong> {q.prompt}
              </div>
              {q.options.length > 0 ? (
                <div className="gg-telc-options">
                  {q.options.map((opt) => (
                    <div key={opt.key} className="gg-telc-option-row">
                      <span className="gg-telc-checkbox" />
                      <strong>{opt.key})</strong> {opt.label}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-1.5 text-xs text-slate-700">
                  {q.targetLabel ? (
                    <span className="font-bold text-slate-900 mr-1.5">{q.targetLabel}:</span>
                  ) : null}
                  <span>{q.notePrefix ?? ''} </span>
                  <span className="inline-block border-b border-slate-900 min-w-[150px] align-baseline">
                    &nbsp;
                  </span>
                  <span> {q.noteSuffix ?? ''}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Hören Teil 2: Radioinformationen MC a/b/c */}
      {mod.moduleId === 'hoeren-2' && (
        <div className="gg-telc-q-list">
          {mod.questions.map((q) => (
            <div key={q.number} className="gg-telc-q-item gg-telc-avoid-break">
              <div className="gg-telc-q-prompt">
                <strong>{q.number}.</strong> {q.prompt}
              </div>
              <div className="gg-telc-options">
                {q.options.map((opt) => (
                  <div key={opt.key} className="gg-telc-option-row">
                    <span className="gg-telc-checkbox" />
                    <strong>{opt.key})</strong> {opt.label}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hören Teil 3: A2 Alltagsgespräch Zuordnung a–i OR B1 Durchsagen Richtig/Falsch */}
      {mod.moduleId === 'hoeren-3' && (
        <>
          {mod.referenceList && mod.referenceList.length > 0 ? (
            <>
              <div className="gg-telc-box gg-telc-avoid-break">
                <div className="gg-telc-box-heading">
                  Auswahlmöglichkeiten (a–i · jeder Buchstabe passt höchstens einmal)
                </div>
                <div className="gg-telc-two-col">
                  {mod.referenceList.map((item) => (
                    <div key={item.key} className="gg-telc-ref-item">
                      <strong className="gg-telc-key">{item.key})</strong> {item.text}
                    </div>
                  ))}
                </div>
              </div>

              <div className="gg-telc-box gg-telc-avoid-break">
                <div className="gg-telc-box-heading">Zuordnung (Aufgaben 11–15)</div>
                <div className="gg-telc-situations-list">
                  {mod.questions.map((q) => (
                    <div key={q.number} className="gg-telc-situation-row gg-telc-avoid-break">
                      <span className="gg-telc-num">{q.number}.</span>
                      <span className="gg-telc-sit-text">{q.prompt}</span>
                      <span className="gg-telc-sit-box">Buchstabe: _____</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="gg-telc-q-list">
              {mod.questions.map((q) => (
                <div key={q.number} className="gg-telc-q-item gg-telc-avoid-break">
                  <div className="gg-telc-q-prompt">
                    <strong>{q.number}.</strong> {q.prompt}
                  </div>
                  <div className="gg-telc-options">
                    {q.options.map((opt) => (
                      <div key={opt.key} className="gg-telc-option-row">
                        <span className="gg-telc-checkbox" />
                        <strong>{opt.key})</strong> {opt.label}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

function StudentSchreibenSection({ mod }: { mod: PrintableSchreibenModule }) {
  const isB2Complaint = Boolean(mod.wordTargetLabelDe?.includes('150'));
  return (
    <section className="gg-telc-section gg-telc-avoid-break">
      <div className="gg-telc-section-bar">
        <h2 className="gg-telc-section-title">{mod.partTitleDe}</h2>
        <span className="gg-telc-section-meta">
          {mod.moduleId === 'schreiben-1'
            ? 'Formular (16–20)'
            : mod.wordTargetLabelDe ?? '30–40 Wörter'}
        </span>
      </div>
      <p className="gg-telc-instruction">{mod.instructionDe}</p>

      <div className="gg-telc-text-card gg-telc-avoid-break">
        <div className="gg-telc-text-header">
          <span className="gg-telc-text-label">Situation</span>
          {mod.formTitle ? <span className="gg-telc-text-title">{mod.formTitle}</span> : null}
        </div>
        <p className="gg-telc-paragraph whitespace-pre-line">{mod.situationDe}</p>
      </div>

      {/* Schreiben Teil 1: Formular mit 5 leeren Feldern */}
      {mod.moduleId === 'schreiben-1' && (
        <div className="gg-telc-box gg-telc-avoid-break">
          <div className="gg-telc-box-heading">{mod.formTitle ?? 'Formular'}</div>
          {mod.staticFields && mod.staticFields.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3 text-xs text-slate-700">
              {mod.staticFields.map((f, idx) => (
                <div key={idx} className="border border-slate-200 rounded px-2.5 py-1.5 bg-slate-50">
                  <span className="font-bold text-slate-800">{f.label}:</span> {f.value}
                </div>
              ))}
            </div>
          )}
          <div className="space-y-2.5">
            {(mod.questions ?? []).map((q) => (
              <div
                key={q.number}
                className="flex flex-wrap items-baseline justify-between gap-2 text-xs border-b border-slate-200 pb-2"
              >
                <span>
                  <strong className="text-slate-900">({q.number}) {q.prompt}:</strong>
                </span>
                <span className="inline-block border-b border-slate-900 min-w-[220px] flex-1 max-w-[340px]">
                  &nbsp;
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Schreiben Teil 2: Kurze Mitteilung (A2), Brief/E-Mail (B1), Beschwerdebrief (B2: 150–180 Wörter) */}
      {mod.moduleId === 'schreiben-2' && (
        <div className="gg-telc-box gg-telc-avoid-break">
          <div className="gg-telc-box-heading">
            {isB2Complaint
              ? 'Behandeln Sie drei der folgenden Punkte oder zwei Punkte + einen weiteren Aspekt (150–180 Wörter, Betreff, Anrede & Grußformel):'
              : (mod.contentPoints?.length ?? 0) >= 4
                ? 'Schreiben Sie zu allen 4 Leitpunkten (ca. 120–150 Wörter, Anrede und Gruß nicht vergessen):'
                : 'Schreiben Sie zu allen 3 Punkten (ca. 30–40 Wörter, Anrede und Gruß nicht vergessen):'}
          </div>
          {mod.contentPoints && mod.contentPoints.length > 0 && (
            <ul className="gg-telc-guiding-list mb-3">
              {mod.contentPoints.map((pt, idx) => (
                <li key={idx}>{pt.de}</li>
              ))}
            </ul>
          )}
          <div className="space-y-4 pt-2">
            {Array.from({
              length: isB2Complaint ? 16 : (mod.contentPoints?.length ?? 0) >= 4 ? 12 : 8,
            }).map((_, idx) => (
              <div key={idx} className="gg-telc-write-line" />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function StudentLesenSection({ mod }: { mod: PrintableLesenModule }) {
  const isMcListLesen1 = mod.moduleId === 'lesen-1' && mod.questionLayout === 'mc-list';

  return (
    <section className="gg-telc-section">
      <div className="gg-telc-section-bar">
        <h2 className="gg-telc-section-title">{mod.partTitleDe}</h2>
        {mod.durationMinutes ? (
          <span className="gg-telc-section-meta">ca. {mod.durationMinutes} Min.</span>
        ) : null}
      </div>
      <p className="gg-telc-instruction">{mod.instructionDe}</p>

      {/* Lesen Teil 1: Reference headings a-j (classic B1/B2 layout) */}
      {mod.moduleId === 'lesen-1' && !isMcListLesen1 && mod.referenceList && mod.referenceList.length > 0 && (
        <div className="gg-telc-box gg-telc-avoid-break">
          <div className="gg-telc-box-heading">Überschriften (a–j)</div>
          <div className="gg-telc-two-col">
            {mod.referenceList.map((item) => (
              <div key={item.key} className="gg-telc-ref-item">
                <strong className="gg-telc-key">{item.key})</strong> {item.text}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Texts (Lesen 1 or Lesen 2, e.g. Wegweiser or Zeitungsartikel) */}
      {mod.texts.length > 0 && (
        <div className="gg-telc-stack">
          {mod.texts.map((txt, idx) => (
            <div key={`${txt.label}-${idx}`} className="gg-telc-text-card gg-telc-avoid-break">
              <div className="gg-telc-text-header">
                <span className="gg-telc-text-label">{txt.label}</span>
                {txt.title ? <span className="gg-telc-text-title">{txt.title}</span> : null}
              </div>
              {txt.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="gg-telc-paragraph">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Lesen 1 compact answer bar (for matching-strip layout) */}
      {mod.moduleId === 'lesen-1' && !isMcListLesen1 && mod.questions.length > 0 && (
        <div className="gg-telc-answer-strip gg-telc-avoid-break">
          <span className="gg-telc-strip-label">Ihre Zuordnung:</span>
          {mod.questions.map((q) => (
            <span key={q.number} className="gg-telc-strip-cell">
              Text {q.number}: <span className="gg-telc-blank-box" />
            </span>
          ))}
        </div>
      )}

      {/* Lesen 1 MC list (telc A2 Wegweiser a/b/c) & Lesen 2 MC / R-F Questions */}
      {(mod.moduleId === 'lesen-2' || isMcListLesen1) && mod.questions.length > 0 && (
        <div className="gg-telc-q-list">
          {mod.questions.map((q) => (
            <div key={q.number} className="gg-telc-q-item gg-telc-avoid-break">
              <div className="gg-telc-q-prompt">
                <strong>{q.number}.</strong> {q.prompt}
              </div>
              <div className="gg-telc-options">
                {q.options.map((opt) => (
                  <div key={opt.key} className="gg-telc-option-row">
                    <span className="gg-telc-checkbox" />
                    <strong>{opt.key})</strong> {opt.label}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lesen 3: Situations + Notices */}
      {mod.moduleId === 'lesen-3' && (
        <>
          <div className="gg-telc-box gg-telc-avoid-break">
            <div className="gg-telc-box-heading">
              Situationen (ordnen Sie jeder Situation die passende Anzeige oder „x“ zu)
            </div>
            <div className="gg-telc-situations-list">
              {mod.questions.map((q) => (
                <div key={q.number} className="gg-telc-situation-row gg-telc-avoid-break">
                  <span className="gg-telc-num">{q.number}.</span>
                  <span className="gg-telc-sit-text">{q.prompt}</span>
                  <span className="gg-telc-sit-box">Anzeige: _____</span>
                </div>
              ))}
            </div>
          </div>

          {mod.referenceList && mod.referenceList.length > 0 && (
            <div className="gg-telc-notices-grid">
              {mod.referenceList.map((notice) => (
                <div key={notice.key} className="gg-telc-notice-card gg-telc-avoid-break">
                  <div className="gg-telc-notice-head">
                    <span className="gg-telc-notice-key">{notice.key.toUpperCase()}</span>
                    {notice.title ? <strong>{notice.title}</strong> : null}
                  </div>
                  <p className="gg-telc-notice-body">{notice.text}</p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

function StudentSbSection({ mod }: { mod: PrintableSprachbausteineModule }) {
  return (
    <section className="gg-telc-section">
      <div className="gg-telc-section-bar">
        <h2 className="gg-telc-section-title">{mod.partTitleDe}</h2>
      </div>
      <p className="gg-telc-instruction">{mod.instructionDe}</p>

      <div className="gg-telc-text-card gg-telc-avoid-break">
        <div className="gg-telc-text-header">
          <span className="gg-telc-text-title">{mod.textTitle}</span>
        </div>
        {mod.paragraphs.map((p, idx) => (
          <p key={idx} className="gg-telc-paragraph">
            {p}
          </p>
        ))}
      </div>

      {/* SB 1: a/b/c per gap */}
      {mod.moduleId === 'sprachbausteine-1' && (
        <div className="gg-telc-sb1-grid">
          {mod.questions.map((q) => (
            <div key={q.number} className="gg-telc-sb1-card gg-telc-avoid-break">
              <div className="gg-telc-sb1-num">Lücke {q.number}</div>
              <div className="gg-telc-sb1-opts">
                {q.options.map((opt) => (
                  <span key={opt.key} className="gg-telc-sb1-opt">
                    <span className="gg-telc-checkbox" /> {opt.key}) {opt.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SB 2: Word bank a-o + answer strip */}
      {mod.moduleId === 'sprachbausteine-2' && mod.wordBank && mod.wordBank.length > 0 && (
        <>
          <div className="gg-telc-box gg-telc-avoid-break">
            <div className="gg-telc-box-heading">Wortkasten (jedes Wort nur einmal verwenden)</div>
            <div className="gg-telc-wordbank-grid">
              {mod.wordBank.map((w) => (
                <div key={w.key} className="gg-telc-wordbank-item">
                  <strong>{w.key})</strong> {w.text}
                </div>
              ))}
            </div>
          </div>

          <div className="gg-telc-answer-strip gg-telc-avoid-break">
            <span className="gg-telc-strip-label">Antworten:</span>
            {mod.questions.map((q) => (
              <span key={q.number} className="gg-telc-strip-cell">
                {q.number}: <span className="gg-telc-blank-box" />
              </span>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function StudentMuendlichSection({
  mod,
  includeHelp,
}: {
  mod: PrintableMuendlichModule;
  includeHelp: boolean;
}) {
  return (
    <section className="gg-telc-section gg-telc-avoid-break">
      <div className="gg-telc-section-bar">
        <h2 className="gg-telc-section-title">{mod.partTitleDe}</h2>
        <span className="gg-telc-section-meta">Teilnehmer/in A &amp; B</span>
      </div>
      <p className="gg-telc-instruction">{mod.instructionDe}</p>

      <div className="gg-telc-oral-card">
        <div className="gg-telc-oral-topic">{mod.topicTitleDe}</div>

        {mod.articleParagraphs && mod.articleParagraphs.length > 0 && (
          <div className="gg-telc-oral-article">
            {mod.articleParagraphs.map((p, idx) => (
              <p key={idx} className="gg-telc-paragraph">
                {p}
              </p>
            ))}
          </div>
        )}

        <div className="gg-telc-oral-prompt">
          <strong>Aufgabe:</strong> {mod.promptDe}
        </div>

        {mod.guidingQuestions.length > 0 && (
          <ul className="gg-telc-guiding-list">
            {mod.guidingQuestions.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ul>
        )}

        {includeHelp && (
          <div className="gg-telc-help-box">
            <div className="gg-telc-box-heading">
              Redemittel &amp; Argumentationshilfe (optional auf Schülerblatt)
            </div>
            {mod.proArguments && mod.proArguments.length > 0 && (
              <div className="gg-telc-help-group">
                <strong>Pro-Argumente:</strong>
                <ul>
                  {mod.proArguments.map((item, idx) => (
                    <li key={idx}>{item.de}</li>
                  ))}
                </ul>
              </div>
            )}
            {mod.contraArguments && mod.contraArguments.length > 0 && (
              <div className="gg-telc-help-group">
                <strong>Contra-Argumente:</strong>
                <ul>
                  {mod.contraArguments.map((item, idx) => (
                    <li key={idx}>{item.de}</li>
                  ))}
                </ul>
              </div>
            )}
            {mod.solutionIdeas && mod.solutionIdeas.length > 0 && (
              <div className="gg-telc-help-group">
                <strong>Planungs- &amp; Lösungsideen:</strong>
                <ul>
                  {mod.solutionIdeas.map((item, idx) => (
                    <li key={idx}>{item.de}</li>
                  ))}
                </ul>
              </div>
            )}
            {mod.redemittel.length > 0 && (
              <div className="gg-telc-help-group">
                <strong>Nützliche Redemittel:</strong>
                <ul>
                  {mod.redemittel.map((item, idx) => (
                    <li key={idx}>{item.de}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function TeacherModuleSolutionSection({ mod }: { mod: PrintableExamModule }) {
  if (mod.kind === 'muendlich') {
    return (
      <section className="gg-telc-section gg-telc-avoid-break">
        <div className="gg-telc-section-bar gg-telc-section-bar-teacher">
          <h2 className="gg-telc-section-title">Muster-Lösungsansätze · {mod.partTitleDe}</h2>
        </div>
        <div className="gg-telc-solution-oral-box">
          <div className="gg-telc-oral-topic">{mod.topicTitleDe}</div>
          <p className="gg-telc-paragraph">
            <strong>Erwartungshorizont:</strong> {mod.modelApproachDe}
          </p>

          {mod.proArguments && mod.proArguments.length > 0 && (
            <div className="gg-telc-help-group">
              <strong>Pro-Argumente (Auswahl):</strong>
              <ul>
                {mod.proArguments.map((item, idx) => (
                  <li key={idx}>{item.de}</li>
                ))}
              </ul>
            </div>
          )}

          {mod.contraArguments && mod.contraArguments.length > 0 && (
            <div className="gg-telc-help-group">
              <strong>Contra-Argumente (Auswahl):</strong>
              <ul>
                {mod.contraArguments.map((item, idx) => (
                  <li key={idx}>{item.de}</li>
                ))}
              </ul>
            </div>
          )}

          {mod.solutionIdeas && mod.solutionIdeas.length > 0 && (
            <div className="gg-telc-help-group">
              <strong>Muster-Lösungsideen (Teil 3):</strong>
              <ul>
                {mod.solutionIdeas.map((item, idx) => (
                  <li key={idx}>{item.de}</li>
                ))}
              </ul>
            </div>
          )}

          {mod.redemittel.length > 0 && (
            <div className="gg-telc-help-group">
              <strong>Ziel-Redemittel:</strong>
              <ul>
                {mod.redemittel.map((item, idx) => (
                  <li key={idx}>
                    {item.de}
                    {item.ar ? (
                      <span dir="rtl" lang="ar" className="block text-[11px] text-slate-600 mt-0.5">
                        {item.ar}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {mod.sampleDialogue && mod.sampleDialogue.length > 0 && (
            <div className="gg-telc-help-group">
              <strong>Musterdialog (Teilnehmer/in A &amp; B):</strong>
              <ul>
                {mod.sampleDialogue.map((turn, idx) => (
                  <li key={idx}>
                    <strong>{turn.speaker}:</strong> {turn.text}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    );
  }

  if (mod.kind === 'schreiben') {
    return (
      <section className="gg-telc-section gg-telc-avoid-break">
        <div className="gg-telc-section-bar gg-telc-section-bar-teacher">
          <h2 className="gg-telc-section-title">Lösungsschlüssel &amp; Musterlösung · {mod.partTitleDe}</h2>
        </div>

        {mod.moduleId === 'schreiben-1' && mod.questions && mod.questions.length > 0 ? (
          <table className="gg-telc-sol-table">
            <thead>
              <tr>
                <th className="w-12">Nr.</th>
                <th className="w-44">Korrekte Eintragung</th>
                <th>Begründung (DE / AR)</th>
              </tr>
            </thead>
            <tbody>
              {mod.questions.map((q) => (
                <tr key={q.number} className="gg-telc-avoid-break">
                  <td className="gg-telc-sol-num">{q.number}</td>
                  <td className="gg-telc-sol-key">
                    <strong>{q.correctKey}</strong>
                  </td>
                  <td className="gg-telc-sol-exp">
                    <div>{q.explanationDe}</div>
                    {q.explanationAr ? (
                      <div dir="rtl" lang="ar" className="text-[11px] text-slate-600 mt-1">
                        {q.explanationAr}
                      </div>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="gg-telc-solution-oral-box space-y-3">
            {mod.contentPoints && mod.contentPoints.length > 0 && (
              <div className="gg-telc-help-group">
                <strong>
                  Bewertungskriterien (alle {mod.contentPoints.length} Leitpunkte + Betreff, Anrede
                  &amp; Gruß):
                </strong>
                <ul>
                  {mod.contentPoints.map((pt, idx) => (
                    <li key={idx}>
                      {pt.de}
                      {pt.ar ? (
                        <span dir="rtl" lang="ar" className="block text-[11px] text-slate-600">
                          {pt.ar}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {mod.redemittel && mod.redemittel.length > 0 && (
              <div className="gg-telc-help-group">
                <strong>Antwortideen &amp; Satzbausteine (Dozenten-Leitfaden):</strong>
                <ul>
                  {mod.redemittel.map((rm, idx) => (
                    <li key={idx}>
                      {rm.de}
                      {rm.ar ? (
                        <span dir="rtl" lang="ar" className="block text-[11px] text-slate-600">
                          {rm.ar}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {mod.modelSolutionDe && (
              <div className="border border-emerald-200 bg-emerald-50/50 rounded-lg p-3">
                <div className="text-xs font-extrabold text-emerald-900 uppercase tracking-wider mb-1">
                  Musterlösung (Deutsch)
                </div>
                <p className="text-xs text-slate-800 whitespace-pre-line leading-relaxed">
                  {mod.modelSolutionDe}
                </p>
              </div>
            )}

            {mod.modelSolutionAr && (
              <div
                dir="rtl"
                lang="ar"
                className="border border-slate-200 bg-slate-50 rounded-lg p-3"
              >
                <div className="text-xs font-extrabold text-slate-800 mb-1">
                  نموذج الإجابة باللغة العربية (للشرح والتوجيه)
                </div>
                <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                  {mod.modelSolutionAr}
                </p>
              </div>
            )}
          </div>
        )}
      </section>
    );
  }

  if (mod.kind === 'hoeren') {
    return (
      <section className="gg-telc-section">
        <div className="gg-telc-section-bar gg-telc-section-bar-teacher">
          <h2 className="gg-telc-section-title">
            Lösungsschlüssel &amp; Hör-Transkript · {mod.partTitleDe}
          </h2>
        </div>

        <table className="gg-telc-sol-table">
          <thead>
            <tr>
              <th className="w-12">Nr.</th>
              <th className="w-44">Korrekte Lösung</th>
              <th>Belegstelle &amp; Begründung (DE / AR)</th>
            </tr>
          </thead>
          <tbody>
            {mod.questions.map((q) => (
              <tr key={q.number} className="gg-telc-avoid-break">
                <td className="gg-telc-sol-num">{q.number}</td>
                <td className="gg-telc-sol-key">
                  <strong>{mod.moduleId === 'hoeren-1' ? q.correctKey : q.correctKey.toUpperCase()}</strong>
                  {q.correctLabel && q.correctLabel !== q.correctKey ? ` · ${q.correctLabel}` : ''}
                </td>
                <td className="gg-telc-sol-exp">
                  {q.evidenceQuote ? (
                    <div className="gg-telc-evidence">Beleg: „{q.evidenceQuote}“</div>
                  ) : null}
                  <div>{q.explanationDe}</div>
                  {q.explanationAr ? (
                    <div dir="rtl" lang="ar" className="text-[11px] text-slate-600 mt-1">
                      {q.explanationAr}
                    </div>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {mod.transcriptBlocks.length > 0 && (
          <div className="gg-telc-box mt-3">
            <div className="gg-telc-box-heading">
              Komplettes Hör-Transkript (Dozenten-Vorlesetext · {mod.partTitleDe})
            </div>
            <div className="space-y-2.5">
              {mod.transcriptBlocks.map((block, bIdx) => (
                <div
                  key={bIdx}
                  className="border border-slate-200 rounded-md p-2.5 bg-slate-50/70 gg-telc-avoid-break"
                >
                  <div className="text-xs font-extrabold text-slate-900 mb-1">{block.title}</div>
                  <div className="space-y-1 text-xs text-slate-700 leading-relaxed">
                    {block.lines.map((line, lIdx) => (
                      <p key={lIdx}>
                        <strong className="text-slate-900">{line.speaker}:</strong> {line.text}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="gg-telc-section">
      <div className="gg-telc-section-bar gg-telc-section-bar-teacher">
        <h2 className="gg-telc-section-title">Lösungsschlüssel · {mod.partTitleDe}</h2>
      </div>
      <table className="gg-telc-sol-table">
        <thead>
          <tr>
            <th className="w-12">Nr.</th>
            <th className="w-44">Korrekte Lösung</th>
            <th>Belegstelle &amp; Begründung (Dozenten-Hinweis)</th>
          </tr>
        </thead>
        <tbody>
          {mod.questions.map((q) => (
            <tr key={q.number} className="gg-telc-avoid-break">
              <td className="gg-telc-sol-num">{q.number}</td>
              <td className="gg-telc-sol-key">
                <strong>{q.correctKey.toUpperCase()}</strong>
                {q.correctLabel ? ` · ${q.correctLabel}` : ''}
              </td>
              <td className="gg-telc-sol-exp">
                {q.evidenceQuote ? (
                  <div className="gg-telc-evidence">Beleg: „{q.evidenceQuote}“</div>
                ) : null}
                <div>{q.explanationDe}</div>
                {q.explanationAr ? (
                  <div dir="rtl" lang="ar" className="text-[11px] text-slate-600 mt-1">
                    {q.explanationAr}
                  </div>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function OfficialTelcOralRubricBlock({ rubric }: { rubric: TelcOralRubricModel }) {
  return (
    <section
      className="gg-telc-rubric-sheet gg-telc-break-before"
      data-testid="telc-oral-assessment-rubric"
    >
      <div className="gg-telc-rubric-banner">
        <div>
          <div className="gg-telc-eyebrow-red">OFFIZIELLE TELC-BEWERTUNGS-CHECKLISTE</div>
          <h2 className="gg-telc-rubric-title">
            Bewertungsbogen Mündliche Prüfung · telc Deutsch {rubric.level} (Teil 1, Teil 2 &amp; Teil 3)
          </h2>
        </div>
        <div className="gg-telc-rubric-badge">Paarprüfung (A &amp; B)</div>
      </div>

      {/* 1. Header fields for Candidate A & B + Examiner + Level + Date */}
      <div className="gg-telc-rubric-meta-box gg-telc-avoid-break">
        <div className="gg-telc-rubric-meta-row">
          <span>
            <strong>Teilnehmer/in A (Name):</strong> ______________________________
          </span>
          <span>
            <strong>Teilnehmer/in B (Name):</strong> ______________________________
          </span>
        </div>
        <div className="gg-telc-rubric-meta-row gg-telc-rubric-meta-row-sub">
          <span>
            <strong>Prüfer/in:</strong> {rubric.examinerName}
          </span>
          <span>
            <strong>Niveau:</strong> telc Deutsch {rubric.level}
          </span>
          <span>
            <strong>Datum:</strong> ____.____.20____
          </span>
        </div>
      </div>

      {/* Grade Legend */}
      <div className="gg-telc-grade-legend gg-telc-avoid-break">
        <strong>Bewertungsstufen:</strong>{' '}
        {rubric.gradeLegend.map((g, idx) => (
          <span key={g.code}>
            <strong>{g.code}</strong> = {g.labelDe}
            {idx < rubric.gradeLegend.length - 1 ? '  |  ' : ''}
          </span>
        ))}
      </div>

      {/* 2. Official Checkable Assessment Matrix */}
      <table className="gg-telc-rubric-table">
        <thead>
          <tr>
            <th>Prüfungsteil / Bewertungskriterium</th>
            <th style={{ width: '68px', textAlign: 'center' }}>Anteil</th>
            <th style={{ width: '165px', textAlign: 'center' }}>Teilnehmer/in A</th>
            <th style={{ width: '165px', textAlign: 'center' }}>Teilnehmer/in B</th>
          </tr>
        </thead>
        <tbody>
          <tr className="gg-telc-rubric-group-row">
            <td colSpan={4}>
              I. Inhaltliche Angemessenheit &amp; Aufgabenbewältigung (Teil 1–3)
            </td>
          </tr>
          {rubric.taskRows.map((row) => (
            <tr key={row.id} className="gg-telc-avoid-break">
              <td>
                <div className="gg-telc-crit-title">
                  {row.titleDe}
                  {row.selectedForExam ? (
                    <span className="gg-telc-crit-selected"> · im Bogen enthalten</span>
                  ) : null}
                </div>
                <div className="gg-telc-crit-sub">{row.subtitleDe}</div>
              </td>
              <td className="gg-telc-crit-weight">{row.maxPointsPerCriterion}</td>
              <td className="gg-telc-grade-cell">
                <span>☐ A</span>
                <span>☐ B</span>
                <span>☐ C</span>
                <span>☐ D</span>
              </td>
              <td className="gg-telc-grade-cell">
                <span>☐ A</span>
                <span>☐ B</span>
                <span>☐ C</span>
                <span>☐ D</span>
              </td>
            </tr>
          ))}

          <tr className="gg-telc-rubric-group-row">
            <td colSpan={4}>
              II. Sprachliche Angemessenheit (über alle 3 Teile der mündlichen Prüfung)
            </td>
          </tr>
          {rubric.languageRows.map((row) => (
            <tr key={row.id} className="gg-telc-avoid-break">
              <td>
                <div className="gg-telc-crit-title">{row.titleDe}</div>
                <div className="gg-telc-crit-sub">{row.subtitleDe}</div>
              </td>
              <td className="gg-telc-crit-weight">{row.maxPointsPerCriterion}</td>
              <td className="gg-telc-grade-cell">
                <span>☐ A</span>
                <span>☐ B</span>
                <span>☐ C</span>
                <span>☐ D</span>
              </td>
              <td className="gg-telc-grade-cell">
                <span>☐ A</span>
                <span>☐ B</span>
                <span>☐ C</span>
                <span>☐ D</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 3. Total Score, Pass Threshold & Feedback Notes */}
      <div className="gg-telc-rubric-summary gg-telc-avoid-break">
        <div className="gg-telc-rubric-summary-title">
          Gesamtpunktzahl Mündlich (Bestehensgrenze 60 %: {rubric.passThresholdPoints} /{' '}
          {rubric.maxTotalPoints} Punkte)
        </div>
        <div className="gg-telc-rubric-score-grid">
          <div className="gg-telc-rubric-score-line">
            <strong>Teiln. A:</strong> ______ / {rubric.maxTotalPoints} Punkte{' '}
            <span className="gg-telc-pass-check">(Bestanden: ☐ Ja / ☐ Nein)</span>
          </div>
          <div className="gg-telc-rubric-score-line">
            <strong>Teiln. B:</strong> ______ / {rubric.maxTotalPoints} Punkte{' '}
            <span className="gg-telc-pass-check">(Bestanden: ☐ Ja / ☐ Nein)</span>
          </div>
        </div>
      </div>

      <div className="gg-telc-rubric-feedback gg-telc-avoid-break">
        <div className="gg-telc-rubric-feedback-title">
          Individuelles Feedback für die Nachbesprechung
        </div>
        <div className="gg-telc-feedback-cols">
          <div className="gg-telc-feedback-col">
            <div className="gg-telc-feedback-who">Teilnehmer/in A (Stärken &amp; Tipps):</div>
            <div className="gg-telc-write-line" />
            <div className="gg-telc-write-line" />
            <div className="gg-telc-write-line" />
          </div>
          <div className="gg-telc-feedback-col">
            <div className="gg-telc-feedback-who">Teilnehmer/in B (Stärken &amp; Tipps):</div>
            <div className="gg-telc-write-line" />
            <div className="gg-telc-write-line" />
            <div className="gg-telc-write-line" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function TelcExamSheetRenderer({ doc, variant }: TelcExamSheetRendererProps) {
  return (
    <div
      className={
        variant === 'preview'
          ? 'gg-telc-preview-sheet relative overflow-hidden bg-white border border-slate-200 rounded-xl shadow-xs p-5 sm:p-8 text-slate-900'
          : 'gg-telc-print-sheet'
      }
      data-sheet-mode={doc.mode}
      data-sheet-level={doc.level}
    >
      {/* Centered GoGermany Logo Filigran in Preview Mode (Print mode uses fixed page-centered watermark in portal) */}
      {variant === 'preview' && (
        <div
          aria-hidden="true"
          data-testid="telc-sheet-preview-watermark"
          className="pointer-events-none select-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
        >
          <img
            src={LOGO_SRC}
            alt=""
            className="h-[300px] w-[300px] rounded-full object-cover opacity-[0.075]"
          />
        </div>
      )}

      {/* Official GoGermany Dozent-Studio Header (Logo Ganz Oben) */}
      <header className="gg-telc-header relative z-10">
        <div className="gg-telc-header-brand-row">
          <img
            src={LOGO_SRC}
            alt="GoGermany Logo — Prof. Khalid"
            data-testid="telc-sheet-top-logo"
            className="gg-telc-header-logo"
          />
          <div className="gg-telc-header-brand-text">
            <div className="gg-telc-header-top">
              <span className="gg-telc-eyebrow-red">{doc.headerLeftRed}</span>
              <span className="gg-telc-eyebrow-navy">{doc.headerRightNavy}</span>
            </div>

            <h1 className="gg-telc-main-title">{doc.examTitle}</h1>
            <p className="gg-telc-main-sub">
              {doc.isTeacherSheet
                ? `Separater Dozenten-Lösungsschlüssel für ${doc.modules.length} ausgewählte Module · ${doc.sourceLabelDe}`
                : doc.examSubtitle}
            </p>
          </div>
        </div>

        {/* Three-part bordered Student Name / Course / Date Frame */}
        {!doc.isTeacherSheet ? (
          <div className="gg-telc-meta-frame">
            <div className="gg-telc-meta-cell">
              <span className="gg-telc-meta-label">Name:</span>
              <span className="gg-telc-meta-line" />
            </div>
            <div className="gg-telc-meta-cell">
              <span className="gg-telc-meta-label">Kurs / Gruppe:</span>
              <span className="gg-telc-meta-line" />
            </div>
            <div className="gg-telc-meta-cell">
              <span className="gg-telc-meta-label">Datum:</span>
              <span className="gg-telc-meta-line" />
            </div>
          </div>
        ) : (
          <div className="gg-telc-teacher-meta">
            <span>
              <strong>Prüfer/in:</strong> Prof. Khalid
            </span>
            <span>
              <strong>Niveau:</strong> telc Deutsch {doc.level}
            </span>
            <span>
              <strong>Module:</strong> {doc.selectedModuleIds.length} ausgewählt
            </span>
            {doc.oralRubric ? (
              <span className="gg-telc-teacher-rubric-note">
                inkl. telc-Bewertungs-Checkliste (Teiln. A &amp; B)
              </span>
            ) : null}
          </div>
        )}
      </header>

      {/* Body Modules */}
      <div className="gg-telc-body relative z-10">
        {doc.modules.map((mod) => {
          if (doc.isTeacherSheet) {
            return <TeacherModuleSolutionSection key={mod.moduleId} mod={mod} />;
          }
          if (mod.kind === 'hoeren') {
            return <StudentHoerenSection key={mod.moduleId} mod={mod} />;
          }
          if (mod.kind === 'lesen') {
            return <StudentLesenSection key={mod.moduleId} mod={mod} />;
          }
          if (mod.kind === 'sprachbausteine') {
            return <StudentSbSection key={mod.moduleId} mod={mod} />;
          }
          if (mod.kind === 'schreiben') {
            return <StudentSchreibenSection key={mod.moduleId} mod={mod} />;
          }
          return (
            <StudentMuendlichSection
              key={mod.moduleId}
              mod={mod}
              includeHelp={doc.includeSpeakingHelpOnStudentSheet}
            />
          );
        })}

        {/* Conditional Official telc Oral Assessment Checklist (Teacher Mode + >=1 Oral Module) */}
        {doc.isTeacherSheet && doc.oralRubric ? (
          <OfficialTelcOralRubricBlock rubric={doc.oralRubric} />
        ) : null}
      </div>

      {/* Footer */}
      <footer className="gg-telc-footer relative z-10">
        <span>{doc.footerLeft}</span>
        <span>{doc.footerRight}</span>
      </footer>
    </div>
  );
}
