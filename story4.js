// Mondstreik, Kapitel 4: Das Amt für Himmelskörper. Zwei Monde, eine Stelle, ein Schalter.
// Neue Sprecher: S=Amtsrat Schleich (Schnecke), L=Pluto (Planet außer Dienst)
export const NAMES4={S:"Amtsrat Schleich",L:"Pluto"};
export const ITEMS4={
 nummer:{n:"Wartenummer 13",l:["T","Nummer dreizehn. Seit 2006 warmgehalten. Von einem Planeten. Also, fast.","smug"]},
 reifen:{n:"Fassreifen",l:["T","Ein Reifen aus Messing. Das Fass hat ihn nur aus Gewohnheit getragen."]},
 besen:{n:"Wolkenbesen",l:["T","Lang genug, um alles zu erreichen, was mich nichts angeht.","happy"]},
 akte:{n:"Akte Mond",l:["T","Vier Milliarden Jahre in einem Ordner. Das meiste ist Kaffee.","roll"]},
 lichtbild:{n:"Lichtbild vom Mond",l:["T","Er schaut, als hätte man ihm den Nachtisch gestrichen. Also biometrisch einwandfrei.","smug"]},
 kissen:{n:"Trockenes Stempelkissen",l:["T","Staubtrocken. Wer damit stempelt, macht nur ein Geräusch.","roll"]},
 kissenvoll:{n:"Stempelkissen mit Nacht",l:["T","Randvoll mit bester Nacht. Matt. Wenn ich da reinschaue, schaut etwas zurück.","shock"]},
 bescheid:{n:"Bescheid",l:["T","Ein echter Bescheid. Mit Stempel, Unterschrift und einem Hauch Schneckenschleim.","happy"]},
};
export default function(g){ const {F,say,has,give,take,ask,sfx,save}=g;
const no=[["T","Nein. Und hier oben gibt es nicht mal Zeugen.","cam"],["T","Dafür braucht man bestimmt einen Antrag. Und den will keiner lesen.","roll"],["T","Das wäre selbst für ein Amt zu umständlich.","smug"],["T","Ich probiere es lieber nicht. Es geht hier sehr weit runter.","shock"]]; let ni=0;
g.nope=()=>say(no[ni++%4]);
g.combine=async(a,b)=>{ const is=(x,y)=>(a==x&&b==y)||(a==y&&b==x);
 if(is("besen","reifen")) return say(["T","Reifen treiben mit Besen. Früher war das Sport. Früher war auch das Essen grau.","roll"]);
 if(is("nummer","kissen")) return say(["T","Ich könnte aus der Dreizehn eine Drei machen. Dann wäre ich gestern dran gewesen.","cam"]);
 if(is("akte","lichtbild")) return say(["T","Vorher, nachher. Er hat sich vier Milliarden Jahre lang kaum verändert. Unverschämt.","smug"]);
 if(is("besen","kissenvoll")) return say(["T","Ein Pinsel für Nacht! Nein. Am Ende male ich den Morgen über und bin schuld.","shock"]);
 if(is("akte","besen")) return say(["T","Den Staub von der Akte fegen? Der Staub ist das Einzige, was sie zusammenhält."]);
 if(is("bescheid","kissenvoll")) return say(["T","Ein Stempel reicht. Beim zweiten gilt er für die Sonne mit.","shock"]);
 if(is("lichtbild","kissenvoll")) return say(["T","Mond mit Schnurrbart? Verlockend. Aber dann ist es wieder ein anderer Antrag.","smug"]);
 await g.nope() };
g.tasks=()=>{ const t=[[!!F.schl,"Am Schalter fragen, was die Vorladung soll"]]; if(F.schl){ t.push([!!F.dran,"Eine Nummer, die in diesem Leben noch drankommt"]); if(F.dran) t.push([!!F.eins,"Die Mittagspause beenden. Sie läuft seit 1954."]); if(F.eins){ t.push([!!F.hatAkte,"Die Akte vom Mond"]); t.push([!!F.hatBild,"Ein Lichtbild vom Mond. Ohne Lächeln."]); if(F.trocken) t.push([!!F.nass,"Etwas Dunkles für das Stempelkissen"]) } t.push([false,"Einen Mond an den Himmel. Genau einen."]) } return t };
g.hint=()=>{
 if(!F.schl) return "Rede mit dem Amtsrat am Schalter.";
 if(!F.dran){ if(has("nummer")) return "Gib dem Amtsrat die Nummer dreizehn."; if(has("reifen")) return "Pluto wäre gern wieder ein richtiger Planet. Die schicken haben alle einen Ring.";
  if(!F.plu) return "Im Wartesaal sitzt jemand, der schon sehr lange wartet. Rede mit ihm."; return "Pluto fehlt etwas, das Saturn hat. Auf der Terrasse steht ein Fass mit einem losen Reifen." }
 if(!F.eins) return has("besen")?"Benutze den Besen mit der Uhr über dem Schalter.":"Die Pause endet um eins. Die Uhr hängt hoch. Auf der Terrasse lehnt etwas Langes.";
 if(!F.hatAkte) return has("akte")?"Gib dem Amtsrat die Akte.":"Durchsuche den Aktenschrank. Man sortiert hier nach Beruf. Der Mond macht nachts Licht.";
 if(!F.hatBild){ if(has("lichtbild")) return "Gib dem Amtsrat das Lichtbild."; return F.traurig?"Schnell, benutze das Lichtbildgerät auf der Terrasse, solange er so schaut.":"Der Mond grinst auf jedem Bild. Rede mit ihm, bis ihm das Lächeln vergeht." }
 if(!has("bescheid")){ if(has("kissenvoll")) return "Gib dem Amtsrat das volle Stempelkissen."; if(has("kissen")) return "Tauche das Stempelkissen in den Eimer auf der Terrasse. Da ist Nacht drin."; return "Rede mit dem Amtsrat." }
 return "Benutze den Bescheid mit der Himmelsmechanik auf der Terrasse." };

/* ---------- Wartesaal ---------- */
const talkSchleich=async()=>{
 if(!F.schl){ F.schl=1; save(); await say(["T","Guten Abend. Ich habe eine Vorladung. »Ein Himmel, zwei Monde.«"],["S","Der … Nächste … bitte.","happy"],["T","Das bin ich."],["S","Haben Sie … eine Nummer?","smug"],["T","Es ist doch sonst keiner hier.","roll"],["S","Dann geht es ja … schnell.","smug"],["T","Er hat für diesen Satz länger gebraucht als ich für die Anreise.","cam"]); return }
 if(!F.dran) return ask([
  {t:"Welche Nummer ist denn dran?",f:()=>say(["S","Zwölf.","smug"],["T","Und wo ist Nummer zwölf?"],["S","Verstorben. Aber … ordnungsgemäß.","sad"])},
  {t:"Es ist wirklich dringend!",f:()=>say(["S","Dringend ist … Schalter neunhundert.","angry"],["T","Und wo ist der?"],["S","Der wird … gebaut.","smug"])},
  {t:"[Das Verfahren beschleunigen wollen]",w:()=>!F.rudeS,f:async()=>{ F.rudeS=1; await say(["T","Sagen Sie mal, tragen Sie das Haus, oder zieht es Sie rückwärts?","smug"],["S","Das ist … mein Homeoffice.","angry"],["T","Eins zu null für die Schnecke.","cam"]) }},
  {t:"Ich komme wieder.",end:1,f:()=>say(["S","Das sagen … alle.","sad"])}]);
 if(!F.eins) return ask([
  {t:"Ich bin dran! Nummer dreizehn!",f:()=>say(["S","Richtig. Aber jetzt ist … Mittagspause.","happy"],["T","Seit wann?","shock"],["S","Seit 1954. Bis … ein Uhr. Sehen Sie auf … die Uhr.","smug"],["T","Die Uhr steht.","cam"],["S","Dann dauert es … noch.","happy"])},
  {t:"Was machen Sie in der Pause?",f:()=>say(["S","Salat.","happy"],["T","Und danach?"],["S","Es gab noch kein … Danach.","sad"])},
  {t:"Ich warte draußen.",end:1,f:()=>say(["S","Mahlzeit.","happy"])}]);
 if(F.trocken&&!F.nass) return say(["S","Das Kissen … ist trocken. Ohne Farbe … kein Stempel. Ohne Stempel … kein Mond.","sad"],["T","Und woher bekomme ich Farbe?"],["S","Wir nehmen nur … echtes Schwarz. Aus der Region.","smug"]);
 await ask([
  {t:"Was brauchen Sie denn alles?",f:async()=>{ F.liste=1; await say(["S","Für jede Stelle … nur einen Mond. Der Käse war zuerst … angemeldet.","smug"],["T","Von wem?","shock"],["S","Von einem Fanklub. Mit … Mützen."],["S","Wenn der Alte zurückwill: Akte, Lichtbild, Stempel. In dieser … Reihenfolge. Oder einer anderen.","happy"]) }},
  {t:"Wo finde ich die Akte?",w:()=>!F.hatAkte&&!has("akte"),f:()=>say(["S","Im Schrank. Wir sortieren nicht … nach Namen. Das wäre ja … einfach.","smug"],["T","Sondern?"],["S","Nach Beruf. Was macht er denn … den ganzen Tag?"],["T","Tagsüber nichts. Nachts macht er Licht.","cam"])},
  {t:"Wie muss das Lichtbild aussehen?",w:()=>!F.hatBild&&!has("lichtbild"),f:()=>say(["S","Von vorn. Beide Augen offen. Und … auf keinen Fall … lächeln.","angry"],["T","Er ist gerade nach Hause gekommen. Er lächelt sogar im Schlaf.","roll"],["S","Dann sorgen Sie … für Ernst.","smug"])},
  {t:"[Das Verfahren beschleunigen wollen]",w:()=>!F.rudeS,f:async()=>{ F.rudeS=1; await say(["T","Sagen Sie mal, tragen Sie das Haus, oder zieht es Sie rückwärts?","smug"],["S","Das ist … mein Homeoffice.","angry"],["T","Eins zu null für die Schnecke.","cam"]) }},
  {t:"Ich bringe alles.",end:1,f:()=>say(["S","Lassen Sie sich … Zeit. Ich tue es auch.","happy"])}]) };
const fertig=async()=>{ if(!F.hatAkte||!F.hatBild) return; F.trocken=1; await say(["S","Akte. Bild. Und nun … der Stempel.","happy"]); sfx("stamp"); g.emo("schleich","shock"); await g.wait(.7); await say(["S","Oh.","shock"],["T","Da ist nichts.","cam"],["S","Das Kissen … ist trocken. Es war ein … langes Mittagessen.","sad"]); give("kissen"); F.kweg=1; g.kweg(); save(); await say(["S","Füllen Sie es auf. Mit … echtem Schwarz. Ich halte solange … den Stempel hoch.","smug"]) };
const schleichItems={
 nummer:async()=>{ if(F.dran) return g.nope(); take("nummer"); F.dran=1; sfx("glocke"); g.anzeige(); save(); await say(["S","Drei … zehn!","shock"],["Y","Nummer dreizehn, bitte. Nummer dreizehn. Dies ist keine Übung."],["S","Wir hatten … noch nie … eine Dreizehn.","happy"],["T","Dann mal los!","happy"],["S","Gern. Gleich nach … der Mittagspause.","smug"],["T","Ich möchte bitte kurz in ein Kissen schreien.","cam"]) },
 akte:async()=>{ if(!F.eins) return say(["S","In der Pause … fasse ich nur Salat an.","angry"]); take("akte"); F.hatAkte=1; sfx("stamp"); save(); await say(["S","Akte Mond. Größe: ja. Gewicht: schwankt. Besonderes: schläft … am Tag.","smug"],["T","Er ist also im öffentlichen Dienst."],["S","Vorsicht.","angry"]); await fertig() },
 lichtbild:async()=>{ if(!F.eins) return say(["S","In der Pause … fasse ich nur Salat an.","angry"]); take("lichtbild"); F.hatBild=1; sfx("stamp"); save(); await say(["S","Kein Lächeln. Keine Hoffnung. Ein … perfektes Amtsbild.","happy"],["T","Er war danach zehn Minuten nicht ansprechbar.","sad"]); await fertig() },
 kissenvoll:async()=>{ take("kissenvoll"); F.nass=1; save(); await say(["S","Ist das … echte Nacht?","shock"],["T","Matt. Aus der Region.","smug"]); await g.stempel(); give("bescheid"); save(); sfx("good"); await say(["S","Genehmigt!","happy"],["S","Das war mein erster Stempel … seit 1954. Ich muss mich … kurz setzen.","sad"],["T","Sie sind eine Schnecke. Sie sitzen immer.","roll"],["S","Mit dem Bescheid zur … Himmelsmechanik. Hebel nach unten. Und … Kopf einziehen.","smug"]) },
 kissen:()=>say(["S","Immer noch … trocken. Ich habe … Geduld. Es ist mein einziges Talent.","sad"]),
 besen:()=>say(["S","Hier wurde zuletzt … nie gefegt. Bitte wahren Sie … die Tradition.","angry"]),
 reifen:()=>say(["S","Schmuck wird … nicht angenommen. Außer in … Akten.","smug"]),
 bescheid:()=>say(["S","Nicht zurückgeben! Dann beginnt alles … von vorn!","shock"])};
const talkPluto=async()=>{
 if(!F.plu){ F.plu=1; await say(["T","Hallo. Wartest du schon lange?"],["L","Seit 2006! Ich bin gleich dran! Ich habe die Dreizehn!","happy"],["T","Und worauf wartest du?"],["L","Sie haben mir geschrieben, ich bin kein Planet mehr. Das ist bestimmt ein Tippfehler!","sad"],["T","Ganz bestimmt. Nur ein sehr langer.","cam"]) }
 await ask([
  {t:"Gibst du mir deine Nummer?",w:()=>!F.ring,f:async()=>{ F.wunsch=1; await say(["L","Nein! Wenn ich aufgerufen werde, muss ich gut aussehen. Und ich habe gar nichts Besonderes.","sad"],["T","Du hast ein Herz auf dem Bauch."],["L","Das sieht man nur von vorn! Saturn hat Ringe! Den fragt nie einer nach seinem Ausweis.","angry"]) }},
  {t:"Was haben die anderen Planeten gesagt?",w:()=>!F.ring,f:()=>say(["L","Jupiter hat gesagt, er ruft an.","happy"],["T","Und?"],["L","Er hat sehr viel um die Ohren. Neunzig Monde. Ich habe auch einen gewollt. Einen kleinen.","sad"])},
  {t:"[Eine aufbauende Bemerkung]",w:()=>!F.rudeL,f:async()=>{ F.rudeL=1; await say(["T","Schau mal, du bist immer noch der größte Zwerg.","smug"],["L","Eris ist fast genauso groß!","angry"],["T","Der zweitgrößte Zwerg. Vielleicht.","cam"],["L","Du bist nicht gut in so was, oder?","sad"]) }},
  {t:"Wie fühlt sich der Ring an?",w:()=>F.ring,f:()=>say(["L","Toll! Ich passe durch keine Tür mehr!","happy"],["T","So fängt Ruhm an."])},
  {t:"Halt durch.",end:1,f:()=>say(["L","Mache ich! Ich kann das gut!","happy"])}]) };
const plutoItems={
 reifen:async()=>{ take("reifen"); F.ring=1; g.ring(); sfx("kling"); await g.wait(.9); save(); await say(["L","Ein Ring! Ich habe einen Ring! Schau mal, ich bin Saturn, nur in nett!","shock"],["T","Er steht dir. Er riecht ein bisschen nach Sauerkraut.","smug"],["L","Weißt du was? Ich brauche gar keinen Ausweis mehr. Hier, nimm die Nummer. Sie ist noch warm.","happy"]); give("nummer"); await say(["T","Dreizehn. Meine Glückszahl. Sagt keiner, nie.","cam"]) },
 besen:()=>say(["L","Bin ich staubig? Das ist kein Staub, das ist meine Atmosphäre!","shock"]),
 lichtbild:()=>say(["L","Der schaut ja, wie ich mich fühle.","sad"]),
 akte:()=>say(["L","Steht da auch was über mich drin?","happy"],["T","Eine Fußnote."],["L","Eine ganze?","shock"]),
 nummer:()=>say(["L","Behalte sie! Ich bin jetzt berühmt!","happy"]),
 kissenvoll:()=>say(["L","Das kenne ich! So sieht es bei mir zu Hause aus. Überall. Immer.","sad"]),
 bescheid:()=>say(["L","Oh! So einen wollte ich auch mal. Darf ich dran riechen?","happy"])};
const LADEN=[
 {t:"M wie Mond",f:()=>say(["T","»Mahnungen. Mahnungen. Mayonnaise.« Das Letzte war wohl eine Verwechslung.","roll"])},
 {t:"K wie Käse",f:()=>say(["T","»Käse, siehe Mond.« Und beim Mond steht dann bestimmt: siehe Käse.","angry"])},
 {t:"S wie Stein",f:()=>say(["T","Sterne, Stempelpflicht, Steuern. Hinter den Steuern klopft jemand von innen.","shock"])},
 {t:"B wie Beleuchtung",f:async()=>{ F.akte=1; g.lade(); sfx("crank"); await g.wait(.8); give("akte"); save(); await say(["T","»Beleuchtung, nachts, freiberuflich.« Da ist er! Die Akte Mond!","happy"],["T","Unter der Akte liegt ein halbes Brot von 1954. Ich glaube, es hat mich gegrüßt.","cam"]) }}];
const schrank=async()=>{ if(F.akte) return say(["T","Ich habe, was ich brauche. Und das Brot will allein sein."]); if(!F.eins) return say(["T","Neun Schubladen. Solange keiner Dienst hat, darf ich sie bestimmt nicht … "],["S","Finger … weg.","angry"],["T","Wie hat er das gesehen? Er hat die Augen noch nicht mal fertig gedreht!","shock"]);
 await say(["T","Alles nach Beruf sortiert. Wo würde ich den Mond ablegen?"]); await ask([...LADEN.map(l=>({t:l.t,end:l.t[0]=="B",f:l.f})),{t:"[Schrank zumachen]",end:1}]) };

/* ---------- Terrasse ---------- */
const talkMond=async()=>{
 if(!F.mo){ F.mo=1; await say(["M","Tilda! Ich bin zu Hause! Riechen Sie das? Das ist mein Himmel! Er riecht nach Käse!","shock"],["T","Weil da oben noch einer hängt."],["M","Auf meinem Platz! Der lächelt auch noch! Wer lächelt denn bei der Arbeit?","angry"],["T","Sie. Gerade. Die ganze Zeit.","cam"],["M","Weil ich so froh bin!","happy"]) }
 await ask([
  {t:"Warum hängen Sie nicht am Himmel?",w:()=>!has("bescheid"),f:()=>say(["M","Belegt! Ich hänge jetzt auf halber Höhe. Wie eine Wäsche.","sad"],["M","Vorhin ist eine Ente gegen mich geflogen. Sie hat sich nicht mal entschuldigt.","angry"])},
  {t:"Ich brauche ein ernstes Lichtbild von Ihnen.",w:()=>F.eins&&!F.hatBild&&!has("lichtbild")&&!F.traurig,f:()=>say(["M","Ernst? Kein Problem. So?","happy"],["T","Das ist ein Grinsen."],["M","Und so?","smug"],["T","Das ist ein Grinsen mit Augenbraue.","roll"])},
  {t:"Ihr Fanklub hat sich umbenannt.",w:()=>F.eins&&!F.hatBild&&!has("lichtbild")&&!F.traurig,f:async()=>{ F.traurig=1; await say(["M","Mein Fanklub? Der mit den drei Leuten?","happy"],["T","Er heißt jetzt »Käsefreunde Quallenau«. Es sind vierhundert."],["M","Vierhundert.","shock"],["T","Es gibt eine Hymne.","smug"],["M","Mir hat nie jemand eine Hymne …","sad"],["T","Genau so bleiben! Nicht bewegen!","happy"]); g.traurig(1) }},
  {t:"[Ein Kompliment machen]",w:()=>!F.rudeM4,f:async()=>{ F.rudeM4=1; await say(["T","Aus der Nähe sieht man die Krater kaum.","smug"],["M","Wirklich?","happy"],["T","Weil die Augenringe davor sind.","cam"],["M","Ich habe Nachtschicht! Seit immer!","angry"]) }},
  {t:"Wie geht es dem Sonnenbrand?",f:()=>say(["M","Er pellt sich. Es rieselt. Unten halten sie es für Schnee.","smug"],["T","Die Kinder haben Zungen rausgestreckt.","shock"],["M","Sagen Sie es ihnen nicht."])},
  {t:"Ich regle das.",end:1,f:()=>say(["M","Beeilen Sie sich. Mir schläft die Rückseite ein.","sad"])}]) };
const foto=async()=>{
 if(F.hatBild||has("lichtbild")) return say(["T","Eins reicht. Er fragt sonst nach Abzügen.","roll"]);
 if(!F.eins) return say(["T","Ein Lichtbildgerät. Solange keiner ein Lichtbild verlangt, verschwende ich keinen Blitz."]);
 if(!F.traurig){ await say(["T","Bitte recht unfreundlich!"]); await g.blitz(); return F.fz?say(["M","War ich diesmal ernst?","happy"],["T","Man sieht vierzehn Zähne. Sie haben gar keine Zähne!","shock"]):(F.fz=1,say(["M","Käsekuchen!","happy"],["T","Er strahlt. Alles weiß. So nimmt das kein Amt der Welt.","roll"],["T","Ich muss ihm irgendwie die Laune verderben. Das ist ja quasi mein Beruf.","cam"])) }
 await say(["T","Und nicht zwinkern."]); await g.blitz(); give("lichtbild"); g.traurig(0); save(); await say(["T","Perfekt. So viel Elend auf einem Bild. Er sieht aus wie Tante Gerda im Reisepass.","happy"],["M","Eine Hymne …","sad"],["T","Ich singe Ihnen nachher was."],["M","Bitte nicht.","shock"]) };

return {start:"amt",intro:[["T","Kaum ist der Mond zurück, kommt Post. »Ein Himmel, zwei Monde. Erscheinen Sie sofort.« Per Brieftaube. Mit Rückschein.","roll"],["T","Das Amt für Himmelskörper. Es liegt auf einer Wolke. Die Taube hat mich getragen. Wir reden beide nicht darüber.","cam"]],
endTitle:"Genehmigt",endText:"Kapitel 4: Das Amt für Himmelskörper. Mit Tilda Zunder, Amtsrat Schleich, Pluto, dem Mond, dem Käse und einem Paket. Danke fürs Spielen!",
epilog:[["M","Ich hänge! Ganz oben! Und keiner steht mir im Licht!","happy"],["L","Er kreist um mich! Tilda! Ich habe einen Mond! Ich habe einen eigenen Mond!","shock"],["T","Es ist ein Käse, Pluto."],["L","Er ist wunderschön.","happy"],["S","Planet mit Ring und Mond. Das ist … ein klarer Fall. Ich korrigiere … den Tippfehler.","smug"],["L","Heißt das, ich bin wieder einer?","shock"],["S","Bis zur nächsten … Mittagspause.","happy"],["T","Wenn jetzt jemand weint, dann ist das der Käse.","cam"],["M","Gute Nacht, Tilda. Wie kommen Sie eigentlich nach Hause?"],["T","Oh nein. Die Taube.","shock"]],
scenes:{
amt:{title:"Amt für Himmelskörper",file:"amt",music:"amt",indoor:1,spawn:[-1.0,1.2],from:{himmel:[-4.5,.7]},lamps:[[.9,3.5,-.2],[-2.4,3.6,-.3],[4.4,2.6,-2.2]],
 cam:{p:[0,2.75,7.6],t:[0,1.72,-2],fov:41,track:[-1.15,1.3]},walk:[-4.9,4.7,-.55,2.2],blocks:[[1.2,-1.1,.6],[2.4,-1.1,.6],[3.6,-1.1,.6],[-4.35,-1.5,.5],[5.0,.2,.45],[-2.7,-1.4,.75],[-1.75,-1.4,.75],[-.8,-1.4,.75]],
 actors:[["schleich",[2.35,.14,-2.15],-4,1.12],["pluto",[-1.75,.53,-1.42],6,.92]],
 spots:[
  {id:"schleich",n:"Amtsrat Schleich",p:[2.35,1.85,-1.8],r:.72,w:[1.6,.15],v:"Reden",look:()=>say(["T","Eine Schnecke im Staatsdienst. Endlich mal jemand am richtigen Platz.","smug"],["T","Zwischen zwei Lidschlägen habe ich eben meine Steuererklärung bereut.","cam"]),use:talkSchleich,items:schleichItems},
  {id:"pluto",n:"Pluto",p:[-1.75,1.2,-1.2],r:.6,w:[-1.6,.1],v:"Reden",look:()=>F.ring?say(["T","Er trägt einen Fassreifen und sehr viel Würde.","happy"]):say(["T","Klein, lila, mit Schal. Er winkt jedes Mal, wenn eine Tür aufgeht.","sad"]),use:talkPluto,items:plutoItems},
  {id:"spender",n:"Nummernspender",p:[-4.35,1.25,-1.4],r:.45,w:[-3.7,-.2],v:"Ziehen",look:()=>say(["T","Ein Automat für Wartenummern. Der Boden davor ist voller Tränen. Und Zettel."]),use:async()=>{ const n=F.zieh=(F.zieh||0)+1; sfx("crank"); g.zettel(); await g.wait(.6); if(n==1) return say(["T","Vier Milliarden und siebzehn.","shock"],["T","Bis ich dran bin, ist die Sonne aus.","cam"]); if(n==2) return say(["T","Vier Milliarden und achtzehn. Ich mache es gerade schlimmer.","roll"]); if(n==3) return say(["T","»Wurzel aus minus eins.« Mit dem gehe ich zu Schalter Pi.","shock"]); return say(["T","Diesmal ein Zettel ohne Zahl. Darauf steht nur: »Na, na.«","cam"]) }},
  {id:"anzeige",n:"Anzeigetafel",p:[-.15,3.55,-3.0],r:.6,w:[-.1,-.3],v:"Anstarren",look:()=>F.dran?say(["T","Dreizehn! Das bin ich! Ich möchte das gerahmt.","happy"]):say(["T","»Es ist dran: zwölf.« Die Ziffern sind ins Glas gebrannt."]),use:async()=>{ F.starr=(F.starr||0)+1; await say(["T","Wenn man lange genug hinschaut, springt sie um. Das weiß jeder."]); await g.wait(1.2); return F.starr%2?say(["Y","Bitte starren Sie die Anzeige nicht an. Sie ist schüchtern."],["T","Das Amt hat Ohren.","shock"]):say(["Y","Ein Hinweis: Die Wartezeit beträgt noch ungefähr."],["T","Ungefähr was?"],["Y","Vielen Dank für Ihre Geduld."]) }},
  {id:"uhr",n:"Uhr über dem Schalter",p:[2.5,4.0,-3.1],r:.55,w:[1.2,.1],v:"Stellen",look:()=>F.eins?say(["T","Ein Uhr. Zum ersten Mal seit Jahrzehnten ist hier Nachmittag.","happy"]):say(["T","Zwölf Uhr mittags. Seit 1954. Selbst der Staub macht Pause.","roll"]),use:()=>F.eins?say(["T","Ich lasse sie lieber. Um fünf hat er Feierabend.","shock"]):say(["T","Zu hoch. Ich brauche etwas Langes. Oder einen Beamten mit Ehrgeiz.","cam"]),
   items:{besen:async()=>{ if(F.eins) return say(["T","Um fünf ist Feierabend. Ich fasse da nichts mehr an.","shock"]); if(!F.dran) return say(["T","Noch bin ich gar nicht dran. Dann ist auch seine Pause nicht mein Problem.","smug"]); await say(["T","Ich fege nur kurz. Da oben. Am großen Zeiger.","smug"]); await g.uhr(); take("besen"); F.eins=1; save(); await say(["S","Ein … Uhr.","shock"],["S","Es ist … ein Uhr! Was macht man denn … um ein Uhr?","shock"],["T","Arbeiten.","smug"],["S","Ach du … Schreck.","sad"],["T","Der Besen steckt jetzt im Uhrwerk. Das nennen wir Denkmalschutz.","cam"]) }}},
  {id:"schrank",n:"Aktenschrank",p:[-2.35,2.15,-2.7],r:.8,w:[-3.35,-.35],v:"Durchsuchen",look:()=>say(["T","Neun Schubladen. Auf einer steht »A bis Ä«. Da ist nicht viel los.","smug"]),use:schrank},
  {id:"paket",n:"Paket",p:[-2.7,.9,-1.2],r:.42,w:[-2.9,.15],v:"Klopfen",look:()=>say(["T","Das Paket! Jemand hat »Mallorca« durchgestrichen. Jetzt steht da »Himmel?«. Mit Fragezeichen.","shock"]),use:async()=>{ const n=F.pk4=(F.pk4||0)+1; sfx("step0"); await g.wait(.25); sfx("step0");
    if(n%4==1) return say(["X","Fräulein! Sind wir tot?"],["T","Nein. Das ist ein Amt."],["X","Also fast."]);
    if(n%4==2) return say(["X","Ich habe die Nummer vier Milliarden. Ist das gut?"],["T","Das kommt auf Ihre Pläne an.","smug"],["X","Ich wollte heute eigentlich noch ankommen."]);
    if(n%4==3) return say(["X","Der Kleine neben mir ist nett. Er sagt, er ist ein Planet."],["T","Er wartet auf eine Entscheidung."],["X","Ich auch. Ich weiß nicht mal, was in mir drin ist!"],["T","Das ist das Klügste, was heute jemand gesagt hat.","cam"]);
    return say(["X","Können Sie mich ein Stück drehen? Ich schaue seit Stunden auf Pappe."],["T","Sie sind innen aus Pappe.","roll"],["X","Eben!"]) },
   items:{kissenvoll:()=>say(["X","Huch, wer hat das Licht ausgemacht?"],["T","Bei Ihnen war gar keins an.","cam"]),reifen:()=>say(["X","Ich bin eckig, Fräulein. Man kann nicht alles haben."]),besen:()=>say(["X","Das kitzelt! Weiter links!"])}},
  {id:"plakat",n:"Plakat",p:[-3.95,3.5,-3.1],r:.5,w:[-3.6,-.35],v:"Lesen",look:()=>say(["T","»Bitte nicht leuchten.« In einem Amt für Sterne. Das erklärt die Stimmung.","roll"]),use:()=>say(["T","Auf der Rückseite steht: »Bitte nicht umdrehen.« Zu spät.","cam"])},
  {id:"glocke",n:"Klingel",p:[1.35,1.32,-.9],r:.28,w:[1.1,.2],v:"Klingeln",look:()=>say(["T","Noch eine Tischklingel. Ich habe damit gute Erfahrungen gemacht.","happy"]),use:async()=>{ F.kl4=(F.kl4||0)+1; sfx("glocke"); await g.wait(.9); return F.kl4%2?say(["S","Ich … höre … Sie.","angry"],["T","Das war eben. Das ist jetzt schon das Echo.","smug"]):say(["S","Herein.","happy"],["T","Ich bin schon drin!","angry"],["S","Dann … hinaus.","smug"]) }},
  {id:"pflanze",n:"Zimmerpflanze",p:[5.0,.9,.3],r:.5,w:[4.3,.7],v:"Gießen",look:()=>say(["T","Vertrocknet. Sie hat auch eine Nummer.","sad"]),use:()=>say(["T","Ich habe kein Wasser. Und sie hat schon ein Testament.","cam"]),items:{kissenvoll:()=>say(["T","Mit Nacht gießen? Dann schläft sie nur noch fester.","roll"])}},
  {id:"toHimmel",n:"Zur Himmelsterrasse",p:[-5.2,1.3,.5],r:.9,w:[-4.6,.6],exit:"himmel"}]},
himmel:{title:"Himmelsterrasse",file:"himmel",music:"himmel",dark:.34,fog:["#6a3f8c",.007],spawn:[5.2,.6],from:{amt:[5.2,.6]},kaese:[1.6,6.2,-10,2.5],amb:"wind",lampK:.9,
 lamps:[[6.8,2.4,-.6],[-.95,2.5,-2.1],[-6,2.5,-2.1],[2.6,1.6,2.2]],cam:{p:[.4,3.6,11.2],t:[.4,2.25,-2],fov:39,track:[-2.6,2.6]},walk:[-5.6,6.4,-.6,2.5],
 blocks:[[1.3,-1.6,.7],[2.4,-1.6,.75],[-.6,-.9,.55],[4.35,.95,.55],[-1.9,1.75,.45],[3.05,1.95,.65],[5.4,-.1,.35],[6.6,-1.3,.8]],
 actors:[["moon",[-3.6,-.55,-4.4],24,1.12]],
 spots:[
  {id:"moon",n:"Der Mond",p:[-3.4,1.5,-2.9],r:1.6,w:[-3.0,-.2],v:"Reden",look:()=>F.traurig&&!F.hatBild&&!has("lichtbild")?say(["T","So sieht Weltschmerz aus. Schnell, bevor es ihm wieder gut geht!","happy"]):say(["T","Er hängt am Geländer wie ein Ballon, den niemand abgeholt hat.","sad"]),use:talkMond,
   items:{akte:()=>say(["M","Meine Akte? Steht da das mit den Dinosauriern drin?","shock"],["T","Was ist mit den Dinosauriern?"],["M","Nichts.","smug"]),besen:()=>say(["M","Unten rechts, bitte. Da juckt es seit der Kreidezeit.","happy"]),reifen:()=>say(["M","Ein Ring? Sind wir jetzt verlobt?","shock"],["T","Nein!","shock"]),lichtbild:()=>say(["M","Das bin ich? So sehe ich doch nicht aus!","shock"],["T","Das sagt auf dem Amt jeder.","cam"]),kissenvoll:()=>say(["M","Oh, Nacht. Mein liebster Arbeitsplatz.","happy"]),bescheid:()=>say(["M","Genehmigt! Ich bin genehmigt! Nicht mir geben, der Maschine!","happy"])}},
  {id:"kamera",n:"Lichtbildgerät",p:[-.6,1.45,-.8],r:.45,w:[-.1,-.1],v:"Knipsen",look:()=>say(["T","»Himmelslicht-Bild-Gerät. Lächeln verboten.« Mit Balg, Blitz und schlechter Laune."]),use:foto},
  {id:"fass",n:"Fass",p:[4.35,.6,1.0],r:.5,w:[3.6,.7],v:"Rütteln",look:()=>F.reif?say(["T","Das war mal ein Fass. Jetzt ist es ein Bodenbelag.","cam"]):say(["T","Ein leeres Fass. Der obere Reifen sitzt so locker wie die Diätregeln hier.","smug"]),use:async()=>{ if(F.reif) return say(["T","Ich habe schon genug getan.","cam"]); F.reif=1; await say(["T","Ich nehme nur den Reifen. Der Rest merkt das gar nicht.","smug"]); await g.fass(); give("reifen"); save(); await say(["T","Der Rest hat es gemerkt.","shock"]) }},
  {id:"besen",n:"Wolkenbesen",p:[5.45,1.0,-.1],r:.42,w:[4.9,.5],v:"Nehmen",when:()=>!F.besen,look:()=>say(["T","Damit fegt jemand die Wolken zusammen. Deshalb regnet es bei uns immer am Wochenende.","angry"]),use:async()=>{ F.besen=1; g.weg("besen"); give("besen"); save(); await say(["T","Ein Besen. Wenn jemand fragt: Ich bin nicht geflogen, ich fege.","smug"]) }},
  {id:"nacht",n:"Eimer Nacht",p:[-1.9,.45,1.8],r:.5,w:[-1.2,1.4],v:"Umrühren",look:()=>say(["T","»Nacht, matt.« Zum Ausbessern, wenn der Himmel Kratzer hat."]),use:async()=>{ F.ruehr=(F.ruehr||0)+1; sfx("blubber"); return F.ruehr%2?say(["T","Es ist ganz weich. Und kalt. Und ich glaube, da unten hat jemand gehustet.","shock"]):say(["T","Jetzt habe ich einen Stern am Ellbogen.","cam"]) },
   items:{kissen:async()=>{ take("kissen"); sfx("splash"); await g.wait(.5); give("kissenvoll"); save(); await say(["T","Einmal eintauchen. Es saugt sich voll. Es schnurrt.","shock"],["T","Schwärzer als Tante Gerdas Kaffee. Das hält ewig.","happy"]) },kissenvoll:()=>say(["T","Voller geht nicht. Sonst wird es übermorgen."]),besen:()=>say(["T","Mit einem Besen voll Nacht habe ich als Kind mal das Bad gestrichen. Wir sind umgezogen.","cam"]),lichtbild:()=>say(["T","Dann ist er ein Neumond. Sehr witzig.","roll"])}},
  {id:"sterne",n:"Kiste Sterne",p:[3.05,.6,2.0],r:.5,w:[2.2,1.4],v:"Wühlen",look:()=>say(["T","»Sterne, zerbrechlich.« Zwei haben einen Sprung. Die nimmt man für Werbung."]),use:async()=>{ F.st4=(F.st4||0)+1; sfx("kling"); g.funkel(); return F.st4%2?say(["T","Au. Die sind ja wirklich spitz! Ich dachte, das malt man nur so.","shock"]):say(["T","Einer hat gerade »Wünsch dir was« geflüstert. Ich habe mir Feierabend gewünscht. Er hat gelacht.","cam"]) }},
  {id:"kaese",n:"Der Käse",p:[1.6,6.0,-9],r:.9,w:[1.0,.2],v:"Anbrüllen",look:()=>say(["T","Da hängt er. Rund, gelb und völlig unqualifiziert. Und trotzdem hat er die Stelle.","roll"]),use:async()=>{ F.ka4=(F.ka4||0)+1; if(F.ka4%2){ await say(["T","He! Du da oben! Runterkommen!","angry"]); await g.wait(.7); return say(["T","Er schweigt. Er lächelt. Er tropft. Politiker haben so angefangen.","cam"]) } await say(["T","Hier oben ist jemand mit Cracker!","happy"]); await g.wait(.6); return say(["T","Er hat gezuckt. Ich schwöre, er hat gezuckt.","shock"]) }},
  {id:"unten",n:"Quallenau, ganz unten",p:[4.6,.9,-2.5],r:.6,w:[4.2,-.35],v:"Runterrufen",look:()=>say(["T","Quallenau. Von hier oben sieht man gar nicht, wie es riecht.","smug"]),use:async()=>{ F.ruf=(F.ruf||0)+1; await say(["T","Hallo Knips!","happy"]); await g.wait(1.0); return F.ruf%2?say(["Y","Ruhestörung aus der Luft! Das gibt eine Anzeige!"],["T","Er hat gute Ohren für jemanden ohne Ohren.","cam"]):say(["Y","Wer ist da? Wenn Sie Gott sind: Ihr Antrag liegt noch hier!"],["T","Den lasse ich in dem Glauben.","smug"]) }},
  {id:"maschine",n:"Himmelsmechanik",p:[1.9,1.3,-1.2],r:.85,w:[1.9,-.25],v:"Hebel ziehen",look:()=>say(["T","Zahnräder, Seile, ein Hebel. An den Seilen hängt der Himmel. Man sollte das wirklich nicht wissen.","shock"]),use:async()=>{ sfx("knarz"); g.klemm(); return F.hz?say(["T","Er klemmt. Es braucht einen Bescheid, dann klemmt er amtlich nicht mehr.","roll"]):(F.hz=1,say(["T","Ich ziehe nur mal ganz leicht."],["Y","Zugriff verweigert. Bitte Bescheid einführen. Oder Kleingeld."],["T","Habe ich beides nicht.","sad"])) },
   items:{bescheid:async()=>{ take("bescheid"); await g.finale4() },nummer:()=>say(["Y","Das ist eine Wartenummer. Bitte warten Sie."],["T","Ich hasse diese Maschine.","angry"]),akte:()=>say(["Y","Unterlagen bitte am Schalter abgeben. Schalter eins von neunhundert."]),besen:()=>say(["T","Einen Besen ins Getriebe? So hat damals die Eiszeit angefangen.","shock"]),reifen:()=>say(["T","Noch ein Rad mehr merkt hier keiner. Aber dann haben wir zwei Dienstage.","cam"])}},
  {id:"toAmt",n:"Zurück ins Amt",p:[6.4,1.3,-1.0],r:.85,w:[5.7,.1],exit:"amt"}]}}};
}
