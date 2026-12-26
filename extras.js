// Extras: Orden für Unfug, Quatsch-Kombinationen, Gedächtnis der Figuren, Stups-Reaktionen
export const ORDEN=[
 ["moewe","Möwenfrisur","Eine Möwe dauerhaft auf dem Kopf getragen"],["amt","Amtlich","Im Gesicht gestempelt worden"],["mode","Das ist Mode","Durch ein sehr schmutziges Fernrohr geschaut"],["reise","Reiseleitung","Dem Paket im Hafen vier Mal zugehört"],["wald","Fünf Sterne, ruhige Lage","Dem Paket auch im Wald beigestanden"],["licht","Schlechter Mensch","Einer Motte das Licht ausgemacht"],["klingel","Klingelstreich","Die ganze Nachbarschaft durchgeklingelt"],["takt","Taktgefühl eines Ambosses","In Quallenau alle vier beleidigt"],["wild","Auch im Wald kein Benehmen","Wolf, Biber und Frosch beleidigt"],["kram","Stöbertante","Das ganze Regal durchwühlt"],["pilz","Champignon","Pilze mit Witzen zum Leuchten gebracht"],["unfug","Forschung und Unfug","Zehn sinnlose Kombinationen probiert"],["stups","Finger weg","Tilda fünf Mal angestupst"],["warten","Rumgestanden","Tilda so lange warten lassen, bis sie sich beschwert"],["duell","Dichter dran","Das Reklamationsduell ohne einen Patzer gewonnen"],["nuss","Harte Nuss","Mit dem Kopf eine Kokosnuss geerntet"],["bell","Bitte nur einmal drücken","Sechs Mal geklingelt"],["insel","Beleidigend erholt","Mond, Krake und Flamingo beleidigt"],["post","Dienstweg","Zehn Dinge durch die Rohrpost gejagt"],["gisela","Vogelfrei","Gisela auf zwölf verschiedene Dinge angesetzt"],["rede","Selbstgespräche","Mit fünfzehn Dingen gesprochen, die nicht sprechen sollten"],["zwei","Zweiter Blick","Zehn Dinge noch einmal begafft"],["zieh","Vier Milliarden und achtzehn","Viermal eine Wartenummer gezogen"],["himmelfrage","Himmel mit Fragezeichen","Dem Paket auch im Amt zugehört"],["hoch","Nach oben getreten","Schnecke, Pluto und Mond beleidigt"],["starr","Schaulustig","Die Anzeigetafel in Verlegenheit gebracht"],["ende4","Genehmigt","Kapitel 4 geschafft"],["ende3","Rückenwind","Kapitel 3 geschafft"],["ende1","Gute Nacht, Quallenau","Kapitel 1 geschafft"],["ende2","Alles Käse","Kapitel 2 geschafft"]];
// Bedingungen: F = Merker des Spielstands, c = Kapitel, z = dauerhafte Zähler
export const CHECK={moewe:(F,c)=>c==1&&F.gull,amt:(F,c)=>c==1&&F.stampface,mode:F=>F.eye,reise:F=>F.crate>=4,wald:F=>F.pk>=4,licht:(F,c)=>c==1&&F.dark,klingel:F=>F.ring>=4,takt:F=>F.rude&&F.rudeK&&F.rudeD&&F.rudeF,wild:F=>F.rudeW&&F.rudeB&&F.rudeQ,kram:F=>F.shelf>=4,pilz:F=>F.lit,unfug:(F,c,z)=>z.unfug>=10,stups:(F,c,z)=>z.stups>=5,warten:(F,c,z)=>z.warten>0,duell:F=>F.duelpur,nuss:F=>F.nuss,bell:F=>F.bell>=6,insel:F=>F.rudeM&&F.rudeO&&F.rudeG,post:(F,c,z)=>z.post>=10,gisela:(F,c,z)=>Object.keys(z.gz||{}).length>=12,rede:(F,c,z)=>Object.keys(z.rz||{}).length>=15,zwei:(F,c,z)=>Object.keys(z.lz||{}).length>=10,zieh:F=>F.zieh>=4,himmelfrage:F=>F.pk4>=4,hoch:F=>F.rudeS&&F.rudeL&&F.rudeM4,starr:F=>F.starr>=2,ende4:(F,c,z)=>z.ende4,ende3:(F,c,z)=>z.ende3,ende1:(F,c,z)=>z.ende1,ende2:(F,c,z)=>z.ende2};
const C=(a,b)=>[a,b].sort().join('+');
export const COMBOS={
 [C("sock","bucket")]:[["T","Einweichen. Seit drei Jahren überfällig. Der Eimer hat Nein gesagt.","shock"]],
 [C("sock","bucketfull")]:[["T","Wenn ich die Socke da reinlege, haben wir Suppe. Und danach keine Freunde mehr.","shock"]],
 [C("sock","form")]:[["T","Grund des Antrags: siehe Anlage. Anlage: Socke. Das würde sogar durchgehen.","smug"]],
 [C("sock","ink")]:[["T","Eine tintenblaue Socke. Dann erkennt man wenigstens die Füße im Dunkeln."]],
 [C("sock","needle")]:[["T","Ich stopfe keine fremden Socken. Ich habe Prinzipien. Zwei. Das ist die eine.","roll"]],
 [C("sock","box")]:[["T","Die Spieluhr dämpfen? Dann klingt das Schlaflied nach Fuß.","shock"]],
 [C("sock","sail")]:[["T","Eine Socke mit Segel. Das schnellste Boot im Schlamm.","happy"]],
 [C("crank","bucket")]:[["T","Ein Eimer zum Kurbeln. Ich habe gerade die Waschmaschine erfunden und verstehe sie nicht.","smug"]],
 [C("crank","form")]:[["T","Ein Formular mit Kurbel. Bitte sag das niemals Knips.","shock"]],
 [C("crank","sail")]:[["T","Segel plus Kurbel ist gleich Markise. Wir sind hier nicht am Zollhäuschen.","roll"]],
 [C("bucket","sail")]:[["T","Ein Eimer unter Segeln. In dieser Stadt wäre ich damit Admiral.","happy"]],
 [C("bucketfull","form")]:[["T","Ein aufgeweichter Antrag. Der erste, der hier flüssig bearbeitet wird.","smug"]],
 [C("ink","form")]:[["T","Ich könnte den Stempel selbst malen. Aber Urkundenfälschung ist wieder ein eigenes Formular.","cam"]],
 [C("ink","blanket")]:[["T","Die Decke färben? Der Mond will es warm, nicht modisch."]],
 [C("needle","form")]:[["T","Genähte Anträge halten länger. Sagt nur keiner.","smug"]],
 [C("blanket","box")]:[["T","Decke, Schlaflied. Wenn mir jetzt noch jemand Tee bringt, ist die Geschichte hier zu Ende.","sad"]],
 [C("nachtmuetze","kaeselaib")]:[["T","Käse mit Mütze. Er sieht aus wie mein Onkel.","shock"]],
 [C("nachtmuetze","leuchtpilz")]:[["T","Horst mit Mütze. Jetzt kichert er gedämpft."]],
 [C("nachtmuetze","garn")]:[["T","Nein. Am Ende habe ich eine Mütze mit Schal und muss einen Wolf adoptieren.","cam"]],
 [C("paste","leuchtpilz")]:[["T","Leuchtende Zahnpasta. Dann finde ich nachts endlich meinen Mund.","happy"]],
 [C("garn","leuchtpilz")]:[["T","Horst an der Leine. Er findet das lustig. Er findet alles lustig.","roll"]],
 [C("paste","garn")]:[["T","Zahnseide. Ich habe gerade Zahnseide gemacht. Sag dem Biber nichts.","shock"]],
 [C("paste","gluehkaese")]:[["T","Er ist schon strahlend. Mehr Strahlen wäre eitel.","smug"]]};
// Wer beleidigt wurde, kommt beim nächsten Besuch darauf zurück: Merker, Zeilen
export const MEM={
 schleich:["rudeS",[["S","Ich habe über Ihren Witz … nachgedacht.","angry"],["T","Den mit dem Haus?"],["S","Jetzt … habe ich ihn … verstanden. Ha.","smug"]]],
 pluto:["rudeL",[["L","Ich habe nachgemessen! Ich bin größer als Eris! Um fünfzig Kilometer!","happy"],["T","Wie hast du das gemessen?"],["L","Mit Zuversicht!","smug"]]],
 tako:["rudeO",[["O","Arm sechs und Arm sieben haben sich ausgesprochen. Deinetwegen!","happy"],["T","Und? Geht es jetzt schneller?"],["O","Nein. Jetzt halten sie Händchen.","sad"]]],
 stelz:["rudeG",[["G","Ich habe nachgesehen. Es sind wirklich die Krabben.","sad"],["T","Ich sage es keinem."],["G","Sagen Sie es dem Zollkrebs nicht!","shock"]]],
 knips:["rudeK",[["K","Ach, Sie. Die mit der Ausbildungsfrage.","angry"],["T","Ich stehe dazu."],["K","Ich habe einen Vermerk gemacht. In Rot. Mit zwei Ausrufezeichen!","smug"]]],
 tusche:["rudeD",[["D","Da ist ja meine Kritikerin! Ich habe deinetwegen zwei Lieder umgeschrieben.","angry"],["T","Sind sie jetzt besser?"],["D","Lauter!","smug"]]],
 falter:["rudeF",[["F","Ich habe über das mit dem Geld nachgedacht. Nachts. Unter der Lampe.","sad"],["T","Jetzt tut es mir fast leid. Fast.","cam"]]],
 moon:["rude",[["M","Sie haben mich einen Stein genannt.","sad"],["T","Einen sehr schönen."],["M","Das steht jetzt in meinem Tagebuch. Ich nenne es Nachtbuch.","smug"]]],
 wolf:["rudeW",[["W","Großmutter lässt grüßen. Sie hat schon wieder beim Bingo gewonnen."],["T","Moment. Sie lebt?","shock"],["W","Ja! Das sage ich doch die ganze Zeit!","angry"]]],
 biber:["rudeB",[["B","Ich habe es versucht. Der Brief in der Nachbarstadt ist jetzt offen.","happy"],["T","Das war ein Witz!","shock"],["B","Es war eine Rechnung. Gern geschehen.","smug"]]],
 frosch:["rudeQ",[["Q","Huldige mir noch einmal! Das von vorhin war sehr gut!","happy"],["T","Oh großer Grüner."],["Q","Und weiter? Das war alles? Früher haben sich die Leute noch Mühe gegeben!","angry"]]]};
export const POKE=[[["T","He. Das kitzelt.","shock"]],[["T","Fass die Kulisse an, nicht mich.","angry"]],[["T","Noch einmal, und ich gehe in ein anderes Spiel.","roll"]],[["T","Ich sage es der Möwe. Die kennt Leute.","smug"]],[["T","Fünf Mal. Du hast fünf Mal auf eine erschöpfte Frau gedrückt. Bist du jetzt stolz?","cam"]],[["T","Autsch! Das war mein Gewissen. Glaube ich.","shock"]]];
// Knips als Spielfigur
export const POKEK=[[["K","Unterlassen Sie das! Ich bin im Dienst!","angry"]],[["K","Das war mein Panzer. Der ist Staatseigentum.","smug"]],[["K","Noch einmal, und ich stelle Ihnen eine Quittung aus.","angry"]],[["K","Nun gut. Einmal noch. Aber mittig.","cam"]]];
export const QUIPSK={talk:[["K","Es verweigert die Aussage. Verdächtig.","angry"],["K","Ich verhöre keine Gegenstände mehr. Seit dem Vorfall mit der Laterne.","sad"]],take:[["K","Beschlagnahmen? Dafür fehlt mir ein Regal.","roll"],["K","Das ist zu schwer, zu nass oder zu rechtmäßig.","sad"]],use:[["K","Mit diesen Scheren? Hinterher sind es zwei.","smug"],["K","Ohne Dienstanweisung fasse ich nichts an.","angry"]]};
export const IDLEK=[["K","Ich warte. Das kann ich. Ich bin Beamter.","smug"],["K","Der Käse tropft. Ich zähle mit. Vierzehn.","roll"],["K","Falls Sie etwas zu verzollen haben: Ich hätte Zeit.","sad"],["K","Früher war hier Meer. Da hatte ich wenigstens Aussicht auf Beförderung.","cam"],["K","Im Notizbuch steht ein Tipp. Ich habe ihn abgestempelt.","smug"]];
