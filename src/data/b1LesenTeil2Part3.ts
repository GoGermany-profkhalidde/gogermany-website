import type { B1LesenTeil2Exercise } from '../types/b1LesenTeil2';

/**
 * B1 Lesen Teil 2 — Übungen 17 bis 23 (17 Sonja bis 23 Mara – Sonnenhalde)
 * Exakt nach den Originaltexten & dem offiziellen Lösungsschlüssel (Seite 49).
 */
export const B1_LESEN_TEIL2_PART3: B1LesenTeil2Exercise[] = [
  // ============================================================
  // 17 SONJA (6=B, 7=A, 8=B, 9=A, 10=A)
  // ============================================================
  {
    id: 'b1-lesen2-17-sonja',
    exerciseNumber: 17,
    code: 'B1-L2-17',
    title: '17 · Sonja',
    shortName: 'Sonja',
    articleTitle: 'Die Angst vor Buchstaben abbauen',
    articleSubtitle: 'Von Gabriela Baumgartner',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Etwa 300.000 Menschen in der Schweiz haben zwar die Schule besucht, können aber dennoch nicht richtig lesen und schreiben. Einige holen das Versäumte später nach.',
      'Das Qualifikationsgespräch mit dem Chef sei sehr positiv gewesen, erzählt Kurt Hunziker seiner Gruppe. „Auch beim Sprechen fühle ich mich heute viel sicherer.“ Der 33-Jährige lächelt und blickt noch etwas unsicher in die Runde. „Es hat sich wirklich gelohnt.“',
      'Immer wieder Angst: Neben ihm sitzt Sonja Kündig. Seit bald zwei Jahren sind die Teilnehmerinnen und Teilnehmer dieses Kurses damit beschäftigt, nachzuholen, was sie alle im Laufe ihres Lebens irgendwann einmal aufgegeben hatten: Lesen und Schreiben. Einmal pro Woche besuchen sie den Kurs, tauschen Erfahrungen aus, motivieren sich gegenseitig.',
      'Wahrheit lange vertuscht: Fast zehn Jahre lang arbeitete Sonja Kündig bei einer Schweizer Grossbank. „Ich verstand einfache Texte wie Witze in Zeitschriften.“ Schreiben aber konnte die heute 45-jährige Mutter zweier Söhne nur gerade mal ihre Adresse. Dafür hatte sie einen außergewöhnlichen Sinn für Genauigkeit und ein gutes Gedächtnis für Zahlen. Problematisch wurde es erst, als sie ihren Mann kennenlernte. „Ich hatte furchtbare Angst, ihm die Wahrheit zu sagen. Würde er mich für dumm halten?“ Ihr Mitstreiter Michael Feller schwankt noch immer ständig zwischen Hoffnung und Verzweiflung. Weil seine Eltern häufig den Wohnort wechselten, hatte der 36-Jährige große Probleme in der Schule. „Als ich vor vier Jahren hierher kam, konnte ich gar nichts. Ich schämte mich, lebte sehr zurückgezogen und hatte kaum Bekannte.“ In der Zwischenzeit hat er aufgeholt, kann sich jetzt auch mündlich besser verständigen.',
      'Zum ersten Mal in seinem Leben traut er sich, mitzureden und seine Meinung zu sagen. Zufrieden ist Michael Feller aber noch nicht. Beim Lesen einer Zeitung oder eines Buches hat er noch immer Probleme. „Manchmal verstehe ich einzelne Wörter nicht, und dann macht plötzlich der ganze Satz keinen Sinn mehr.“ Verzweifelt wirft er in solchen Situationen den Text weg. „Manchmal kommt es mir vor, als würde ich einen Teufel in meinen Händen halten.“',
      'Besseres Selbstwertgefühl: „Lese- und Schreibschwächen drücken auf das Selbstwertgefühl“, erklärt Silvia Herdeg, Kursleiterin am Verein „Lesen und Schreiben für Erwachsene“. In diesen Kursen wird deshalb nicht nur stur Grammatik gelernt. Trainiert wird ein neuer Kommunikationsstil. „Die Leute sind erleichtert, dass sie hier mit ihrem Problem nicht alleine sind. Mit jedem Fortschritt öffnen sie sich ein Stück weiter. Nach zwei Jahren sind viele wie verwandelt.“ Einige Teilnehmende haben überhaupt erst nach dem Kurs gewagt, eine anspruchsvollere Stelle zu suchen. Andere haben ihre Unabhängigkeit zurückgewonnen. „Früher habe ich nie mit Kollegen über einen Zeitungsartikel diskutieren können“, erklärt Christian Koller. „Meine Angst war zu gross, ich könnte etwas falsch verstanden haben und mich dadurch lächerlich machen. Heute rede ich mit.“',
    ],
    questions: [
      {
        number: 6,
        prompt: 'In der Schweiz gibt es etwa 300.000 Menschen, die …',
        options: {
          A: 'als Kinder nicht regelmäßig zur Schule gehen konnten.',
          B: 'beim Lesen und Schreiben große Schwierigkeiten haben.',
          C: 'erst als Erwachsene Lesen und Schreiben lernen.',
        },
        solution: 'B',
        evidenceQuote:
          'Etwa 300.000 Menschen in der Schweiz haben zwar die Schule besucht, können aber dennoch nicht richtig lesen und schreiben.',
        explanationDe:
          'Trotz Schulbesuchs haben rund 300.000 Menschen in der Schweiz große Schwierigkeiten beim Lesen und Schreiben (Absatz [1]).',
        explanationAr:
          'توضح الفقرة [1] أن نحو 300 ألف شخص في سويسرا يواجهون صعوبات كبيرة في القراءة والكتابة رغم ذهابهم للمدرسة.',
      },
      {
        number: 7,
        prompt: 'Sonja Kündig …',
        options: {
          A: 'besitzt die Fähigkeit, sich Zahlen sehr gut zu merken.',
          B: 'hat nach dem Kurs eine Stelle bei einer Bank gefunden.',
          C: 'lernte ihren Mann im Kurs kennen.',
        },
        solution: 'A',
        evidenceQuote:
          'Dafür hatte sie einen außergewöhnlichen Sinn für Genauigkeit und ein gutes Gedächtnis für Zahlen.',
        explanationDe:
          'Laut Absatz [4] hat Sonja Kündig ein außergewöhnlich gutes Gedächtnis für Zahlen.',
        explanationAr:
          'تمتلك سونيا كوندغ ذاكرة ممتازة للأرقام ودقة استثنائية (الفقرة [4]).',
      },
      {
        number: 8,
        prompt: 'Michael Feller …',
        options: {
          A: 'ist heute mit seinen Lernfortschritten zufrieden.',
          B: 'versucht jetzt, trotz Schwierigkeiten längere Texte zu lesen.',
          C: 'wechselte den Wohnort, weil er Probleme in der Schule hatte.',
        },
        solution: 'B',
        evidenceQuote:
          'Beim Lesen einer Zeitung oder eines Buches hat er noch immer Probleme.',
        explanationDe:
          'Obwohl er noch Probleme hat, wagt sich Michael Feller inzwischen an Zeitungen und Bücher heran (Absatz [5]).',
        explanationAr:
          'يحاول ميشائيل فيلر الآن قراءة الصحف والكتب رغم استمرار بعض الصعوبات (الفقرة [5]).',
      },
      {
        number: 9,
        prompt: 'Die Leiterin des Kurses stellt fest, dass …',
        options: {
          A: 'der Kurs die Teilnehmenden selbstsicherer macht.',
          B: 'die Teilnehmenden keinen Grammatikunterricht brauchen.',
          C: 'sie selbst einen neuen Kommunikationsstil lernen muss.',
        },
        solution: 'A',
        evidenceQuote:
          'Mit jedem Fortschritt öffnen sie sich ein Stück weiter. Nach zwei Jahren sind viele wie verwandelt.',
        explanationDe:
          'Silvia Herdeg erklärt, dass der Kurs das Selbstwertgefühl stärkt und die Teilnehmenden viel selbstsicherer werden (Absatz [6]).',
        explanationAr:
          'تؤكد مديرة الدورة أن المشاركين يصبحون أكثر ثقة بأنفسهم وينفتحون تدريجياً مع كل تقدم (الفقرة [6]).',
      },
      {
        number: 10,
        prompt: 'Christian Koller …',
        options: {
          A: 'diskutiert nun auch mit Kollegen über Themen aus der Zeitung.',
          B: 'hat noch nie einen Zeitungsartikel gelesen.',
          C: 'wurde früher von seinen Kollegen oft ausgelacht.',
        },
        solution: 'A',
        evidenceQuote:
          '„Früher habe ich nie mit Kollegen über einen Zeitungsartikel diskutieren können“, erklärt Christian Koller. „Meine Angst war zu gross, ich könnte etwas falsch verstanden haben und mich dadurch lächerlich machen. Heute rede ich mit.“',
        explanationDe:
          'Früher traute er sich nicht, doch heute redet Christian Koller mit Kollegen über Zeitungsartikel mit (Absatz [6]).',
        explanationAr:
          'أصبح كريستيان كولر اليوم يشارك زملاءه النقاش حول مقالات الصحف بعدما كان يخشى ذلك سابقاً (الفقرة [6]).',
      },
    ],
  },

  // ============================================================
  // 18 ALEX UND CORA (6=C, 7=C, 8=C, 9=A, 10=C)
  // ============================================================
  {
    id: 'b1-lesen2-18-alex-und-cora',
    exerciseNumber: 18,
    code: 'B1-L2-18',
    title: '18 · Alex und Cora',
    shortName: 'Alex und Cora',
    articleTitle: 'Haustiere sind in Deutschland sehr beliebt',
    articleSubtitle: 'Von Markus Kleinoth (Freizeitredaktion)',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Egal ob Hund, Katze oder Maus: Haustiere sind in Deutschland sehr beliebt. Markus Kleinoth aus der Freizeitredaktion hat sich mit diesem Thema beschäftigt.',
      'In deutschen Haushalten gibt es rund 34 Millionen Haustiere. Besonders Katzen sind sehr beliebt, denn davon leben 14 Millionen in Deutschland. Und das, obwohl Deutschland als Land der Hundefans gilt. Insgesamt gibt es aber etwa 10 Millionen Hunde.',
      'Für den Hund ist manchen Menschen nichts zu teuer. Eine Hundebesitzerin, die überdurchschnittlich viel Geld für ihren Liebling ausgibt, ist Bettina Schröther: „Morgens vor der Arbeit bringe ich meinen Hund in eine sehr gute Tagesbetreuung, in der es auch eine Hundeschule gibt. Aber wenn ich frei habe, sind wir immer zusammen, auch im Urlaub. Ich war mit ihm sogar schon in einem Wellnesshotel für Hunde.“',
      'Der Hundeexperte Marius Klotz kennt solche Fälle, sieht das aber kritisch: „Viele Besitzer meinen es gut und tun zu viel für ihre Hunde. Hier sollte man aufpassen. Für einen Hund ist es sehr wichtig, eine gute Erziehung zu bekommen. Wichtig sind klare Regeln, die er verstehen kann. Außerdem braucht er viel Bewegung und unbedingt passendes Futter. Frisches Futter ist nicht unbedingt das Beste, da sollte man sich gut informieren, am besten Fachleute fragen.“',
      'Viele Menschen sehen ihre Katzen und Hunde als Teil der Familie. So auch Ellie Herfried, Hundebesitzerin aus Erfurt: „Unsere Familie feiert jedes Jahr mit unserem kleinen Schatz Geburtstag. Er bekommt einen Geburtstagshundekuchen, natürlich mit Kerzen, und auch ein Geschenk. Dieses Jahr haben wir außerdem seine Hundefreunde eingeladen.“',
      'Auch in einigen Seniorenheimen sind mittlerweile Tiere erlaubt. Sandra Bärenweger ist Altenpflegerin in Hamburg: „Bei uns im Haus haben einige Senioren einen Hund oder eine Katze. Dadurch haben sie eine Aufgabe, denn sie müssen sich ja um ihr Tier kümmern, es füttern oder mit ihm rausgehen, wenn es ein Hund ist. So haben sie jeden Tag eine sinnvolle Beschäftigung. Das tut den älteren Menschen gut; viele bleiben dadurch fit.“',
      'Der tägliche Spaziergang mit dem Hund oder das Spielen mit der Katze bietet vielen Haustierbesitzern Ruhe und Entspannung: eine kleine Erholung vom Alltag. Das bestätigen auch Fachleute: „Haustiere können gerade bei Stress für viele Menschen ein guter Ausgleich sein. Die tägliche Beschäftigung mit seinem Haustier, wie beispielsweise das Spazieren mit dem Hund, und die Zuneigung, die man von ihm bekommt, spielen dabei eine wichtige Rolle.“ Das Haustier ist dabei auch viel mehr als ein Hobby, da es ein Lebewesen ist, das schnell zum Familienmitglied wird und das Leben bereichert.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Bettina Schröther …',
        options: {
          A: 'lässt ihren Hund in einer Hundeschule erziehen.',
          B: 'macht mit ihrem Hund regelmäßig Wellnessurlaube.',
          C: 'verbringt die ganze Freizeit mit ihrem Hund.',
        },
        solution: 'C',
        evidenceQuote:
          'Aber wenn ich frei habe, sind wir immer zusammen, auch im Urlaub.',
        explanationDe:
          'Bettina Schröther sagt wörtlich, dass sie und ihr Hund immer zusammen sind, sobald sie frei hat (Absatz [3]).',
        explanationAr:
          'تقول بيتينا شروتر إنها تقضي كل وقت فراغها وإجازاتها دائماً مع كلبها (الفقرة [3]).',
      },
      {
        number: 7,
        prompt: 'Nach Meinung von Hundeexperte Marius Klotz sollte man …',
        options: {
          A: 'die Regeln bei der Hundeerziehung beachten.',
          B: 'seinen Hund immer gut behandeln.',
          C: 'sich zur Ernährung des Tiers beraten lassen.',
        },
        solution: 'C',
        evidenceQuote:
          'Frisches Futter ist nicht unbedingt das Beste, da sollte man sich gut informieren, am besten Fachleute fragen.',
        explanationDe:
          'Marius Klotz empfiehlt in Absatz [4], sich beim Thema passendes Futter gut zu informieren und Fachleute zu fragen.',
        explanationAr:
          'ينصح خبير الكلاب باستشارة المختصين للحصول على معلومات صحيحة حول تغذية الحيوان (الفقرة [4]).',
      },
      {
        number: 8,
        prompt: 'Die Hundebesitzerin Elli Herfeld …',
        options: {
          A: 'backt ihrem Hund zum Geburtstag einen Kuchen.',
          B: 'feiert ihren Geburtstag immer mit ihrem Hund.',
          C: 'sieht ihren Hund als festes Familienmitglied.',
        },
        solution: 'C',
        evidenceQuote:
          'Viele Menschen sehen ihre Katzen und Hunde als Teil der Familie. So auch Ellie Herfried, Hundebesitzerin aus Erfurt',
        explanationDe:
          'Absatz [5] nennt Ellie Herfried ausdrücklich als Beispiel für Menschen, die ihren Hund als Teil der Familie sehen.',
        explanationAr:
          'تقدم الفقرة [5] إيلي هيرفريد كمثال لمن يعتبرون كلبهم فرداً أساسياً من العائلة.',
      },
      {
        number: 9,
        prompt: 'In Seniorenheimen gibt es oft Tiere, damit …',
        options: {
          A: 'die Senioren etwas tun, was gut für sie ist.',
          B: 'die Senioren mehr spazieren gehen.',
          C: 'sie auf die älteren Menschen aufpassen.',
        },
        solution: 'A',
        evidenceQuote:
          'So haben sie jeden Tag eine sinnvolle Beschäftigung. Das tut den älteren Menschen gut; viele bleiben dadurch fit.',
        explanationDe:
          'Die Pflege eines Haustiers gibt den Senioren eine sinnvolle tägliche Aufgabe, die ihnen guttut (Absatz [6]).',
        explanationAr:
          'تمنح رعاية الحيوانات الأليفة كبار السن نشاطاً يومياً مفيداً يعود عليهم بالنفع ويبقيهم نشيطين (الفقرة [6]).',
      },
      {
        number: 10,
        prompt: 'Fachleute meinen, dass …',
        options: {
          A: 'ein Haustier ein sinnvolles Hobby ist.',
          B: 'man mit seinem Hund täglich spazieren gehen sollte.',
          C: 'man sich durch sein Haustier erholen kann.',
        },
        solution: 'C',
        evidenceQuote:
          'Haustiere können gerade bei Stress für viele Menschen ein guter Ausgleich sein.',
        explanationDe:
          'Fachleute bestätigen in Absatz [7], dass Haustiere bei Stress Ruhe, Entspannung und Erholung bieten.',
        explanationAr:
          'يؤكد الخبراء في الفقرة [7] أن الحيوانات الأليفة توفر توازناً وراحة واسترخاءً عند التوتر.',
      },
    ],
  },

  // ============================================================
  // 19 RITA (6=C, 7=C, 8=B, 9=A, 10=C)
  // ============================================================
  {
    id: 'b1-lesen2-19-rita',
    exerciseNumber: 19,
    code: 'B1-L2-19',
    title: '19 · Rita',
    shortName: 'Rita',
    articleTitle: 'Mit Sonnenenergie einmal um die Welt',
    articleSubtitle: 'Von Antje Blinda',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'CO₂-Ausstoß: null. Geplante Strecke: einmal um die Welt. Endlich wird der Traum von Louis Palmer wahr: Der Schweizer startet mit seinem Auto, das mit Sonnenenergie fährt, zur Weltumrundung. Er will damit zeigen, dass Autofahren auch geht, ohne der Umwelt zu schaden.',
      '„Entwickelt für mich ein Fahrzeug für eine Weltreise, das mit Sonnenenergie fährt“, forderte Louis Palmer Studenten an Schweizer Universitäten auf. Das war vor drei Jahren. Heute ist das Auto fertig: ein dreirädriges Fahrzeug mit zwei Sitzplätzen. Und die Weltreise? Am 3. Juli starten er und sein 7-köpfiges Team in Luzern: Das Auto soll als erstes Solarfahrzeug die Welt umrunden.',
      '„Die ganze Welt wartet auf revolutionäre Erfindungen für ein umweltbewusstes Auto“, sagt der Schweizer. „Ich will darauf aufmerksam machen, dass die technischen Lösungen schon jetzt vorhanden sind.“ Mit 14 Jahren hatte Louis den Entschluss gefasst: Gegen die Veränderung des Klimas muss etwas getan werden. Die Lösung hatte er auch schon: Mit kräftigen Strichen zeichnete er ein Rennauto, verziert mit lachenden Sonnen. Der Rest war nur eine Frage der Organisation und der konsequenten Lebensplanung. „Ich unterteile mein Leben in drei Phasen“, sagt Palmer und lacht über sich selbst: „Zwischen 20 und 30 die Welt kennen lernen, zwischen 30 und 40 die Welt aufmerksam machen und zwischen 40 und 50 die Welt verändern.“',
      'Phase eins begann mit 23 Jahren: Er zog aus, um 50 Länder auf allen Kontinenten zu bereisen: „Anstatt an die Uni zu gehen, habe ich die Welt studiert.“ Mit dem Fahrrad fuhr er von Kenia nach Kapstadt, mit einem Segelflugzeug überflog er Südamerika und als Fotograf reiste er mehrmals nach Afghanistan.',
      'Phase zwei startete vor drei Jahren: Palmer konnte Studenten von vier Universitäten gewinnen, die für ihn das Auto bauten. „Schwierig war es aber, Firmen und private Sponsoren für die finanzielle Unterstützung zu finden“, meint Palmer. Doch auch das hat dann schließlich geklappt.',
      'Nun ist Palmer bereit für die Tour. „Ich habe keine Ahnung, was auf uns zukommt“, sagt der erfahrene Globetrotter, der sechs Sprachen spricht. „Ich habe schon etwas Angst, z. B. vor dem Straßenverkehr in Millionenstädten oder unvorhersehbaren Zwischenfällen. Das Schlimmste ist aber, wenn jeder Tag wie der andere ist. In den nächsten 16 Monaten wird es dazu nicht kommen.“',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Mit 23 Jahren wollte Louis Palmer …',
        options: {
          A: 'für Studenten Reisen nach Südamerika organisieren.',
          B: 'mit dem Fahrrad durch 50 verschiedene Länder fahren.',
          C: 'viele verschiedene Länder kennen lernen.',
        },
        solution: 'C',
        evidenceQuote:
          'Phase eins begann mit 23 Jahren: Er zog aus, um 50 Länder auf allen Kontinenten zu bereisen',
        explanationDe:
          'Mit 23 Jahren brach er auf, um 50 Länder auf allen Kontinenten zu bereisen und die Welt kennenzulernen (Absatz [4]).',
        explanationAr:
          'في سن الثالثة والعشرين انطلق لويس بالمر للتعرف على 50 دولة في جميع القارات (الفقرة [4]).',
      },
      {
        number: 7,
        prompt: 'Sein Projekt konnte Palmer realisieren, …',
        options: {
          A: 'weil er einen Preis von einer Universität gewonnen hat.',
          B: 'weil er finanzielle Unterstützung von vier Universitäten erhalten hat.',
          C: 'weil ihn Firmen und Universitäten unterstützt haben.',
        },
        solution: 'C',
        evidenceQuote:
          'Palmer konnte Studenten von vier Universitäten gewinnen, die für ihn das Auto bauten. „Schwierig war es aber, Firmen und private Sponsoren für die finanzielle Unterstützung zu finden“, meint Palmer. Doch auch das hat dann schließlich geklappt.',
        explanationDe:
          'Studenten von vier Universitäten bauten das Fahrzeug, und Firmen sowie private Sponsoren finanzierten das Projekt (Absatz [5]).',
        explanationAr:
          'نجح المشروع بفضل دعم أربع جامعات في بناء السيارة ودعم الشركات والرعاة مالياً (الفقرة [5]).',
      },
      {
        number: 8,
        prompt: 'Schon als Jugendlicher …',
        options: {
          A: 'baute Louis an einem umweltfreundlichen Auto.',
          B: 'wollte Louis etwas für die Umwelt tun.',
          C: 'wusste Louis genau, wie er sein Leben einteilen will.',
        },
        solution: 'B',
        evidenceQuote:
          'Mit 14 Jahren hatte Louis den Entschluss gefasst: Gegen die Veränderung des Klimas muss etwas getan werden.',
        explanationDe:
          'Bereits im Alter von 14 Jahren beschloss Louis, etwas gegen den Klimawandel bzw. für die Umwelt zu tun (Absatz [3]).',
        explanationAr:
          'قرر لويس منذ كان في الرابعة عشرة من عمره أن يفعل شيئاً لحماية البيئة ومواجهة تغير المناخ (الفقرة [3]).',
      },
      {
        number: 9,
        prompt: 'Palmers Auto …',
        options: {
          A: 'fährt mit alternativer Energie.',
          B: 'geht auf eine dreijährige Weltreise.',
          C: 'hat genug Platz für sieben Personen.',
        },
        solution: 'A',
        evidenceQuote:
          'Der Schweizer startet mit seinem Auto, das mit Sonnenenergie fährt, zur Weltumrundung.',
        explanationDe:
          'Das Fahrzeug fährt mit Sonnenenergie (alternativer Energie), hat zwei Sitzplätze und ist 16 Monate unterwegs (Absatz [1]–[2] & [6]).',
        explanationAr:
          'تعمل سيارة بالمر بالطاقة الشمسية أي بالطاقة البديلة (الفقرة [1]).',
      },
      {
        number: 10,
        prompt: 'Louis Palmer …',
        options: {
          A: 'hat für die Weltreise sechs Sprachen gelernt.',
          B: 'möchte mit seinem Auto nicht durch Großstädte fahren.',
          C: 'wird sich in nächster Zeit nicht langweilen.',
        },
        solution: 'C',
        evidenceQuote:
          'Das Schlimmste ist aber, wenn jeder Tag wie der andere ist. In den nächsten 16 Monaten wird es dazu nicht kommen.',
        explanationDe:
          'Palmer freut sich darauf, dass in den kommenden 16 Monaten kein Tag wie der andere sein wird – Langeweile ist ausgeschlossen (Absatz [6]).',
        explanationAr:
          'يؤكد بالمر أن الأيام الستة عشر شهراً القادمة لن تكون متشابهة ولن يشعر فيها بالملل (الفقرة [6]).',
      },
    ],
  },

  // ============================================================
  // 20 MIROSLAV (6=A, 7=C, 8=C, 9=C, 10=A)
  // ============================================================
  {
    id: 'b1-lesen2-20-miroslav',
    exerciseNumber: 20,
    code: 'B1-L2-20',
    title: '20 · Miroslav',
    shortName: 'Miroslav',
    articleTitle: 'Mehr Platz und Schutz für Bienen',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Seit einiger Zeit hört man immer wieder, dass Bienen vom Aussterben bedroht sind. Welche Folgen hat dies für die Menschheit und was wird dagegen unternommen?',
      'Bienen spielen eine sehr wichtige Rolle für unsere Umwelt. Weltweit stirbt seit Jahren ein großer Teil der Bienenbevölkerung. Warum so viele Bienen sterben, lässt sich nicht so einfach sagen. Hier spielen mehrere Faktoren eine Rolle, wie zum Beispiel der Gebrauch von Pestiziden in der Landwirtschaft, fehlende Wiesen und Grünflächen, Luftverschmutzung und Klimawandel.',
      'In den letzten Jahren sind vor allem in den Städten verschiedene Aktionen ins Leben gerufen worden, um den Lebensraum von Bienen zu vergrößern. Schon heute finden Bienen in vielen Städten genug Nahrung, weil immer mehr Menschen dafür sorgen. „Bienen sind spannend“, sagt Sebastian Werner. „Man sieht sie nicht immer, sie sind oft im Verborgenen und haben etwas Geheimnisvolles.“ – „Die Biene ist für viele Menschen auch ein Symbol für Wildnis“, sagt Thorsten Gottlieb. „Und es ist schön für uns Menschen, das zu erleben. Faszinierend, ihnen zuzuschauen, Bienen zu beobachten, stundenlang“, sagt Manfred Kessel.',
      'Manche Wissenschaftler sind der Überzeugung, dass die Menschheit ohne die Arbeit der Bienen keine vier Jahre überleben könne. Denn ohne Bienen würde ein Großteil unserer Nahrung wegfallen. Diese drei sind mit dem Thema vertraut, da sie das jährliche Frankfurter Bienenfestival vorbereiten. Gottlieb und Werner sind Gründer der Initiative und Kessel ist der Gastgeber und Leiter des Botanischen Gartens, wo das Festival stattfindet.',
      'Die Beschäftigung mit Bienen wirkt entspannend im stressigen Tempo des Alltags. Außerdem ist die Welt, wie sie ist, ohne Bienen gar nicht vorstellbar. Sie sorgen für die Verbreitung hunderttausender Pflanzen, die Mensch und Tier zur Ernährung brauchen.',
      'In Frankfurt besteht seit vielen hundert Jahren eine Tradition der Bienenhaltung. Für Einsteiger gibt es ein großes Angebot an Kursen. „Du brauchst Grundlagen und eine gute Ausbildung, sonst machst du einfach zu viele Fehler“, warnt Thorsten Gottlieb. „Du hast eine riesengroße Verantwortung“, fügt Sebastian Werner hinzu. „Du musst wissen, was du da tust – nicht nur, weil du für bis zu 60.000 Bienen in einem einzigen Volk zu sorgen hast. Alle Bienenvölker im Umkreis sind betroffen, wenn dein Volk krank ist.“',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Das Bienensterben …',
        options: {
          A: 'ist ein noch ungelöstes Problem.',
          B: 'kann man nur in bestimmten Regionen beobachten.',
          C: 'lässt sich auf eine einzige Ursache zurückführen.',
        },
        solution: 'A',
        evidenceQuote:
          'Weltweit stirbt seit Jahren ein großer Teil der Bienenbevölkerung. Warum so viele Bienen sterben, lässt sich nicht so einfach sagen.',
        explanationDe:
          'Das Bienensterben tritt weltweit auf, hat mehrere Ursachen und ist weiterhin ungelöst (Absatz [2]).',
        explanationAr:
          'موت النحل ظاهرة عالمية متعددة الأسباب وما زالت مشكلة غير محلولة (الفقرة [2]).',
      },
      {
        number: 7,
        prompt: 'In vielen Städten …',
        options: {
          A: 'finden Bienen wenig Futter.',
          B: 'kann man keine Bienen mehr sehen.',
          C: 'schafft man mehr Platz für Bienen.',
        },
        solution: 'C',
        evidenceQuote:
          'In den letzten Jahren sind vor allem in den Städten verschiedene Aktionen ins Leben gerufen worden, um den Lebensraum von Bienen zu vergrößern.',
        explanationDe:
          'In Städten werden gezielt Aktionen gestartet, um den Lebensraum – also mehr Platz – für Bienen zu vergrößern (Absatz [3]).',
        explanationAr:
          'أُطلقت في كثير من المدن مبادرات لتوسيع الموطن وتوفير مساحة أكبر للنحل (الفقرة [3]).',
      },
      {
        number: 8,
        prompt: 'Werner, Gottlieb und Kessel …',
        options: {
          A: 'arbeiten in einer Parkanlage in Frankfurt.',
          B: 'forschen über Bienen und ihren Lebensraum.',
          C: 'organisieren eine Veranstaltung über Bienen.',
        },
        solution: 'C',
        evidenceQuote:
          'Diese drei sind mit dem Thema vertraut, da sie das jährliche Frankfurter Bienenfestival vorbereiten.',
        explanationDe:
          'Die drei bereiten gemeinsam das jährliche Frankfurter Bienenfestival vor (Absatz [4]).',
        explanationAr:
          'ينظم الثلاثة معاً مهرجان النحل السنوي في فرانكفورت (الفقرة [4]).',
      },
      {
        number: 9,
        prompt: 'Experten nehmen an, dass …',
        options: {
          A: 'es in vier Jahren keine Bienen mehr gibt.',
          B: 'man viele Lebensmittel ohne Bienen herstellen kann.',
          C: 'menschliches Leben ohne Bienen nicht möglich ist.',
        },
        solution: 'C',
        evidenceQuote:
          'Manche Wissenschaftler sind der Überzeugung, dass die Menschheit ohne die Arbeit der Bienen keine vier Jahre überleben könne.',
        explanationDe:
          'Wissenschaftler warnen in Absatz [4], dass die Menschheit ohne Bienen mangels Nahrung nicht überleben könnte.',
        explanationAr:
          'يعتقد العلماء في الفقرة [4] أن حياة الإنسان غير ممكنة بدون النحل لأن معظم الغذاء سيزول.',
      },
      {
        number: 10,
        prompt: 'In Frankfurt gibt es …',
        options: {
          A: 'schon lange Bienenhalter.',
          B: 'viele kranke Bienenvölker.',
          C: 'zurzeit 60 000 Bienen.',
        },
        solution: 'A',
        evidenceQuote:
          'In Frankfurt besteht seit vielen hundert Jahren eine Tradition der Bienenhaltung.',
        explanationDe:
          'Absatz [6] erwähnt eine jahrhundertealte Tradition der Bienenhaltung in Frankfurt.',
        explanationAr:
          'تؤكد الفقرة [6] أن تربية النحل في فرانكفورت لها تقليد عريق يمتد لمئات السنين.',
      },
    ],
  },

  // ============================================================
  // 21 MORITZ (6=C, 7=A, 8=C, 9=A, 10=C)
  // ============================================================
  {
    id: 'b1-lesen2-21-moritz',
    exerciseNumber: 21,
    code: 'B1-L2-21',
    title: '21 · Moritz',
    shortName: 'Moritz',
    articleTitle: 'Ein Leben auf Sumatra',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Der Abend, an dem Svenja Peters ihr Herz verlor, war ihr erster auf der Insel. Sie hatte gar nicht geplant, nach Sumatra zu reisen. Aber dann hatten ihr in Thailand andere Reisende von dem großen und traumhaft gelegenen See erzählt. Und sie war dann einfach nach Indonesien geflogen. Für den Mann, den die damals 26-Jährige auf Sumatra traf, gab sie ihre geplante Karriere als Anwältin auf.',
      'Die Reise sollte eine kurze Pause zwischen Uni und Job sein. Doch zurück in Deutschland packte sie ihre Sachen in Kisten und machte sich mit ihnen wieder auf den Weg zurück nach Sumatra.',
      '„Meine Eltern machten sich damals große Sorgen, dass ich meine Fachkenntnisse nicht nutze“, sagt Svenja Peters. „Aber als ich 18 wurde, hatten sie mir gesagt: Du stehst jetzt auf eigenen Füßen! Und daran erinnerte ich sie. Bei ihren jährlichen Besuchen sehen sie auch, wie gut es mir hier geht. Ich selbst habe keine Sekunde an meiner Entscheidung gezweifelt“, sagt sie. Und es sind viele Sekunden seit damals vergangen. Mehr als 800 Millionen, um genau zu sein. Svenja Peters lebt seit 26 Jahren auf Sumatra.',
      'Sie hat den Mann geheiratet, in den sie sich auf ihrer Reise verliebte, und ist mit ihm seit 26 Jahren zusammen. Die beiden besitzen ein kleines Hotel mit 36 Zimmern und haben drei Kinder. Zwei leben gerade in Deutschland. Die Tochter studiert Tourismus und der Sohn macht eine Ausbildung zum Koch.',
      'Svenja Peters ist überzeugt, dass sie wieder zurückkommen werden.',
      'Ihr Start in die Selbstständigkeit war ein vegetarisches Restaurant. Mit den ersten Einnahmen kaufte sie ihr erstes kleines Haus mit zwei Gästezimmern. Nach und nach kaufte sie weitere Häuser. Heute sagt sie: „Ich verdiene so viel wie eine deutsche Anwältin.“',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Svenja Peters blieb auf Sumatra, weil …',
        options: {
          A: 'ihr Thailand nicht gefiel.',
          B: 'sie dort als Anwältin arbeiten konnte.',
          C: 'sie sich verliebte.',
        },
        solution: 'C',
        evidenceQuote:
          'Für den Mann, den die damals 26-Jährige auf Sumatra traf, gab sie ihre geplante Karriere als Anwältin auf.',
        explanationDe:
          'Sie verliebte sich bereits am ersten Abend auf Sumatra und gab für diesen Mann ihre Anwaltskarriere auf (Absatz [1] & [4]).',
        explanationAr:
          'بقيت سفينيا في سومطرة لأنها وقعت في الحب هناك وتخلت من أجل ذلك عن عملها كمحامية (الفقرة [1] و[4]).',
      },
      {
        number: 7,
        prompt: 'Nach ihrer Rückkehr nach Deutschland …',
        options: {
          A: 'organisierte Svenja ihren Umzug.',
          B: 'setzte Svenja ihr Studium fort.',
          C: 'suchte Svenja eine Stelle als Anwältin.',
        },
        solution: 'A',
        evidenceQuote:
          'Doch zurück in Deutschland packte sie ihre Sachen in Kisten und machte sich mit ihnen wieder auf den Weg zurück nach Sumatra.',
        explanationDe:
          'In Deutschland packte sie sofort ihre Kisten und zog dauerhaft nach Sumatra (Absatz [2]).',
        explanationAr:
          'بعد عودتها إلى ألمانيا حزمت أغراضها في صناديق ونظمت انتقالها الدائم إلى سومطرة (الفقرة [2]).',
      },
      {
        number: 8,
        prompt: 'Ihre Eltern hatten Angst, dass …',
        options: {
          A: 'sie Svenja nicht wiedersehen würden.',
          B: 'Svenja nicht selbstständig sein würde.',
          C: 'Svenjas Studium umsonst war.',
        },
        solution: 'C',
        evidenceQuote:
          '„Meine Eltern machten sich damals große Sorgen, dass ich meine Fachkenntnisse nicht nutze“, sagt Svenja Peters.',
        explanationDe:
          'Ihre Eltern sorgten sich, dass sie ihre im Jurastudium erworbenen Fachkenntnisse nicht nutzen würde – das Studium also umsonst war (Absatz [3]).',
        explanationAr:
          'خشي والداها ألا تستفيد من معارفها التخصصية، أي أن تذهب دراستها الجامعية سدى (الفقرة [3]).',
      },
      {
        number: 9,
        prompt: 'Svenja und ihr Mann …',
        options: {
          A: 'führen ein Hotel mit 36 Zimmern.',
          B: 'haben zwei Kinder.',
          C: 'sind seit 36 Jahren ein Paar.',
        },
        solution: 'A',
        evidenceQuote:
          'Die beiden besitzen ein kleines Hotel mit 36 Zimmern und haben drei Kinder.',
        explanationDe:
          'Das Paar besitzt und führt ein Hotel mit 36 Zimmern (sie haben drei Kinder und sind seit 26 Jahren zusammen) (Absatz [4]).',
        explanationAr:
          'يمتلك الزوجان ويديران فندقاً صغيراً يضم 36 غرفة (ولديهما ثلاثة أطفال ومتزوجان منذ 26 عاماً) (الفقرة [4]).',
      },
      {
        number: 10,
        prompt: 'Auf Sumatra eröffnete Svenja Peters …',
        options: {
          A: 'direkt das Hotel.',
          B: 'ein Büro als Anwältin.',
          C: 'zuerst ein Restaurant.',
        },
        solution: 'C',
        evidenceQuote:
          'Ihr Start in die Selbstständigkeit war ein vegetarisches Restaurant.',
        explanationDe:
          'Absatz [6] zeigt den genauen Beginn ihrer Selbstständigkeit: Sie startete zuerst mit einem vegetarischen Restaurant und baute erst danach das Hotel auf.',
        explanationAr:
          'بدأت سفينيا عملها المستقل أولاً بافتتاح مطعم نباتي، ثم اشترت لاحقاً بيوت الضيافة والفندق (الفقرة [6]).',
      },
    ],
  },

  // ============================================================
  // 22 MARA (6=C, 7=C, 8=A, 9=C, 10=C)
  // ============================================================
  {
    id: 'b1-lesen2-22-mara',
    exerciseNumber: 22,
    code: 'B1-L2-22',
    title: '22 · Mara',
    shortName: 'Mara',
    articleTitle: 'Das Zeugnis ist Nebensache',
    articleSubtitle:
      'Warum die Herdt-Werke in Rödermark lernschwache Jugendliche einstellen.',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'In welchem Schuljahr er sitzen geblieben ist, kann Peter Herdt nicht mehr genau sagen. „Ich hatte ein schlechtes Zeugnis“, erinnert sich der 49-Jährige. Müsste sich Herdt heute mit diesem Zeugnis um einen Ausbildungsplatz bewerben, er hätte große Mühe. Gerade deshalb ist es ihm, dem heutigen Leiter der Herdt-Bau-Gruppe in Rödermark, ein besonders wichtiges Anliegen, sich für lernschwache Jugendliche zu engagieren. Lehrstellenbewerber, die anderswo kaum eine Chance bekommen, fördert er. Fördermaßnahmen zahlen sich aus: Viele der Schüler, die unter familiären Problemen leiden, wurden in seinem Betrieb ausgebildet.',
      'René Kuschminder (18) ist Konstruktionsmechaniker Schiffbau und im zweiten Lehrjahr. Er bemüht sich sehr um seine Noten in der Berufsschule. „Manche Leute in meiner Klasse haben ihren Chef noch nie gesehen“, so Kuschminder. „Herr Herdt ist da anders. Er kommt oft in die Werkstatt und fragt, ob wir zurechtkommen. Er schaut auf die Mitarbeiter als Kollegen und nicht nur auf die Noten.“ Bei schlechten Noten allerdings belässt es der Chef nicht einfach bei einem Tadel, und er ist nicht zufrieden, wenn man ihm verspricht, in Zukunft mehr zu lernen. „Ich kann mir vorstellen, dass eine schwierige Zeit durchgemacht wird. Über das alles muss man reden. Es gehört für mich genauso zur Ausbildung wie die Kontrolle von Anwesenheit und Berichtsheften“, betont Peter Herdt. In seinem Betrieb ist ein Psychologe eingestellt, bei dem die Schüler um Rat fragen können.',
      'Jedes Jahr stellt Herdt drei neue Auszubildende ein. Auf die Zeugnisse wirft er nur einen flüchtigen Blick. Ob ein Bewerber eingestellt wird, entscheidet er nach dem ein- bis zweiwöchigen Betriebspraktikum, das für alle obligatorisch ist. Und natürlich wird da auch mal jemand abgelehnt, wenn zum Beispiel keine Motivation zu erkennen ist. Das war aber bisher nur ein einziger Fall. Bislang hat jeder eingestellte Auszubildende seine Abschlussprüfung bestanden.',
      'Aber auch Peter Herdts 78-jährige Mutter Maria sorgt sich noch immer um das Wohlergehen der Belegschaft. Wenn jemand länger als eine Woche wegen Krankheit fehlt, forscht sie nach. „Sie kann ganz schön schimpfen, wenn sich die Verwaltung nicht ausreichend um krankgeschriebene Mitarbeiter kümmert.“',
      'Überzeugten Individualisten mag ein so familiäres Betriebsklima zu weit gehen, aber der Erfolg gibt Herdt recht, denn 90 % der Azubis, die in seinem Betrieb ausgebildet werden, haben innerhalb eines Jahres einen Job gefunden.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Peter Herdt …',
        options: {
          A: 'kann sich nicht mehr an seine Schulzeit erinnern.',
          B: 'möchte gern eine Zusatzausbildung machen.',
          C: 'war selbst ein schlechter Schüler.',
        },
        solution: 'C',
        evidenceQuote:
          'In welchem Schuljahr er sitzen geblieben ist, kann Peter Herdt nicht mehr genau sagen. „Ich hatte ein schlechtes Zeugnis“, erinnert sich der 49-Jährige.',
        explanationDe:
          'Peter Herdt blieb selbst einmal sitzen und hatte ein schlechtes Schulzeugnis (Absatz [1]).',
        explanationAr:
          'يعترف بيتر هيردت نفسه بأنه رسب في إحدى السنوات الدراسية وكانت شهادته ضعيفة (الفقرة [1]).',
      },
      {
        number: 7,
        prompt: 'René Kuschminder …',
        options: {
          A: 'ist mit seinem Chef nicht zufrieden.',
          B: 'sieht seinen Chef nicht oft.',
          C: 'strengt sich in der Schule sehr an.',
        },
        solution: 'C',
        evidenceQuote:
          'Er bemüht sich sehr um seine Noten in der Berufsschule.',
        explanationDe:
          'Absatz [2] beschreibt direkt, dass René sich in der Berufsschule sehr um gute Noten bemüht.',
        explanationAr:
          'تذكر الفقرة [2] بوضوح أن رينيه يبذل جهداً كبيراً لتحسين علاماته في المدرسة المهنية.',
      },
      {
        number: 8,
        prompt: 'Wenn ein Auszubildender in Peter Herdts Betrieb Probleme hat, …',
        options: {
          A: 'interessiert sich der Chef auch für die Ursachen.',
          B: 'muss er einen Bericht schreiben.',
          C: 'muss er einige Stunden zum Psychologen.',
        },
        solution: 'A',
        evidenceQuote:
          '„Ich kann mir vorstellen, dass eine schwierige Zeit durchgemacht wird. Über das alles muss man reden.',
        explanationDe:
          'Peter Herdt tadelt nicht bloß, sondern fragt nach schwierigen Lebensphasen und sucht das Gespräch über die Ursachen (Absatz [2]).',
        explanationAr:
          'يهتم المدير بأسباب تراجع مستوى المتدرب ويتحدث معه حول الظروف الصعبة التي قد يمر بها (الفقرة [2]).',
      },
      {
        number: 9,
        prompt: 'Jugendliche, die in Herdts Betrieb eine Lehre machen wollen, müssen …',
        options: {
          A: 'ein gutes Zeugnis mitbringen.',
          B: 'mindestens 18 Jahre alt sein.',
          C: 'zuerst ein Praktikum machen.',
        },
        solution: 'C',
        evidenceQuote:
          'Ob ein Bewerber eingestellt wird, entscheidet er nach dem ein- bis zweiwöchigen Betriebspraktikum, das für alle obligatorisch ist.',
        explanationDe:
          'Vor einer Einstellung ist für alle Bewerber ein ein- bis zweiwöchiges Praktikum Pflicht (Absatz [3]).',
        explanationAr:
          'التدريب العملي لمدة أسبوع إلى أسبوعين إلزامي لجميع المتقدمين قبل قبولهم (الفقرة [3]).',
      },
      {
        number: 10,
        prompt: 'Die Mutter von Peter Herdt …',
        options: {
          A: 'ist krank und kann sich nicht mehr um die Geschäfte des Unternehmens kümmern.',
          B: 'spricht oft mit Mitarbeitern, die länger nicht zur Arbeit kommen.',
          C: 'will wissen, was mit kranken Mitarbeitern los ist.',
        },
        solution: 'C',
        evidenceQuote:
          'Wenn jemand länger als eine Woche wegen Krankheit fehlt, forscht sie nach.',
        explanationDe:
          'Maria Herdt erkundigt sich sofort, wenn ein Mitarbeiter länger als eine Woche krankheitsbedingt fehlt (Absatz [4]).',
        explanationAr:
          'تستفسر والدة بيتر هيردت وتتابع الأمر فوراً إذا تغيب أحد الموظفين بسبب المرض لأكثر من أسبوع (الفقرة [4]).',
      },
    ],
  },

  // ============================================================
  // 23 MARA – SONNENHALDE (6=B, 7=C, 8=A, 9=C, 10=B)
  // ============================================================
  {
    id: 'b1-lesen2-23-mara-sonnenhalde',
    exerciseNumber: 23,
    code: 'B1-L2-23',
    title: '23 · Mara – Sonnenhalde',
    shortName: 'Mara – Sonnenhalde',
    articleTitle: 'Das Projekt Sonnenhalde',
    articleSubtitle: 'Beruflicher Wiedereinstieg für Männer',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Das Projekt Sonnenhalde richtet sich an Männer, die wieder berufstätig werden wollen. Viele Männer haben jahrelang zu Hause gearbeitet, sich um Haushalt und Kinder gekümmert, aber möchten jetzt in den Arbeitsmarkt zurückkehren. Sie lernen im Projekt, wie sie sich für eine Ausbildung anmelden können und welche Schritte notwendig sind, um wieder eine berufliche Perspektive zu bekommen. Im Kurs erfahren die Männer, wie sie ihre Stärken und Schwächen besser kennenlernen und welche Fähigkeiten sie in den verschiedenen Bereichen entwickeln können.',
      'Nach Auskunft von Frau Hänni, die das Projekt leitet, lernen die Teilnehmer vor allem, wie sie den Alltag ihrer Familie besser organisieren können. Dies ist besonders hilfreich für Männer, die in der Vergangenheit viel zu Hause waren und nun lernen möchten, wie sie ihre Zeit effektiver nutzen können. Dabei erhalten sie auch wertvolle Tipps zur Bewerbung und zur Arbeitsorganisation. Sie erfahren, welche Arbeiten sie erledigen können und welche Anforderungen es gibt, um erfolgreich eine Stelle zu finden. Ein weiteres wichtiges Thema im Kurs ist, wie man Bewerbungen schreibt.',
      'Die Männer lernen, ihre bisherigen Erfahrungen und Fähigkeiten zu dokumentieren und sich für verschiedene Berufe zu bewerben. Frau Kadshi, eine Personalverantwortliche, unterstützt die Teilnehmer dabei, ihre Bewerbungen zu verbessern und zeigt ihnen, wie sie sich in der Arbeitswelt besser präsentieren können. Sie ist dafür zuständig, die Kommunikation zwischen den Kursteilnehmern und den Personalverantwortlichen zu verbessern, sodass die Männer am Ende des Kurses genau wissen, wie sie sich für eine neue Stelle bewerben können.',
      'Viele der Kursteilnehmer sagen, dass sie sich auf das Projekt freuen, weil sie dadurch eine klare Perspektive auf ihre berufliche Zukunft bekommen. Sie sind motiviert, den nächsten Schritt zu gehen und endlich eine neue berufliche Herausforderung anzunehmen. Das Projekt bietet ihnen nicht nur die Möglichkeit, praktische Fähigkeiten zu erlernen, sondern hilft ihnen auch, ihr Selbstbewusstsein zu stärken und ihre beruflichen Ziele klar zu definieren.',
      'Zusammengefasst bietet das Projekt Sonnenhalde eine wertvolle Unterstützung für Männer, die nach einer längeren Pause in den Arbeitsmarkt zurückkehren wollen. Die Teilnahme an diesem Kurs kann ihnen helfen, ihre berufliche Zukunft zu sichern und eine erfüllende Tätigkeit zu finden.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Nach Auskunft von Frau Hänni lernen Männer im Projekt Sonnenhalde:',
        options: {
          A: 'wie sie an einem Kurs teilnehmen können.',
          B: 'wie sie den Alltag ihrer Familie besser organisieren können.',
          C: 'welche Arbeiten sie erledigen können.',
        },
        solution: 'B',
        evidenceQuote:
          'Nach Auskunft von Frau Hänni, die das Projekt leitet, lernen die Teilnehmer vor allem, wie sie den Alltag ihrer Familie besser organisieren können.',
        explanationDe:
          'Absatz [2] nennt als wichtigsten Lernpunkt laut Frau Hänni die bessere Organisation des Familienalltags.',
        explanationAr:
          'بحسب السيدة هيني في الفقرة [2] يتعلم المشاركون قبل كل شيء كيفية تنظيم الحياة اليومية لعائلاتهم بشكل أفضل.',
      },
      {
        number: 7,
        prompt: 'Männer, die sich nur um Haushalt und Kinder gekümmert haben:',
        options: {
          A: 'sagen, dass das Schreiben von Bewerbungen schwierig für sie ist.',
          B: 'wissen genau, was sie können.',
          C: 'sagen, dass sie jahrelang nicht außer Haus gearbeitet haben.',
        },
        solution: 'C',
        evidenceQuote:
          'Viele Männer haben jahrelang zu Hause gearbeitet, sich um Haushalt und Kinder gekümmert, aber möchten jetzt in den Arbeitsmarkt zurückkehren.',
        explanationDe:
          'Viele Teilnehmer haben jahrelang zu Hause für Haushalt und Kinder gesorgt statt außer Haus berufstätig zu sein (Absatz [1]).',
        explanationAr:
          'عمل كثير من هؤلاء الرجال لسنوات طويلة داخل المنزل لرعاية الأسرة والأطفال ولم يعملوا خارجه (الفقرة [1]).',
      },
      {
        number: 8,
        prompt: 'Im Kurs können die Männer:',
        options: {
          A: 'ihre Stärken und Schwächen kennenlernen.',
          B: 'lernen, wie sie Bewerbungen schreiben.',
          C: 'lernen, wie sie sich für eine Ausbildung anmelden können.',
        },
        solution: 'A',
        evidenceQuote:
          'Im Kurs erfahren die Männer, wie sie ihre Stärken und Schwächen besser kennenlernen und welche Fähigkeiten sie in den verschiedenen Bereichen entwickeln können.',
        explanationDe:
          'Absatz [1] hebt ausdrücklich hervor, dass die Männer im Kurs ihre Stärken und Schwächen besser kennenlernen (offizieller Lösungsschlüssel Seite 49: A).',
        explanationAr:
          'توضح الفقرة [1] أن الرجال يتعرفون في الدورة على نقاط قوتهم وضعفهم بشكل أفضل (مفتاح الحل الرسمي: A).',
      },
      {
        number: 9,
        prompt: 'Frau Kadshi:',
        options: {
          A: 'ist Personalverantwortliche in einem großen Betrieb.',
          B: 'hilft Männern, ihre Projekte der Familie zu präsentieren.',
          C: 'verbessert die Kommunikation zwischen den Kursteilnehmern und den Personalverantwortlichen.',
        },
        solution: 'C',
        evidenceQuote:
          'Sie ist dafür zuständig, die Kommunikation zwischen den Kursteilnehmern und den Personalverantwortlichen zu verbessern',
        explanationDe:
          'Absatz [3] nennt dies wörtlich als zentrale Aufgabe von Frau Kadshi.',
        explanationAr:
          'تذكر الفقرة [3] حرفياً أنها مسؤولة عن تحسين التواصل بين المشاركين ومسؤولي الموارد البشرية.',
      },
      {
        number: 10,
        prompt: 'Das Projekt richtet sich an …',
        options: {
          A: 'Männer, die ihre bezahlte Arbeit aufgeben wollen.',
          B: 'Männer, die wieder berufstätig sein wollen.',
          C: 'Männer, die den Beruf wechseln wollen.',
        },
        solution: 'B',
        evidenceQuote:
          'Das Projekt Sonnenhalde richtet sich an Männer, die wieder berufstätig werden wollen.',
        explanationDe:
          'Gleich im ersten Satz (Absatz [1]) steht, dass das Projekt für Männer gedacht ist, die nach einer Pause wieder berufstätig werden möchten.',
        explanationAr:
          'تنص الجملة الأولى في الفقرة [1] على أن المشروع موجه للرجال الذين يرغبون في العودة إلى العمل المهني.',
      },
    ],
  },
];
