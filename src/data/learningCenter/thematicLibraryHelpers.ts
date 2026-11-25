import type {
  LearningCenterLevel,
  ThematicTopicSeed,
} from '../../types/learningCenter';

export interface CompactTopicInput {
  slug: string;
  titleDe: string;
  titleAr: string;
  difficulty?: 'leicht' | 'mittel' | 'anspruchsvoll';
  summaryDe: string;
  summaryAr: string;
  grammarDe: string;
  grammarAr: string;
  grammarPattern: string;
  grammarRuleDe: string;
  grammarRuleAr: string;
  /** 6 topic-specific vocab items: [German (with article if noun), Arabic, optional plural] */
  vocab: [string, string, string?][];
  /** 3 topic-specific phrases / Redemittel: [German, Arabic] */
  phrases: [string, string][];
  roleA?: string;
  roleB?: string;
  readingDe?: string;
  readingAr?: string;
  listeningDe?: string;
  listeningAr?: string;
  writingPromptDe?: string;
  writingPromptAr?: string;
  writingModelDe?: string;
  writingModelAr?: string;
}

export interface CompactCategoryInput {
  categoryDe: string;
  categoryAr: string;
  defaultGrammarDe: string;
  defaultGrammarAr: string;
  defaultGrammarPattern: string;
  defaultGrammarRuleDe: string;
  defaultGrammarRuleAr: string;
  topics: CompactTopicInput[];
}

function stripArticle(raw: string): string {
  return raw.replace(/^(der|die|das)\s+/i, '').trim();
}

function levelDifficultyDefault(level: LearningCenterLevel): 'leicht' | 'mittel' | 'anspruchsvoll' {
  if (level === 'A1' || level === 'A2') return 'leicht';
  if (level === 'B1' || level === 'B2') return 'mittel';
  return 'anspruchsvoll';
}

function buildLevelReading(
  level: LearningCenterLevel,
  topic: CompactTopicInput,
  categoryDe: string
): { de: string; ar: string } {
  if (topic.readingDe && topic.readingAr) {
    return { de: topic.readingDe, ar: topic.readingAr };
  }
  const v = topic.vocab.map(([de]) => de);
  const vAr = topic.vocab.map(([, ar]) => ar);
  const p0 = topic.phrases[0]?.[0] ?? '';
  const p1 = topic.phrases[1]?.[0] ?? '';
  const p2 = topic.phrases[2]?.[0] ?? '';
  const p0Ar = topic.phrases[0]?.[1] ?? '';
  const p1Ar = topic.phrases[1]?.[1] ?? '';

  switch (level) {
    case 'A1':
      return {
        de: `Heute lernen wir das Thema „${topic.titleDe}“ im Bereich ${categoryDe}. Im Alltag in Deutschland sind Wörter wie ${v[0]}, ${v[1]} und ${v[2]} sehr wichtig. Viele Menschen benutzen jeden Tag auch ${v[3]} und ${v[4]}. Ein typischer Satz lautet: „${p0}“ Wenn man freundlich fragt, sagt man oft: „${p1}“ Am Ende des Gesprächs hilft der Satz: „${p2}“ Mit diesen einfachen Wörtern verstehst du das Thema ${topic.titleDe} schnell und sicher.`,
        ar: `نتعلّم اليوم موضوع «${topic.titleAr}» ضمن محور «${categoryDe}». في الحياة اليومية في ألمانيا تُعد كلمات مثل «${vAr[0]}» و«${vAr[1]}» و«${vAr[2]}» مهمة جداً. كما يستخدم الناس يومياً مفردات مثل «${vAr[3]}» و«${vAr[4]}». ومن الجمل الأساسية الشائعة: «${p0Ar}» وعند السؤال بأدب نقول: «${p1Ar}». بهذه الجمل البسيطة تتقن هذا الموضوع بسرعة وثقة.`,
      };
    case 'A2':
      return {
        de: `Das Thema „${topic.titleDe}“ begegnet dir im Alltag in Deutschland sehr häufig. Wer neu in einer Stadt ist, muss wichtige Begriffe wie ${v[0]}, ${v[1]} und ${v[2]} gut kennen, weil sie in Gesprächen und Formularen ständig vorkommen. Außerdem spielen ${v[3]}, ${v[4]} und ${v[5]} eine wichtige Rolle. Letzte Woche hat Sara eine Situation erlebt, in der sie genau diese Sätze gebraucht hat: „${p0}“ Danach hat sie freundlich nachgefragt: „${p1}“ Zum Glück konnte sie alles klären und sagte: „${p2}“`,
        ar: `يواجهك موضوع «${topic.titleAr}» كثيراً في الحياة اليومية في ألمانيا. من الضروري معرفة مصطلحات أساسية مثل «${vAr[0]}» و«${vAr[1]}» و«${vAr[2]}» لأنها تتكرر في المحادثات اليومية والوثائق. كما تلعب مفردات مثل «${vAr[3]}» و«${vAr[4]}» و«${vAr[5]}» دوراً مهماً. في الأسبوع الماضي احتاجت سارة تماماً إلى قول: «${p0Ar}» ثم سألت بأدب: «${p1Ar}»، وتمكّنت بسهولة من حل الموقف بنجاح.`,
      };
    case 'B1':
      return {
        de: `Im Mittelpunkt des Themas „${topic.titleDe}“ stehen Erfahrungen und Entscheidungen, die sowohl für den Alltag als auch für die B1-Prüfung (Goethe, telc, ÖSD) zentral sind. Wenn man sich näher mit ${v[0]} und ${v[1]} beschäftigt, merkt man schnell, wie eng diese Aspekte mit ${v[2]} und ${v[3]} verbunden sind. Viele Lernende berichten, dass ihnen konkrete Ausdrücke wie „${p0}“ dabei helfen, ihre Meinung klar auszudrücken. Gleichzeitig sollte man Vor- und Nachteile rund um ${v[4]} und ${v[5]} abwägen. In Diskussionen überzeugt man vor allem dann, wenn man Begründungen liefert, zum Beispiel: „${p1}“ Abschließend lässt sich festhalten: „${p2}“`,
        ar: `يدور موضوع «${topic.titleAr}» حول تجارب وقرارات محورية في الحياة اليومية وفي امتحانات مستوى B1 (غوته وتلك وÖSD). عند التعمق في «${vAr[0]}» و«${vAr[1]}» يتضح سريعاً ارتباطهما الوثيق بكل من «${vAr[2]}» و«${vAr[3]}». تساعد العبارات المنهجية مثل «${p0Ar}» على التعبير عن الرأي بوضوح، مع موازنة الإيجابيات والسلبيات المتعلقة بـ«${vAr[4]}» و«${vAr[5]}». وفي النقاشات يقنع المتحدث الآخرين عندما يقدّم تعليلات واضحة مثل: «${p1Ar}».`,
      };
    case 'B2':
      return {
        de: `Kaum ein Bereich im Themenfeld „${categoryDe}“ wird derzeit so intensiv diskutiert wie „${topic.titleDe}“. Fachleute weisen darauf hin, dass einerseits ${v[0]} und ${v[1]} erhebliche Chancen eröffnen, andererseits jedoch Herausforderungen im Zusammenhang mit ${v[2]} und ${v[3]} sorgfältig gelöst werden müssen. Insbesondere im Hinblick auf ${v[4]} sowie ${v[5]} zeigen aktuelle Debatten in Deutschland, wie wichtig differenzierte Argumente sind. Wer in einer B2-Erörterung oder Diskussion punkten möchte, formuliert präzise: „${p0}“ Darüber hinaus sollte man Gegenpositionen aufgreifen: „${p1}“ Zusammenfassend gilt: „${p2}“`,
        ar: `نادراً ما يحظى موضوع في مجال «${categoryDe}» بنفس القدر من النقاش الحالي مثل موضوع «${topic.titleAr}». يشير الخبراء إلى أن «${vAr[0]}» و«${vAr[1]}» يتيحان فرصاً كبيرة من جهة، لكن التحديات المرتبطة بـ«${vAr[2]}» و«${vAr[3]}» تتطلب حلولاً مدروسة من جهة أخرى. وتُظهر النقاشات الجارية في ألمانيا حول «${vAr[4]}» و«${vAr[5]}» أهمية الحجج المتوازنة. وللتميز في امتحانات B2 يُنصح بالصياغة الدقيقة مثل: «${p0Ar}» ومناقشة الرأي المخالف بقول: «${p1Ar}».`,
      };
    case 'C1':
      return {
        de: `In der aktuellen gesellschaftlichen und akademischen Debatte nimmt „${topic.titleDe}“ innerhalb des Problemfeldes „${categoryDe}“ eine Schlüsselstellung ein. Vor dem Hintergrund tiefgreifender struktureller Entwicklungen lässt sich beobachten, dass ${v[0]} und ${v[1]} nicht isoliert betrachtet werden können, sondern in ständiger Wechselwirkung mit ${v[2]} und ${v[3]} stehen. Kritische Analysen betonen zudem, dass sowohl ${v[4]} als auch ${v[5]} langfristige Konsequenzen für Institutionen und Individuen nach sich ziehen. In wissenschaftlichen Stellungnahmen und Fachvorträgen empfiehlt sich eine präzise, objektivierte Ausdrucksweise: „${p0}“ Differenzierend lässt sich ergänzen: „${p1}“ Im Fazit verdichtet sich die Perspektive: „${p2}“`,
        ar: `يحتل موضوع «${topic.titleAr}» مكانة محورية في النقاش المجتمعي والأكاديمي المعاصر. في ظل التحولات البنيوية العميقة، يتبين أن «${vAr[0]}» و«${vAr[1]}» لا يمكن تحليلهما بمعزل عن التفاعل المستمر مع «${vAr[2]}» و«${vAr[3]}». كما تؤكد الدراسات النقدية أن «${vAr[4]}» و«${vAr[5]}» يتركان آثاراً بعيدة المدى على المؤسسات والأفراد. وفي العروض الأكاديمية ومقالات C1 يُفضّل الأسلوب الموضوعي الدقيق مثل: «${p0Ar}»، مع إضافة التمييز النقدي: «${p1Ar}».`,
      };
    case 'C2':
      return {
        de: `Die vielschichtige Auseinandersetzung mit „${topic.titleDe}“ berührt grundlegende normative, epistemische und diskursive Fragen der Gegenwart. Wo ${v[0]} auf ${v[1]} trifft, entstehen Spannungsfelder, die sich einfachen Kausalitätsmustern entziehen und einer feinsinnigen begrifflichen Differenzierung zwischen ${v[2]} und ${v[3]} bedürfen. Erst durch die reflektierte Einordnung von ${v[4]} sowie ${v[5]} erschließt sich die volle Tragweite des Diskurses im deutschsprachigen Raum. Auf C2-Niveau verlangt die sprachliche Gestaltung sowohl analytische Schärfe als auch stilistische Eleganz: „${p0}“ Gleichwohl gilt es, Ambivalenzen sichtbar zu machen: „${p1}“ Pointiert formuliert: „${p2}“`,
        ar: `يمسّ التناول المعمّق لموضوع «${topic.titleAr}» إشكاليات معيارية ومعرفية وخطابية عميقة في عصرنا. فعندما يلتقي «${vAr[0]}» مع «${vAr[1]}» تنشأ توترات فكرية تتجاوز التفسيرات السببية البسيطة، وتتطلب تمييزاً مفاهيمياً دقيقاً بين «${vAr[2]}» و«${vAr[3]}». ولا يتجلى العمق الكامل لهذا الخطاب إلا عبر تأمل «${vAr[4]}» و«${vAr[5]}». ويتطلب مستوى C2 دقة تحليلية وأناقة أسلوبية رفيعة مثل: «${p0Ar}» مع إبراز التوترات الدقيقة عبر: «${p1Ar}».`,
      };
  }
}

function buildLevelDialogue(
  level: LearningCenterLevel,
  topic: CompactTopicInput
): [string, string, string][] {
  const v0 = topic.vocab[0]?.[0] ?? topic.titleDe;
  const v1 = topic.vocab[1]?.[0] ?? topic.titleDe;
  const v2 = topic.vocab[2]?.[0] ?? topic.titleDe;
  const v0Ar = topic.vocab[0]?.[1] ?? topic.titleAr;
  const v1Ar = topic.vocab[1]?.[1] ?? topic.titleAr;
  const p0 = topic.phrases[0]?.[0] ?? `Sprechen wir über ${topic.titleDe}.`;
  const p0Ar = topic.phrases[0]?.[1] ?? `لنتحدث عن ${topic.titleAr}.`;
  const p1 = topic.phrases[1]?.[0] ?? `Wie findest du ${v0}?`;
  const p1Ar = topic.phrases[1]?.[1] ?? `ما رأيك في ${v0Ar}؟`;
  const p2 = topic.phrases[2]?.[0] ?? `Das ist sehr wichtig.`;
  const p2Ar = topic.phrases[2]?.[1] ?? `هذا مهم جداً.`;

  const roleA = topic.roleA ?? (level === 'A1' || level === 'A2' ? 'Lina' : 'Karim');
  const roleB = topic.roleB ?? (level === 'A1' || level === 'A2' ? 'Youssef' : 'Dr. Weber');

  if (level === 'A1' || level === 'A2') {
    return [
      [roleA, `Hallo! Heute geht es um ${topic.titleDe}. ${p0}`, `مرحباً! حديثنا اليوم عن «${topic.titleAr}». ${p0Ar}`],
      [roleB, `Super! Ich brauche besonders ${v0} und ${v1}. ${p1}`, `رائع! أحتاج خصوصاً إلى «${v0Ar}» و«${v1Ar}». ${p1Ar}`],
      [roleA, `Kein Problem, ${v2} ist hier auch sehr wichtig. Verstehst du alles?`, `لا مشكلة، «${topic.vocab[2]?.[1] ?? v1Ar}» مهم جداً هنا أيضاً. هل كل شيء واضح؟`],
      [roleB, `Ja, vielen Dank! ${p2}`, `نعم، شكراً جزيلاً! ${topic.phrases[2]?.[1] ?? p2Ar}`],
    ];
  }

  if (level === 'B1' || level === 'B2') {
    return [
      [roleA, `Guten Tag! Ich würde gerne über das Thema „${topic.titleDe}“ sprechen. ${p0}`, `مرحباً! أود التحدث عن موضوع «${topic.titleAr}». ${p0Ar}`],
      [roleB, `Ein sehr aktuelles Thema. Welche Rolle spielen dabei ${v0} und ${v1} Ihrer Meinung nach?`, `موضوع راهِن جداً. ما الدور الذي يلعبه «${v0Ar}» و«${v1Ar}» برأيك؟`],
      [roleA, `${p1} Außerdem sollte man ${v2} nicht unterschätzen.`, `${p1Ar} كما لا ينبغي التقليل من أهمية «${topic.vocab[2]?.[1] ?? v1Ar}».`],
      [roleB, `Da stimme ich teilweise zu, dennoch müssen wir konkrete Lösungen finden. ${p2}`, `أوافقك جزئياً، ومع ذلك علينا إيجاد حلول عملية. ${topic.phrases[2]?.[1] ?? p2Ar}`],
    ];
  }

  return [
    [roleA, `Im Rahmen unseres Fachgesprächs zu „${topic.titleDe}“ stellt sich die zentrale Frage nach ${v0}. ${p0}`, `في إطار نقاشنا المتخصص حول «${topic.titleAr}» يبرز السؤال المحوري حول «${v0Ar}». ${p0Ar}`],
    [roleB, `Dem würde ich entgegenhalten, dass ${v1} und ${v2} ebenso maßgeblich sind. ${p1}`, `أود الإشارة في المقابل إلى أن «${v1Ar}» و«${topic.vocab[2]?.[1] ?? v1Ar}» حاسمان بالقدر نفسه. ${p1Ar}`],
    [roleA, `Genau diese Ambivalenz macht die Debatte so aufschlussreich — man muss beide Ebenen zusammendenken.`, `هذا التوتر تحديداً هو ما يجعل النقاش ثرياً؛ إذ ينبغي النظر إلى المستويين معاً.`],
    [roleB, `Einverstanden. Als gemeinsames Fazit lässt sich festhalten: ${p2}`, `أتفق معك. وكخلاصة مشتركة يمكن التأكيد على أن: ${topic.phrases[2]?.[1] ?? p2Ar}`],
  ];
}

function buildWritingBlock(
  level: LearningCenterLevel,
  topic: CompactTopicInput
): { promptDe: string; promptAr: string; modelDe: string; modelAr: string } {
  if (topic.writingPromptDe && topic.writingModelDe) {
    return {
      promptDe: topic.writingPromptDe,
      promptAr: topic.writingPromptAr ?? `اكتب نصاً منظماً حول موضوع «${topic.titleAr}».`,
      modelDe: topic.writingModelDe,
      modelAr: topic.writingModelAr ?? `نموذج كتابي متكامل حول موضوع «${topic.titleAr}».`,
    };
  }
  const v0 = topic.vocab[0]?.[0] ?? topic.titleDe;
  const v1 = topic.vocab[1]?.[0] ?? topic.titleDe;
  const v2 = topic.vocab[2]?.[0] ?? topic.titleDe;
  const p0 = topic.phrases[0]?.[0] ?? '';
  const p1 = topic.phrases[1]?.[0] ?? '';
  const p2 = topic.phrases[2]?.[0] ?? '';

  switch (level) {
    case 'A1':
      return {
        promptDe: `Schreibe eine kurze Nachricht (35–50 Wörter) zum Thema „${topic.titleDe}“. Verwende mindestens drei Wörter aus dem Wortschatz (${stripArticle(v0)}, ${stripArticle(v1)}, ${stripArticle(v2)}).`,
        promptAr: `اكتب رسالة قصيرة (35–50 كلمة) حول موضوع «${topic.titleAr}» مستخدماً ثلاث كلمات على الأقل من مفردات الدرس.`,
        modelDe: `Hallo Anna,\nwie geht es dir? Heute übe ich das Thema „${topic.titleDe}“. ${p0} Ich lerne wichtige Wörter wie ${v0}, ${v1} und ${v2}. ${p1} ${p2}\nViele Grüße\nNadia`,
        modelAr: `مرحباً آنا،\nكيف حالك؟ أتدرّب اليوم على موضوع «${topic.titleAr}». ${topic.phrases[0]?.[1] ?? ''} أتعلّم كلمات مهمة في هذا الموضوع وأستعملها في جمل بسيطة.\nأطيب التحيات\nنادية`,
      };
    case 'A2':
      return {
        promptDe: `Schreibe eine E-Mail an eine Freundin oder einen Freund (60–80 Wörter) über deine Erfahrungen mit „${topic.titleDe}“. Gehe auf ${v0} und ${v1} ein und stelle am Ende eine Frage.`,
        promptAr: `اكتب رسالة بريد إلكتروني لصديق (60–80 كلمة) تتحدث فيها عن تجربتك مع «${topic.titleAr}» واختمها بسؤال.`,
        modelDe: `Liebe Samira,\nvielen Dank für deine Nachricht! Ich möchte dir heute kurz über „${topic.titleDe}“ schreiben. ${p0} Für mich waren besonders ${v0} und ${v1} sehr wichtig, weil ich sie im Alltag oft brauche. Außerdem habe ich viel über ${v2} gelernt. ${p1} ${p2} Wie sind deine Erfahrungen damit?\nHerzliche Grüße\nTarik`,
        modelAr: `عزيزتي سميرة،\nشكراً لرسالتك! أود اليوم أن أحدثك بإيجاز عن موضوع «${topic.titleAr}». ${topic.phrases[0]?.[1] ?? ''} كانت المفردات والتجارب العملية في هذا المجال مفيدة جداً لي في الحياة اليومية. كيف كانت تجربتك أنتِ مع هذا الموضوع؟\nأطيب التحيات\nطارق`,
      };
    case 'B1':
      return {
        promptDe: `Verfasse einen Forumsbeitrag oder Erfahrungsbericht (100–130 Wörter) zum Thema „${topic.titleDe}“. Beschreibe deine eigene Erfahrung, nenne Vor- und Nachteile von ${v0} und ${v1} und formuliere ein Fazit.`,
        promptAr: `اكتب مشاركة منتدى أو تقريراً عن تجربة شخصية (100–130 كلمة) حول «${topic.titleAr}»، واذكر فيها الإيجابيات والسلبيات ثم خلاصة واضحة.`,
        modelDe: `Zum Thema „${topic.titleDe}“ möchte ich gerne meine persönliche Meinung teilen. ${p0} Aus eigener Erfahrung weiß ich, dass ${v0} und ${v1} im Alltag in Deutschland eine große Rolle spielen. Ein klarer Vorteil ist, dass man durch ${v2} neue Möglichkeiten gewinnt. Andererseits gibt es auch Herausforderungen, die Geduld und gute Vorbereitung erfordern. ${p1} Deshalb halte ich es für sinnvoll, sich frühzeitig zu informieren und konkrete Schritte zu planen. ${p2}`,
        modelAr: `أود مشاركة رأيي الشخصي حول موضوع «${topic.titleAr}». ${topic.phrases[0]?.[1] ?? ''} من خلال تجربتي أعرف أهمية الجوانب الأساسية لهذا الموضوع في ألمانيا، إذ يوفر فرصاً حقيقية مقابل بعض التحديات التي تتطلب التخطيط المسبق. ${topic.phrases[1]?.[1] ?? ''} وفي الختام أرى أن الاستعداد المبكر هو المفتاح للنجاح.`,
      };
    case 'B2':
      return {
        promptDe: `Schreibe eine strukturierte Stellungnahme (150–190 Wörter) zu „${topic.titleDe}“. Erläutere die aktuelle Bedeutung, diskutiere Pro- und Kontra-Argumente rund um ${v0} und ${v1} und schlage eine Lösung vor.`,
        promptAr: `اكتب مقال رأي منظماً (150–190 كلمة) حول «${topic.titleAr}» تناقش فيه الأهمية الراهنة والحجج المؤيدة والمعارضة مع اقتراح حل عملي.`,
        modelDe: `Das Thema „${topic.titleDe}“ gewinnt in unserer Gesellschaft zunehmend an Bedeutung. ${p0} Betrachtet man ${v0} genauer, zeigen sich einerseits beachtliche Chancen für Einzelne und Unternehmen, da ${v1} Effizienz und Teilhabe fördern kann. Andererseits warnen Kritiker zu Recht vor Risiken im Bereich ${v2}, sofern klare Rahmenbedingungen fehlen. ${p1} Meines Erachtens liegt eine tragfähige Lösung darin, Eigenverantwortung mit verlässlichen gesellschaftlichen Regeln zu verbinden. Nur so lassen sich die Vorteile nachhaltig nutzen, ohne soziale Ausgewogenheit zu gefährden. ${p2}`,
        modelAr: `يكتسب موضوع «${topic.titleAr}» أهمية متزايدة في مجتمعنا المعاصر. ${topic.phrases[0]?.[1] ?? ''} فعند التأمل الدقيق تتضح الفرص الواعدة من جهة، لكن النقاد يحذرون بحق من المخاطر المحتملة في غياب ضوابط واضحة من جهة أخرى. ${topic.phrases[1]?.[1] ?? ''} وفي رأيي يكمن الحل المستدام في الجمع بين المسؤولية الفردية والقواعد المؤسسية العادلة.`,
      };
    case 'C1':
      return {
        promptDe: `Verfasse eine wissenschaftlich orientierte Erörterung (200–240 Wörter) zu „${topic.titleDe}“. Analysiere Ursachen und Wechselwirkungen zwischen ${v0}, ${v1} und ${v2} unter Einsatz von Nominalstil und differenzierten Konnektoren.`,
        promptAr: `اكتب مقالاً تحليلياً أكاديمياً (200–240 كلمة) حول «${topic.titleAr}» تحلّل فيه الأسباب والتفاعلات البنيوية باستخدام أسلوب أكاديمي متين وروابط دقيقة.`,
        modelDe: `Die Debatte um „${topic.titleDe}“ verdeutlicht exemplarisch die Komplexität moderner gesellschaftlicher Entwicklungen. ${p0} Bei näherer Betrachtung der Wechselwirkung zwischen ${v0} und ${v1} wird ersichtlich, dass eindimensionale Lösungsansätze den strukturellen Anforderungen nicht gerecht werden. Während Befürworter die Innovations- und Gestaltungskraft im Bereich ${v2} hervorheben, verweisen skeptische Stimmen auf langfristige Nebenfolgen sowie Verteilungsfragen. ${p1} Eine nachhaltige Steuerung setzt daher sowohl empirisch fundierte Evaluation als auch transparente Entscheidungsprozesse voraus. Abschließend lässt sich konstatieren: ${p2}`,
        modelAr: `يكشف النقاش الدائر حول «${topic.titleAr}» عن تعقيد التحولات المجتمعية المعاصرة. ${topic.phrases[0]?.[1] ?? ''} وبتحليل العلاقة المتبادلة بين العناصر الأساسية يتضح أن المقاربات الأحادية لا تكفي لمعالجة التحديات البنيوية. ${topic.phrases[1]?.[1] ?? ''} ومن ثمّ فإن التوجيه المستدام يتطلب تقييماً علمياً شفافاً ومسؤولية جماعية متوازنة.`,
      };
    case 'C2':
      return {
        promptDe: `Verfasse einen anspruchsvollen Essay (230–280 Wörter) zu „${topic.titleDe}“. Beleuchte normative Spannungsfelder rund um ${v0}, ${v1} und ${v2}, arbeite mit stilistischen Nuancen und ziehe ein pointiertes Resümee.`,
        promptAr: `اكتب مقالة فكرية رفيعة المستوى (230–280 كلمة) حول «${topic.titleAr}» تستكشف فيها الإشكاليات المعيارية والفلسفية بلغة دقيقة وخاتمة مركّزة.`,
        modelDe: `Wer sich dem Phänomen „${topic.titleDe}“ nähert, stößt unweigerlich auf ein grundlegendes Spannungsverhältnis zwischen Anspruch und Wirklichkeit. ${p0} Einerseits verspricht die konsequente Ausgestaltung von ${v0} neue Horizonte gesellschaftlicher und individueller Selbstbestimmung; andererseits droht dort, wo ${v1} absolut gesetzt wird, ein Verlust an normativer Balance. Insbesondere im Lichte von ${v2} zeigt sich, dass begriffliche Präzision keine bloße akademische Übung darstellt, sondern die Voraussetzung verantwortungsbewussten Handelns bildet. ${p1} Letztlich bemisst sich die Reife eines Gemeinwesens daran, wie reflektiert es derartige Zielkonflikte aushält und gestaltet. ${p2}`,
        modelAr: `كل من يتأمل بعمق في ظاهرة «${topic.titleAr}» يصطدم بتوتر أصيل بين المثال والواقع. ${topic.phrases[0]?.[1] ?? ''} فبينما تفتح بعض التحولات آفاقاً واسعة لتقرير المصير، يظل التوازن المعياري مهدداً ما لم يُصَغ بوعي نقدي ومسؤولية أخلاقية. ${topic.phrases[1]?.[1] ?? ''} وتُقاس نضج المجتمعات بقدرتها على إدارة هذه التناقضات بوعي وشفافية.`,
      };
  }
}

export function buildLevelSeeds(
  level: LearningCenterLevel,
  categories: CompactCategoryInput[]
): ThematicTopicSeed[] {
  const seeds: ThematicTopicSeed[] = [];

  for (const cat of categories) {
    for (const topic of cat.topics) {
      const id = `th-${level.toLowerCase()}-${topic.slug}`;
      const reading = buildLevelReading(level, topic, cat.categoryDe);
      const dialogue = buildLevelDialogue(level, topic);
      const writing = buildWritingBlock(level, topic);

      const listeningDe =
        topic.listeningDe ??
        dialogue.map(([speaker, de]) => `${speaker}: ${de}`).join('\n');
      const listeningAr =
        topic.listeningAr ??
        dialogue.map(([speaker, , ar]) => `${speaker}: ${ar}`).join('\n');

      const vocabWithExamples: [string, string, string?, string?][] = topic.vocab.map(
        ([de, ar, plural]) => {
          const clean = stripArticle(de);
          const exDe =
            level === 'A1'
              ? `Im Thema „${topic.titleDe}“ brauchen wir das Wort „${de}“.`
              : level === 'A2'
                ? `Für „${topic.titleDe}“ ist „${de}“ im Alltag besonders nützlich.`
                : level === 'B1'
                  ? `Wenn man über „${topic.titleDe}“ spricht, sollte man „${de}“ sicher anwenden.`
                  : level === 'B2'
                    ? `In einer Diskussion über „${topic.titleDe}“ spielt „${de}“ eine zentrale Rolle.`
                    : `In der differenzierten Analyse von „${topic.titleDe}“ kommt dem Begriff „${clean}“ zentrale Bedeutung zu.`;
          return [de, ar, exDe, plural];
        }
      );

      seeds.push({
        id,
        level,
        categoryDe: cat.categoryDe,
        categoryAr: cat.categoryAr,
        titleDe: topic.titleDe,
        titleAr: topic.titleAr,
        difficulty: topic.difficulty ?? levelDifficultyDefault(level),
        summaryDe: topic.summaryDe,
        summaryAr: topic.summaryAr,
        goalsDe: [
          `Wichtigen Wortschatz zum Thema „${topic.titleDe}“ auf ${level}-Niveau sicher verstehen und anwenden`,
          `Typische Redemittel, Dialoge und Hörsituationen rund um „${topic.titleDe}“ meistern`,
          `Die Grammatik „${topic.grammarDe || cat.defaultGrammarDe}“ in eigenen Sätzen korrekt einsetzen`,
          `Texte lesen, eine passende Schreibaufgabe lösen und den Abschlusstest bestehen`,
        ],
        goalsAr: [
          `إتقان المفردات الأساسية لموضوع «${topic.titleAr}» في مستوى ${level}`,
          `استعمال العبارات الجاهزة والحوارات ومواقف الاستماع المرتبطة بالموضوع بثقة`,
          `تطبيق القاعدة النحوية «${topic.grammarAr || cat.defaultGrammarAr}» بشكل صحيح`,
          `فهم نص القراءة وكتابة نص منظم واجتياز الاختبار الختامي بنجاح`,
        ],
        grammarFocusDe: topic.grammarDe || cat.defaultGrammarDe,
        grammarFocusAr: topic.grammarAr || cat.defaultGrammarAr,
        grammarRuleDe: topic.grammarRuleDe || cat.defaultGrammarRuleDe,
        grammarRuleAr: topic.grammarRuleAr || cat.defaultGrammarRuleAr,
        grammarPattern: topic.grammarPattern || cat.defaultGrammarPattern,
        vocab: vocabWithExamples,
        redemittel: topic.phrases,
        readingDe: reading.de,
        readingAr: reading.ar,
        listeningDe,
        listeningAr,
        writingPromptDe: writing.promptDe,
        writingPromptAr: writing.promptAr,
        writingModelDe: writing.modelDe,
        writingModelAr: writing.modelAr,
        dialogue,
        roleA: topic.roleA ?? (level === 'A1' || level === 'A2' ? 'Lernende/r A' : 'Teilnehmer/in A'),
        roleB: topic.roleB ?? (level === 'A1' || level === 'A2' ? 'Gesprächspartner/in B' : 'Teilnehmer/in B'),
      });
    }
  }

  return seeds;
}

export function t(
  slug: string,
  titleDe: string,
  titleAr: string,
  summaryDe: string,
  summaryAr: string,
  vocab: [string, string, string?][],
  phrases: [string, string][],
  grammar?: [string, string, string, string, string]
): CompactTopicInput {
  return {
    slug,
    titleDe,
    titleAr,
    summaryDe,
    summaryAr,
    grammarDe: grammar?.[0] ?? '',
    grammarAr: grammar?.[1] ?? '',
    grammarPattern: grammar?.[2] ?? '',
    grammarRuleDe: grammar?.[3] ?? '',
    grammarRuleAr: grammar?.[4] ?? '',
    vocab,
    phrases,
  };
}

