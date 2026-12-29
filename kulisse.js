// Kulissen, die auch reagieren: Kapitel:Schauplatz -> [id, Name, Punkt, Radius, Laufziel, Verb, Ansehen, Anfassen]. Kein Raetsel haengt daran, "Umschauen" zeigt sie nicht an.
export const KULISSE={
"1:harbor":[
 ["tafel","Kreidetafel",[3.3,.55,3.75],.5,[2.5,3.3],"Lesen",[["T","»Heute: Ebbe. Morgen: auch.« Endlich mal eine ehrliche Speisekarte."]],[["T","Ich schreibe »Übermorgen: Mond« dazu. Man muss Ziele haben.","smug"]]],
 ["bootshaus","Bootshaus",[12.4,1.7,-2.2],.95,[10.0,.6],"Öffnen",[["T","»Boote. Ehemals.« Jetzt wohnen da Bretter mit Erinnerungen.","sad"]],[["T","Abgeschlossen. Innen hustet ein Ruderboot."]]],
 ["reusen","Hummerkörbe",[10.95,.45,.3],.5,[10.0,.7],"Nehmen",[["T","Hummerkörbe. Ohne Meer sind das nur sehr strenge Handtaschen.","roll"]],[["K","Finger weg! Da wohnt mein Vetter drin!","angry"],["T","Er heißt Hummer?"],["K","Er heißt Rüdiger!","sad"]]]],
"1:office":[
 ["fahrrad","Fahrrad an der Wand",[4.0,2.2,.05],.62,[3.3,.9],"Nehmen",[["T","Ein verlorenes Fahrrad. Wie verliert man ein Fahrrad? Man sitzt doch drauf!"]],[["F","Der Besitzer kam zu Fuß und hat es nicht erkannt.","sad"],["T","Das ist die traurigste Geschichte mit zwei Rädern.","sad"]]],
 ["maentel","Vergessene Mäntel",[3.95,2.2,1.65],.55,[3.3,1.6],"Nehmen",[["T","Drei Mäntel. Einer davon hat gerade eingeatmet.","shock"]],[["T","In der Tasche ist ein Zettel. »Bin gleich zurück.« Von 1987.","cam"]]],
 ["standuhr","Standuhr",[-3.9,1.7,-.8],.5,[-3.3,.0],"Aufziehen",[["T","Vier Uhr. Immer. Zweimal am Tag ist sie die klügste im Raum.","smug"]],[["F","Die hat jemand verloren, weil er keine Zeit hatte."],["T","Sagen Sie das den ganzen Tag?","roll"],["F","Nur wenn jemand fragt. Also seit neun Jahren nicht.","happy"]]]],
"1:tower":[
 ["dorf","Lichter von Quallenau",[-45,-16.5,-63],1.6,[-3.0,2.2],"Winken",[["T","Von hier oben sieht Quallenau fast bewohnbar aus."]],[["T","Ich habe gewinkt. Drei Lichter sind ausgegangen. Man kennt mich.","roll"]]]],
"2:wald":[
 ["stumpf","Baumstumpf",[-7.7,.4,3.7],.6,[-2.6,3.4],"Zählen",[["T","Hundertzwölf Ringe. Und ein Abdruck von sehr geraden Zähnen."]],[["T","Der Rest vom Baum ist jetzt eine Zahnarztpraxis. So macht man Karriere.","smug"]]],
 ["wegpilze","Kleine Leuchtpilze",[1.05,.25,2.38],.34,[.9,1.6],"Streicheln",[["T","Die leuchten von allein. Streber.","roll"]],[["T","Sie kichern nicht. Sie räuspern sich. Das sind die Lehrer unter den Pilzen.","cam"]]]],
"2:praxis":[
 ["ofen","Alter Backofen",[3.55,1.9,-2.3],.5,[2.4,-.15],"Fragen",[["T","Ein Backofen. Zugenagelt. Auf dem Schild steht: »Fragen Sie nicht.«"]],[["T","Ich frage trotzdem.","smug"],["B","Die Vorbesitzerin ist ausgezogen. Überstürzt. Zwei Kinder haben beim Umzug geholfen.","happy"],["T","Ich hätte nicht fragen sollen.","cam"]],[2.75,2.45,-.15]],
 ["gerda","Porträt von Gerda",[-4.0,2.7,1.75],.5,[-3.3,1.6],"Grüßen",[["T","Ein gerahmtes Gebiss. »Gerda, vier.« Vier Jahre oder vier Stück?","shock"]],[["B","Da war sie noch klein! Nur Milchzähne!","happy"],["T","Ich möchte bitte aufhören zu fragen.","cam"]]],
 ["buerste","Riesenzahnbürste",[4.0,2.05,.75],.6,[3.3,1.0],"Nehmen",[["T","»Vorführmodell für Riesen.« Einen Termin haben die trotzdem nie bekommen."]],[["B","Die ist nur zum Ansehen! Der letzte Riese wollte sie behalten!","angry"],["T","Und dann?"],["B","Dann hatte ich ein Dachfenster.","sad"]]],
 ["tafel","Lehrtafel",[4.0,2.4,-1.65],.62,[2.9,.2],"Lesen",[["T","»Gebisskunde.« Einer ist golden. Den hat er sicher auch gegessen."]],[["T","Ich habe mitgezählt. Mir fehlen zwei. Der Tafel aber auch.","smug"]]]],
"3:strand":[
 ["bretter","Surfbretter",[-6.75,1.1,-1.6],.65,[-5.2,.3],"Nehmen",[["T","Zwei Surfbretter. Sie stehen im Sand und tun so, als kämen gleich Wellen."]],[["T","Ich surfe nicht. Ich gehe schon an Land regelmäßig unter.","roll"]]],
 ["ball","Wasserball",[1.75,.33,3.75],.36,[1.9,2.8],"Schießen",[["T","Ein Ball. Rund, bunt, sagt nichts. Der wäre ein guter Mond gewesen."]],[["M","Lassen Sie den Ball liegen! Wir haben uns gerade kennengelernt!","angry"],["T","Er hat Ihnen nicht geantwortet."],["M","Er ist schüchtern!","sad"]]]],
"3:lobby":[
 ["schwertfisch","Schwertfisch",[3.95,2.6,1.7],.55,[2.6,1.8],"Anfassen",[["T","Ein ausgestopfter Schwertfisch. Sein Blick sagt: Halbpension."]],[["G","Nicht anfassen! Das ist der frühere Direktor!","shock"],["T","Ausgestopft?","shock"],["G","Er wollte unbedingt bleiben!","smug"]]],
 ["foto","Mitarbeiterin des Jahrzehnts",[-4.0,2.6,1.7],.55,[-3.3,1.7],"Gratulieren",[["T","»Mitarbeiterin des Jahrzehnts.« Es gibt nur eine Mitarbeiterin."]],[["G","Es war sehr knapp!","smug"],["T","Gegen wen?"],["G","Gegen das andere Bein!","angry"]]],
 ["uhren","Drei Uhren",[-4.0,2.45,-1.6],.5,[-3.2,.1],"Stellen",[["T","»Zeit, gefühlt.« Alle drei zeigen etwas anderes. Alle drei haben recht."]],[["T","Ich habe eine vorgestellt. Jetzt ist das Frühstück schon wieder vorbei.","cam"]]],
 ["koffer","Kofferturm",[-3.72,.6,-2.45],.42,[-3.2,-.3],"Öffnen",[["T","Drei Koffer. Auf allen steht »Eilt«. Auf dem obersten wächst Moos."]],[["G","Die Gäste sind noch auf dem Weg zum Zimmer.","smug"],["T","Seit wann?"],["G","Der Aufzug ist kaputt.","roll"]]]],
"4:amt":[
 ["kartei","Karteiwand",[5.35,2.3,-1.3],.95,[4.4,.6],"Öffnen",[["T","Schubladen bis unter die Decke. Das Fach »Offen« ist zu. Das Fach »Nicht öffnen« ist offen."]],[["T","Unter meinem Namen liegt schon etwas. »Fragt zu viel.« Woher wissen die das?","shock"]]],
 ["ahnen","Ahnengalerie",[-5.4,2.5,-1.75],.7,[-4.4,.0],"Lesen",[["T","Vier ehemalige Amtsräte. »In Erinnerung. Vorgang läuft.«"]],[["S","Mein Großvater. Er hat … den Neumond … erfunden.","sad"],["T","Aus Versehen?"],["S","Er hat … das Licht … vergessen.","roll"]]],
 ["neun","Plakat mit Formular neun",[5.4,2.75,1.35],.6,[4.4,1.6],"Lächeln",[["T","»Lächeln ist Formular neun.« Dann habe ich heute schon dreimal schwarz gelächelt.","smug"]],[["T","Ich habe gelächelt. Irgendwo ist ein Aktenordner umgefallen.","cam"]]]],
"4:himmel":[
 ["ersatz","Ersatzmonde",[-5.75,1.45,.35],.6,[-4.6,1.0],"Nehmen",[["T","Vier Ersatzmonde an Haken. Vollmond, Halbmond, Restposten."]],[["M","Fassen Sie die nicht an! Der Dünne ist mein Urlaubsfoto!","shock"],["T","Sie waren mal dünn?"],["M","Einmal im Monat!","angry"]]],
 ["abendrot","Kiste Abendrot",[3.6,.3,-2.0],.36,[3.9,-.3],"Öffnen",[["T","Eine Kiste Abendrot. Und dahinten steht das Morgenrot. Das ist dieselbe Farbe!"]],[["T","Ich habe hineingeguckt. Jetzt habe ich Sonnenbrand am Auge.","shock"]],[4.55,1.15,.35]]]};
