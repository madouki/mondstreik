// Mondstreik, Kapitel 2: Der Nebelwald. Aufbau wie story.js.
// Neue Sprecher: W=Herr Sanft (Wolf), B=Dr. Plombe (Biber), Q=Prinz Quappe (Frosch), P=die Pilze
export const NAMES2={W:"Herr Sanft",B:"Dr. Plombe",Q:"Prinz Quappe",P:"Die Pilze"};
export const ITEMS2={
 paste:{n:"Zahnpasta »Blitz«",l:["T","Zahnpasta. Extra stark. Warnhinweis: »Nicht auf Zähne auftragen.«","shock"]},
 nachtmuetze:{n:"Schlafmütze",l:["T","Eine Schlafmütze mit eingesticktem Namen: »Großmutter, falls jemand fragt«.","smug"]},
 kaeselaib:{n:"Käselaib",l:["T","Rund, gelb, voller Löcher. Aus der Ferne ein Himmelskörper. Aus der Nähe ein Problem."]},
 leuchtpilz:{n:"Leuchtpilz",l:["T","Er kichert immer noch. Ich habe Angst, ihn zu essen, und er hat Angst, dass ich es tue.","shock"]},
 gluehkaese:{n:"Glühender Käse",l:["T","Käse, der leuchtet. In jeder anderen Küche wäre das ein Fall für die Behörde.","smug"]},
 garn:{n:"Wollknäuel",l:["T","Reißfeste Wolfswolle. Handgesponnen. Pfotengesponnen."]},
 kaesemond:{n:"Käsemond am Faden",l:["T","Ein Mond. Fast. Wenn man die Augen zukneift und die Nase zuhält.","happy"]},
};
export default function(g){ const {F,say,has,give,take,ask,sfx,show,save}=g;
const no=[["T","Nein. Selbst für diesen Wald ist das zu dumm.","roll"],["T","Ich könnte. Aber dann stünde es morgen in einem Märchen.","cam"],["T","Das passt nicht zusammen. Wie die meisten Paare hier."],["T","Wer hat dich eigentlich ans Steuer gelassen?","cam"]]; let ni=0;
g.nope=()=>say(no[ni++%no.length]);
g.combine=async(a,b)=>{ const is=(x,y)=>(a==x&&b==y)||(a==y&&b==x);
 if(is("kaeselaib","leuchtpilz")){ take("kaeselaib");take("leuchtpilz");sfx("squirt");give("gluehkaese"); return say(["T","Einreiben. Überall. Auch in die Löcher. Ich hatte mal Träume, weißt du.","cam"],["T","Er leuchtet! Und er riecht jetzt nach Pilz und Käse. Also nach Zug.","shock"]) }
 if(is("gluehkaese","garn")){ take("gluehkaese");take("garn");sfx("sew");give("kaesemond"); return say(["T","Faden dran, Gesicht drauf, fertig ist die Urlaubsvertretung.","happy"]) }
 if(is("kaeselaib","garn")) return say(["T","Ein Käse an der Leine. Süß. Aber er leuchtet nicht, und er kann kein Sitz.","smug"]);
 if(is("paste","kaeselaib")) return say(["T","Zahnpasta auf Käse. Irgendwo weint gerade ein ganzes Land.","shock"]);
 if(is("paste","nachtmuetze")) return say(["T","Die Mütze ist schon weiß. Und ich bin müde.","roll"]);
 await g.nope() };
g.tasks=()=>{ const t=[[!!F.plan,"Eine Urlaubsvertretung für den Mond finden"]]; if(F.plan){ t.push([has("kaeselaib")||has("gluehkaese")||has("kaesemond"),"Etwas Großes, Rundes, Gelbes"]); t.push([has("leuchtpilz")||has("gluehkaese")||has("kaesemond"),"Etwas, das leuchtet"]); t.push([has("garn")||has("kaesemond"),"Etwas, woran man es aufhängt"]); t.push([false,"Und dann irgendwie: nach oben damit"]) } return t };
g.hint=()=>{
 if(!F.plan) return "Rede mit dem Wolf auf der Bank. Er hört nachts viel und hat eine Idee.";
 if(has("kaesemond")) return "Die Birke rechts ist herrlich biegsam. Benutze den Käsemond mit ihr.";
 if(!has("leuchtpilz")&&!has("gluehkaese")) return F.lit?"Die Pilze leuchten. Nimm dir einen mit, sie sind gerade gut gelaunt.":"Die Pilze vorne im Wald leuchten nur, wenn sie lachen. Nimm immer den schlechtesten Witz.";
 if(!has("kaeselaib")&&!has("gluehkaese")){
  if(!F.healed){
   if(!F.käse) return "In der Praxis von Dr. Plombe steht ein riesiger Käse. Frag ihn, was er dafür will.";
   if(!F.brave){ if(has("nachtmuetze")) return "Gib dem Wolf seine Schlafmütze zurück. Ohne sie traut er sich nicht zum Zahnarzt.";
    if(has("paste")) return "Mit der Zahnpasta kann man auch Kronen polieren. Zum Beispiel die von Prinz Quappe.";
    return F.froschwill?"Die Krone des Frosches muss glänzen. Dr. Plombe hat in der Praxis eine Gratisprobe, die alles putzt.":F.wolfcap?"Die Mütze des Wolfs hängt am Schilf im Teich. Rede mit dem Frosch.":"Dr. Plombe braucht einen Patienten. Der Wolf hat Zahnweh. Rede mit ihm." }
   return "Der Wolf ist beim Zahnarzt. Schau in der Praxis vorbei." }
  return "Dr. Plombe schuldet dir einen Käse. Hol ihn in der Praxis ab." }
 if(!has("garn")) return "Rede mit dem Wolf, jetzt, wo er keine Schmerzen mehr hat. Er strickt mit sehr reißfester Wolle.";
 if(has("kaeselaib")) return "Reib den Käse mit dem Leuchtpilz ein.";
 return "Verbinde den glühenden Käse mit dem Wollknäuel." };

const talkWolf=async()=>{
 if(!F.wolf){ F.wolf=1; await say(["T","Ein Wolf. Mit Stricknadeln. Natürlich.","cam"],["W","Bitte nicht schreien. Alle schreien. Ich habe extra ein Schild bestellt, auf dem »Vegetarier« steht.","sad"],["T","Ich schreie nicht. Ich bin nur zu müde, um überrascht zu sein."],["W","Dann setz dich. Zwei rechts, zwei links, eine Träne fallen lassen."]) }
 if(!F.plan){ F.plan=1; save(); await say(["T","Der Mond ist im Urlaub. Ich suche jemanden, der zwei Wochen für ihn einspringt."],["W","Rund, gelb, hängt oben und sagt nichts? Das merkt doch keiner, wenn das ein Käse ist.","smug"],["T","Ein Käse.","cam"],["W","Ein großer. Mit Beleuchtung. Und einem Faden dran. Au! Mein Zahn!","shock"]); return }
 await ask([
  {t:"Was ist mit deinem Zahn?",w:()=>!F.healed&&!F.brave,f:async()=>{ F.wolfcap=1; await say(["W","Ich habe an Dr. Plombes Haus geknabbert. Früher war das Lebkuchen. Jetzt ist es Knäckebrot.","sad"],["T","Dann geh zu ihm. Er ist Zahnarzt."],["W","Ohne meine Schlafmütze? Niemals! Die hat mir Großmutter geschenkt. Freiwillig! Und jetzt hat sie der Frosch.","shock"]) }},
  {t:"[Taktvoll nach Großmutter fragen]",w:()=>!F.rudeW,f:async()=>{ F.rudeW=1; await say(["T","Sag mal, hast du sie nun gefressen oder nicht?","smug"],["W","Wir haben zusammen Bingo gespielt! Einmal! Und dann schreibt da jemand ein Märchen draus!","angry"],["T","Die Presse.","roll"],["W","Zwei Brüder waren das. Zwei! Ich kenne ihre Adresse."]) }},
  {t:"Kann ich etwas von deiner Wolle haben?",w:()=>F.healed&&!has("garn")&&!has("kaesemond"),f:async()=>{ await say(["W","Für dich? Das rote Knäuel. Reißfest. Damit habe ich mal eine Kutsche aus dem Moor gezogen.","happy"]); give("garn"); await say(["T","Waren da Leute drin?"],["W","Hinterher nicht mehr. Die sind sehr schnell gelaufen.","sad"]) }},
  {t:"Was strickst du da?",f:()=>say(["W","Einen Schal. Seit neun Jahren. Ich weiß nicht, wie man aufhört.","sad"],["T","Das kenne ich. Bei mir ist es der Beruf.","cam"])},
  {t:"Ich muss weiter.",end:1,f:()=>say(["W","Geh nur. Bleib auf dem Weg. Oder nicht, ich habe da keine Aktien drin."])}]) };

const talkBiber=async()=>{
 if(!F.biber){ F.biber=1; await say(["B","Der Nächste, bitte! Mund auf! Weiter! Noch weiter! Danke, das war nur Neugier.","happy"],["T","Ich bin keine Patientin."],["B","Das sagen sie alle, bevor ich den Bohrer finde.","smug"]) }
 await ask([
  {t:"Wohnte hier nicht mal jemand anderes?",e:"roll",f:()=>say(["B","Die Vorbesitzerin hatte ein Ofenproblem. Ich habe alles saniert. Der Lebkuchen ist raus, das Knäckebrot ist drin."],["T","Und die Kinder?"],["B","Kommen nicht mehr. Seltsam, nicht wahr?","sad"])},
  {t:"Was kostet der Käse da?",w:()=>!F.healed&&!F.käse,f:async()=>{ F.käse=1; save(); await say(["B","Der ist unverkäuflich! Mein Lockmittel. Käse ist gut für die Zähne. Nur lockt er keinen.","angry"],["T","Und wenn ich dir einen Patienten bringe?"],["B","Einen echten? Mit Zähnen? Dann gehört der Käse dir. Mit Schleife.","shock"]) }},
  {t:"Hast du eine Gratisprobe?",w:()=>!has("paste")&&!F.polished,f:async()=>{ await say(["B","Selbstverständlich! Zahnpasta »Blitz«. Putzt alles. Zähne, Silber, Erinnerungen.","happy"]); sfx("take"); give("paste") }},
  {t:"[Etwas Nettes über seine Zähne sagen]",w:()=>!F.rudeB,f:async()=>{ F.rudeB=1; await say(["T","Mit den Dingern könntest du einen Brief öffnen. In der Nachbarstadt.","smug"],["B","Das ist ein Werkzeug! Damit habe ich studiert! Den Hörsaal habe ich danach gegessen.","angry"],["T","Summa cum Laubholz.","cam"]) }},
  {t:"Ich nehme jetzt den Käse mit.",e:"happy",w:()=>F.healed&&!F.gotKäse,f:takeCheese},
  {t:"Ich bin schon weg.",e:"shock",end:1,f:()=>say(["B","Zweimal täglich! Und nach jedem Märchen!"])}]) };
async function takeCheese(){ F.gotKäse=1; show("kaese",0); sfx("cloth"); give("kaeselaib"); await say(["B","Versprochen ist versprochen. Grüß ihn von mir. Ich habe ihm nie einen Namen gegeben, das macht es leichter.","sad"],["T","Vierzig Kilo Käse. In die Jackentasche. Wir reden nicht darüber.","cam"]) }

const talkFrosch=async()=>{
 if(!F.frosch){ F.frosch=1; await say(["Q","Halt! Du stehst vor Prinz Quappe dem Ersten, Herrscher über diesen Teich und Teile des Schilfs!","smug"],["T","Du bist ein Frosch."],["Q","Verwunschen! Ein verwunschener Prinz!","angry"],["T","Und was warst du vorher?"],["Q","Kaulquappe."],["T","Ah.","cam"]) }
 await ask([
  {t:"Muss ich dich jetzt küssen?",e:"roll",f:()=>say(["Q","Untersteh dich! Letzte Woche waren es drei! Eine hatte Lippenherpes!","shock"],["T","Ich bin noch nie so gern abgewiesen worden.","happy"])},
  {t:"Gib mir bitte die Schlafmütze.",w:()=>!F.gotCap,f:async()=>{ if(F.polished) return giveCap(); F.froschwill=1; await say(["Q","Das ist meine Flagge! Ein Reich braucht eine Flagge! Meine Krone glänzt ja schon nicht mehr.","sad"],["T","Und wenn sie wieder glänzt?"],["Q","Dann wird jeder auf die Krone schauen und keiner auf die Flagge. Du bist klug für jemanden mit Beinen.","smug"]) }},
  {t:"[Ihm huldigen]",w:()=>!F.rudeQ,f:async()=>{ F.rudeQ=1; await say(["T","Oh großer König der Pfütze, Beherrscher der Mücken, Gebieter über nichts!","smug"],["Q","Na bitte. Es geht doch.","happy"],["T","Er hat es nicht gemerkt.","cam"]) }},
  {t:"Regierst du hier allein?",f:()=>say(["Q","Ich habe ein Parlament. Vierhundert Mücken. Gestern habe ich es aufgelöst.","smug"],["T","Womit?"],["Q","Mit der Zunge."])},
  {t:"Majestät, ich gehe.",e:"smug",end:1,f:()=>say(["Q","Rückwärts bitte! Und verbeugen! Sie geht einfach. Unerhört.","angry"])}]) };
async function polieren(){ take("paste"); F.polished=1; F.wolfcap=1; save(); sfx("squirt"); g.polish(); await g.wait(1.2); await say(["Q","Sie glänzt! Ich kann mich darin sehen! Bin das ich? Ich bin ja grün!","shock"],["T","Das ist jetzt der Moment, wo du es erfährst?","cam"]); if(!F.gotCap) await giveCap() }
async function giveCap(){ F.gotCap=1; show("schlafmuetze",0); give("nachtmuetze"); save(); await say(["Q","Nimm den Lappen. Ein Prinz mit so einer Krone braucht keine Flagge.","smug"]) }

const jokes=[
 {q:["P","Erzähl uns einen Witz! Aber einen schlechten! Einen richtig schlechten!","happy"],o:[{t:"Eine feinsinnige Bemerkung über das Wetter",s:"Der Nebel wirkt heute geradezu nachdenklich.",e:"smug",l:["P","Buh! Zu klug! Runter von der Lichtung!","angry"]},{t:"Was ist braun und klebt? Ein Stock.",e:"smug",ok:1},{t:"Ein Zitat eines toten Dichters",s:"Über allen Gipfeln ist Ruh.",e:"sad",l:["P","Da schimmeln wir ja im Stehen!","sad"]}]},
 {q:["P","Hihi! Stock! Noch einen! Noch schlechter!","happy"],o:[{t:"Eine Satire auf die Verwaltung",s:"Geht ein Antrag zum Amt. Er wird dort heute noch bearbeitet.",e:"smug",l:["P","Haben wir gelesen. Das Buch war besser.","roll"]},{t:"Ein Witz mit Aufbau und Pointe",s:"Also, zuerst müsst ihr wissen, warum der Bär einen Hut trägt.",e:"happy",l:["P","Aufbau! Sie sagt Aufbau! Igitt!","shock"]},{t:"Treffen sich zwei Pilze. Sagt der eine: Na, du Glückspilz?",e:"smug",ok:1}]},
 {q:["P","Glückspilz! Ich kann nicht mehr! Einen noch! Den allerschlimmsten!","happy"],o:[{t:"Geht ein Pilz in die Kneipe. Kein Platz. Sagt er: Dann stelle ich mich in die Ecke, ich bin ja so ein Champignon.",e:"smug",ok:1},{t:"Schweigen. Mit Haltung.",s:0,l:["P","Das ist Kunst! Pfui!","angry"]},{t:"Eine Geschichte mit Moral",s:"Und die Moral von der Geschichte: Teilt euer Moos.",e:"smug",l:["P","Moral? In diesem Wald?","shock"]}]}];
const talkPilze=async()=>{
 if(F.lit) return say(["P","Champignon! Hihihi! Champignon!","happy"],["T","Ich habe etwas Furchtbares angerichtet.","cam"]);
 if(!F.pilz){ F.pilz=1; await say(["T","Pilze. Grau und traurig. Wie ein Montag."],["P","Wir leuchten nur, wenn wir lachen! Und hier ist seit Jahren nichts mehr lustig!","sad"]) }
 for(const j of jokes){ await say(j.q); await g.quiz(j.o); g.giggle(); await g.wait(1.1) }
 F.lit=1; g.mus("waldfest"); show("pilzAus",0);show("pilzAn",1);show("pilzGlow",1); sfx("good"); save(); await say(["P","Champignon! Champignon! Wir leuchten! Wir kriegen keine Luft!","happy"],["T","Drei Wochen Nachtschicht, und das war mein größter Erfolg vor Publikum.","cam"]) };

return {start:"wald",intro:[["T","Der Mond hat Urlaub. Genehmigt, gestempelt, vierzehn Tage. Und was fällt jetzt aus? Richtig. Die Nacht.","roll",{p:[[1,1.2,8.5],[.6,2.0,8]],l:[[1.5,8.5,-9],[.6,2.6,-6]],f:46,d:8}],["T","Er hat gesagt: Such dir halt eine Vertretung. Im Nebelwald, da wohnen Fachkräfte.","cam",{p:[[-6.6,1.0,4.6],[1.5,1.5,1.3]],l:[[-4.5,.6,1],[0,1.15,-2.6]],f:40,d:7}],["T","Fachkräfte wofür, hat er nicht gesagt.","sad"]],
endTitle:"Alles Käse, Quallenau",endText:"Kapitel 2: Der Nebelwald. Mit Tilda Zunder, Herrn Sanft, Dr. Plombe, Prinz Quappe, den Pilzen und einem Paket.",
epilog:[["Q","Ein Käse! Am Himmel! Ich beanspruche ihn für die Krone!","shock"],["W","Er ist wunderschön. Mir kommen die Tränen. Und ein bisschen Hunger.","sad"],["B","Regelmäßiges Essen von Käse stärkt den Zahnschmelz! Leider hängt er jetzt da oben!","angry"],["X","Ist das die Sonne? Endlich! Wo ist mein Handtuch?","happy"],["T","Er hängt schief, er riecht, und bei Regen tropft er vermutlich.","cam"],["T","Bestes Einstellungsgespräch meines Lebens. Gute Nacht.","happy"]],
scenes:{
wald:{title:"Nebelwald",file:"wald",music:()=>F.lit?"waldfest":"wald",dark:.66,fog:["#24506e",.034],spawn:[-1.4,.9],from:{praxis:[5.0,-1.0]},pond:[-4.6,-.13,1.3,1.5],
 lamps:[[1.9,2.3,-4.3],[4.4,1.6,-1.7],[-5.8,2.0,-2.6],[2.6,1.0,3.2]],
 cam:{p:[1.4,4.0,11.8],t:[1.4,1.45,-2.2],fov:38,track:[-3.0,3.0]},walk:[-2.7,9.0,-2.0,3.6],
 blocks:[[0,-2.8,1.1],[1.15,-2.3,.4],[5.6,-3.7,2.1],[2.75,2.85,.8],[8,-.9,.45],[3.4,-2,.62],[-4.6,1.3,1.75],[8.9,2.0,.9]],
 actors:[["wolf",[0,.02,-2.62],6,1,()=>!(F.brave&&!F.healed)],["frosch",[-4.55,-.06,1.2],52,1]],
 spots:[
  {id:"wolf",n:"Wolf auf der Bank",p:[0,1.2,-2.5],r:.8,w:[.2,-1.3],v:"Reden",when:()=>!(F.brave&&!F.healed),look:()=>say(["T","Große Augen, große Ohren, große Schachtel Stricknadeln."]),use:talkWolf,
   items:{nachtmuetze:async()=>{ take("nachtmuetze"); F.brave=1; show("muetze",1,"wolf"); sfx("cloth"); save(); await say(["W","Meine Mütze! Sie riecht nach Großmutter! Und nach Frosch.","happy"],["W","Jetzt habe ich Mut. Ich gehe zum Zahnarzt. Wenn ich nicht wiederkomme: Der Schal ist für dich.","shock"]); await g.leave("wolf"); await say(["T","Ich habe gerade einen Wolf zum Zahnarzt geschickt. Mama wäre stolz.","cam"]) },
    paste:()=>say(["W","Dafür ist es zu spät. Der Zahn und ich, wir reden nicht mehr miteinander.","sad"]),kaeselaib:()=>say(["W","Der wäre perfekt. Reib ihn mit irgendwas Leuchtendem ein. Aber nicht mit mir."]),leuchtpilz:()=>say(["W","Er kichert. Ich esse nichts, was kichert. Das ist mein ganzer Kodex.","smug"])}},
  {id:"frosch",n:"Prinz Quappe",p:[-4.5,.35,1.25],r:.65,w:[-2.4,1.4],v:"Reden",look:()=>say(["T","Ein Frosch mit Krone und Umhang. Entweder Adel oder Fasching.","smug"]),use:talkFrosch,
   items:{paste:polieren,nachtmuetze:()=>say(["Q","Behalte die Flagge. Ich habe jetzt Glanz.","smug"])}},
  {id:"schlafmuetze",n:"Schlafmütze am Schilf",p:[-3.2,1.45,.6],r:.42,w:[-2.4,.7],v:"Nehmen",when:()=>!F.gotCap,look:()=>say(["T","Eine Schlafmütze auf einem Schilfrohr. Weht stolz im Nebel."]),use:async()=>{ if(F.polished) return giveCap(); await say(["Q","Hände weg von der Staatsflagge!","angry"],["T","Der meint das ernst.","cam"],["Q","Ein Reich braucht eine Flagge! Meine Krone glänzt ja schon nicht mehr.","sad"]) },items:{paste:polieren}},
  {id:"pilze",n:"Graue Pilze",p:[2.6,.55,2.9],r:.7,w:[1.6,2.2],v:"Reden",look:()=>F.lit?say(["T","Sie leuchten. Und sie kichern. Ich werde nie wieder in Ruhe in den Wald gehen."]):say(["T","Vier Pilze mit der Ausstrahlung eines Wartezimmers.","roll"]),use:async()=>{ if(!F.lit) return talkPilze(); if(has("leuchtpilz")||has("gluehkaese")||has("kaesemond")) return talkPilze(); sfx("take");give("leuchtpilz"); await say(["P","Nimm Horst mit! Horst ist der Lustigste!","happy"],["T","Komm, Horst.","sad"]) },
   items:{paste:()=>say(["P","Wir haben keine Zähne! Hihi! Nein, das war nicht lustig.","sad"])}},
  {id:"birke",n:"Biegsame Birke",p:[8.4,1.9,-.6],r:.9,w:[7.2,.2],v:"Biegen",look:()=>say(["T","Eine Birke. Jung, biegsam und für jeden Unsinn zu haben. So war ich auch mal.","sad"]),use:async()=>{ g.boing(); await say(["T","Federt hervorragend. Wenn man etwas sehr weit werfen wollte. Nur so als Gedanke.","cam"]) },
   items:{kaesemond:async()=>{ take("kaesemond"); await g.finale2() },kaeselaib:()=>say(["T","Noch nicht. Ein dunkler Käse am Himmel ist nur schlechtes Wetter.","roll"]),gluehkaese:()=>say(["T","Ohne Faden fliegt er einfach weiter. Dann hat jemand anderes meinen Käse.","roll"]),garn:()=>say(["T","Ich fessle keine Bäume. Nicht beim ersten Treffen.","smug"])}},
  {id:"paket",n:"Paket",p:[3.4,.45,-1.9],r:.55,w:[2.35,-1.25],v:"Klopfen",look:()=>say(["T","»Mallorca, eilig«. Und irgendwer hat es in einem Wald abgestellt.","roll"]),use:async()=>{ const n=F.pk=(F.pk||0)+1; sfx("step0"); await g.wait(.25); sfx("step0");
    if(n%4==1) return say(["X","Oh, es riecht nach Pinien! Sind wir da?"],["T","Sie schon wieder?","shock"],["X","Ist das der Transfer zum Hotel?"]);
    if(n%4==2) return say(["X","Ich höre ein Rauschen. Das Meer!"],["T","Das ist ein weinender Wolf.","cam"],["X","Animationsprogramm! Wunderbar!"]);
    if(n%4==3) return say(["X","Könnten Sie mir den Rücken eincremen?"],["T","Sie sind in einer Kiste.","roll"],["X","Eben. Ich komme nicht dran."]);
    return say(["X","Fünf Sterne! Sehr ruhige Lage! Bisschen dunkel."]) },items:{kaeselaib:()=>say(["X","Ist das das Frühstück?"]),paste:()=>say(["X","Sonnencreme! Endlich! Einfach durchs Loch bitte!"],["T","Ich tue das jetzt nicht.","cam"])}},
  {id:"schild",n:"Wegweiser",p:[-2.4,1.55,-2.85],r:.55,w:[-1.9,-1.4],v:"Lesen",look:()=>say(["T","Links geht es nach Quallenau. rechts nach »Verlaufen«. Sie sind hier sehr ehrlich."]),use:()=>say(["T","Zurück? Zu wem? Da ist es dunkel, und Knips will Formulare.","roll"])},
  {id:"toPraxis",n:"In die Zahnarztpraxis",p:[5.6,1.2,-2.4],r:1.0,w:[5.2,-1.2],exit:"praxis"}]},
praxis:{title:"Praxis Dr. Plombe",file:"praxis",music:"praxis",indoor:1,spawn:[-3,.8],from:{wald:[-3.2,.7]},lamps:[[1.0,2.2,-.3],[-1.8,2.75,.4],[0,2.4,-2.4]],
 cam:{p:[.1,2.7,6.6],t:[.1,1.5,-2],fov:41,track:[-.7,.7]},walk:[-3.8,3.7,-.3,2.2],blocks:[[.9,-.9,.95],[3.1,-1.7,.8]],
 actors:[["biber",[-.55,0,-.95],16,1],["wolf",[1.02,.30,-.92],-20,.92,()=>F.brave&&!F.healed]],
 spots:[
  {id:"biber",n:"Dr. Plombe",p:[-.55,1.2,-.8],r:.62,w:[-1.1,.4],v:"Reden",look:()=>say(["T","Ein Biber mit Stirnspiegel und Bohrer. Ich presse unwillkürlich die Lippen zusammen.","shock"]),use:async()=>{ if(F.brave&&!F.healed) return operate(); await talkBiber() },
   items:{nachtmuetze:()=>say(["B","Schlafen? Ich? Karies schläft auch nicht!","angry"]),leuchtpilz:()=>say(["B","Leuchtende Pilze im Mund? Das behandle ich nicht, das veröffentliche ich.","smug"])}},
  {id:"patient",n:"Herr Sanft",p:[1.05,1.6,-.8],r:.6,w:[1.4,.5],v:"Reden",when:()=>F.brave&&!F.healed,look:()=>say(["T","Er zittert so sehr, dass der Stuhl mitklappert."]),use:()=>operate()},
  {id:"kaese",n:"Riesiger Käse",p:[3.1,1.15,-1.6],r:.6,w:[2.5,-.1],v:"Nehmen",when:()=>!F.gotKäse,look:()=>say(["T","Ein Käse, so groß wie ein kleiner Mond. Moment.","shock"]),use:async()=>F.healed?takeCheese():(F.käse=1,say(["B","Finger weg! Erst ein Patient, dann der Käse!","angry"]))},
  {id:"stuhl",n:"Behandlungsstuhl",p:[.9,1.0,-1.0],r:.6,w:[1.2,.4],v:"Hinsetzen",when:()=>!(F.brave&&!F.healed),look:()=>say(["T","Ein Zahnarztstuhl. Die Armlehnen haben Fingernagelspuren."]),use:()=>say(["T","Ich setze mich da nicht hin. Ich habe seit drei Wochen nicht gelegen, ich stehe nie wieder auf.","sad"])},
  {id:"gebiss",n:"Regal mit Gebissen",p:[-2.4,2.4,-3],r:.75,w:[-2.2,.1],v:"Stöbern",look:()=>say(["T","Vier Gebisse. Eins davon hat mir gerade zugezwinkert.","shock"]),use:async()=>{ sfx("munch"); await g.wait(1.2); await say(["T","Es hat mich gebissen! Das Regal hat mich gebissen!","shock"],["B","Das ist Gerda. Sie ist noch in der Eingewöhnung.","smug"]) }},
  {id:"plakat",n:"Plakat",p:[2.35,2.45,-3.2],r:.6,w:[2.1,-.1],v:"Lesen",look:()=>say(["T","»Zucker ist auch nur Teufelssand.« Darunter ein lächelnder Zahn. Er wirkt nicht glücklich."]),use:()=>say(["T","Ich habe es gelesen. Jetzt will ich Kuchen.","cam"])},
  {id:"bohrer",n:"Bohrer",p:[-.75,1.7,-2.2],r:.42,w:[-1.5,.1],v:"Anschalten",look:()=>say(["T","Ein Bohrer mit Fußpedal. Handwerk von früher, Schmerzen von heute."]),use:async()=>{ sfx("pump"); await g.wait(1); await say(["B","Nicht spielen! Der ist noch vom letzten Mal warm!","angry"],["T","Das ist der schlimmste Satz, den ich je gehört habe.","cam"]) }},
  {id:"toWald",n:"Zurück in den Wald",p:[-3.95,1.1,.6],r:.75,w:[-3.4,.7],exit:"wald"}]}
}};
async function operate(){
 await say(["W","Ich habe es mir anders überlegt! Ich habe gar keine Zähne! Das sind Attrappen!","shock"],["B","Entspannen Sie sich. Es tut nur weh, wenn ich es mache.","smug"],["T","Soll ich deine Pfote halten?"],["W","Ja bitte.","sad"]);
 await g.dark(1); sfx("pump"); await g.wait(1.6); sfx("crash"); await g.wait(1.3); sfx("bonk"); await g.wait(.7);
 F.healed=1; show("verband",0,"wolf"); await g.dark(0); sfx("good"); save();
 await say(["B","Geschafft! Ein Prachtexemplar! Und der Zahn war auch dabei!","happy"],["W","Es ist weg! Es tut nicht mehr weh! Ich könnte die ganze Welt umarmen!","happy"],["T","Er hat meine Hand gebrochen. Zweimal.","cam"],["B","Der Käse gehört dir. Ich bin ein Biber, ein Wort.","smug"]); await g.leave("wolf") }
}
