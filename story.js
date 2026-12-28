// Mondstreik – alle Texte, Schauplätze und Rätsel.
// Zeilen haben die Form [Kürzel, Text]: T=Tilda, K=Knips, D=Fräulein Tusche, F=Frau Falter, M=Mond, X=Paket, Y=Stimme hinter der Tür. Ein dritter Eintrag nennt die Mimik: angry, shock, smug, roll, sad, happy, cam (Blick in die Kamera).
export const NAMES={T:"Tilda",K:"Zollkrebs Knips",D:"Fräulein Tusche",F:"Frau Falter",M:"Der Mond",X:"Ein Paket",Y:"Stimme hinter der Tür"};
export const ITEMS={
 bucket:{n:"Eimer",l:["T","Ein Eimer ohne Loch. In dieser Stadt gilt das als Luxusgut."]},
 bucketfull:{n:"Voller Eimer",l:["T","Zehn Liter Wasser. Der größte See im Umkreis von drei Tagesreisen."]},
 crank:{n:"Pumpenkurbel",l:["T","Eine Kurbel. Sie passt vermutlich überall, wo sie nicht hingehört."]},
 sail:{n:"Löchriges Segel",l:["T","Groß genug für einen Himmelskörper. Leider mit Lüftung."]},
 sock:{n:"Wollsocke",l:["T","Reine Schurwolle. Drei Jahre gereift. Sie steht von allein.","shock"]},
 needle:{n:"Nadel mit Geduldsfaden",l:["T","Ein echter Geduldsfaden. Bloß nicht dran ziehen."]},
 blanket:{n:"Monddecke",l:["T","Geflickt, gefüttert und nur ganz leicht nach Fisch riechend."]},
 ink:{n:"Muschel voll Tinte",l:["T","Feinste Diven-Tinte. Mit einem Hauch Drama.","smug"]},
 form:{n:"Urlaubsschein 27 b",l:["T","Formular 27 b, Urlaub für Himmelskörper. Ohne Stempel ist das nur ein trauriges Blatt Papier."]},
 stamped:{n:"Gestempelter Urlaubsschein",l:["T","Genehmigt, gestempelt, geknickt. Amtlicher wird es nicht."]},
 box:{n:"Spieluhr ohne Kurbel",l:["T","Eine Spieluhr. Wo die Kurbel sein sollte, ist ein Loch und ein bisschen Enttäuschung."]},
 boxok:{n:"Spieluhr",l:["T","Mit Pumpenkurbel. Klingt wie ein Schlaflied, das kurz im Maschinenraum war."]},
};
export default function(g){ const {F,say,has,give,take,ask,sfx,go,show,save}=g;
const no=[["T","Das hilft keinem von uns."],["T","Nein. Und ich glaube, das wusstest du."],["T","Interessante Idee. Schlechte, aber interessante."],["T","Wenn ich das tue, muss ich danach umziehen."],["T","Großartig. Und als Nächstes lecke ich an der Pumpe.","roll"],["T","Ich mache das nicht. Nicht aus Vernunft. Aus Stil.","smug"],["T","Habe ich mal probiert. Daher die Narbe.","sad"],["T","Wer hat dich eigentlich ans Steuer gelassen?","cam"]]; let ni=0;
g.nope=()=>say(no[ni++%no.length]);
g.combine=async(a,b)=>{ const is=(x,y)=>(a==x&&b==y)||(a==y&&b==x);
 if(is("sail","needle")){ take("sail");take("needle"); sfx("sew"); give("blanket"); await say(["T","Rein, raus, rein, raus. Fertig. Eine Decke für jemanden mit dreitausend Kilometern Durchmesser.","smug"]); return }
 if(is("box","crank")){ take("box");take("crank"); sfx("crank"); give("boxok"); await say(["T","Passt! Sie spielt wieder. Etwas rostig, aber das bin ich um diese Uhrzeit auch.","happy"]); return }
 await g.nope() };
g.tasks=()=>{ const t=[]; 
 if(!F.moon) t.push([0,"Herausfinden, warum der Mond nicht aufgeht. Vom Leuchtturm aus sieht man am meisten."]);
 else { t.push([1,"Den Mond finden. (Er sitzt auf dem Leuchtturm und schmollt.)"]); t.push([!!F.gForm,"Einen gestempelten Urlaubsschein besorgen"]); t.push([!!F.gBlanket,"Etwas Warmes für seinen kalten Rücken"]); t.push([!!F.gBox,"Ein Schlaflied. Er bekommt nie eins."]) }
 return t };
g.hint=()=>{
 if(!F.moon) return "Geh am Wegweiser links hinten zum Leuchtturm und rede mit dem Mond.";
 if(!F.gBlanket&&!has("blanket")){
  if(!has("sock")&&!F.traded) return "An der gestrandeten Grätje hängt eine Wollsocke. Irgendwer in der Stadt hat bestimmt Appetit auf Wolle.";
  if(!F.traded) return "Motten lieben Wolle. Gib die Socke Frau Falter im Fundbüro.";
  if(!has("sail")) return "Das Segel der Grätje wäre groß genug für einen Mond.";
  return "Nimm die Nadel mit dem Geduldsfaden und benutze sie mit dem löchrigen Segel." }
 if(!F.gForm&&!has("stamped")){
  if(!has("form")) return "Zollkrebs Knips verwaltet jedes Formular der Stadt. Frag ihn nach dem Urlaubsschein.";
  if(!has("ink")&&!F.ink){
   if(F.watered) return "Fräulein Tusche schuldet dir einen Gefallen. Rede noch einmal mit ihr.";
   if(!has("bucket")&&!has("bucketfull")) return "Das Stempelkissen ist trocken. Fräulein Tusche in der Pfütze hat Tinte, aber zu wenig Wasser. Am Kai steht ein Eimer.";
   if(!has("bucketfull")) return "Füll den Eimer an der Pumpe.";
   return "Gieß das Wasser in die Pfütze von Fräulein Tusche." }
  if(!F.ink) return "Gib die Tinte dem Zollkrebs für sein Stempelkissen.";
  return "Lass Knips das Formular ausfüllen. Der Mond hat dir gesagt, was ihm fehlt: Sein Rücken ist kalt." }
 if(!F.gBox&&!has("boxok")){
  if(!has("box")) return F.traded?"Frag Frau Falter nach der Spieluhr im Regal.":"Im Fundbüro steht eine Spieluhr. Frau Falter tauscht gern gegen etwas Wolliges.";
  if(!has("crank")) return F.pumped?"Der Spieluhr fehlt eine Kurbel. Die Pumpe am Hafen hat eine und braucht sie gerade nicht.":"Füll erst den Eimer an der Pumpe. Danach ist ihre Kurbel übrig.";
  return "Benutze die Pumpenkurbel mit der Spieluhr." }
 return "Bring dem Mond auf dem Leuchtturm alles, was du für ihn hast." };

// ---------- Gespräche
const face=async(w)=>{ // Running Gags: Möwe, Stempel und Fernrohr-Auge fallen jedem genau einmal auf
 if(F.gull&&!F['gull'+w]){ F['gull'+w]=1; await say(...({K:[["K","Eine Möwe! Auf dem Kopf! Haben Sie die angemeldet?","shock"],["T","Die trage ich nur."],["K","Dann ist das Einfuhr als Kopfbedeckung. Formular dreizehn. Und sie schuldet mir noch zwei Mark.","smug"]],F:[["F","Tiere nehmen wir nicht an. Hüte schon. Ist das ein Hut?"],["T","Kommt drauf an, was Sie zahlen.","smug"]],M:[["M","Sie haben da eine Möwe."],["T","Ich weiß."],["M","Auf dem Kopf."],["T","Ich weiß!","angry"]],D:[["D","Wer ist denn der Vogel da oben? Doch nicht etwa meine Zweitbesetzung?","shock"]]})[w]) }
 if(w=="M"&&F.eye&&!F.eyeM){ F.eyeM=1; await say(["M","Sie haben da was."],["T","Wo?"],["M","Im Gesicht. Überall.","smug"],["T","Das ist Absicht. Das ist Mode.","roll"]) }
 if(w!="K"&&F.stampface&&!F['st'+w]){ F['st'+w]=1; await say(...({M:[["M","Auf Ihrer Wange steht »JA!«."],["T","Ich bin jetzt ein Dokument. Reden wir nicht darüber.","roll"]],D:[["D","Ein Autogramm! Auf der Wange! Von wem?","happy"],["T","Vom Zoll."],["D","Kenne ich nicht. Spielt der Oboe?"]],F:[["F","Sie tragen einen Stempel. Wurden Sie abgegeben?"],["T","Fühlt sich so an.","sad"]]})[w]) } };
const talkMoon=async()=>{
 if(!F.moon){
  await say(["T","Entschuldigung? Sind Sie … der Mond?"],["M","Kommt drauf an. Sind Sie von der Gewerkschaft?","smug"],["T","Ich bin von den Laternen. Ich mache seit drei Wochen Ihre Schicht."],["M","Dann wissen Sie ja, wie das ist. Jede Nacht raus. Bei jedem Wetter. Seit vier Milliarden Jahren. Ohne einen einzigen Urlaubstag!","angry"],["T","Und deshalb liegen Sie auf unserem Leuchtturm.","roll"],["M","Ich streike. Mit Schild. Es ist ein sehr gutes Schild.","smug"]);
  F.moon=1; save(); await say(["M","Meine Forderungen! Erstens: ein Urlaubsschein. Gestempelt! Zweitens: etwas Warmes für den Rücken. Meine Rückseite liegt immer im Dunkeln, wissen Sie, wie kalt das ist?","angry"],["M","Und drittens …"],["T","Drittens?"],["M","Alle bekommen ein Schlaflied, wenn ich aufgehe. Nur mir hat noch nie jemand eins vorgespielt.","sad"],["T","Ach, Mensch. Mond. Na gut. Ich kümmere mich.","sad"]); return }
 await face("M");
 await ask([
  {t:"[Einfühlsam auf ihn eingehen]",w:()=>!F.rude,f:async()=>{ F.rude=1; await say(["T","Du bist ein Stein, der im Kreis fliegt! Reiß dich zusammen, verdammt noch mal!","angry"]); g.moonTurn(1); await say(["M","Ich rede nicht mehr mit Ihnen.","sad"],["T","»Einfühlsam« stand da. Ich habe mein Bestes gegeben.","cam"],["T","Herr Mond? Von hinten sehen Sie sehr … rund aus.","smug"]); g.moonTurn(0); await say(["M","Finden Sie wirklich?","happy"]) }},
  {t:"Was genau wollen Sie noch mal?",f:async()=>{ const l=[]; if(!F.gForm)l.push(["M","Den Urlaubsschein. Mit Stempel. Ich kenne meine Rechte, ich habe sie von oben gelesen.","angry"]); if(!F.gBlanket)l.push(["M","Etwas Warmes für hinten. Mein Rücken ist kalt. Schreiben Sie das ruhig auf, das ist der Grund für alles."]); if(!F.gBox)l.push(["M","Und das Schlaflied. Aber sagen Sie niemandem, dass ich gefragt habe.","sad"]); await say(...l) }},
  {t:"Fehlt Ihnen die Arbeit nicht?",f:()=>say(["M","Die Eulen fehlen mir. Und die Leute, die nachts am Fenster stehen und glauben, sie wären allein.","sad"],["T","Das ist jetzt unfair rührend.","cam"],["M","Ich bin der Mond. Das ist mein Beruf.","smug"])},
  {t:"Woher haben Sie das Schild?",f:()=>say(["M","Selbst gemalt. Ohne Hände. Fragen Sie nicht.","smug"])},
  {t:"Ich muss weiter.",end:1,f:()=>say(["M","Ich bin hier. Genau das ist ja der Punkt."])}]) };
const checkEnd=async()=>{ if(F.gForm&&F.gBlanket&&F.gBox){ await say(["M","Ein Schein. Eine Decke. Ein Lied. Ich … habe Staub im Krater.","sad"],["T","Also? Gehen Sie wieder auf?"],["M","Tilda Zunder, treten Sie einen Schritt zurück. Das hier wird groß.","happy"]); await g.finale() } };
const giveMoon={
 stamped:async()=>{ take("stamped");F.gForm=1;sfx("good");save(); await say(["M","Ein Stempel! Ein echter! Vierzehn Tage Urlaub, ab nächstem Neumond. Da falle ich gar nicht auf.","shock"],["T","Das ist das Klügste, was heute jemand gesagt hat.","roll"]); await checkEnd() },
 blanket:async()=>{ take("blanket");F.gBlanket=1;sfx("good");show("moonblanket",1);save(); await say(["M","Oh. Oh, ist das warm. Riecht das nach Kabeljau?","happy"],["T","Das ist Seeluft. Im weitesten Sinne.","smug"],["M","Vier Milliarden Jahre Rückenschmerzen. Weg. Einfach weg.","happy"]); await checkEnd() },
 boxok:async()=>{ take("boxok");F.gBox=1;save(); await g.lullaby(); await say(["M","Das war … für mich?","sad"],["T","Nur für dich. Die Pumpe vermisst übrigens ihre Kurbel, also genieß es."]); await checkEnd() },
 form:()=>say(["M","Kein Stempel. Ich mag aus Gestein sein, aber ich bin nicht blöd.","angry"]),
 sail:()=>say(["M","Da sind Löcher drin. Löcher habe ich selbst genug.","roll"]),
 box:()=>say(["M","Sie macht kein Geräusch. Das kann ich auch."]),
 sock:()=>say(["M","Eine Socke. Ich habe keine Füße. Wollen Sie mich verletzen?","shock"]) };

const talkKnips=async()=>{
 if(!F.knips){ F.knips=1; await say(["K","Halt! Haben Sie Waren anzumelden? Obst? Schmuggelgut? Gefühle?","angry"],["T","Knips, du kennst mich. Ich zünde seit zehn Jahren deine Laterne an.","roll"],["K","Das kann jede behaupten. Der Hafen ist geschlossen, bis wieder Hafen da ist.","smug"]) }
 await face("K");
 await ask([
  {t:"Ich brauche einen Urlaubsschein. Für den Mond.",w:()=>F.moon&&!has("form")&&!has("stamped")&&!F.gForm,f:async()=>{ await say(["K","Himmelskörper, Himmelskörper … Formular siebenundzwanzig b! Dass ich das noch erleben darf!","happy"]); give("form"); await say(["K","Aber der Stempel, der Stempel ist trocken wie der Hafen. Ohne Tinte bin ich nur eine Krabbe mit Mütze.","sad"],["T","Du bist auch mit Tinte eine Krabbe mit Mütze.","smug"],["K","Das war unnötig.","sad"]) }},
  {t:"Kannst du das Formular jetzt ausfüllen?",w:()=>has("form")&&F.ink,f:fillForm},
  {t:"Wo bekomme ich Tinte her?",w:()=>has("form")&&!F.ink&&!has("ink"),f:()=>say(["K","Früher hatten wir eine Lieferantin. Sehr begabt, sehr laut. Sie wohnt jetzt in der Pfütze vor dem Kai."])},
  {t:"[Höflich nachfragen]",w:()=>!F.rudeK,f:async()=>{ F.rudeK=1; await say(["T","Sag mal, Knips, bist du so geschlüpft, oder gab es dafür eine Ausbildung?","smug"],["K","Sechs Jahre Fachhochschule für Verweigerung! Mit Auszeichnung! Die Auszeichnung hat man mir verweigert.","happy"],["T","Ich spüre, wie ich älter werde.","roll"]) }},
  {t:"Was machst du ohne Schiffe eigentlich den ganzen Tag?",f:()=>say(["K","Gestern habe ich eine Möwe verzollt. Zweimal. Sie kam zurück.","angry"],["T","Und was kostet eine Möwe?"],["K","Nerven."])},
  {t:"Warum hängt da »Heute geschlossen«?",f:()=>say(["K","Damit die Leute wissen, woran sie sind. Service, Fräulein Zunder!","smug"])},
  {t:"Weitermachen, Knips.",e:"smug",end:1,f:()=>say(["K","Ich mache immer weiter. Seitwärts, aber weiter."])}]) };
async function fillForm(){
 await say(["K","Dann wollen wir mal. Feld eins: Name des Antragstellers."]);
 await g.quiz([{t:"Mond",s:"Der heißt einfach nur Mond.",ok:1},{t:"Großer Käse",s:"Großer Käse.",e:"smug",l:["K","Käse ist Formular neunzehn. Noch mal.","angry"]},{t:"Tilda Zunder",s:"Tilda Zunder. Das bin ich.",l:["K","Sie sind kein Himmelskörper. Bei allem Respekt.","roll"]}]);
 await say(["K","Feld zwei: Beschäftigt seit?"]);
 await g.quiz([{t:"Vier Milliarden Jahren",s:"Seit vier Milliarden Jahren.",ok:1},{t:"Letztem Dienstag",s:"Seit letztem Dienstag.",e:"smug",l:["K","Dann wäre er noch in der Probezeit."]},{t:"Dem Mittelalter",s:"Seit dem Mittelalter.",l:["K","Da war er schon Abteilungsleiter. Bitte ernsthaft."]}]);
 await say(["K","Feld drei, das wichtigste: Grund des Antrags. In drei Worten!"]);
 await g.quiz([{t:"Keine Lust mehr",s:"Keine Lust mehr.",e:"roll",l:["K","Das schreiben alle. Abgelehnt. Nächster Versuch."]},{t:"Sein Rücken friert",s:"Sein Rücken friert.",e:"sad",ok:1},{t:"Hat mich angelächelt",s:"Er hat mich angelächelt.",e:"happy",l:["K","Rührend. Aber kein Feld dafür."]}]);
 await say(["K","Rückseite, dauerhaft unbeheizt. Das ist ja ein Arbeitsschutzfall! Achtung, Ohren zu!","shock"]);
 take("form"); g.stamp(0); await g.wait(1.1); give("stamped"); await say(["K","Ah. Dieses Geräusch. Dafür bin ich geschlüpft.","happy"],["K","Und noch einmal, der Form halber!","smug"]); F.stampface=1; g.stamp(1); await g.wait(.9); await say(["T","Du hast mir ins Gesicht gestempelt!","shock"],["K","Damit sind Sie amtlich. Gültig bis auf Widerruf oder Seife."],["T","Drei Wochen Nachtschicht. Und jetzt bin ich ein Dokument.","cam"]) }

const talkTusche=async()=>{
 if(!F.tusche){ F.tusche=1; await say(["D","Publikum! Endlich! Setz dich, Schätzchen, die Vorstellung läuft seit drei Wochen.","happy"],["T","Fräulein Tusche? Die Fräulein Tusche? Aus der Hafenoper?"],["D","Die einzige. Ich sang vor vollem Haus. Nun singe ich vor einer halben Pfütze.","sad"]) }
 await face("D");
 await ask([
  {t:"Ich bräuchte etwas Tinte.",w:()=>(has("form")||F.watered)&&!has("ink")&&!F.ink,f:async()=>{
   if(!F.watered) return say(["D","Tinte? In diesem Zustand? Ich sitze auf dem Trockenen! Eine Künstlerin braucht Wasser bis zum Dekolleté!","angry"]);
   sfx("squirt"); await g.wait(.5); give("ink"); await say(["D","Für dich, mein Engel, einmal Mitternachtsblau. Mit Autogramm."],["T","Das ist Tinte. Das Autogramm ist überall.","roll"]) }},
  {t:"[Ehrliches Kompliment machen]",w:()=>!F.rudeD,f:async()=>{ F.rudeD=1; await say(["T","Für jemanden, der in einer Pfütze wohnt, sind Sie erstaunlich eingebildet.","smug"],["D","Schätzchen, ich habe drei Herzen, und du hast gerade in keinem davon Platz.","angry"],["T","Drei Herzen, acht Arme, null Selbstzweifel. Beneidenswert."]) }},
  {t:"Sing doch mal etwas!",e:"happy",f:async()=>{ sfx("aria"); await g.wait(3.4); await say(["T","Das war … sehr nass.","cam"],["D","Danke. Das hat die Presse auch geschrieben.","smug"]) }},
  {t:"Was fehlt dir am meisten?",f:()=>say(["D","Die Flut, natürlich. Sie kam jeden Abend zweimal und ist nie vor der Pause gegangen."])},
  {t:"Bravo. Ich muss los.",e:"smug",end:1,f:()=>say(["D","Geh nur! Alle gehen. Außer mir. Ich klebe fest.","sad"])}]) };

const talkFalter=async()=>{
 if(!F.falter){ F.falter=1; await say(["F","Willkommen im Fundbüro. Was haben Sie verloren? Schirm? Schlüssel? Den Glauben an die Menschheit? Regal vier.","smug"],["T","Eher den Mond.","roll"],["F","Oh, der war nie abgegeben. Das hätte ich gemerkt. Ich hätte ihn angestarrt. Stundenlang."]) }
 await face("F");
 await ask([
  {t:"Haben Sie Nadel und Faden?",w:()=>!F.traded,f:()=>say(["F","Ich habe Hunger. Seit Wochen nur Baumwolle! Bringen Sie mir etwas aus echter Wolle, dann reden wir über Nadeln.","sad"])},
  {t:"Was ist mit der Spieluhr da im Regal?",w:()=>F.moon&&!has("box")&&!has("boxok")&&!F.gBox,f:async()=>{
   if(!F.traded) return say(["F","Fundstück Nummer acht. Gebe ich nur an Freunde des Hauses. Freunde des Hauses bringen Wolle mit."]);
   await say(["F","Hat nie jemand abgeholt. Nehmen Sie sie. Ein Lied, das niemand hört, ist auch ein verlorener Gegenstand."]); show("musicbox",0); F.boxTaken=1; give("box") }},
  {t:"[Ein ganz normales Gespräch führen]",w:()=>!F.rudeF,f:async()=>{ F.rudeF=1; await say(["T","Mal ehrlich, wird man als Motte geboren, oder ist beim Schmetterling einfach das Geld ausgegangen?","smug"],["F","Ich war einmal eine Prinzessin! Dann hat mich jemand geküsst.","sad"],["T","Müsste das nicht andersherum laufen?"],["F","Das habe ich ihm auch gesagt!","angry"]) }},
  {t:"Was ist in der Kiste »Verlorene Geduld«?",f:()=>say(["F","Geduldsfäden. Meist gerissen. Eltern, Lehrer, ein ganzer Gemeinderat."])},
  {t:"Sie schauen immer diese Lampe an.",f:()=>say(["F","Welche Lampe? Ich schaue keine … sie ist so schön rund.","shock"],["T","Frau Falter?","roll"],["F","Hm? Ach, Sie sind ja noch da."])},
  {t:"Ich lasse Sie zwei mal allein.",e:"smug",end:1,f:()=>say(["F","Diskret. Das schätze ich."])}]) };

return {start:"harbor",scenes:{
harbor:{title:"Hafen von Quallenau",file:"harbor",music:()=>F.moon?"hafenswing":"harbor",spawn:[0,1.2],from:{office:[7.4,.4],tower:[-1.2,-3.6]},stoer:[[-1.7,3.6,.2],[7.94,1.2,.2]],
 cam:{p:[1.6,4.5,12.2],t:[1.6,1.35,-2.2],fov:37,track:[-2.6,3.4]},
 walk:[-2.15,10.2,-4.1,4.2],blocks:[[2.0,-2.8,1.15],[3.2,-2.9,1.15],[6.1,-.75,.95],[4.85,-3.5,.75],[.6,-3.35,.8],[10.2,-2.8,2.5],[9.2,2.1,.75],[-1,2.1,.33,()=>!F.gotBucket],[-1.2,3.4,.45],[7.6,1.2,.25],[-1.75,-4.7,.3],[4.9,-3.3,.3],[3.3,3.75,.5]],
 actors:[["knips",[2.75,.62,-3.15],8,.95],["tusche",[-4.6,-1.38,1.5],62,1.0]],
 spots:[
  {id:"knips",n:"Zollkrebs Knips",p:[2.7,1.5,-3],r:.85,w:[2.5,-1.35],v:"Reden",look:()=>say(["T","Knips. Beamter mit Leib und Panzer."]),use:talkKnips,
   items:{ink:async()=>{ if(!has("form")) return say(["K","Tinte? Wofür? Hier liegt kein Antrag vor!","angry"]); take("ink");F.ink=1;sfx("squirt");save(); await say(["K","Mitternachtsblau! Das Kissen trinkt! Es lebt!","shock"],["T","Dann bitte einmal Formular siebenundzwanzig b."]); await fillForm() },form:async()=>F.ink?fillForm():say(["K","Kein Stempel ohne Tinte. Keine Tinte ohne … nun, ich habe keine Tinte."]),bucketfull:()=>say(["K","Flüssigkeiten über einem Liter sind anzumelden!","angry"]),sock:()=>say(["K","Das ist kein Schmuggelgut. Das ist ein Hilferuf.","shock"])}},
  {id:"tusche",n:"Fräulein Tusche",p:[-4.6,-.7,1.5],r:.85,w:[-2.6,2.3],v:"Reden",look:()=>say(["T","Acht Arme, eine Perlenkette und mehr Bühnenpräsenz als der ganze Stadtrat."]),use:talkTusche,
   items:{bucketfull:async()=>{ take("bucketfull");give("bucket");F.watered=1;sfx("splash");g.puddle();save(); await say(["D","Ah! Wasser! Kalt! Herrlich! Zugabe!","shock"],["T","Mehr gibt die Pumpe nicht her."],["D","Du hast eine Karriere gerettet, Schätzchen. Was immer du brauchst, frag mich."]) },bucket:()=>say(["D","Ein leerer Eimer. Wie mein Terminkalender.","sad"]),sock:()=>say(["D","Ich habe acht Füße und keiner davon ist so verzweifelt."])}},
  {id:"boat",n:"Die gestrandete Grätje",p:[-5.6,-.7,-1.6],r:.8,w:[-2.1,-.9],v:"Klopfen",look:()=>say(["T","Die Grätje. Vor drei Wochen ein Schiff, jetzt ein sehr schiefes Haus.","roll"]),use:()=>say(["T","Niemand zu Hause. Der Kapitän sucht vermutlich das Meer."]),items:{bucketfull:()=>say(["T","Ein Eimer reicht nicht ganz. Ich habe nachgerechnet."])}},
  {id:"sail",n:"Segel",p:[-5.6,1.35,-1.9],r:.85,w:[-2.1,-.6],v:"Nehmen",when:()=>!F.gotSail,look:()=>say(["T","Ein Segel mit mehr Loch als Tuch. Aber es ist groß. Sehr groß."]),use:async()=>{ if(!F.moon) return say(["T","Was soll ich mit einem kaputten Segel? Ich habe schon eine kaputte Regenjacke."]); F.gotSail=1;show("sail",0);sfx("cloth");give("sail"); await say(["T","Ich leihe es mir aus. Der Wind braucht es gerade nicht."],["T","Zwölf Quadratmeter Segel. In die Hosentasche. Frag nicht, wie. Ich habe auch Fragen.","cam"]) }},
  {id:"sock",n:"Socke an der Leine",p:[-6.75,.15,-1.0],r:.5,w:[-2.1,-.1],v:"Nehmen",when:()=>!F.gotSock,look:()=>say(["T","Eine einsame Socke auf der Wäscheleine. Echte Wolle. Echter Geruch."]),use:async()=>{ F.gotSock=1;show("sock",0);sfx("take");give("sock"); await say(["T","Mit dem Laternenstab kriege ich sie. Zum Glück ist der lang. Sehr lang.","smug"]) }},
  {id:"bucket",n:"Eimer",p:[-1,.25,2.1],r:.5,w:[-.5,1.6],v:"Nehmen",when:()=>!F.gotBucket,look:()=>say(["T","Ein Eimer. Er sieht aus, als hätte er noch Träume."]),use:async()=>{ F.gotBucket=1;show("bucket",0);sfx("take");give("bucket"); await say(["T","Komm mit, Eimer. Wir zwei machen heute was mit Wasser."]); await g.bucketHead(1); await say(["T","Ich wollte nur nachsehen, ob er dicht ist. Er ist dicht. Und jetzt ist es dunkel."]); await g.bucketHead(0); await say(["T","Das hat niemand gesehen. Niemand!","cam"]) }},
  {id:"pump",n:"Pumpe",p:[6.1,.95,-.6],r:.75,w:[5.4,.45],v:"Pumpen",look:()=>{ F.pl=!F.pl; return F.pl?say(["T","Die Stadtpumpe. Sie quietscht in e-Moll."]):say(["T","Früher war das ein Wunschbrunnen. Bis sich jemand eine Pumpe gewünscht hat.","smug"]) },use:async()=>{ if(F.gotCrank) return say(["T","Ohne Kurbel ist das eine Skulptur.","roll"]); if(!F.pumped) return say(["T","Ich brauche etwas, wo das Wasser hinein kann. Meine Stiefel sind schon voll."]); F.gotCrank=1;show("crank",0);sfx("crank");give("crank"); await say(["T","Ich schraube die Kurbel ab. Nur geliehen. So wie alles heute."]) },
   items:{bucket:async()=>{ if(F.gotCrank) return say(["T","Ohne Kurbel ist das eine Skulptur.","roll"]); if(F.watered) return say(["T","Fräulein Tusche ist versorgt. Mehr gibt die Pumpe heute nicht her."]); sfx("pump"); g.spin("crank"); await g.wait(2.2); await g.splashFace(); take("bucket");give("bucketfull");F.pumped=1;save(); await say(["T","Pfft! Das war im Mund! Das war alles im Mund!","shock"],["T","Der letzte Rest Wasser der Stadt. Und die Kurbel wackelt. Gut zu wissen."]) },box:()=>say(["T","Andersherum. Die Kurbel muss zur Uhr, nicht die Uhr zur Pumpe."])}},
  {id:"crates",n:"Kisten",p:[.6,.6,-3.3],r:.6,w:[.7,-2.2],v:"Öffnen",look:()=>say(["T","Beschriftung: »Oben«. Der Pfeil zeigt nach unten."]),use:async()=>{ const n=F.crate=(F.crate||0)+1; sfx("step0"); await g.wait(.25); sfx("step0");
   if(n==1) return say(["T","Vernagelt. Es klopft von innen. Ich klopfe höflich zurück und gehe.","shock"]);
   if(n==2) return say(["X","Hallo? Sind wir schon auf Mallorca?"],["T","Äh. Nein. Quallenau.","shock"],["X","Dann bitte wieder zumachen."]);
   if(n==3) return say(["X","Gibt es hier wenigstens ein Buffet?"],["T","Es gibt Schlamm."],["X","Warm oder kalt?"],["T","Wer verschickt sich denn selbst als Paket?","cam"]);
   if(n==4) return say(["X","Ich habe Vollpension bezahlt! Ich will den Geschäftsführer sprechen!"],["T","Der liegt auf dem Leuchtturm und streikt.","roll"],["X","Also genau wie bei der letzten Reise."]);
   return say(["X","Zimmerservice bitte erst ab zehn."]) }},
  {id:"houses",n:"Schiefe Häuser",p:[3.2,3.4,-5],r:.9,w:[4.1,-2.2],v:"Klingeln",look:()=>{ F.hl=!F.hl; return F.hl?say(["T","In Quallenau baut man nach Augenmaß. Und der Architekt schielte."]):say(["T","Ich war mal hinter den Häusern. Da ist nichts. Kein Garten, kein Zaun. Da hat jemand einfach aufgehört zu bauen.","cam"]) },use:async()=>{ const n=F.ring=(F.ring||0)+1; sfx("take"); await g.wait(.4);
    if(n%4==1) return say(["T","Alle schlafen nicht. Sie tun nur so. Seit drei Wochen.","roll"]);
    if(n%4==2) return say(["Y","Wir kaufen keine Äpfel!"],["T","Ich verkaufe gar keine."],["Y","Das sagen sie alle, und dann liegt wieder jemand im Glassarg!"],["T","Nette Nachbarschaft.","cam"]);
    if(n%4==3) return say(["Y","Großmutter ist nicht da! Und wenn doch, dann hat sie sehr große Zähne!"],["T","Da wohnt ein Wolf. Eindeutig. Aber das ist nicht meine Abteilung.","shock"]);
    return say(["Y","Heute wird kein Haar heruntergelassen! Waschtag!"],["T","Das Haus hat nur einen Stock.","roll"],["Y","Man kann ja wohl noch träumen!"]) }},
  {id:"gull",n:"Möwe",p:[-2.3,.85,1],r:.42,w:[-1.65,.75],v:"Reden",when:()=>!F.gull,look:()=>say(["T","Eine Möwe. Sie schaut, als hätte sie meine Steuererklärung gelesen."]),use:async()=>{ const n=F.gn=(F.gn||0)+1;
    if(n==1){ await say(["T","Na, du?"]); g.gull("say"); await g.wait(1.3); return say(["T","Das war jetzt sehr persönlich.","shock"]) }
    if(n==2){ await say(["T","Hör mal, das mit dem Zoll tut mir leid."]); g.gull("say"); await g.wait(1.3); return say(["T","Und wer soll das bezahlen? Ich? Ich werde in Kerzenstummeln entlohnt!","angry"]) }
    await say(["T","Pass auf, wir vergessen das Ganze, und jede geht ihrer Wege."]); await g.gull("fly"); F.gull=1; save(); await say(["T","Sie sitzt auf meinem Kopf, oder?","cam"],["T","Nicht antworten.","roll"]) },
    items:{sock:()=>say(["T","Nein. Selbst sie hat Standards."]),form:()=>say(["T","Sie hat schon genug Papierkram."])}},
  {id:"toOffice",n:"Zum Fundbüro",p:[8.7,1.2,-1.5],r:.95,w:[8.0,.0],exit:"office"},
  {id:"toTower",n:"Zum Leuchtturm",p:[-2.2,1.5,-4.9],r:1.0,w:[-1.4,-3.9],exit:"tower"}]},
office:{title:"Fundbüro",file:"office",music:"office",indoor:1,spawn:[-3,.8],from:{harbor:[-3.2,.7]},
 cam:{p:[.1,2.7,6.6],t:[.1,1.55,-2],fov:41,track:[-.7,.7]},walk:[-3.8,3.7,-.05,2.2],blocks:[[3.35,-.6,.6]],
 actors:[["falter",[.35,.12,-1.75],0,1]],
 spots:[
  {id:"falter",n:"Frau Falter",p:[.35,1.6,-1.6],r:.6,w:[.2,.35],v:"Reden",look:()=>say(["T","Frau Falter. Leitet das Fundbüro, seit sie selbst dort abgegeben wurde."]),use:talkFalter,
   items:{sock:async()=>{ take("sock");F.traded=1;sfx("munch"); await g.wait(1.5); await say(["F","Schurwolle! Jahrgang vor drei Jahren! Dieser Abgang!","happy"],["T","Sie haben gerade eine Socke gegessen.","shock"],["F","Und ich würde es wieder tun. Hier, meine beste Nadel. Mit echtem Geduldsfaden. Der reißt nie.","smug"]); give("needle"); save() },sail:()=>say(["F","Leinen. Igitt. Das ist ja quasi Salat.","shock"]),blanket:()=>say(["F","Nehmen Sie das weg, bevor ich hineinbeiße."]),form:()=>say(["F","Formulare bitte nebenan. Bei dem Herrn mit den Scheren."])}},
  {id:"musicbox",n:"Spieluhr",p:[-1.45,1.35,-2.8],r:.4,w:[-1.4,.2],v:"Nehmen",when:()=>!F.boxTaken,look:()=>say(["T","Eine kleine Spieluhr mit einem Mond obendrauf. Wenn das kein Zufall ist, ist es ein Rätsel."]),use:()=>say(["F","Finger weg! Erst fragen, dann finden.","angry"])},
  {id:"lamp",n:"Lampe",p:[1.95,1.65,-.8],r:.38,w:[1.8,.35],v:"Ausknipsen",look:()=>say(["T","Eine Schreibtischlampe. Die beiden sind offenbar ein Paar."]),use:async()=>{ if(F.dark) return say(["F","Einmal war ein Versehen. Zweimal ist Krieg.","angry"]);
    F.dark=1; await say(["F","Wagen Sie es nicht!","shock"],["T","Klick.","smug"]); g.dark(1); sfx("click"); await g.wait(.6); await say(["F","Licht! Licht! Ich sehe meine eigenen Gefühle!","shock"]); sfx("crash"); await g.wait(1.2); await say(["T","Autsch. Das war mein Schienbein. Oder eine Vase. Oder beides."]); g.lampHug(); g.dark(0); sfx("click"); await g.wait(.5); await say(["F","Nie wieder. Nie. Wieder.","sad"],["T","Ich bin ein schlechter Mensch. Aber es war sehr befriedigend.","cam"]) }},
  {id:"patience",n:"Kiste »Verlorene Geduld«",p:[-2.4,.45,-1.8],r:.5,w:[-2.2,.1],v:"Öffnen",look:()=>say(["T","Randvoll. War eine harte Woche für die Stadt."]),use:()=>say(["T","Ich warte lieber, bis sie von selbst … ach, vergiss es."])},
  {id:"globe",n:"Globus",p:[3.35,1.15,-.6],r:.5,w:[2.9,.6],v:"Drehen",look:()=>say(["T","Jemand hat die ganze Welt verloren. Und nie nachgefragt."]),use:async()=>{ sfx("crank"); await say(["T","Quallenau ist nicht drauf. Nur ein Fleck. Vermutlich Marmelade."]) }},
  {id:"shelf",n:"Regal",p:[.6,2.7,-2.9],r:.75,w:[.8,.2],v:"Stöbern",look:()=>say(["T","Hüte, Pokale, ein Glas mit der Aufschrift »Faden, roter«."]),use:async()=>{ const n=F.shelf=(F.shelf||0)+1;
    if(n%4==1) return say(["T","Mein Regenschirm von neulich! Und der von davor. Ich sage lieber nichts.","shock"]);
    if(n%4==2) return say(["T","Ein gläserner Schuh. Größe siebenundvierzig. Das erklärt, warum ihn niemand abholt.","smug"]);
    if(n%4==3) return say(["T","Ein Frosch mit Krone. Er behauptet, er sei ein Prinz.","roll"],["T","Behaupten sie alle. Und nach drei Wochen sitzt man dann in einem Teich.","cam"]);
    return say(["T","Sieben kleine Mützen. Acht Haken."],["T","Ich stelle dazu keine Fragen.","cam"]) }},
  {id:"umbrella",n:"Schirmständer",p:[-3.4,.7,-1.9],r:.42,w:[-3.1,.1],v:"Nehmen",look:()=>say(["T","Sechs Schirme. In einer Stadt ohne Wasser. Das ist Optimismus."]),use:()=>say(["T","Ich nehme nur, was ich brauche. Und was nicht festgeschraubt ist."])},
  {id:"toHarbor",n:"Zum Hafen",p:[-3.95,1.1,.6],r:.75,w:[-3.4,.7],exit:"harbor"}]},
tower:{title:"Auf dem Leuchtturm",file:"tower",music:"tower",spawn:[-.6,2.5],from:{harbor:[-.6,2.5]},
 cam:{p:[.3,3.3,10.6],t:[.3,1.75,-1.5],fov:39,track:[-.8,.8]},walk:[-3.6,3.4,-.2,2.8],blocks:[[2.3,-1,1.75],[-2,-1.6,1.45],[-3.3,1.3,.6],[3.95,1.75,.4]],
 actors:[["moon",[2.3,.28,-1.1],-14,1]],
 spots:[
  {id:"moon",n:"Der Mond",p:[2.3,1.9,-.9],r:1.6,w:[.7,1.0],v:"Reden",look:()=>say(["T","Von Nahem ist er kleiner. Und beleidigter."]),use:talkMoon,items:giveMoon},
  {id:"sign",n:"Streikschild",p:[3.95,1.9,1.75],r:.6,w:[3.2,2.3],v:"Wackeln",look:()=>say(["T","»Der Mond bleibt liegen.« Kurz, klar, orthografisch einwandfrei."]),use:()=>say(["M","Das ist ein Arbeitskampfmittel! Anfassen verboten!","angry"])},
  {id:"scope",n:"Fernrohr",p:[-3.3,1.3,1.3],r:.6,w:[-2.6,1.9],v:"Durchsehen",look:()=>say(["T","Ein Fernrohr. Damit sucht man normalerweise den Mond."]),use:()=>say(["T","Schlamm, Schlamm, Schiff, Schlamm. Oh, eine Möwe. Sie wirkt verzollt."]).then(async()=>{ if(F.eye) return; F.eye=1; g.marks(); await say(["T","Was guckst du so? Habe ich was im Gesicht?","cam"]) })},
  {id:"lens",n:"Leuchtfeuer",p:[-2,1.9,-1.6],r:1.0,w:[-1.2,.3],v:"Anzünden",look:()=>say(["T","Aus. Der Wärter meinte, ohne Meer brauche es auch keinen Leuchtturm. Logisch, aber deprimierend."]),use:()=>say(["T","Ich könnte. Aber es ist meine erste freie Laterne seit drei Wochen."])},
  {id:"tea",n:"Teekanne",p:[.1,.75,-2.2],r:.4,w:[.1,.3],v:"Trinken",look:()=>say(["T","Der Mond trinkt Kamillentee. Das erklärt einiges."]),use:()=>say(["M","Das ist meiner!","angry"],["T","Er ist kalt."],["M","Ich auch!","sad"])},
  {id:"down",n:"Treppe nach unten",p:[-.6,.3,3.6],r:.7,w:[-.6,2.6],exit:"harbor"}]}
}}}
export const EPILOG=[["D","Die Flut! Sie ist wieder da! Und sie hat Publikum mitgebracht!","happy"],["K","Achtung, einlaufendes Meer! Bitte links anstellen!"],["F","Oh. Oh, ist der schön rund.","happy"],["X","Ist das das Meer? Na endlich! Kellner!"],["T","Der Stempel geht nicht ab. Natürlich geht der Stempel nicht ab.","cam"],["T","Gute Nacht, Mond.",,{p:[[1.6,1.5,4.6],[.9,1.6,4.0]],l:[[-4.6,4.6,-12],[-4.6,5.6,-12]],f:50,d:5,h:{p:[[.3,1.7,6.2],[0,1.75,5.6]],l:[[-4.0,4.4,-12],[-4.0,5.2,-12]]}}],["M","Gute Nacht, Tilda. Mach das Licht aus. Ich übernehme."]];
export const INTRO=[["T","Halb zehn abends. Oder morgens. Seit der Mond nicht mehr aufgeht, ist die Uhrzeit eher eine Meinung.","roll",{p:[[-3,3,11],[-3.6,3,10.4]],l:[[-7,11,-16],[-7.4,3.6,-16]],f:44,d:7}],["T","Kein Mond, keine Gezeiten. Keine Gezeiten, kein Hafen. Nur sehr viel Schlamm mit Booten drin.",null,{p:[[-12.5,1.3,5.5],[-6.6,1.9,6.6]],l:[[-11,.4,-6],[-8.2,.5,-3]],f:42,d:8}],["T","Und ich zünde Laternen an. Seit drei Wochen. Ohne Pause. Ich habe mich beim Betriebsrat beschwert. Der Betriebsrat bin ich.","roll",{p:[[1.2,1.1,5.4],[-.2,1.7,5.6]],l:[[-2.6,2.2,0],[-1.7,1.7,0]],f:40,d:9}],["T","Ja, du da, hinter der Scheibe. Du steuerst mich jetzt also. Na großartig. Dann bin ich wenigstens nicht mehr selbst schuld.","cam"]];
export const IDLE=[["T","Ich stehe hier nur so. Ist ja nicht so, dass der Himmel kaputt wäre.","cam"],["T","Holst du dir gerade was zu essen? Bring mir was mit.","cam"],["T","Soll ich was Interessantes machen? Ich kann mit den Ohren wackeln. Nein. Kann ich nicht.","cam"],["T","Nimm dir Zeit. Der Untergang der Küstenwirtschaft wartet gern.","roll"],["T","Im Notizbuch stehen Tipps. Ich sage das nur, weil du so ratlos guckst.","cam"],["T","Klick ruhig weiter ins Leere. Das Leere freut sich über Besuch.","cam"],["T","Früher hatten Heldinnen ein Schwert. Ich habe eine Socke. Aber eine sehr mächtige.","smug"],["T","Falls gleich ein Erzähler auftaucht: Ich war es nicht.","shock"]];
// Antworten, wenn ein Verb nicht passt
export const QUIPS={talk:[["T","Hallo? Hm. Es antwortet nicht. Endlich mal jemand mit Manieren.","smug"],["T","Ich rede nicht mit Sachen. Nicht vor Publikum.","cam"],["T","Ich habe ihm ein Geheimnis erzählt. Es hat es nicht verdient.","sad"]],take:[["T","Das ist angeschraubt, angeklebt oder lebendig.","roll"],["T","Meine Taschen sind tief. Aber nicht so tief.","shock"],["T","Ich könnte es klauen. Aber dann müsste ich es auch tragen.","roll"]],use:[["T","Wir kennen uns dafür nicht gut genug.","shock"],["T","Ich fasse das nicht an. Ich weiß, wo das war.","angry"],["T","Ich habe es angestupst. Es hat zurückgestupst. Unentschieden.","shock"]]};
