import type { ExamCenterLevel } from '../../types/examCenter';

export interface ExamRedemittelPhrase {
  de: string;
  ar: string;
  register: 'formell' | 'halbformell' | 'informell' | 'akademisch';
}

export interface ExamRedemittelGroup {
  id: string;
  levels: ExamCenterLevel[];
  skill: 'schreiben' | 'sprechen';
  purposeDe: string;
  purposeAr: string;
  applicableExams: string;
  phrases: ExamRedemittelPhrase[];
}

export interface ExamModelTemplate {
  id: string;
  level: ExamCenterLevel;
  skill: 'schreiben' | 'sprechen';
  providers: string;
  titleDe: string;
  titleAr: string;
  structureStepsDe: string[];
  templateDe: string;
  tipAr: string;
}

export interface LevelStrategyBlueprint {
  level: ExamCenterLevel;
  headlineDe: string;
  headlineAr: string;
  goetheVsTelcVsOesd: {
    aspectDe: string;
    goethe: string;
    telc: string;
    oesd: string;
  }[];
  timePlan: {
    partDe: string;
    budgetDe: string;
    tacticDe: string;
    tacticAr: string;
  }[];
  examinerRubric: {
    criterionDe: string;
    criterionAr: string;
    howToScoreFullMarksDe: string;
  }[];
  fatalMistakes: {
    mistakeDe: string;
    fixDe: string;
    fixAr: string;
  }[];
}

export const EXAM_REDEMITTEL_GROUPS: ExamRedemittelGroup[] = [
  {
    id: 'rm-schr-anrede-schluss',
    levels: ['A1', 'A2', 'B1', 'B2'],
    skill: 'schreiben',
    purposeDe: 'Formelle E-Mail & Brief (Anrede, Anlass, Schluss)',
    purposeAr: 'البريد والرسالة الرسمية (التحية، سبب المراسلة، الخاتمة)',
    applicableExams: 'Goethe A1–B2 · telc A1–B2 · ÖSD A1–B2',
    phrases: [
      { de: 'Sehr geehrte Damen und Herren,', ar: 'سيداتي وسادتي المحترمون،', register: 'formell' },
      { de: 'Ich schreibe Ihnen, weil ich mich für … interessiere.', ar: 'أكتب لكم لأنني مهتم بـ ...', register: 'formell' },
      { de: 'Hiermit möchte ich mich über … informieren / beschweren.', ar: 'أودّ بموجب هذه الرسالة الاستفسار / التقدم بشكوى حول ...', register: 'formell' },
      { de: 'Ich wäre Ihnen sehr dankbar, wenn Sie mir bis zum … antworten könnten.', ar: 'سأكون ممتناً جداً لو أمكنكم الرد عليّ قبل تاريخ ...', register: 'formell' },
      { de: 'Über eine baldige Rückmeldung würde ich mich sehr freuen.', ar: 'سأكون سعيداً جداً بردّكم القريب.', register: 'formell' },
      { de: 'Für Rückfragen stehe ich Ihnen jederzeit gerne zur Verfügung.', ar: 'لأي استفسارات أنا رهن إشارتكم في أي وقت.', register: 'formell' },
    ],
  },
  {
    id: 'rm-schr-beschwerde',
    levels: ['B1', 'B2', 'C1'],
    skill: 'schreiben',
    purposeDe: 'Beschwerde & Reklamation (höflich, aber bestimmt)',
    purposeAr: 'رسالة الشكوى والمطالبة بالتعويض بأسلوب رسمي حازم',
    applicableExams: 'telc B2 · Goethe B2 · ÖSD B2',
    phrases: [
      { de: 'Leider entsprach Ihre Leistung nicht den Angaben in Ihrer Anzeige.', ar: 'للأسف لم تطابق خدمتكم ما ورد في إعلانكم.', register: 'formell' },
      { de: 'Zu meiner großen Enttäuschung musste ich feststellen, dass …', ar: 'لشديد خيبة أملي اضطررت لملاحظة أن ...', register: 'formell' },
      { de: 'Ich fordere Sie daher höflich auf, den Mangel bis zum … zu beheben.', ar: 'أطلب منكم بكل احترام إصلاح الخلل قبل تاريخ ...', register: 'formell' },
      { de: 'Sollte ich bis zu diesem Termin keine Antwort erhalten, sehe ich mich gezwungen, weitere Schritte einzuleiten.', ar: 'إذا لم أتلقّ رداً قبل هذا الموعد فسأضطر لاتخاذ خطوات إضافية.', register: 'formell' },
    ],
  },
  {
    id: 'rm-schr-eroerterung',
    levels: ['B2', 'C1', 'C2'],
    skill: 'schreiben',
    purposeDe: 'Stellungnahme, Forumsbeitrag & Erörterung (Pro/Contra & Fazit)',
    purposeAr: 'المقال الجدلي وإبداء الرأي والموازنة والخاتمة الأكاديمية',
    applicableExams: 'Goethe B2/C1/C2 · telc C1 Hochschule · ÖSD B2/C1/C2',
    phrases: [
      { de: 'In der öffentlichen Debatte wird derzeit intensiv diskutiert, inwieweit …', ar: 'يدور حالياً نقاش عام مكثف حول مدى ...', register: 'akademisch' },
      { de: 'Ein wesentliches Argument für diese Position besteht darin, dass …', ar: 'تتمثل إحدى الحجج الجوهرية المؤيدة لهذا الموقف في أن ...', register: 'akademisch' },
      { de: 'Dem lässt sich jedoch entgegenhalten, dass …', ar: 'إلا أنه يمكن الاعتراض على ذلك بأن ...', register: 'akademisch' },
      { de: 'Wägt man sämtliche Vor- und Nachteile sorgfältig ab, gelangt man zu dem Schluss, dass …', ar: 'عند الموازنة الدقيقة بين كافة المزايا والعيوب نصل إلى نتيجة مفادها أن ...', register: 'akademisch' },
      { de: 'Abschließend lässt sich festhalten, dass eine differenzierte Lösung erforderlich ist.', ar: 'وختاماً يمكن القول إن ثمة حاجة إلى حل متوازن ودقيق.', register: 'akademisch' },
    ],
  },
  {
    id: 'rm-schr-grafik',
    levels: ['B2', 'C1', 'C2'],
    skill: 'schreiben',
    purposeDe: 'Grafik- und Statistikbeschreibung (C1 Hochschule / ÖSD / Goethe)',
    purposeAr: 'وصف الرسوم البيانية والإحصائيات بدقة أكاديمية',
    applicableExams: 'telc C1 Hochschule · Goethe C1 · ÖSD B2/C1',
    phrases: [
      { de: 'Die vorliegende Grafik liefert Informationen über … (Quelle: …).', ar: 'يقدم الرسم البياني المعروض معلومات حول ... (المصدر: ...).', register: 'akademisch' },
      { de: 'Aus den Daten geht eindeutig hervor, dass der Anteil zwischen … und … stark gestiegen ist.', ar: 'يتضح جلياً من البيانات أن النسبة ارتفعت بقوة بين ... و ...', register: 'akademisch' },
      { de: 'Auffällig ist insbesondere der deutliche Rückgang im Bereich …', ar: 'اللافت للنظر بشكل خاص هو التراجع الملحوظ في مجال ...', register: 'akademisch' },
      { de: 'Während der Wert bei Gruppe A stagniert, hat er sich bei Gruppe B nahezu verdoppelt.', ar: 'بينما استقرت القيمة لدى المجموعة A، تضاعفت تقريباً لدى المجموعة B.', register: 'akademisch' },
    ],
  },
  {
    id: 'rm-spr-planen',
    levels: ['A1', 'A2', 'B1', 'B2'],
    skill: 'sprechen',
    purposeDe: 'Gemeinsam planen, vorschlagen & Kompromiss finden',
    purposeAr: 'التخطيط المشترك وتقديم الاقتراحات والوصول لحل وسط',
    applicableExams: 'Goethe A2/B1 · telc A2/B1/B2 · ÖSD A2/B1',
    phrases: [
      { de: 'Wie wäre es, wenn wir uns am Samstag um 15 Uhr treffen?', ar: 'ما رأيك لو التقينا يوم السبت الساعة الثالثة بعد الظهر؟', register: 'informell' },
      { de: 'Das ist ein guter Vorschlag, allerdings habe ich vormittags schon einen Termin.', ar: 'هذا اقتراح جيد، لكن لديّ موعد في الفترة الصباحية.', register: 'halbformell' },
      { de: 'Ich hätte da eine andere Idee: Könnten wir nicht …?', ar: 'لديّ فكرة أخرى: ألا يمكننا أن ...؟', register: 'halbformell' },
      { de: 'Einverstanden! Ich kümmere mich um …, und du übernimmst … – abgemacht?', ar: 'موافق! أنا أتكفل بـ ... وأنت تتولى ... اتفقنا؟', register: 'informell' },
    ],
  },
  {
    id: 'rm-spr-vortrag-diskussion',
    levels: ['B1', 'B2', 'C1', 'C2'],
    skill: 'sprechen',
    purposeDe: 'Präsentation strukturieren, diskutieren & Rückfragen meistern',
    purposeAr: 'هيكلة العرض التقديمي وخوض النقاش والرد على أسئلة الممتحنين',
    applicableExams: 'Goethe B1–C2 · telc B2–C2 · ÖSD B1–C2',
    phrases: [
      { de: 'Mein Vortrag gliedert sich in drei Teile: Zunächst …, anschließend … und abschließend …', ar: 'ينقسم عرضي إلى ثلاثة أجزاء: أولاً ... ثم ... وختاماً ...', register: 'halbformell' },
      { de: 'Vielen Dank für Ihren interessanten Beitrag! Dazu möchte ich eine Frage stellen:', ar: 'شكراً جزيلاً على عرضك الشيق! أودّ طرح سؤال حول ذلك:', register: 'formell' },
      { de: 'Da stimme ich Ihnen teilweise zu, möchte aber einen wichtigen Punkt ergänzen:', ar: 'أوافقك جزئياً في ذلك، غير أنني أود إضافة نقطة مهمة:', register: 'formell' },
      { de: 'Darüber habe ich so noch nicht nachgedacht – ein spannender Aspekt! Aus meiner Sicht …', ar: 'لم أفكر في الأمر من هذه الزاوية من قبل — جانب مثير! من وجهة نظري ...', register: 'akademisch' },
    ],
  },
  {
    id: 'rm-einleitung-all',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    skill: 'schreiben',
    purposeDe: 'Einleitung: Thema, Brief, E-Mail & Vortrag souverän eröffnen',
    purposeAr: 'المقدمة: افتتاح الرسالة أو الموضوع أو العرض التقديمي بأسلوب احترافي',
    applicableExams: 'Goethe A1–C2 · telc A1–C2 · ÖSD A1–C2',
    phrases: [
      { de: 'Liebe/r …, vielen Dank für deine Nachricht! Ich schreibe dir heute, weil … (A1/A2)', ar: 'عزيزي/عزيزتي ... شكراً على رسالتك! أكتب لك اليوم لأن ... (A1/A2)', register: 'informell' },
      { de: 'Ich möchte heute kurz über das Thema … sprechen, da es im Alltag sehr wichtig ist. (B1)', ar: 'أود اليوم التحدث باختصار عن موضوع ... لأنه مهم جداً في الحياة اليومية. (B1)', register: 'halbformell' },
      { de: 'Das Thema „…“ gewinnt in unserer Gesellschaft zunehmend an Bedeutung. (B2)', ar: 'يكتسب موضوع "..." أهمية متزايدة في مجتمعنا. (B2)', register: 'formell' },
      { de: 'Angesichts aktueller Entwicklungen stellt sich die zentrale Frage, inwiefern … (C1/C2)', ar: 'في ظل التطورات الراهنة يطرح السؤال المحوري نفسه حول مدى ... (C1/C2)', register: 'akademisch' },
    ],
  },
  {
    id: 'rm-meinung-aeussern-all',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    skill: 'sprechen',
    purposeDe: 'Meinung äußern: Eigenen Standpunkt klar begründen',
    purposeAr: 'إبداء الرأي: التعبير عن موقفك الشخصي وتبريره بوضوح',
    applicableExams: 'Goethe A1–C2 · telc A1–C2 · ÖSD A1–C2',
    phrases: [
      { de: 'Ich finde das sehr gut / praktisch, weil … (A1/A2)', ar: 'أجد ذلك جيداً جداً / عملياً لأن ... (A1/A2)', register: 'informell' },
      { de: 'Meiner Meinung nach ist es besonders wichtig, dass … (B1)', ar: 'في رأيي من المهم بشكل خاص أن ... (B1)', register: 'halbformell' },
      { de: 'Ich vertrete den Standpunkt, dass … – vor allem aus folgendem Grund: … (B2)', ar: 'أتبنّى وجهة النظر القائلة بأن ... — وخاصةً للسبب التالي: ... (B2)', register: 'formell' },
      { de: 'Aus meiner Sicht greift eine pauschale Bewertung zu kurz; vielmehr sollte man bedenken, dass … (C1/C2)', ar: 'من منظوري يبدو التقييم العام قاصراً؛ بل ينبغي الأخذ بعين الاعتبار أن ... (C1/C2)', register: 'akademisch' },
    ],
  },
  {
    id: 'rm-vor-und-nachteile-all',
    levels: ['A2', 'B1', 'B2', 'C1', 'C2'],
    skill: 'schreiben',
    purposeDe: 'Vor- und Nachteile abwägen (Pro & Contra)',
    purposeAr: 'الموازنة بين المزايا والعيوب (الإيجابيات والسلبيات)',
    applicableExams: 'Goethe A2–C2 · telc A2–C2 · ÖSD A2–C2',
    phrases: [
      { de: 'Ein großer Vorteil ist …, aber ein Nachteil ist leider … (A2/B1)', ar: 'من المزايا الكبيرة ...، لكن من العيوب للأسف ... (A2/B1)', register: 'halbformell' },
      { de: 'Einerseits spart man viel Zeit, andererseits entstehen höhere Kosten. (B1/B2)', ar: 'من ناحية يوفر المرء الكثير من الوقت، ومن ناحية أخرى تنشأ تكاليف أعلى. (B1/B2)', register: 'formell' },
      { de: 'Zwar bietet dieses Modell hohe Flexibilität, jedoch birgt es auch gewisse Risiken. (B2/C1)', ar: 'صحيح أن هذا النموذج يوفر مرونة عالية، غير أنه ينطوي أيضاً على بعض المخاطر. (B2/C1)', register: 'formell' },
      { de: 'Den unbestreitbaren Vorzügen stehen erhebliche strukturelle Nachteile gegenüber. (C1/C2)', ar: 'في مقابل المزايا التي لا يمكن إنكارها، توجد عيوب هيكلية كبيرة. (C1/C2)', register: 'akademisch' },
    ],
  },
  {
    id: 'rm-vorschlaege-machen-all',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    skill: 'sprechen',
    purposeDe: 'Vorschläge machen & Lösungen entwickeln',
    purposeAr: 'تقديم الاقتراحات وتطوير الحلول العملية',
    applicableExams: 'Goethe A1–C2 · telc A1–C2 · ÖSD A1–C2',
    phrases: [
      { de: 'Wollen wir am Samstag zusammen …? / Hast du am Freitag Zeit? (A1/A2)', ar: 'هل نريد يوم السبت أن ... معاً؟ / هل لديك وقت يوم الجمعة؟ (A1/A2)', register: 'informell' },
      { de: 'Ich schlage vor, dass wir zuerst … und danach … (B1)', ar: 'أقترح أن نقوم أولاً بـ ... وبعد ذلك بـ ... (B1)', register: 'halbformell' },
      { de: 'Eine sinnvolle Lösung wäre es, wenn wir gemeinsam … organisieren könnten. (B2)', ar: 'سيكون حلاً منطقياً لو استطعنا تنظيم ... معاً. (B2)', register: 'formell' },
      { de: 'Als tragfähiger Kompromiss böte sich an, schrittweise … einzuführen. (C1/C2)', ar: 'كحل وسط قابل للاستمرار يُمكن طرح إدخال ... بشكل تدريجي. (C1/C2)', register: 'akademisch' },
    ],
  },
  {
    id: 'rm-hoeflich-ablehnen-all',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    skill: 'sprechen',
    purposeDe: 'Höflich ablehnen, widersprechen & Alternativen nennen',
    purposeAr: 'الرفض المهذّب وإبداء الاعتراض وتقديم بديل',
    applicableExams: 'Goethe A1–C2 · telc A1–C2 · ÖSD A1–C2',
    phrases: [
      { de: 'Tut mir leid, aber da habe ich leider keine Zeit. Passt es dir am Sonntag? (A1/A2)', ar: 'آسف، لكن للأسف ليس لديّ وقت حينها. هل يناسبك يوم الأحد؟ (A1/A2)', register: 'informell' },
      { de: 'Das klingt zwar gut, aber ich sehe das ein bisschen anders, weil … (B1)', ar: 'يبدو ذلك جيداً، لكنني أرى الأمر بشكل مختلف قليلاً لأن ... (B1)', register: 'halbformell' },
      { de: 'Ich verstehe Ihren Einwand, muss diesen Vorschlag jedoch leider ablehnen, da … (B2)', ar: 'أتفهم اعتراضك، غير أنني مضطر للأسف لرفض هذا الاقتراح لأن ... (B2)', register: 'formell' },
      { de: 'Bei allem Verständnis für diese Argumentation vermag mich dieser Ansatz nicht zu überzeugen. (C1/C2)', ar: 'مع كل التفهم لهذا الطرح، فإن هذا المقترح لا يقنعني. (C1/C2)', register: 'akademisch' },
    ],
  },
  {
    id: 'rm-schlussformeln-all',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    skill: 'schreiben',
    purposeDe: 'Schlussformeln: Fazit, Dank & offizielle Verabschiedung',
    purposeAr: 'عبارات الخاتمة: الخلاصة والشكر والختام الرسمي',
    applicableExams: 'Goethe A1–C2 · telc A1–C2 · ÖSD A1–C2',
    phrases: [
      { de: 'Bitte antworte mir bald! Bis dann und viele Grüße, … (A1/A2)', ar: 'أرجو أن ترد عليّ قريباً! إلى اللقاء وأطيب التحيات، ... (A1/A2)', register: 'informell' },
      { de: 'Vielen Dank im Voraus für Ihre Hilfe und Ihre schnelle Antwort. Mit freundlichen Grüßen (B1/B2)', ar: 'شكراً جزيلاً مسبقاً على مساعدتكم وردكم السريع. مع أطيب التحيات (B1/B2)', register: 'formell' },
      { de: 'Zusammenfassend lässt sich festhalten, dass ein ausgewogener Mittelweg am sinnvollsten ist. (B2/C1)', ar: 'وختاماً يمكن القول إن الحل الوسط المتوازن هو الأنسب. (B2/C1)', register: 'formell' },
      { de: 'Abschließend bleibt zu konstatieren, dass nachhaltige Lösungen nur im Dialog gelingen. (C1/C2)', ar: 'وفي الختام لا بد من التأكيد أن الحلول المستدامة لا تتحقق إلا عبر الحوار. (C1/C2)', register: 'akademisch' },
    ],
  },
];

export const EXAM_MODEL_TEMPLATES: ExamModelTemplate[] = [
  {
    id: 'tpl-b1-email',
    level: 'B1',
    skill: 'schreiben',
    providers: 'Goethe B1 · telc B1 · ÖSD B1',
    titleDe: 'Perfektes B1-Grundgerüst: Halbformelle / Formelle E-Mail',
    titleAr: 'الهيكل الذهبي لرسالة البريد الإلكتروني في امتحان B1',
    structureStepsDe: [
      '1. Betreff + passende Anrede (Sehr geehrte/r …)',
      '2. Grund des Schreibens in 1–2 Sätzen',
      '3. Jeder Leitpunkt = 2–3 klare Sätze mit Konnektoren (weil, deshalb, außerdem)',
      '4. Höfliche Bitte um Rückmeldung + Grußformel',
    ],
    templateDe: `Betreff: [Kurzer klarer Anlass]

Sehr geehrte Frau [Nachname] / Sehr geehrte Damen und Herren,

ich schreibe Ihnen, weil [Grund des Schreibens nennen].

Zunächst möchte ich Ihnen mitteilen, dass [Leitpunkt 1 + Begründung mit weil/da]. Außerdem ist es mir wichtig zu erwähnen, dass [Leitpunkt 2].

Deshalb möchte ich Sie freundlich fragen, ob [Leitpunkt 3 / konkreter Vorschlag].

Über eine kurze Rückmeldung bis zum [Datum] würde ich mich sehr freuen. Vielen Dank im Voraus!

Mit freundlichen Grüßen
[Vor- und Nachname]`,
    tipAr: 'في B1 يكفي أن تعالج كل نقطة في فقرة قصيرة مرتبة مع استخدام weil / deshalb / ob لتحصل على علامة عالية.',
  },
  {
    id: 'tpl-b2-forum',
    level: 'B2',
    skill: 'schreiben',
    providers: 'Goethe B2 · telc B2 · ÖSD B2',
    titleDe: 'B2-Meistervorlage: Forumsbeitrag / Stellungnahme (150–200 Wörter)',
    titleAr: 'القالب الاحترافي لمقال الرأي في B2',
    structureStepsDe: [
      '1. Aktualität des Themas + eigene Position',
      '2. Zwei starke Pro-Argumente + konkretes Alltagsbeispiel',
      '3. Ein Gegenargument anerkennen (Zwar…aber / Einerseits…andererseits)',
      '4. Eigene Lösung + klares Fazit',
    ],
    templateDe: `Das Thema „[Thema]“ ist derzeit hochaktuell und betrifft viele Menschen im Alltag. Meiner Meinung nach überwiegen die Vorteile, sofern klare Rahmenbedingungen gelten.

Ein entscheidender Grund dafür ist, dass [Argument 1]. Darüber hinaus führt dies dazu, dass [Argument 2 + Beispiel].

Andererseits darf man nicht übersehen, dass [Gegenargument / Nachteil]. Gerade deshalb sollte man [konkreter Verbesserungsvorschlag].

Zusammenfassend lässt sich sagen, dass [klares Schlussfazit in einem prägnanten Satz].`,
    tipAr: 'احرص في B2 على عدم تكرار نفس أداة الربط؛ استخدم مزيجاً من: Darüber hinaus / Andererseits / Zwar...aber / Zusammenfassend.',
  },
  {
    id: 'tpl-c1-eroerterung',
    level: 'C1',
    skill: 'schreiben',
    providers: 'telc C1 Hochschule · Goethe C1 · ÖSD C1/C2',
    titleDe: 'C1/C2-Akademisches Baugerüst: Strukturierte Erörterung (250–350 Wörter)',
    titleAr: 'البنية الأكاديمية المتكاملة لمقال Erörterung في C1 و C2',
    structureStepsDe: [
      '1. Problemaufriss + Zitat-/Thesenbezug im Konjunktiv I',
      '2. Pro-Block mit Nominalisierung & Kausalstruktur',
      '3. Contra-Block mit kritischer Relativierung',
      '4. Synthese & begründete eigene Position (kein bloßes Wiederholen!)',
    ],
    templateDe: `In der gegenwärtigen gesellschaftlichen Debatte gewinnt die Frage nach [Thema] zunehmend an Brisanz. Während Befürworter betonen, diese Entwicklung sei [These A im Konjunktiv I], warnen Kritiker vor [These B].

Für die erste Position spricht vor allem, dass [Hauptargument Pro]. Angesichts [Nominalisierung im Genitiv] erscheint dieser Ansatz besonders tragfähig, wie sich am Beispiel von [Beispiel] zeigt.

Demgegenüber muss kritisch eingewandt werden, dass [Hauptargument Contra]. Ungeachtet der genannten Vorzüge birgt eine einseitige Umsetzung das Risiko, dass [Folge].

Wägt man beide Perspektiven gegeneinander ab, erweist sich ein ausgewogener Mittelweg als zukunftsfähig: [eigener Lösungsvorschlag]. Abschließend bleibt festzuhalten, dass [prägnantes Fazit].`,
    tipAr: 'في C1 و C2 يُقيّم الممتحنون قدرتك على الربط السلس بين الفقرات واستخدام Konjunktiv I والأسلوب الاسمي بدقة.',
  },
];

export const LEVEL_EXAM_STRATEGIES: Record<ExamCenterLevel, LevelStrategyBlueprint> = {
  A1: {
    level: 'A1',
    headlineDe: 'Sicher durch A1 (Start Deutsch 1 · telc A1 · ÖSD A1)',
    headlineAr: 'خطتك المضمونة لاجتياز مستوى A1 بنجاح',
    goetheVsTelcVsOesd: [
      { aspectDe: 'Bestehensgrenze', goethe: '60/100 Pkt. gesamt', telc: '36/60 Pkt. (60 %) gesamt', oesd: '60 % (schriftl. & mündl. beachten)' },
      { aspectDe: 'Sprachbausteine', goethe: 'Kein eigener Teil', telc: 'Kein eigener Teil', oesd: 'Kein eigener Teil' },
      { aspectDe: 'Schreiben', goethe: 'Formular + ~30 W. Nachricht', telc: 'Formular + ~30 W. Brief', oesd: 'Formular + kurze Nachricht' },
      { aspectDe: 'Sprechen', goethe: 'Gruppenprüfung (15 Min.)', telc: 'Gruppenprüfung (15 Min.)', oesd: 'Einzel-/Paarprüfung (10 Min.)' },
    ],
    timePlan: [
      { partDe: 'Hören (20 Min.)', budgetDe: 'Vorab 30 Sek. Schlüsselwörter markieren', tacticDe: 'Achten Sie besonders auf Zahlen, Uhrzeiten, Preise und Wochentage.', tacticAr: 'ركّز على الأرقام والساعات والأسعار وأيام الأسبوع.' },
      { partDe: 'Lesen (25 Min.)', budgetDe: 'Max. 8 Min. pro Teil', tacticDe: 'Suchen Sie gezielt nach Daten, Öffnungszeiten und Verboten („nicht erlaubt“).', tacticAr: 'ابحث مباشرة عن التواريخ وأوقات العمل وكلمات المنع.' },
      { partDe: 'Schreiben (20 Min.)', budgetDe: '5 Min. Formular · 12 Min. Text · 3 Min. Check', tacticDe: 'Alle 3 Inhaltspunkte kurz, aber mit Anrede & Gruß abdecken!', tacticAr: 'أجب عن النقاط الثلاث بجمل قصيرة وصحيحة مع التحية والخاتمة.' },
    ],
    examinerRubric: [
      { criterionDe: 'Aufgabenerfüllung', criterionAr: 'إنجاز المطلوب', howToScoreFullMarksDe: 'Keinen der 3 Inhaltspunkte vergessen – auch 1 Satz pro Punkt reicht auf A1!' },
      { criterionDe: 'Verständlichkeit', criterionAr: 'وضوح الرسالة', howToScoreFullMarksDe: 'Kurze, sichere Hauptsätze (Subjekt + Verb Pos. 2) statt langer riskanter Sätze.' },
    ],
    fatalMistakes: [
      { mistakeDe: 'Uhrzeiten oder Preise im Hören (z. B. 14 vs. 40) verwechseln.', fixDe: 'Zahlen von 13–19 und 30–90 laut trainieren.', fixAr: 'تدرّب بصوت عالٍ على نطق وتمييز الأرقام 13–19 و 30–90.' },
      { mistakeDe: 'Anrede oder Unterschrift in der A1-Nachricht weglassen.', fixDe: 'Immer „Liebe/r …,“ oben und „Viele Grüße + Name“ unten schreiben.', fixAr: 'لا تنسَ أبداً التحية في البداية والاسم في النهاية.' },
    ],
  },
  A2: {
    level: 'A2',
    headlineDe: 'Sicher durch A2 (Goethe A2 · telc A2 · ÖSD A2)',
    headlineAr: 'خطتك المضمونة لاجتياز مستوى A2 بنجاح',
    goetheVsTelcVsOesd: [
      { aspectDe: 'Bestehensgrenze', goethe: '60/100 Pkt. (45/75 schriftl. + 15/25 mündl.)', telc: '36/60 Pkt. (60 %)', oesd: 'Mind. 60 % schriftl. & mündl.' },
      { aspectDe: 'Sprachbausteine', goethe: 'Integriert in Lesen/Schreiben', telc: 'Kein eigener Block', oesd: 'Kein eigener Block' },
      { aspectDe: 'Schreiben', goethe: 'SMS + halbformelle E-Mail (je 30–40 W.)', telc: 'Kurze Mitteilung / E-Mail', oesd: 'E-Mail/Antwort (~50 W.)' },
      { aspectDe: 'Sprechen', goethe: 'Paarprüfung (3 Teile · 15 Min.)', telc: 'Paarprüfung (3 Teile · 15 Min.)', oesd: 'Einzel-/Paarprüfung (~10 Min.)' },
    ],
    timePlan: [
      { partDe: 'Lesen (30 Min.)', budgetDe: '7 Min. pro Teil + 2 Min. Übertrag', tacticDe: 'Synonyme erkennen (z. B. „günstig“ = „billig“, „geschlossen“ = „zu“).', tacticAr: 'انتبه للمترادفات البسيطة مثل günstig و billig.' },
      { partDe: 'Schreiben (30 Min.)', budgetDe: '12 Min. Teil 1 · 14 Min. Teil 2 · 4 Min. Korrektur', tacticDe: 'Mindestens einen weil-/dass-Satz und korrektes Perfekt einbauen.', tacticAr: 'أضف جملة بـ weil أو dass وفعلاً واحداً في زمن Perfekt.' },
    ],
    examinerRubric: [
      { criterionDe: 'Register (du vs. Sie)', criterionAr: 'الرسمي وغير الرسمي', howToScoreFullMarksDe: 'SMS an Freund = du; E-Mail an Kursleitung/Chef = Sie (großgeschrieben!).' },
      { criterionDe: 'Interaktion im Sprechen', criterionAr: 'التفاعل الشفوي', howToScoreFullMarksDe: 'Im Teil „Gemeinsam planen“ mindestens 2 Vorschläge machen und auf den Partner reagieren.' },
    ],
    fatalMistakes: [
      { mistakeDe: 'In der E-Mail an den Chef „du“ und „Sie“ mischen.', fixDe: 'Vor dem Schreiben oben auf dem Konzeptpapier groß „DU“ oder „SIE“ notieren.', fixAr: 'اكتب على المسودة قبل البدء هل الرسالة بـ du أم بـ Sie ولا تخلط بينهما.' },
    ],
  },
  B1: {
    level: 'B1',
    headlineDe: 'Erfolgreich durch B1 (Goethe · telc · ÖSD / ZDÖ)',
    headlineAr: 'دليلك العملي لاجتياز امتحان B1 من أول محاولة',
    goetheVsTelcVsOesd: [
      { aspectDe: 'Prüfungssystem', goethe: '4 unabhängige Module (je 60 %)', telc: 'Schriftlich (60 %) + Mündlich (60 %)', oesd: '4 unabhängige Module (je 60 %)' },
      { aspectDe: 'Sprachbausteine', goethe: 'Nein (5 Teile Lesen)', telc: 'Ja! 2 Teile (30 Pkt., 90 Min. mit Lesen)', oesd: 'Nein (analog Goethe B1)' },
      { aspectDe: 'Nachprüfung', goethe: 'Einzelnes Modul wiederholbar', telc: 'Gesamter schriftl. oder mündl. Teil', oesd: 'Einzelnes Modul wiederholbar' },
      { aspectDe: 'Besonderheit', goethe: 'International Standard (A1–C2)', telc: 'Sehr verbreitet für Einbürgerung & Beruf', oesd: 'D-A-CH-Varianten (AT/DE/CH)' },
    ],
    timePlan: [
      { partDe: 'Lesen (+ Sprachbausteine bei telc)', budgetDe: 'Goethe: 65 Min. | telc: 60 Min. Lesen + 30 Min. SB', tacticDe: 'Bei Zuordnungsaufgaben (Anzeigen) zuerst unmögliche Optionen streichen!', tacticAr: 'في أسئلة المطابقة اشطب الخيارات المستبعدة أولاً لتوفير نصف الوقت.' },
      { partDe: 'Schreiben (60 Min. Goethe / 30 Min. telc)', budgetDe: '5 Min. Plan · 80 % Schreiben · 10 % Grammatik-Check', tacticDe: 'Verbposition im Nebensatz, Perfekt-Hilfsverb und „Sie“-Großschreibung prüfen.', tacticAr: 'راجع في الدقائق الأخيرة موقع الفعل في الجمل الفرعية وكتابة Sie بحرف كبير.' },
      { partDe: 'Sprechen (15 Min.)', budgetDe: '15–20 Min. Vorbereitung strukturiert nutzen', tacticDe: 'Nur Stichpunkte notieren (keine ganzen Sätze ablesen!).', tacticAr: 'دوّن رؤوس أقلام فقط ولا تقرأ نصاً كاملاً من الورقة.' },
    ],
    examinerRubric: [
      { criterionDe: 'Vollständigkeit & Textaufbau', criterionAr: 'الاكتمال والتنظيم', howToScoreFullMarksDe: 'Jeder Leitpunkt braucht einen eigenen kleinen Absatz mit Übergangswort.' },
      { criterionDe: 'B1-Grammatik zeigen', criterionAr: 'إظهار قواعد B1', howToScoreFullMarksDe: 'Gezielt einbauen: weil/obwohl, um…zu, Konjunktiv II (würde/könnte), Relativsatz.' },
    ],
    fatalMistakes: [
      { mistakeDe: 'Bei telc B1 zu lange am Lesen hängen bleiben und Sprachbausteine unter Zeitdruck raten.', fixDe: 'Streng nach 60 Min. zu Sprachbausteine wechseln – dort sind schnelle sichere Punkte!', fixAr: 'في telc B1 خصّص 30 دقيقة كاملة لـ Sprachbausteine لأنها نقاط مضمونة وسريعة.' },
      { mistakeDe: 'Bei Goethe B1 Schreiben Aufgabe 3 (Entschuldigung, ~40 W.) zu lang schreiben und Zeit verlieren.', fixDe: 'Aufgabe 3 in max. 10 Min. erledigen, 50 Min. für Aufgabe 1 & 2 reservieren.', fixAr: 'لا تضيع وقتاً طويلاً في المهمة الثالثة القصيرة، خصص لها 10 دقائق فقط.' },
    ],
  },
  B2: {
    level: 'B2',
    headlineDe: 'Meisterplan B2 (Goethe B2 · telc B2 · ÖSD B2)',
    headlineAr: 'خطة التفوق في امتحانات B2 (غوته · telc · ÖSD)',
    goetheVsTelcVsOesd: [
      { aspectDe: 'Prüfungssystem', goethe: '4 unabhängige Module (je 60/100)', telc: 'Schriftlich (135/225) + Mündlich (45/75)', oesd: 'Schriftl. (Lesen/Hören/Schr.) + Mündl.' },
      { aspectDe: 'Sprachbausteine', goethe: 'Nein (5 Teile Lesen)', telc: 'Ja! 2 Teile (30 Pkt. · Grammatik & Lexik)', oesd: 'Nein (dafür Lückentext im Lesen)' },
      { aspectDe: 'Schreiben', goethe: 'Forumsbeitrag (150 W.) + form. E-Mail (100 W.)', telc: 'Wahl: Beschwerde ODER Bitte um Info (30 Min.!)', oesd: '2 Schreibaufgaben (90 Min.)' },
      { aspectDe: 'Sprechen', goethe: 'Kurzvortrag (4 Min.) + Diskussion', telc: 'Präsentation + Diskussion + Problemlösung', oesd: 'Beratung + Bild + Diskussion' },
    ],
    timePlan: [
      { partDe: 'telc B2 Schreiben (nur 30 Min.!)', budgetDe: '3 Min. Gliederung · 22 Min. Schreiben · 5 Min. Check', tacticDe: 'Sofort ein sicheres Grundgerüst für Beschwerde/Info-Bitte parat haben – jede Minute zählt!', tacticAr: 'وقت الكتابة في telc B2 هو 30 دقيقة فقط! احفظ هيكل الشكوى وطلب المعلومات مسبقاً.' },
      { partDe: 'Goethe B2 Lesen (65 Min.)', budgetDe: '13 Min. je Teil (Teil 2 Satzlücken nicht überziehen)', tacticDe: 'Bei Satzlücken auf Pronomen (er, diese, dort) und Konnektoren davor/danach achten!', tacticAr: 'في فراغات الجمل (الجزء 2) راقب الضمائر والروابط قبل الفراغ وبعده.' },
    ],
    examinerRubric: [
      { criterionDe: 'Kohärenz & Konnektoren', criterionAr: 'التماسك والروابط', howToScoreFullMarksDe: 'Zweiteilige Konnektoren (zwar…aber, einerseits…andererseits, je…desto) aktiv nutzen.' },
      { criterionDe: 'Ausdruck & Nomen-Verb', criterionAr: 'ثراء الأسلوب', howToScoreFullMarksDe: 'Mindestens 2–3 B2-Wendungen (zur Verfügung stehen, in Betracht ziehen, abwägen).' },
    ],
    fatalMistakes: [
      { mistakeDe: 'In Goethe B2 Schreiben unter der Mindestwortzahl bleiben (150 / 100 Wörter).', fixDe: 'Ziel: 170–190 Wörter (Aufgabe 1) und 115–130 Wörter (Aufgabe 2) als Sicherheitspuffer.', fixAr: 'اكتب دائماً 20 كلمة إضافية فوق الحد الأدنى كهامش أمان.' },
      { mistakeDe: 'Im Sprechen Teil 2 (Diskussion) nur monologisieren statt zu interagieren.', fixDe: 'Nach jedem Argument aktiv fragen: „Wie siehst du das?“ / „Was hältst du von diesem Einwand?“', fixAr: 'لا تتحدث وحدك؛ أشرك شريكك بسؤال بعد كل فكرة لتحصل على علامة التفاعل الكاملة.' },
    ],
  },
  C1: {
    level: 'C1',
    headlineDe: 'Akademisch & souverän durch C1 (Goethe C1 · telc C1 Hochschule · ÖSD C1)',
    headlineAr: 'خارطة النجاح في امتحانات C1 والقبول الجامعي',
    goetheVsTelcVsOesd: [
      { aspectDe: 'Hochschulzugang DE', goethe: 'Anerkannt (4 Module je 60 %)', telc: 'telc C1 Hochschule: bundesweit direkt anerkannt', oesd: 'Anerkannt (D-A-CH)' },
      { aspectDe: 'Sprachbausteine', goethe: 'Nein', telc: 'Ja! 22 Punkte (akademische Grammatik & Lexik)', oesd: 'Nein' },
      { aspectDe: 'Schreiben', goethe: 'Diskussionsbeitrag + formelle E-Mail (75 Min.)', telc: 'Erörterung ~350 W. zu 2 Zitaten (70 Min.)', oesd: '2 Aufgaben inkl. Grafik/Text (90 Min.)' },
      { aspectDe: 'Sprechen', goethe: 'Vortrag + Diskussion (20–25 Min.)', telc: 'Präsentation + Partner-Zusammenfassung + Debatte', oesd: 'Präsentation + Diskussion' },
    ],
    timePlan: [
      { partDe: 'telc C1 Hochschule Schreiben (70 Min.)', budgetDe: '10 Min. Stoffsammlung · 50 Min. Erörterung · 10 Min. Stil-Check', tacticDe: 'Einleitung → Zitate neutral einordnen (Konjunktiv I) → 2 Pro / 2 Contra → Synthese!', tacticAr: 'خصّص 10 دقائق للمسودة والتخطيط و10 دقائق أخيرة لمراجعة الأسلوب والـ Konjunktiv I.' },
      { partDe: 'Hören Teil 3 (Vorlesung)', budgetDe: 'Nur Stichworte & Pfeile notieren', tacticDe: 'Strukturwörter hören („Erstens“, „Im Gegensatz dazu“, „Zusammenfassend“).', tacticAr: 'تتبّع إشارات التنظيم أثناء المحاضرة ولا تكتب جملاً كاملة.' },
    ],
    examinerRubric: [
      { criterionDe: 'Akademisches Register', criterionAr: 'الأسلوب الأكاديمي', howToScoreFullMarksDe: 'Keine Umgangssprache („super“, „halt“, „echt“); stattdessen Nominalstil, Passiv und Konjunktiv I.' },
      { criterionDe: 'Differenzierung', criterionAr: 'الدقة والتوازن', howToScoreFullMarksDe: 'Keine Schwarz-Weiß-Aussagen („alle“, „immer“); nuancieren mit „mitunter“, „insofern“, „einerseits“.' },
    ],
    fatalMistakes: [
      { mistakeDe: 'In der C1-Erörterung nur eine Seite beleuchten oder Zitate wörtlich abschreiben.', fixDe: 'Beide Perspektiven mit eigenen Worten im Konjunktiv I wiedergeben und abwägen.', fixAr: 'أعد صياغة الاقتباسات بأسلوبك الخاص مع Konjunktiv I وناقش الطرفين بتوازن.' },
    ],
  },
  C2: {
    level: 'C2',
    headlineDe: 'Höchstniveau C2 meistern (Goethe GDS · telc C2 · ÖSD C2)',
    headlineAr: 'إتقان أعلى مستوى في الألمانية C2',
    goetheVsTelcVsOesd: [
      { aspectDe: 'Prüfungssystem', goethe: '4 unabhängige Module (GDS · je 60 %)', telc: 'Schriftlich + Mündlich (60 %)', oesd: '4 Module (inkl. Wirtschaftssprache-Option)' },
      { aspectDe: 'Schreiben', goethe: 'Umformungen + Essay/Literaturtext (80 Min.)', telc: 'Zusammenfassung + Erörterung', oesd: 'Anspruchsvolle Textproduktion' },
      { aspectDe: 'Sprechen', goethe: 'Freier Vortrag + kontroverse Debatte (15 Min.)', telc: 'Präsentation + Fachdiskussion', oesd: 'Vortrag + Debatte' },
      { aspectDe: 'Kernkompetenz', goethe: 'Stilistische Eleganz & Nuancen', telc: 'Komplexe Textsynthese', oesd: 'D-A-CH-Nuancen & Präzision' },
    ],
    timePlan: [
      { partDe: 'Goethe C2 Schreiben (80 Min.)', budgetDe: '20 Min. Text-Umformung · 50 Min. Essay · 10 Min. Feinschliff', tacticDe: 'Bei Umformungen Grammatik + Bedeutungsnuance exakt beibehalten.', tacticAr: 'في إعادة الصياغة حافظ على المعنى الدقيق مع تغيير البنية النحوية بالكامل.' },
    ],
    examinerRubric: [
      { criterionDe: 'Idiomatik & Stilistik', criterionAr: 'الأناقة البلاغية', howToScoreFullMarksDe: 'Präzise Kollokationen (Wirkung entfalten, Ziel konterkarieren), abwechslungsreiche Syntax.' },
      { criterionDe: 'Souveräne Spontaneität', criterionAr: 'العفوية الرفيعة', howToScoreFullMarksDe: 'Gegenargumente elegant aufgreifen und rhetorisch schlüssig entkräften.' },
    ],
    fatalMistakes: [
      { mistakeDe: 'Überladene Schachtelsätze schreiben, die unklar werden.', fixDe: 'Klarheit + stilistische Prägnanz schlägt künstliche Überlänge.', fixAr: 'الوضوح والدقة البلاغية أفضل بكثير من الجمل الطويلة المعقدة والغامضة.' },
    ],
  },
};

export interface BilingualProviderComparisonRow {
  id: string;
  criterionDe: string;
  criterionAr: string;
  goetheDe: string;
  goetheAr: string;
  telcDe: string;
  telcAr: string;
  oesdDe: string;
  oesdAr: string;
}

export const PROVIDER_COMPARISON_BILINGUAL_ROWS: BilingualProviderComparisonRow[] = [
  {
    id: 'comp-points',
    criterionDe: 'Punkteverteilung & Struktur',
    criterionAr: 'توزيع النقاط وبنية الامتحان',
    goetheDe: 'Ab B1: 4 unabhängige Module à 100 Pkt. (Lesen, Hören, Schreiben, Sprechen).',
    goetheAr: 'ابتداءً من B1: أربعة أجزاء مستقلة لكل جزء 100 نقطة (قراءة، سمع، كتابة، محادثة).',
    telcDe: '2 Blöcke: Schriftlich (225 Pkt. inkl. Sprachbausteine) + Mündlich (75 Pkt.).',
    telcAr: 'كتلتان: الامتحان الكتابي (225 نقطة شاملة Sprachbausteine) + الشفوي (75 نقطة).',
    oesdDe: 'A1–C2 mit D-A-CH-Fokus; B1/C2 modular, A2/B2/C1 schriftlich + mündlich.',
    oesdAr: 'من A1 إلى C2 مع تنوع دول D-A-CH؛ مستقل الأجزاء في B1 وC2، وكتابي+شفوي في الباقي.',
  },
  {
    id: 'comp-passing',
    criterionDe: 'Bestehensgrenze (60 %)',
    criterionAr: 'حدّ النجاح الرسمي (60%)',
    goetheDe: '60 % je Modul (ab B1). Jedes Modul zählt für sich allein.',
    goetheAr: '60% في كل وحدة (ابتداءً من B1). كل وحدة تُقيّم بشكل مستقل.',
    telcDe: '60 % im schriftlichen Teil UND 60 % im mündlichen Teil separat.',
    telcAr: '60% في القسم الكتابي و60% في القسم الشفوي بشكل منفصل.',
    oesdDe: 'Mindestens 60 % in den erforderlichen Teilen (schriftlich & mündlich).',
    oesdAr: '60% على الأقل في الأجزاء المطلوبة (الكتابي والشفوي).',
  },
  {
    id: 'comp-retake',
    criterionDe: 'Teilwiederholung (Ja / Nein)',
    criterionAr: 'إعادة جزء واحد فقط (نعم / لا)',
    goetheDe: 'JA (ab B1): Nur das nicht bestandene Modul muss wiederholt werden.',
    goetheAr: 'نعم (من B1 فما فوق): تُعيد فقط الجزء الذي لم تنجح فيه.',
    telcDe: 'TEILWEISE: Schriftlich ODER Mündlich einzeln wiederholbar (innerhalb 12 Monate).',
    telcAr: 'جزئياً: يمكن إعادة الكتابي وحده أو الشفوي وحده خلال 12 شهراً.',
    oesdDe: 'JA bei B1/C2 (einzelne Module); bei B2/C1 schriftlich oder mündlich getrennt.',
    oesdAr: 'نعم في B1 وC2 (وحدة واحدة)، وفي B2 وC1 الكتابي أو الشفوي منفصلان.',
  },
  {
    id: 'comp-sprachbausteine',
    criterionDe: 'Sprachbausteine (Grammatik-Block)',
    criterionAr: 'قسم القواعد والمفردات (Sprachbausteine)',
    goetheDe: 'NEIN – Grammatik wird indirekt im Lesen, Schreiben und Sprechen geprüft.',
    goetheAr: 'لا يوجد قسم مستقل — تُختبر القواعد ضمنياً في القراءة والكتابة والمحادثة.',
    telcDe: 'JA (ab B1 bis C1): Eigener Lückentext-Block (Grammatik & Wortschatz).',
    telcAr: 'نعم (من B1 حتى C1): قسم مستقل لملء الفراغات (قواعد ومفردات).',
    oesdDe: 'NEIN als eigener Teil – Lückentexte sind direkt im Modul Lesen integriert.',
    oesdAr: 'لا يوجد كقسم منفصل — توجد أسئلة فراغات مدمجة داخل القراءة.',
  },
  {
    id: 'comp-recognition',
    criterionDe: 'Anerkennung (Visum · Ausbildung · Pflege · Studium · Einbürgerung)',
    criterionAr: 'الاعتراف الرسمي (التأشيرة، التكوين المهني، التمريض، الجامعة، الجنسية)',
    goetheDe: 'Weltweit anerkannt für Visum (A1–B2), Ausbildung, Pflege, Studium (C1/C2) & Einbürgerung.',
    goetheAr: 'معترف به عالمياً للتأشيرة (A1–B2) والتكوين المهني والتمريض والجامعة والجنسية.',
    telcDe: 'In Deutschland Top-Standard für Einbürgerung (B1/DTZ), Pflege (B1–B2 Pflege), Medizin & Studium (C1 Hochschule).',
    telcAr: 'المعيار الأول في ألمانيا للجنسية (B1/DTZ) والتمريض (B1–B2 Pflege) والطب والدراسة الجامعية (C1 Hochschule).',
    oesdDe: 'Offiziell anerkannt in Deutschland, Österreich & der Schweiz für Visum, Beruf & Studium.',
    oesdAr: 'معترف به رسمياً في ألمانيا والنمسا وسويسرا للتأشيرة والعمل والدراسة.',
  },
];

export const EXAM_READINESS_CHECKLIST: { id: string; phaseDe: string; textDe: string; textAr: string }[] = [
  { id: 'rc-1', phaseDe: '4 Wochen vorher', textDe: 'Offizielles Prüfungsformat (Goethe, telc oder ÖSD) und Bestehensregel genau verstanden', textAr: 'فهم بنية الامتحان الرسمي وقواعد النجاح بدقة' },
  { id: 'rc-2', phaseDe: '3 Wochen vorher', textDe: 'Mindestens 2 komplette Modellprüfungen im strengen Prüfungsmodus mit Timer absolviert', textAr: 'إنجاز نموذجين كاملين في وضع الامتحان الصارم مع المؤقت' },
  { id: 'rc-3', phaseDe: '2 Wochen vorher', textDe: 'Alle falschen Antworten mit den 10-Punkte-Erklärungen wiederholt und Schwächen analysiert', textAr: 'مراجعة جميع الأخطاء مع الشرح التفصيلي وتحليل نقاط الضعف' },
  { id: 'rc-4', phaseDe: '2 Wochen vorher', textDe: 'Schreiben-Grundgerüste & Top-Redemittel für das eigene Niveau fehlerfrei aus dem Kopf geübt', textAr: 'حفظ وتطبيق قوالب الكتابة وأهم العبارات بدون أخطاء' },
  { id: 'rc-5', phaseDe: '1 Woche vorher', textDe: 'Sprechen-Präsentation (3–4 Min.) und Planungsdialog mindestens 3× laut mit Stoppuhr geübt', textAr: 'التدرّب بصوت عالٍ على العرض التقديمي والحوار ثلاث مرات على الأقل بالمؤقت' },
  { id: 'rc-6', phaseDe: '1 Woche vorher', textDe: 'Bei telc: Sprachbausteine (Verben mit Präpositionen & Konnektoren) gezielt wiederholt', textAr: 'لامتحانات telc: مراجعة الأفعال مع حروف الجر والروابط في Sprachbausteine' },
  { id: 'rc-7', phaseDe: '1 Tag vorher', textDe: 'Gültigen Reisepass/Ausweis, Einladung, Bleistift (telc-Antwortbogen) & Kugelschreiber bereitgelegt', textAr: 'تجهيز جواز السفر ورسالة الدعوة وقلم رصاص (لورقة إجابات telc) وقلم حبر' },
  { id: 'rc-8', phaseDe: 'Prüfungstag', textDe: '30 Minuten vor Beginn am Prüfungszentrum erscheinen, ruhig atmen & Zeitplan je Teil einhalten', textAr: 'الحضور قبل 30 دقيقة والالتزام الصارم بالوقت المخصص لكل جزء' },
];
