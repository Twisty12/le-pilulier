// Ajouts aux chapitres 1 à 3 : enquête, téléphone, écoutes, rapports, coquetiers, silences, preuves à montrer.
// Chargé après histoire1/2/3.js et avant jeu.js.
// Champs de choix en plus : lib (gratuit, la scène continue), mu (silence), ded (déduction nécessaire), sv (souvenir), so (soupçon de Sylvie), sa (état de Didier).
{
const I=k=>s=>s.ind.includes(k),D=k=>s=>s.ded.includes(k),et=(...l)=>s=>l.every(f=>f(s));
// place une scène juste avant une autre : tout ce qui menait à « avant » passe par elle, et l'arbre se décale
const insere=(ST,avant,id,sc,de)=>{const c=ST[avant].c;for(const k in ST)if(ST[k].c>=c)ST[k].c++;for(const k in ST){if(de&&!de.includes(k))continue;const x=ST[k];if(x.to==avant)x.to=id;x.ch.forEach(o=>{if(o.to==avant)o.to=id})}
 const l={};for(const k in ST){if(k==avant)l[id]=sc;l[k]=ST[k];delete ST[k]}Object.assign(ST,l);sc.c=c;sc.r??=1;sc.ch.forEach(o=>o.to??=avant)};
const ajoute=(ST,id,...l)=>ST[id].ch.push(...l);
const muet=(sc,i)=>{sc.ch[i].mu=1};

/* ================= indices en plus ================= */
Object.assign(INDICES,{
 dettes:["Tout sera réglé lundi","Au téléphone, près des poubelles, Sylvie a promis à quelqu'un qu'elle paierait lundi, « après un rendez-vous »."],
 fixe:["La prise du téléphone","Le téléphone de l'entrée est débranché. Il y a de la poussière partout, sauf sur la prise."],
 copie:["La photocopie de Fabienne","Une copie de l'ordonnance, dans son tiroir. La ligne du petit comprimé blanc est soulignée deux fois."]
});
Object.assign(INDICES2,{
 revise:["Il révise","La nuit, quand il se croit seul, Didier s'entraîne à répondre aux questions des médecins. Et il répond juste."],
 couverts:["Quatre, six, trois, zéro","Une feuille froissée dans le bureau : le nombre de repas servis au Relais, soir après soir. Mercredi, il y en a eu zéro."]
});
Object.assign(INDICES3,{
 saitRdv:["La lettre ouverte","La banque a confirmé par courrier le rendez-vous de lundi, 14 h. Quelqu'un a ouvert l'enveloppe et l'a glissée sous une pile de journaux."],
 dixHeures:["Dix heures, exprès","C'est Sylvie qui a choisi l'heure du médecin. Elle l'a dit à Titouan : « J'ai demandé dix heures. »"]
});

/* ================= le tableau : relier deux indices ================= */
// de : listes d'indices qui vont ensemble (un dans chaque liste)
self.DEDUC={
 lunettes:{de:[["mots"],["fabienne"]],n:"Partie sans ses lunettes",t:"Malade ou pas, on emporte ses lunettes. Fabienne ne savait pas qu'elle ne reviendrait pas.",ou:"À dire à Karine, au téléphone."},
 memeJour:{de:[["lundi"],["banque","pasquier"]],n:"Deux rendez-vous le même jour",t:"Lundi, un médecin à 10 h et la banque à 14 h. Si le premier se passe mal, le second ne sert plus à rien.",ou:"À dire à Didier, quand vous serez seuls."},
 blanc44:{de:[["marque"],["heure"]],n:"Quarante-quatre minutes après le petit blanc",t:"Il avale un comprimé qui porte une lune, et moins d'une heure plus tard sa langue ne suit plus. Ça ne prouve rien. Ça commence à y ressembler.",ou:"À dire à Didier, s'il te demande ton avis."},
 pageBl:{de:[["page"],["mots","poubelle","copie"]],n:"Une page sur le petit blanc",t:"La page du jeudi a été arrachée, et il reste « le bl ». Fabienne avait une question sur le petit comprimé blanc. Elle l'a sans doute écrite.",ou:"À dire à Didier, cette nuit."},
 argentLundi:{de:[["dettes"],["lundi","banque","pasquier","couverts"]],n:"Elle attend lundi, elle aussi",t:"Sylvie a promis de payer quelqu'un lundi. Son restaurant ne suffira pas. Elle attend de l'argent d'ailleurs.",ou:"À demander à Didier, autour d'une tartine."},
 pasLeRose:{de:[["roses","debut"],["marque","heure","avant","avaleblanc"]],n:"Le rose n'endort personne",t:"Arrêter un comprimé pour la tension peut faire du mal, mais ça n'endort pas. C'est ce qu'il avale qui l'endort, pas ce qu'il cache.",ou:"À dire quand il faudra décider quoi écrire."},
 pasStage:{de:[["stage"],["ecole"]],n:"Il n'y a pas de stage",t:"Un stage qui n'existe plus, un professeur sans nom et trop de vêtements dans le sac. Océane n'est plus en école d'infirmière.",ou:"À dire à Océane, sous l'auvent."},
 coupe:{de:[["portable"],["fixe"]],n:"Il ne peut plus appeler personne",t:"Le portable chez un réparateur fermé, le fixe débranché. Quelqu'un a coupé Didier du monde, un fil après l'autre.",ou:"À dire à Didier, quand il est clair."},
 soirMatin:{de:[["matin"],["avaleblanc","marque","heure","troisLunes"]],n:"Le soir il avale, le matin il se perd",t:"À huit heures, il ne sait plus où il est. À midi, il répond à tout. Ça ne ressemble pas à une maladie. Ça ressemble à quelque chose qui s'en va.",ou:"À dire à Didier, à midi."},
 expres:{de:[["dixHeures"],["matin","lundi"]],n:"Le médecin verra le mauvais Didier",t:"Dix heures, c'est l'heure où il va le plus mal. Celle qui a choisi l'heure le sait très bien.",ou:"À dire à Océane, sous l'auvent."},
 relais:{de:[["releve","brule"],["dettes","couverts","ticket"]],n:"L.R., c'est Le Relais",t:"L'argent de Didier est parti dans le restaurant de sa sœur. Le restaurant est vide quand même.",ou:"À dire à Océane, sous l'auvent."},
 verte:{de:[["voitureVerte"],["phares","cles"]],n:"La voiture verte est celle de Sylvie",t:"Un break vert avec des cageots. Fabienne n'est pas rentrée chez elle toute seule, jeudi. On l'a emmenée.",ou:"À dire à Bilal, qui était dans la rue."},
 lettre:{de:[["saitRdv"],["banque","pasquier"]],n:"Le secret n'en est plus un",t:"Didier croit que personne ne connaît son rendez-vous à la banque. La lettre a été ouverte. Quelqu'un sait.",ou:"À dire à Didier, à midi."}
};

/* ================= souvenirs de Didier ================= */
self.SOUV={
 etang:["La 504 de l'étang","photo","Une 504 beige, de la vase jusqu'aux vitres. 1991. Au dos : « N'a jamais payé. »"],
 coupee:["La photo coupée","photo","Océane, sept ans, une clé à molette dans les bras. Sur son épaule, une main sans bras. Les ciseaux ont tremblé."],
 mans:["Le ticket du Mans","photo","Tribune 12, juin 1983. Il y est allé sept fois. Il a dormi six fois dans la voiture, et il a vu la course une fois."],
 gauche:["Le mot de la main gauche","photo","Une feuille pliée en quatre, écrite de travers : MERCI FABIENE. C'est la première chose que Didier a écrite de la main gauche. Il manque un N."],
 mob:["La mobylette bleue","photo","Elle appartenait au père de Didier. Il l'a prêtée à Sylvie en 1984, et elle l'a rendue sans le rétroviseur."],
 poulailler:["La 4L dans le poulailler","photo","Sylvie avait neuf ans, elle ne voyait pas au-dessus du volant. Didier a dit que c'était lui. Il a eu la fessée, elle a eu une poule."],
 claque:["505, claque au ralenti","cassette","Un moteur qui tape, puis la voix de Didier, plus jeune : « Bielle. Pauvre monsieur Hamel. Je lui dirai lundi. »"],
 bougies:["La cassette rose","cassette","Un moteur qui broute, puis une toute petite voix très sérieuse : « C'est les bougies, papa. » C'était les bougies."],
 bleu:["Le bleu de travail","photo","Dans la poche, une carte de visite jaunie. GARAGE LACAZE, OUVERT DEPUIS 1988. Au dos, un cœur dessiné au stylo, et un prénom : Corinne."],
 enfants:["Deux enfants sur un capot","photo","1973. Didier tient sa petite sœur par la bretelle de sa salopette pour qu'elle ne tombe pas. Elle tire la langue."],
 journal:["Le garagiste qui écoute","photo","Un article découpé dans le journal du coin, en 1996. « Il pose l'oreille sur le capot et il ferme les yeux. » Il a souligné « ferme les yeux »."],
 huile:["Le niveau d'huile","photo","Corinne est venue trois fois en un mois au garage. Pour le niveau d'huile. Il lui a dit : madame, soit vous avez une fuite, soit vous avez une idée."]
};

/* ================= chapitre 1 ================= */
{const ST=STORY;
ST.page.ch.forEach(c=>c.i='page');
ST.tournee.pieces.entree.i='fixe';
ST.tournee.pieces.bureau.si=s=>s.soup<5;
ST.tournee.t.push([s=>s.soup>=5,"Tu essaies la porte du bureau en passant. À six heures, elle était juste tirée. Maintenant, elle est fermée à clé. Sylvie l'a fait avant de partir, et elle ne te l'a pas dit."]);
ST.album.ch[2].sv='etang';ST.album.ch[1].sv='coupee';ST.garage.ch[2].sv='mob';ST.quiz.ch[0].sv='mans';
ST.garage.ch[2].r.splice(1,0,"Didier|C'était celle du père. Je l'ai prêtée à Sylvie, en 84. J'attends toujours le rétroviseur.");
ST.quiz.ch[0].r.push("Il fouille dans son portefeuille et il en sort un vieux ticket tout mou.","Didier|Tiens. Le Mans, 83. Celle que j'ai vue. Regarde et rends-le-moi.");
muet(ST.portail,2);muet(ST.salon,2);muet(ST.diner,4);muet(ST.avale,2);
ajoute(ST,'entree',{l:"Ne rien dire, et la laisser parler",to:"cuisine",mu:1,f:"silenceEntree",r:["Tu ne réponds pas. Elle s'arrête, elle remet ses lunettes droites.","Sylvie|Je parle trop. On me le dit. C'est que d'habitude, ici, personne ne m'écoute.","Elle redresse un cadre qui était déjà droit. Elle a l'air de se demander ce que tu penses d'elle."]});
ajoute(ST,'volets',{l:"Ne rien dire",to:"trou",mu:1,f:"voletsMuet",r:["Tu prends une bouchée de gratin. Tout le monde attend. Tu mâches.","Bilal|Il est bon, hein.","Sylvie|Vous voyez, Didier, même les gens de l'extérieur, ça les met mal à l'aise.","Didier|Moi, je trouve que c'est la réponse la plus intelligente de la soirée."]});
ajoute(ST,'jardin',{l:"Ne rien répondre",to:"escalier",mu:1,i:"retard",f:["passeCache","passeMuet"],m:"Le dossier s'en souviendra.",r:["Tu as l'appareil contre l'oreille. Le vent souffle dans le micro.","Karine|Allô ? Ça coupe. T'es dans un tunnel ou quoi ?","Karine|Bon, je mets non. Si c'est oui, tu me rappelles.","Tu entends le clic de la souris. Tu n'as pas menti. Tu l'as juste laissée se tromper."]});
ajoute(ST,'croire',{l:"Ne rien répondre",to:"manteau",big:1,mu:1,f:"croitMuet",m:"Didier s'en souviendra.",r:["Tu ne trouves pas de phrase. Tu ne détournes pas les yeux non plus.","Didier|D'accord. Tu réfléchis.","Didier|C'est déjà plus que les autres. Demain, tu regardes la boîte. Pas la feuille. La boîte."]});

// déductions qui ouvrent une réplique
ajoute(ST,'jardin',{l:"« Fabienne a laissé ses lunettes ici. »",ded:'lunettes',lib:1,tr:{karine:1},f:"karineLunettes",r:["Karine arrête de mâcher.","Karine|Ses lunettes de lecture ? Celles avec le cordon ? Elle les cherche même quand elle les a sur le nez.","Karine|Elle a dû partir vite. Écoute, je note. Je l'appellerai lundi, quand j'aurai deux minutes.","Tu entends un stylo. Un vrai. Elle ne fait pas semblant.","Karine|Bon. Et ma case ?"]});
ajoute(ST,'nuit',{l:"« Lundi, vous avez deux rendez-vous. »",ded:'memeJour',lib:1,tr:{didier:1},f:"ditDeuxRdv",m:"Didier s'en souviendra.",r:["« Dix heures, le médecin. Quatorze heures, la banque. »","Il te regarde comme si tu venais de lire dans sa poche.","Didier|T'as fouillé dans mes cigarettes.","Didier|Dix heures. Avant la banque. Elle l'a mis AVANT.","Il répète « avant » tout bas. Il s'est complètement réveillé."]},
 {l:"« Fabienne avait écrit quelque chose sur le petit blanc. »",ded:'pageBl',lib:1,tr:{didier:1},f:"ditPageBl",r:["Didier|Elle me l'a lu, à moi. Jeudi matin. J'ai dit « très bien » et je me suis rendormi.","Il se tape le front avec la main gauche.","Didier|Elle me l'a LU. Et je sais plus ce que c'était."]});
ajoute(ST,'croire',{l:"« C'est le petit blanc qui vous endort ? »",ded:'blanc44',lib:1,tr:{didier:1},f:"ditBlanc44",r:["« Vous l'avez pris à 20 h 03. À 20 h 47, vous ne trouviez plus vos mots. »","Il compte sur ses doigts.","Didier|Quarante-quatre minutes. T'as chronométré.","Didier|Personne avait chronométré, avant.","Il s'essuie l'œil avec le poignet. Il dit que c'est la fatigue.","Didier|Alors ? Tu me crois, ou tu fais des statistiques ?"]});

// montrer une preuve
ST.escalier.pr={qui:'titouan',mots:{r:["« J'ai trouvé les lunettes de Fabienne, dans ma chambre. »","Titouan|Elle les perd tout le temps. Elle serait revenue les chercher.","Il réfléchit.","Titouan|Elle habite à dix minutes. Pourquoi elle est pas revenue les chercher ?"],tr:{titouan:1}},marque:{f:'titouLune',r:["« Le petit comprimé blanc du soir, il a une lune au dos. Tu savais ? »","Titouan arrête de respirer. Ça se voit, parce qu'il écoutait celle de Didier.","Titouan|Ça veut rien dire, une lune.","Tu n'avais pas dit que ça voulait dire quelque chose."]},poubelle:{r:["« Il y avait des petits ronds de papier dans la poubelle. »","Titouan|C'est moi qui ai sorti le recyclage, jeudi. Y avait déjà une feuille en morceaux. Maman a dit que c'était un brouillon."],tr:{titouan:-1}}};
ST.nuit.pr={qui:'didier',mots:{tr:{didier:1},r:["Tu lui racontes les lunettes, les chaussons, la grille pas finie.","Didier|Ses chaussons. Elle les a eus à Noël. C'est moi qui les ai choisis, enfin c'est Bilal.","Didier|Elle est pas partie. On l'a partie."]},banque:{tr:{didier:1},r:["« Crédit rural, madame Pasquier. »","Il pose un doigt sur sa bouche, très vite.","Didier|Dans cette maison, les murs sont en papier peint.","Didier|T'as rien vu. Mais je suis content que ce soit toi."]},ticket:{r:["« Votre sœur va à la pharmacie de Vernon ? »","Didier|À quarante bornes ? Pour quoi faire ? Y en a une au bout de la rue, la pharmacienne m'appelle par mon prénom.","Il hausse les épaules. Puis il ne les redescend pas tout de suite."]},heure:{r:["« À 20 h 47, vous ne trouviez plus vos mots. »","Didier|Ah, tu as vu. Tous les soirs. On dirait qu'on me baisse le courant."]}};

/* --- nouvelles scènes --- */
insere(ST,'plateau','ecoute1',{n:"La porte du fond",h:"19 h 52",img:"c1-fume",amb:"pluie",mini:"ecoute",t:[
 "Tu vas chercher le plateau. La porte du fond est restée entrouverte, à cause de la fumée. De l'autre côté, Sylvie téléphone, tout bas.",
 "Tu pourrais continuer ton chemin. Tu pourrais aussi rester une minute, sans bouger."],
 ecoute:{l:["Sylvie|Non. Lundi. Je vous ai dit lundi.","Sylvie|J'ai un rendez-vous dans la journée, et après, tout sera réglé. Tout. Même le camion.","Sylvie|Vous me reprenez la chambre froide, et moi, je leur sers quoi ? Des frites et des excuses ?","Sylvie|Mon frère n'a rien à voir là-dedans. Laissez mon frère tranquille."],
  signe:["Elle tire sur sa cigarette. La pluie couvre tout le reste.","Elle marche. Trois pas vers la rue, trois pas vers la maison.","Le mégot grésille dans une flaque. Tu vois l'ombre de sa main sur la poignée."],i:'dettes',min:2},
 ch:[{l:"Partir avant qu'elle rentre",auto:1,f:"ecoute1Ok",r:["Tu es déjà dans la cuisine quand la porte se referme. Tu ouvres un tiroir, au hasard. Des piles et de la ficelle.","Sylvie|Vous cherchez quelque chose ?","« Une cuillère. »","Sylvie|Celui d'à côté."]},
  {l:"Se faire surprendre derrière la porte",auto:1,so:2,tr:{sylvie:-1},f:"ecoute1Vu",m:"Sylvie s'en souviendra.",sfx:"porte",r:["La porte s'ouvre. Vous êtes nez à nez, avec un courant d'air au milieu.","Sylvie|Vous attendez quelqu'un ?","« J'allais sortir la poubelle. »","Elle regarde tes mains. Elles sont vides.","Sylvie|La poubelle est dans la cuisine."]}]});

insere(ST,'cahier','coq1',{n:"Trois coquetiers",h:"20 h 05",img:"c1-coq",amb:"maison",mini:"coquetiers",jour:1,t:[
 "Dans le placard, à côté du pilulier, il y a trois coquetiers en bois. Chacun a une étiquette, avec l'écriture ronde du cahier.",
 "Sylvie|Ah, ça, c'est une idée de Fabienne. Le matin, il ne sait pas dans quel ordre. Alors on prépare la veille, et il n'a plus qu'à suivre.",
 "Elle hausse les épaules, mais elle ne les a pas jetés.",
 "Trois comprimés dans la case du samedi matin. Une petite fiche, pliée dessous. À toi de les répartir."],
 ch:[{l:"Préparer les coquetiers du samedi",auto:1,f:"coq",r:["Tu poses les trois coquetiers au fond du placard, bien alignés. Personne ne te dira si c'est juste. Tu le verras demain matin."]}]});
ST.lit.t.splice(1,0,[s=>s.f.coqFaux1,"Elle jette un œil aux coquetiers. Elle en déplace un, puis elle le remet.","Sylvie|Vous les avez mélangés, là. Ce n'est rien, c'est le premier soir.","Elle le note quand même, tout en bas de la page, en petit."]);

insere(ST,'escalier','texto1',{n:"Deux barres",h:"21 h 17",img:"jardin",amb:"vent",mini:"sms",t:[
 "Tu allais ranger le téléphone. Il vibre, puis il vibre encore. Tout ce qui attendait depuis dix-huit heures arrive en même temps."],
 sms:[
  {de:"Nadia (relève)",m:["Bonsoir, c'est Nadia, je prends le relais demain de 14 h à 18 h.","Il y a quelque chose à savoir, avec Monsieur Lacaze ?"],rep:[
   {tag:"Répondre",l:"Il est drôle et il a sa tête. Ne l'aidez pas trop vite, il déteste ça.",f:"nadiaDit",s:["Ah, merci ! Personne ne m'avait dit ça comme ça. À demain."]},
   {tag:"Mentir",l:"Rien du tout, tout roule.",f:"nadiaRien",me:1,s:["Parfait. J'aime bien quand ça roule."]},
   {tag:"Ignorer",f:"nadiaMuet"}]},
  {de:"Sylvie Lacaze",m:["C'est Sylvie. Karine m'a donné votre numéro.","Il a tout pris ?"],rep:[
   {tag:"Mentir",l:"Oui, tout.",f:"smsToutPris",so:-1,me:1,s:["Merci. Je dors mieux quand je sais."]},
   {tag:"Répondre",l:"Il a bu trois fois, pour quatre comprimés.",si:I('trois'),f:"smsTrois",so:1,s:["Ah.","Vous comptez les gorgées ?"]},
   {tag:"Répondre",l:"Je lui ai donné, il a bu, je l'ai noté.",si:s=>!s.ind.includes('trois'),f:"smsNote",s:["Très bien. C'est tout ce qu'on vous demande."]},
   {tag:"Ignorer",f:"smsSylvieMuet",so:1,s:["…","Bon. Je suppose que vous dormez."]}]},
  {de:"Karine",m:["Oublie pas ton rapport du soir ! Quatre lignes, tu l'envoies avant de rentrer, dedans ça passera pas.","(et mange quelque chose)"],rep:[]}],
 ch:[{l:"Écrire le rapport tout de suite",auto:1}]});
insere(ST,'escalier','rapport1',{n:"Quatre lignes pour l'agence",h:"21 h 20",img:"jardin",amb:"vent",mini:"rapport",num:0,t:[
 "Tu écris debout, le dos contre le composteur, avec le pouce gelé.",
 "Ce que tu mets là part à l'agence, avec l'heure et ton nom. Et ce que tu ne mets pas, personne ne saura que tu l'avais vu."],
 rapport:[
  {q:"Les comprimés du soir",o:[{l:"Trois gorgées pour quatre comprimés. Rien ne prouve qu'il a tout pris.",si:I('trois'),k:'v',f:'rap1Alerte'},{l:"Donnés à 20 h 03, devant moi.",si:s=>!s.ind.includes('trois'),k:'v'},{l:"Tout pris, sans discuter.",k:'m',f:'rap1Pris'}]},
  {q:"Ce que Didier t'a demandé",o:[{l:"Il me demande de compter ses comprimés. Il a l'air inquiet.",k:'v',f:'rap1Alerte'},{l:"Rien de particulier, il a parlé de voitures.",k:'m'}]},
  {q:"Comment il s'est couché",o:[{l:"À 20 h 47, d'un seul coup, il ne trouvait plus ses mots.",si:I('heure'),k:'v',f:'rap1Alerte'},{l:"Fatigué d'un coup, vers neuf heures. Il a fallu l'accompagner.",si:s=>!s.ind.includes('heure'),k:'v'},{l:"Couché normalement.",k:'m'}]}],
 ch:[{l:"Envoyer un rapport complet",auto:1,f:"rap1Franc",r:["Envoyé. Une petite coche grise, puis une deuxième.","Karine a répondu un pouce. Elle ne l'a sûrement pas lu. Il existe quand même."]},
  {l:"Envoyer un rapport avec des trous",auto:1,f:"rap1Trous",r:["Envoyé. Une petite coche grise, puis une deuxième.","C'est court, c'est propre. Tu sais ce qui n'y est pas."]},
  {l:"Envoyer un rapport arrangé",auto:1,f:"rap1Ment",m:"Le rapport s'en souviendra.",r:["Envoyé. Une petite coche grise, puis une deuxième.","Tu ne peux plus l'effacer. Il y a ton nom, l'heure, et une phrase qui n'est pas vraie."]}]});

insere(ST,'page','chambre1',{n:"Six cachettes, cinq minutes",h:"21 h 29",img:"chambre",amb:"nuit",mini:"fouille",t:[
 "Ta chambre, c'est encore celle de Fabienne. Elle a dormi là mercredi, et elle pensait revenir.",
 "Avant de reprendre le cahier, tu as cinq minutes. De quoi regarder trois endroits, pas plus. Après, tu dormiras dedans, et tu n'oseras plus."],
 fouille:{max:()=>3,vide:["Du papier peint. Des hexagones. Il y en a beaucoup.","De la moquette bleue, un peu usée devant le lit.","Rien ici. Une latte qui grince, c'est tout."],spots:[
  {k:'table',l:"La table de nuit",x:19,y:63,r:7,i:'mots',t:s=>s.ind.includes('mots')?"Le magazine et les lunettes. Tu les as déjà vus tout à l'heure. Le cordon des lunettes est fait avec un lacet.":"Un magazine de mots fléchés et des lunettes de lecture. Une seule définition n'est pas remplie. À côté, au stylo : « demander à C. pour le petit blanc »."},
  {k:'tiroir',l:"Le tiroir de la table de nuit",x:25,y:77,r:6,i:'copie',t:"Des piles, une lampe de poche, et une feuille pliée en trois. C'est une photocopie de l'ordonnance. La quatrième ligne, le petit blanc du soir, est soulignée deux fois."},
  {k:'oreiller',l:"L'oreiller",x:25,y:42,r:7,sv:'gauche',t:"Sous l'oreiller, une feuille pliée en quatre, douce comme du tissu. Des lettres énormes, de travers. MERCI FABIENE. Elle dormait dessus."},
  {k:'lit',l:"Sous le lit",x:47,y:66,r:7,f:'casque',t:"Un casque de chantier, jaune, avec des protections pour les oreilles. Titouan n'inventait pas : elle dormait vraiment avec."},
  {k:'chaussons',l:"Les chaussons",x:68,y:57,r:6,f:'chaussonsVus',t:"Du 38, presque neufs. L'étiquette de Noël est encore dessous : « De la part de Didier et Bilal ». Elle est donc partie en chaussures, sans les prendre."},
  {k:'fenetre',l:"La fenêtre",x:9,y:38,r:9,f:'vueFenetre',t:"De là, on voit le portail et tout le bout de la rue. Sur le rebord, il y a un rond de tasse. Fabienne se mettait ici, et elle regardait qui venait."}],
  libre:[{l:"Ton sac",x:77,y:72,r:7,t:"C'est ton sac. Tu sais ce qu'il y a dedans, et tu as oublié ton chargeur."}]},
 ch:[{l:"T'asseoir avec le cahier",auto:1,f:"fouilleCh1",r:["Tu refermes tout comme c'était. Fabienne, tu ne l'as jamais vue, et tu connais déjà sa pointure."]}]});
}

/* ================= chapitre 2 ================= */
{const ST=STORY2;
ST.lattes.ch[0].r=["La porte de la cuisine est entrouverte. De l'autre côté, quelqu'un parle."];
ST.cassettes.ch[0].sv='claque';ST.cassettes.ch[1].sv='bougies';ST.tartine.ch[0].sv='poulailler';
ST.cassettes.ch[0].r.unshift("Il en prend une sans regarder l'étiquette et il l'enfonce. Ça tape, ça tape. Puis sa propre voix, plus jeune : « Bielle. Pauvre monsieur Hamel. Je lui dirai lundi. »");
muet(ST.tartine,3);muet(ST.perdu,2);muet(ST.phares,0);muet(ST.partT,0);
// la main droite dépend de l'état de Didier
ST.mains.ch[0].r=["Vous continuez à deux. Ferme. Ouvre. Ferme.",[s=>s.sante>=5,"À la onzième fois, la cuillère se soulève. D'un centimètre, pendant une seconde.","Il ne crie pas victoire. Il regarde la cuillère comme si elle venait de lui parler."],[s=>s.sante<5,"À la onzième fois, la cuillère bouge. Elle ne se soulève pas, elle glisse vers lui. Il est trop fatigué ce soir, et vous le savez tous les deux.","Il regarde quand même la cuillère comme si elle venait de lui parler."],"Didier|Dis-le à personne. Ils voudraient que je le refasse."];
ajoute(ST,'titouanN',{l:"Ne rien dire, et attendre",to:"partT",mu:1,f:"titouanSilence",tr:{titouan:1},m:"Titouan s'en souviendra.",r:["Tu laisses la question sur la table, entre les tasses. Didier ouvre la bouche, il la referme.","Titouan regarde vos deux visages. Il en apprend plus comme ça.","Titouan|D'accord. J'ai compris. Je dirai pas.","Didier|Tu diras pas quoi ?","Titouan|Ben, rien."]});
ajoute(ST,'reveilleO',{l:"Ne rien dire, et la laisser tourner",to:"couche",mu:1,f:"oceaneTourne",r:["Elle fait encore trois tours. Au quatrième, elle parle toute seule.","Océane|Non mais en fait, non. Vingt-deux jours sans rien pour la tension, il aurait la tête qui tape. Il serait pas mou comme ça.","Océane|C'est pas ça qu'on nous a appris.","Elle te regarde enfin. Si tu avais parlé, elle se serait disputée avec toi. Là, elle ne peut se disputer qu'avec elle."]});

ajoute(ST,'tartine',{l:"« Votre sœur doit de l'argent à quelqu'un ? »",ded:'argentLundi',lib:1,f:"ditDettes",r:["Il arrête de mâcher.","Didier|Pourquoi lundi ?","Tu n'avais pas dit lundi. Tu avais juste pensé très fort.","Didier|Elle m'a demandé si j'avais « un peu de côté ». En août. J'ai dit : demande à ma sœur, c'est elle qui a les comptes.","Didier|On avait bien ri."]});
ajoute(ST,'grand',{l:"« Ce n'est pas le rose qui vous fait ça. »",ded:'pasLeRose',lib:1,tr:{didier:1},f:"ditPasRose",m:"Didier s'en souviendra.",r:["« Vous ne le prenez plus, et vous dormez trop. Ça devrait être le contraire. »","Didier|C'est ce que disait Fabienne.","Il pousse la boîte vers toi, avec un doigt.","Didier|Alors écris-le comme ça. Ou l'écris pas. Mais retiens-le."]});

ST.aveu.pr={qui:'didier',marque:{tr:{didier:1},f:'luneDidier',r:["Tu lui parles de la lune, au dos du petit blanc.","Didier|Une lune ? Sur un cachet ?","Didier|Avant, y avait un trait. Je m'en rappelle parce que je me disais : tiens, un tournevis plat.","Il a dit ça comme une évidence. Tu le gardes dans un coin de ta tête."]},cles:{tr:{didier:1},r:["Tu poses le trousseau sur la table. Le tournesol, les quatre clés.","Didier|C'est à elle, ça.","Il touche le tournesol du bout du doigt.","Didier|Elle a dormi où, alors, jeudi ?"]},avant:{r:["« Le premier matin où elle a écrit « dur à réveiller », c'est le 5 février. »","Didier|Ben oui, c'est le jour où j'ai arrêté le rose. Ça tombe mal, hein ?","Il réfléchit.","Didier|Ça tombe drôlement mal."]},copie:{r:["Tu déplies la photocopie de Fabienne.","Didier|Deux traits. Quand elle soulignait deux fois, moi je faisais ma toilette sans discuter."]}};
ST.titouanN.pr={qui:'titouan',cles:{f:'titouCles',r:["Tu sors le trousseau, le tournesol qui balance.","Titouan|C'est les clés de Fabienne.","Titouan|Elle en avait besoin, pour rentrer chez elle. Non ?","Didier et toi, vous ne répondez pas. Ça lui suffit."]},poubelle:{tr:{titouan:-1},r:["« La feuille dans la poubelle, jeudi, c'était quoi ? »","Titouan|Un brouillon.","Il a répondu avant la fin. Il a rougi d'un seul coup."]}};

const cN=ST.cuisineN;
ST.ecoute2={n:"Celui qui révise",h:"23 h 42",img:"c2-recite",c:2,r:1,amb:"nuit",mini:"ecoute",t:[
 "C'est Didier, dans le noir. Il ne parle pas à quelqu'un. Il récite.",
 "Il ne t'a pas entendu. Tu peux pousser la porte, ou attendre un peu."],
 ecoute:{l:["Didier|Lacaze, Didier. Né le douze mars soixante-cinq, à Évreux.","Didier|On est vendredi. Vendredi vingt-six février. Il est… il est nuit.","Didier|Cent moins sept, quatre-vingt-treize. Quatre-vingt-six. Soixante-dix-neuf. Soixante-douze.","Didier|Et vous vivez avec qui, monsieur Lacaze ? Eh ben, avec tout le monde, docteur. J'ai jamais eu autant de monde."],
  signe:["Il s'arrête, il souffle, il recommence depuis le début.","Il tapote la table à chaque nombre. Il ne se trompe pas.","Une chaise recule. Il se lève, il marche vers le placard. Il va voir la porte."],i:'revise',min:3},
 ch:[{l:"Attendre qu'il ait fini",to:'cuisineN',auto:1,tr:{didier:1},f:["entendD","ecoute2Ok"],r:["Ce sont les questions de l'hôpital. Il révise, comme avant un examen.","Tu comptes jusqu'à dix, et tu pousses la porte avec un doigt."]},
  {l:"Se faire surprendre",to:'cuisineN',auto:1,tr:{didier:-1},f:["entendD","ecoute2Vu"],m:"Didier s'en souviendra.",r:["@c2-canne","La porte s'ouvre en grand. Il a sa canne levée comme une batte.","Didier|Tu veux que je parle plus fort ?","Il retourne s'asseoir. Il a honte, et il t'en veux de l'avoir vu."]}]};
ST.ecoute2.ch[1].r[3]="Il retourne s'asseoir. Il a honte, et il t'en veut de l'avoir entendu.";
ST.lattes.ch[0].to='ecoute2';
cN.t[0]=[s=>s.f.silence,"Didier est assis, trop droit. Au-dessus de lui, la porte du placard du haut se balance encore. Il pose les mains bien à plat, comme si elles avaient toujours été là."];

insere(ST,'mains','bureau2',{n:"Le temps qu'il revienne",h:"0 h 34",img:"bureau",amb:"nuit",mini:"fouille",t:[
 "Didier|Bon. Faut que j'aille pisser. Compte cinq minutes, j'ai qu'une main.",
 "Il s'en va en frôlant le mur. La porte du bureau est juste là. La clé est dans le saladier de l'entrée, avec toutes les autres.",
 "Tu allumes la petite lampe verte. Trois endroits, pas quatre. Il pisse vite, pour son âge."],
 fouille:{max:()=>3,vide:["Des hexagones orange. Encore.","Le bois du bureau. Il y a la trace d'une tasse, d'il y a longtemps.","Rien. De la poussière, et ton ombre."],spots:[
  {k:'calendrier',l:"Le calendrier",x:17,y:35,r:9,f:'calendrierVu',t:"Un calendrier de voitures, offert par un marchand de pneus. Il s'arrête en juin. Le mois de l'AVC. Personne n'a tourné la page depuis, et personne ne l'a enlevé."},
  {k:'pot',l:"Le pot à crayons",x:21.5,y:59,r:5,i:'banque',t:s=>s.ind.includes('banque')?"Le vieux paquet de cigarettes est toujours là, avec l'écriture qui penche. Tu l'as déjà lu. Il a bougé d'un centimètre, ou c'est toi qui te fais des idées.":"Un vieux paquet de cigarettes. Dedans, une écriture qui penche, faite de la main gauche : « Lundi 14 h Crédit rural. Mme Pasquier. NE RIEN DIRE A S. »"},
  {k:'boule',l:"Le papier froissé",x:27,y:68,r:5,i:'couverts',t:"Tu le déplies sans bruit. Une colonne de chiffres, avec des dates. « Mar. 4. Jeu. 6. Ven. 3. Mer. 0. » En haut, deux lettres entrelacées, un L et un R. C'est le nombre de couverts."},
  {k:'calc',l:"La calculatrice",x:18,y:77,r:6,f:'calcVue',t:"Tu appuies sur une touche. Le dernier total s'affiche encore : 34 000. Quelqu'un l'a calculé plusieurs fois, la touche « égal » est toute lisse."},
  {k:'courrier',l:"Les piles de courrier",x:44,y:57,r:7,f:'courrierVu',t:"EDF. IMPÔTS. MUTUELLE. Tout est droit, étiqueté, classé. La pile BANQUE, elle, n'existe pas. Il y a l'étiquette, et la place vide dessous."},
  {k:'bleu',l:"Le bleu de travail",x:70,y:33,r:10,sv:'bleu',t:"Un bleu de garagiste, repassé. Dans la poche de poitrine, une carte de visite jaunie : GARAGE LACAZE. Au dos, un cœur dessiné au stylo, et un prénom : Corinne."}],
  libre:[{l:"La chemise du dessus",x:36,y:81,r:6,t:"Des recettes de cuisine. Le gratin est annoté : « moins de sel (D.) »."}]},
 ch:[{l:"Éteindre et retourner à la cuisine",auto:1,f:"fouilleCh2",r:["La chasse d'eau. Tu éteins, tu refermes, tu remets la clé dans le saladier.","Didier|T'as pas bougé ?","« Pas bougé. »","Il regarde la poussière sur ta manche. Il a l'air plutôt fier de toi."]}]});

insere(ST,'phares','coq2',{n:"Les coquetiers par terre",h:"1 h 06",img:"c2-coq",amb:"nuit",mini:"coquetiers",jour:2,t:[
 "Le placard d'en bas, maintenant. Tu refermes le petit cadenas, ta manche accroche le plateau, et les trois coquetiers roulent sur la table.",
 "Rien de cassé. Trois comprimés sur la toile cirée, trois coquetiers vides.",
 "La fiche de Fabienne est tombée dans un fond de café. On n'y lit plus rien. Il va falloir te souvenir."],
 ch:[{l:"Refaire les coquetiers de mémoire",auto:1,f:"coq",r:["Tu les reposes, bien alignés. Il est une heure du matin, et tu es presque sans aucun doute."]}]});
insere(ST,'phares','rapport2',{n:"Le rapport de minuit passé",h:"1 h 08",img:"c2-rapport",amb:"nuit",mini:"rapport",num:1,t:[
 "Karine veut une ligne pour chaque nuit. Tu la prépares maintenant, sur ton téléphone. Ça partira demain, à la première barre.",
 [F('accord'),"Tu as promis à Didier de ne rien écrire. Tu avais dit « jusqu'à lundi ». Tu n'avais pas dit si ça comptait pour l'agence."]],
 rapport:[
  {q:"Les comprimés roses",o:[{l:"Trouvé 22 comprimés pour la tension, cachés depuis le 5 février.",k:'v',f:'rap2Roses'},{l:"Aucun problème avec les médicaments.",k:'m',f:'rap2Nie'}]},
  {q:"La nuit de Didier",o:[{l:"Debout de 23 h 40 à 1 h. Lent au début, très clair ensuite.",k:'v',f:'rap2Clair'},{l:"A dormi d'une traite.",k:'m'}]},
  {q:"Le café",o:[{l:"Je lui ai fait un café. C'est interdit, je le sais.",k:'v',f:'rap2Cafe'},{l:"Une tisane vers minuit.",k:'m'}]}],
 ch:[{l:"Tout écrire",auto:1,f:"rap2Franc",r:["Le message reste en attente, avec une petite horloge grise à côté. Tu pourrais encore l'effacer. Tu ne l'effaces pas."]},
  {l:"Laisser des trous",auto:1,f:"rap2Trous",r:["Le message reste en attente, avec une petite horloge grise à côté. Il est plus court que la nuit."]},
  {l:"Arranger la nuit",auto:1,f:"rap2Ment",m:"Le rapport s'en souviendra.",r:["Le message reste en attente, avec une petite horloge grise à côté. C'est une nuit très calme, sur le papier."]}]});
insere(ST,'fin2','texto2',{n:"Une barre, contre la vitre",h:"1 h 14",img:"c2-texto",amb:"pluie",mini:"sms",t:[
 [NON('sortS'),"Tu es contre la fenêtre, et ton téléphone vibre dans ta main. Une barre. Une seule, à cet endroit précis, et tu ne la retrouveras plus jamais."],
 [F('sortS'),"Tu es à peine rentré dans la cuisine que ton téléphone vibre, contre la fenêtre. Une barre. Une seule, et tu ne la retrouveras plus jamais."],
 "Dehors, dans la voiture, un petit rectangle blanc s'est allumé."],
 sms:[{de:"Sylvie Lacaze",m:s=>s.f.sortS?["Merci. Ne dites pas à Didier que je suis passée, il s'inquiète pour rien."]:s.f.allumeS?["Vous ne dormez pas ?"]:["Tout va bien chez vous ?","Je me réveille et j'y pense."],rep:[
   {tag:"Répondre",l:"Je vous vois, Sylvie. Vous êtes devant la maison.",si:NON('sortS'),f:"smsJeVois",so:2,s:["Je passais."]},
   {tag:"Répondre",l:"D'accord. Mais dormez, vous aussi.",si:F('sortS'),f:"smsDormez",so:-1,s:["J'essaie."]},
   {tag:"Mentir",l:s=>s.f.allumeS?"Si, si. J'ai juste bu un verre d'eau.":s.f.sortS?"Bien sûr. Il dort depuis neuf heures.":"Tout le monde dort.",f:"smsDort",me:1,so:s=>s.f.allumeS||s.f.sortS?1:0,s:s=>s.f.allumeS||s.f.sortS?["Très bien."]:["Très bien. Alors bonne nuit."]},
   {tag:"Ignorer",f:"smsNuitMuet",s:["…"]}]}],
 ch:[{l:"Éloigner le téléphone de la vitre",auto:1,r:[[NON('smsNuitMuet'),"Tu fais un pas en arrière, la barre disparaît."],[F('smsNuitMuet'),"Dans la voiture, le rectangle blanc reste allumé longtemps. Elle attend. Elle voit que tu as lu."]]}]});
ST.texto2.t[1]=[F('sortS'),"Tu viens de rentrer dans la cuisine, et ton téléphone vibre, contre la fenêtre. Une barre. Une seule, et tu ne la retrouveras plus jamais."];
ST.fin2.t.splice(1,0,[s=>s.soup>=6,"Avant de partir, elle a ouvert sa portière. Un pied s'est posé dans la flaque, il est resté là, puis il est rentré. Elle a failli venir."]);
}

/* ================= chapitre 3 ================= */
{const ST=STORY3;
ST.rasage.ch[2].sv='huile';
// les coquetiers préparés la veille
ST.caseS.t[1]=[s=>!s.f.coq,"La case du samedi matin : trois comprimés, et pas de petit blanc rond. Celui-là, c'est seulement le soir."];
ST.caseS.t.splice(2,0,[F('coq'),"Tes trois coquetiers sont là où tu les as laissés cette nuit. Trois comprimés, et pas de petit blanc rond. Celui-là, c'est seulement le soir."]);
ST.dejeuner.t[0]="Les trois comprimés du matin sont pris, notés, signés. Il n'a pas demandé combien.";
ST.dejeuner.t.splice(1,0,[s=>s.f.coq&&!s.f.coqFaux2,"Le ventre va bien, pour une fois. La gélule d'abord, le gros avec la tartine, le jaune plus tard. Fabienne savait ce qu'elle faisait."],
 [F('coqFaux2'),"Il a posé la main sur son ventre. Tu as mélangé les coquetiers, cette nuit. Rien de grave, tu crois, mais il est tout gris et il n'a plus envie de rien."]);
ST.dejeuner.ent=s=>{if(s.f.coq)s.sante+=s.f.coqFaux2?-2:1};
// Karine a lu les rapports
ST.karine3.t.splice(4,0,[F('rap2Roses'),"Karine|Et j'ai lu ton message de cette nuit. Vingt-deux comprimés. J'ai posé mon cabas par terre pour le relire."],
 [F('coqFaux1'),"Karine|Elle dit aussi que tu as mélangé les coquetiers dès le premier soir. Elle l'a noté dans le cahier. Moi, je sais pas ce que c'est, des coquetiers."]);
ST.karine3.ch[0].r.splice(1,0,[F('rap1Alerte'),"Karine|Attends, je remonte. Oui. Hier soir, 21 h 20, tu l'avais déjà écrit. C'est daté, c'est envoyé. Ça, c'est très bien pour toi."],
 [F('rap1Ment'),"Karine|Mais hier soir, 21 h 20, tu m'as mis le contraire. Je l'ai sous les yeux.","Karine|Moi, ça va. Mais si quelqu'un d'autre met les deux messages côte à côte, tu as l'air de quoi ?"]);
ajoute(ST,'karine3',{l:"Ne rien dire",to:"arrivee",mu:1,f:"karineDoute",m:"Karine s'en souviendra.",r:["Le marché continue. Quelqu'un crie le prix des poireaux.","Karine|D'accord. Quand toi tu dis rien, c'est qu'il y a quelque chose.","Karine|Je te pose pas la question. Mais je laisse mon téléphone allumé. Et je lui réponds pas, à elle. Pas tout de suite."]});
ST.arrivee.t.splice(1,0,[s=>s.f.rap1Alerte,"Sylvie|L'agence me met en copie de vos rapports. C'est la règle, c'est moi qui paie. Vous écrivez bien, dites donc. Beaucoup, mais bien."],
 [F('rap2Roses'),"Sylvie|Et j'ai lu, pour les roses. Merci de l'avoir dit. J'aurais préféré que vous m'appeliez, mais merci."],
 [F('smsJeVois'),"Elle ne parle pas du message de cette nuit. Elle a retourné son téléphone sur le meuble."]);
ST.arrivee.t.push([s=>s.soup>=5,"Avant d'enlever son manteau, elle traverse le couloir et elle ferme le bureau à clé. La clé disparaît dans la poche de son tablier. Elle a fait ça sans te regarder."]);
ST.arrivee.ent=s=>{if(s.f.rap1Alerte)s.soup++};
ajoute(ST,'arrivee',{l:"La regarder sans rien dire",to:"sieste",mu:1,so:1,f:"sylvieParle",m:"Sylvie s'en souviendra.",r:["Tu ne dis rien. Tu attends. Elle pose un poireau, elle le reprend.","Sylvie|Quoi ? J'ai une tache ?","Sylvie|Je sais que je suis en avance. Je n'arrive pas à rester chez moi, le matin. C'est vide, chez moi, le matin.","Elle s'est arrêtée net. C'est la première phrase qu'elle n'avait pas préparée."]});
ST.sieste.ch[1].si=s=>s.soup<5;
ST.sieste.t.push([s=>s.soup>=5,"Le bureau est fermé, et la clé est dans le tablier de Sylvie. Elle te l'a pris de vitesse."]);
ajoute(ST,'dispute',{l:"Ne rien dire",to:"karine3",mu:1,f:"disputeMuet",r:["Personne ne parle. On entend un comprimé rouler, puis s'arrêter contre une plinthe.","Didier en ramasse un. Il le regarde, il le tend à Océane, dans le creux de la main.","Didier|C'est à vous, je crois.","Elle ferme les doigts dessus. Elle s'assoit à côté de lui, et elle mange sa tartine, sans un mot non plus."]});
ajoute(ST,'titouOui',{l:"Continuer d'essuyer, sans rien dire",to:"couvert",mu:1,tr:{titouan:1},i:"boiteT",f:"titouBoite",m:"Titouan s'en souviendra.",r:["Tu essuies une assiette déjà sèche. Il en lave une déjà propre.","Titouan|C'est la bleue. Avec les jours.","Tu ne bouges pas. Il parle à l'eau.","Titouan|Vendredi, l'infirmière est partie. Et après, quelqu'un l'a rouverte. J'étais sur l'escalier. J'ai rien dit, parce que c'était peut-être normal.","Il te passe l'assiette. Il n'a pas dit qui, et tu n'as pas demandé. C'est pour ça qu'il a parlé."]});

// ce que Didier sait et peut dire à midi dépend de son état
ST.midi.t.splice(2,0,[s=>s.sante>=7,"Il a bonne mine. Il a même rangé les magazines."],[s=>s.sante<=3,"Il est revenu, mais pas tout à fait. Il a les yeux cernés et il tient l'accoudoir comme une rambarde."]);
ST.midi.t.splice(9,0,[s=>s.f.accord&&s.f.rap2Roses,"Didier|Sylvie m'a parlé des roses. Avec l'air gentil.","Didier|On avait dit : t'écris rien. T'as une drôle de façon de rien écrire."]);
ST.midi.ent=s=>{if(s.f.accord&&s.f.rap2Roses)s.tr.didier=Math.max(-3,s.tr.didier-1)};
ST.parle.max=s=>s.sante>=7?4:s.sante<=3?2:3;
ST.parle.t.splice(1,0,[s=>s.sante<=3,"Il cherche sa respiration entre les phrases. Il ne tiendra pas longtemps."],[s=>s.sante>=7,"Tu ne l'as jamais vu aussi en forme. Il a de la conversation pour tout le quartier."]);
ajoute(ST,'parle',{l:"« Cent moins sept ? »",si:F('entendD'),lib:1,tr:{didier:1},f:"centMoinsSept",m:"Didier s'en souviendra.",r:["Il ne réfléchit même pas.","Didier|Quatre-vingt-treize, quatre-vingt-six, soixante-dix-neuf, soixante-douze, soixante-cinq. Ça s'arrête à deux.","Didier|T'écoutais derrière la porte.","« Oui. »","Didier|Bon. Alors si lundi je sais plus, tu leur diras que je savais."]},
 {l:"« On vous a coupé le téléphone. Les deux. »",ded:'coupe',lib:1,tr:{didier:1},f:"fixeRebranche",m:"La ligne de l'entrée est rebranchée.",r:["« Le portable n'est pas chez le réparateur. Et la prise de l'entrée, quelqu'un l'a tirée. »","Didier|Rebranche-la. Mais pousse le meuble devant. Que ça se voie pas.","Tu y vas. Dans le combiné, il y a une tonalité. Un son tout bête. Tu restes une seconde de trop à l'écouter."]},
 {l:"« Le soir vous avalez, le matin vous vous perdez. »",ded:'soirMatin',lib:1,tr:{didier:1},f:"montreSoir",m:"Didier s'en souviendra.",r:["Tu lui dessines la journée sur un coin de journal. Vingt heures, huit heures, midi. Une courbe qui descend et qui remonte.","Il la suit avec le doigt.","Didier|On dirait un moteur qu'on étouffe tous les soirs et qui redémarre tout seul.","Didier|Ce soir, avant que je l'avale, tu me montres. Tous. Dans ta main. Promets."]},
 {l:"« La lettre de la banque a été ouverte. »",ded:'lettre',lib:1,f:"ditLettre",r:["Il ferme les yeux. Il les garde fermés un moment.","Didier|Elle sait, alors. Elle sait depuis quand ?","« Le cachet est du 18. »","Didier|Neuf jours. Neuf jours qu'elle me fait des gratins en sachant ça."]});
ajoute(ST,'oceane3',{l:"« Il n'y a pas de stage, lundi. »",ded:'pasStage',si:NON('oceaneAvoue'),lib:1,i:"ecoleFinie",f:"oceaneAvoue",m:"Océane s'en souviendra.",r:["Elle regarde ses pieds. Longtemps.","Océane|Depuis novembre. J'ai fait tomber un monsieur. Il a rien eu. Moi, je pouvais plus monter dans le bus.","Océane|Tata le sait. Elle a dit qu'elle dirait rien. Elle me le redit souvent.","Elle s'entend le dire. Elle fronce les sourcils."]},
 {l:"« Dix heures. C'est Sylvie qui a choisi l'heure. »",ded:'expres',lib:1,tr:{oceane:1},f:"oceaneDoute",m:"Océane s'en souviendra.",r:["Océane|Et alors ? C'est le matin, c'est normal, un médecin…","Elle s'arrête. Elle pense à ce matin. « T'as coupé tes cheveux. »","Océane|Si elle avait pris l'après-midi, il leur aurait raconté la 504. En entier. Avec la grenouille.","Océane|Elle a dû se tromper. Hein ?"]},
 {l:"« L'argent de ton père est au Relais. »",ded:'relais',lib:1,f:"oceaneArgent",m:"Océane s'en souviendra.",r:["Tu lui dis les virements, les couverts, le « L.R. ». Tu parles vite, la porte n'est pas épaisse.","Océane|Non. Tata, elle m'a payé mon permis.","Elle fait le calcul. On voit que c'est un calcul.","Océane|En octobre. Elle me l'a payé en octobre."]});
ajoute(ST,'bilal3',{l:"« Jeudi, la voiture verte, c'était celle de Sylvie. »",ded:'verte',lib:1,tr:{bilal:1},f:"bilalVerte",r:["Bilal|Vous étiez là ?","« Non. »","Bilal|Ben vous êtes fort, alors. Euh, balèze.","Il remonte sa fermeture jusqu'au nez.","Bilal|Elle l'a fait monter devant. Elle a mis les cageots derrière, pour faire de la place. C'est ça qui m'a fait bizarre. Elle était gentille en même temps."]});
ST.bilal3.ch.at(-1).r[2]="Bilal|Ben c'est balèze, alors.";

ST.perron.pr={qui:'oceane',cles:{f:'oceaneCles',tr:{oceane:1},r:["Tu lui montres le tournesol.","Océane|C'est les clés de Fabienne ? Mais elle est rentrée comment, chez elle ?","Océane|Je lui ai écrit trois fois, elle répond pas. Je croyais qu'elle m'en voulait."]},marque:{r:["« Le petit blanc a une lune au dos. »","Océane|Peut-être. Ils changent tout le temps, avec les génériques. On nous le disait en cours.","Elle s'arrête sur le mot « cours ». Elle regarde ailleurs."]},roses:{r:["Tu lui dis les vingt-deux roses.",[F('ditOceane'),"Océane|Tu me l'as déjà dit, cette nuit. Je dors plus, depuis."],[NON('ditOceane'),"Océane|Vingt-deux ?","Océane|Il m'a juré. Sur la 504. Tu attends quoi pour me dire les choses, toi, qu'il en ait cent ?"]]},portable:{r:["« Le réparateur de la place a fermé l'an dernier. »","Océane|Tata a dû confondre. Elle confond tout, en ce moment. Elle dort pas.","Elle sort son propre téléphone, et elle appelle celui de son père. Ça ne sonne même pas."]}};
ST.legumes.pr={qui:'sylvie',cles:{so:2,f:'sylvieCles',r:["Tu poses le trousseau à côté des carottes.","Sylvie|Ah, cette Fabienne ! Tête en l'air. Donnez, je lui rapporterai.","Elle tend la main. Tu as déjà remis les clés dans ta poche.","« Je les lui donnerai moi-même. »","Sylvie épluche. Elle épluche un peu plus que la peau."]},ticket:{so:1,r:["« Vous allez souvent à Vernon ? »","Sylvie|Pour le grossiste. Le mardi.","Tu n'as pas dit que tu parlais d'une pharmacie. Elle non plus."]},phares:{so:2,r:["« J'ai cru voir votre voiture, cette nuit. »","Sylvie|Vous avez bien vu. Je passe. Je regarde si c'est allumé.","Elle coupe un navet en deux, d'un seul coup.","Sylvie|Vous dormez mal, vous aussi ?"]},couverts:{so:1,r:["« Zéro couvert mercredi, c'est ça ? »","Le couteau s'arrête en l'air.","Sylvie|Vous êtes allé dans le bureau.","Ce n'est pas une question. Elle reprend sa carotte."]}};
ST.legumes.pr.couverts.r[2]="Sylvie|Quelqu'un est entré dans le bureau, donc.";
ST.parle.pr={qui:'didier',cles:{tr:{didier:1},r:["Il prend le trousseau. Il pèse les clés dans sa main gauche.","Didier|La grande, c'est chez elle. La petite, c'est la boîte aux lettres. Celle-là, c'est ici.","Didier|Personne lui a demandé de la rendre. C'est quand même drôle, non ? On vire quelqu'un, on reprend la clé."]},photoJanvier:{tr:{didier:1},f:'luneDidier',r:["Il tient la photo tout près, puis très loin.","Didier|Voilà. Le trait. Je te l'avais dit, un tournevis plat.","Didier|Ceux de maintenant, ils ont pas la tête de l'emploi."]},troisLunes:{r:["« Il y en a trois autres dans la boîte. Avec la même lune. »","Didier|Jusqu'à lundi soir, alors.","Il regarde la télé éteinte.","Didier|Quelqu'un a prévu que je sois encore là lundi soir. C'est gentil."]},vernon:{f:'didierVernon',r:["« Une boîte, le 3 février, à Vernon. Au nom de Sylvie. »","Didier|Elle dort pas, Sylvie. Elle a jamais dormi. Petite, elle venait dans mon lit avec sa lampe.","Il n'a pas fait le lien. Ou alors il l'a fait, et il l'a rangé très loin."]},phares:{r:["Tu lui racontes la voiture, à une heure dix.","Didier|Elle faisait déjà ça quand le père était malade. Elle se garait devant, et elle entrait pas."]},compteur:{tr:{didier:1},r:["« La mobylette a fait vingt-trois kilomètres. »","Didier|Vingt-trois ? Il a dépassé la boulangerie, alors. Il fait des progrès.","Il savait depuis le début. Il est ravi."]},dixHeures:{tr:{didier:1},r:["« C'est elle qui a choisi dix heures. »","Didier|Le matin, je suis un légume. Elle me sert avec le reste du pot-au-feu, quoi.","Il ne rit pas."]}};
ST.oceane3.pr={qui:'oceane',cles:{f:'oceaneCles',tr:{oceane:1},r:["Le tournesol tourne au bout de ton doigt.","Océane|C'est à Fabienne. Pourquoi c'est toi qui les as ?","Tu lui dis où tu les as trouvées. Elle ne trouve rien à répondre, et ça lui fait peur."]},photoJanvier:{f:'oceaneLune',r:["« Regarde ta photo. Le petit blanc. Il a un trait. »","Océane|Oui, et alors ?","« Ceux d'aujourd'hui ont une lune. »","Océane|C'est les génériques, je te dis.","Elle zoome. Elle zoome encore. Elle ne range pas son téléphone."]},troisLunes:{f:'oceaneLune',r:["« J'ai vérifié les trois soirs qui restent. Une lune, à chaque fois. »","Océane|Et avant, y avait quoi ?","C'est la bonne question. Elle l'a posée toute seule."]},vernon:{r:["« Ta tante a acheté des somnifères à Vernon, le 3 février. »","Océane|Elle dort pas. Tout le monde le sait, qu'elle dort pas.","Un temps.","Océane|Pourquoi Vernon ?"]},releve:{tr:{oceane:-1},r:["Tu lui montres la photo du relevé.","Océane|T'as pris ça où ? Dans ses papiers ? T'as fouillé dans les papiers de mon père ?","Elle a raison. C'est exactement ce que tu as fait. Elle a quand même regardé les trois lignes."]}};
ST.oceane3.pr.vernon.r[0]="« Ta tante est allée chercher une boîte à la pharmacie de Vernon, le 3 février. Pour elle. »";
ST.bilal3.pr={qui:'bilal',cles:{r:["Bilal|C'est le tournesol de Fabienne ! Elle me laissait ouvrir la boîte aux lettres.","Il le regarde de plus près.","Bilal|Elle les a pas, alors ? Mais elle est rentrée comment ?"]},phares:{r:["« Cette nuit, il y avait une voiture devant la maison. Phares éteints. »","Bilal|La verte ? Elle y est souvent. Ma mère croit que c'est la police."]}};
ST.titouOui.pr={qui:'titouan',troisLunes:{r:["« Dans les cases du soir, il y a trois comprimés avec une lune. »","L'assiette lui glisse des mains. Tu la rattrapes, pleine de mousse.","Titouan|Trois.","Il a dit ça comme quelqu'un qui avait compté aussi."]},cles:{r:["Titouan|Faut les rendre à Fabienne.","Titouan|Moi, je l'aimais bien, Fabienne. Elle me demandait si j'avais mangé, et elle attendait la réponse."]}};

/* --- nouvelles scènes --- */
insere(ST,'karine3','coq3',{n:"Deux coquetiers sur trois",h:"9 h 52",img:"c3-coq",amb:"maison",mini:"coquetiers",jour:3,t:[
 "Il faut déjà préparer demain. La case du dimanche matin, les mêmes trois comprimés.",
 "Mais il n'y a que deux coquetiers. Le troisième est dans l'évier, avec un reste de jaune d'œuf et une cuillère dedans. Titouan.",
 "Didier|Le dimanche, je bois du thé. Au citron. C'est ma sœur qui trouve ça chic."],
 ch:[{l:"Préparer le dimanche avec deux coquetiers",auto:1,f:"coq3",r:["Tu refermes le placard. Didier a suivi tes mains tout du long. Il ne dit rien, et tu n'arrives pas à savoir si c'est bon signe."]}]});
insere(ST,'arrivee','texto3',{n:"La relève",h:"10 h 08",img:"c3-jardin",amb:"vent",mini:"sms",t:[
 "Tu as encore deux barres. Le téléphone en profite."],
 sms:[
  {de:"Nadia (relève)",m:["Bonjour, Mme Lacaze m'a écrit ce matin. Elle dit que vous n'avez plus besoin de moi cet après-midi, et que l'agence est d'accord.","C'est vrai ? Je suis déjà habillée, moi."],rep:[
   {tag:"Répondre",l:"Non, personne ne m'a rien dit. Venez quand même, s'il vous plaît.",f:"nadiaVient",so:1,s:[s=>s.f.nadiaDit?"J'arrive à 14 h. Vous aviez été gentil·le hier, ça me va.":"D'accord. 14 h. Vous me direz ce qui se passe."]},
   {tag:"Mentir",l:"Oui, c'est arrangé. Profitez de votre samedi.",f:"nadiaAnnule",me:1,so:-1,s:["Ah bon. Super. Bon courage alors."]},
   {tag:"Ignorer",f:"nadiaPlus",s:["Bon, je suppose que ça veut dire oui."]}]},
  {de:"Océane",si:F('photoVue'),m:["[photo] 14 janvier, 20 h 11","voilà. tu me diras ce que t'as vu dessus"],rep:[
   {tag:"Répondre",l:"Un trait au lieu d'une lune. Je t'explique dès que je peux.",f:"smsTrait",s:["ok. là tu me fais un peu peur"]},
   {tag:"Mentir",l:"Rien, finalement. Merci quand même.",me:1,f:"smsRienVu",s:["ok"]},
   {tag:"Ignorer",f:"smsOceaneMuet"}]}],
 ch:[{l:"Rentrer avant la pluie",auto:1,r:[[F('nadiaVient'),"Sylvie a décommandé ta seule après-midi dehors, et elle ne te l'a pas dit. Tu te demandes quand elle comptait le faire."],[NON('nadiaVient'),"Tu ne sortiras donc pas cet après-midi. Personne d'autre que la famille n'entrera dans cette maison jusqu'à lundi."]]}]});
ST.texto3.sms[0].rep[0].s=[s=>s.f.nadiaDit?"J'arrive à 14 h. Hier, vous m'avez dit la vérité sur lui, alors je vous crois.":"D'accord. 14 h. Vous me direz ce qui se passe."];

insere(ST,'sieste','salon3',{n:"Pendant qu'il ronfle",h:"11 h 01",img:"c3-sieste",amb:"tele",mini:"fouille",t:[
 "Didier s'est endormi devant une émission de jardinage. La télé parle toute seule.",
 [s=>s.sante<=3,"Il dort très fort. Trop fort. Tu pourrais déplacer le fauteuil avec lui dedans."],
 [s=>s.sante>3,"Il dort d'un sommeil léger, avec un sourcil qui bouge. Il ne faudra pas traîner."],
 "Avant d'aller plus loin dans la maison, tu regardes ce qu'il y a ici."],
 fouille:{max:s=>s.sante<=3?4:3,vide:["Du papier peint orange. Il te suivra dans tes rêves.","La moquette. Une miette, puis une autre miette.","Rien de spécial. La télé explique comment pailler les fraisiers."],spots:[
  {k:'fenetre',l:"La fenêtre",x:10,y:20,r:10,f:'vuTitou',t:"Dehors, sous la pluie, Titouan tourne autour du break de sa mère. Il pose la main sur la poignée du coffre. Il l'enlève. Il repart en courant, et il ne t'a pas vu."},
  {k:'photos',l:"Les photos sur la télé",x:40,y:17,r:8,sv:'enfants',t:"Entre deux voitures, deux enfants sur un capot. Le grand tient la petite par la bretelle de sa salopette, pour qu'elle ne tombe pas. Elle tire la langue. C'est Sylvie."},
  {k:'buffet',l:"Les tiroirs du buffet",x:12,y:60,r:9,f:'buffetVu',t:"Des nappes, des bougies, trois télécommandes sans télé. Et le chargeur d'un téléphone portable. Celui de Didier. On n'envoie pas un téléphone en réparation sans son chargeur, d'habitude."},
  {k:'journaux',l:"Les papiers par terre",x:35,y:80,r:7,i:'saitRdv',t:"Des programmes télé. Et dessous, une enveloppe du Crédit rural, ouverte proprement, au couteau. « Nous vous confirmons votre rendez-vous du lundi 1er mars à 14 h. » Le cachet est du 18 février. Didier n'ouvre pas ses lettres au couteau. Il les déchire avec les dents."},
  {k:'poche',l:"La poche de son gilet",x:60,y:49,r:6,f:'pocheVue',t:s=>s.f.rosePris?"Un mouchoir et un bouchon. Pas de comprimé rose. Il l'a vraiment avalé, ce matin.":"Un mouchoir, un bouchon, et un comprimé rose, tout collant. Il ne perd pas ses habitudes, même quand il a perdu tout le reste."},
  {k:'revues',l:"Les revues",x:91,y:77,r:8,sv:'journal',t:"Des revues de voitures, et un article découpé dedans. 1996. « Le garagiste qui écoute. » On y voit Didier, trente et un ans, l'oreille collée à un capot et les yeux fermés."}],
  libre:[{l:"La canne",x:80,y:62,r:6,t:"Sa canne. Le caoutchouc du bout est usé d'un seul côté."}]},
 ch:[{l:"Le laisser dormir",auto:1,f:"fouilleCh3",r:["Il se retourne. Tu ne bouges plus. Il dit « vidange », très distinctement, et il se remet à ronfler."]}]});
const sp=ST.salon3.fouille.spots;sp[0].t="Dehors, sous la pluie, Titouan tourne autour du break de sa mère. Il pose la main sur la poignée du coffre, puis il l'enlève. Il repart en courant.";

insere(ST,'vide','ecoute3',{n:"« Cinq minutes, pas plus »",h:"11 h 33",img:"c3-ecoute",amb:"maison",mini:"ecoute",t:[
 "En repassant devant la cuisine, tu entends Sylvie. Elle a baissé la radio. Elle parle à Titouan, et ce n'est pas sa voix de tous les jours."],
 ecoute:{l:["Sylvie|Tu le filmeras ce soir aussi. Quand il cherche ses mots. Cinq minutes, pas plus.","Titouan|Mais là, il va bien. Mercredi, il m'a battu aux dames.","Sylvie|Il va bien l'après-midi. Le docteur, il faut qu'il voie le reste. C'est pour l'aider, Titouan.","Titouan|Et s'il venait l'après-midi, le docteur ?","Sylvie|Il vient à dix heures. J'ai demandé dix heures."],
  signe:["Le couteau tape sur la planche. Régulier.","Le couteau tape moins vite. Elle cherche ses mots.","Le couteau s'est arrêté. Un torchon qu'on plie. Ses sabots tournent vers la porte."],i:'dixHeures',min:5},
 ch:[{l:"T'éloigner à temps",auto:1,f:"ecoute3Ok",r:["Tu es déjà à l'autre bout du couloir. Titouan sort de la cuisine, il te voit, et il fait semblant de chercher quelque chose par terre."]},
  {l:"Se faire surprendre",auto:1,so:2,tr:{sylvie:-1},f:"ecoute3Vu",m:"Sylvie s'en souviendra.",sfx:"porte",r:["La porte s'ouvre d'un coup. Sylvie a un torchon dans une main et un sourire tout prêt.","Sylvie|Vous avez besoin de quelque chose ?","« D'un verre d'eau. »","Elle te le sert. Elle le remplit à ras bord, et elle te regarde le porter."]}]});

insere(ST,'couvert','rapport3',{n:"Le point de midi",h:"12 h 38",img:"c3-jardin",amb:"vent",mini:"rapport",num:2,t:[
 "Avant de mettre la table, tu ressors deux minutes au fond du jardin. Karine a demandé un point à midi. Ce sera ton troisième message en deux jours.",
 "Le barbecue est encore tiède. Tu tapes vite, avec des gouttes sur l'écran."],
 rapport:[
  {q:"Le matin et le midi",o:[{l:"À 8 h, il ne savait plus où il était. À midi, il répond à tout.",k:'v',f:'rap3Courbe'},{l:"Un peu fatigué le matin, comme d'habitude.",k:'m',f:'rap3Lisse'}]},
  {q:"La chute de 9 h 15",si:F('chute'),o:[{l:"Tombé aux toilettes. La barre n'était pas fixée et je ne l'avais pas vérifiée.",k:'v',f:'rap3Chute'},{l:"Une petite bosse, il s'est cogné tout seul.",k:'m',f:'rap3ChuteMent'}]},
  {q:"La lampe cassée",si:s=>s.f.lampeCassee&&!s.f.chute,o:[{l:"J'ai ouvert les volets trop vite. Il a eu peur, une lampe est cassée.",k:'v',f:'rap3Lampe'},{l:"Il a cassé une lampe sans raison.",k:'m',f:'rap3LampeMent'}]},
  {q:"Sylvie",o:[{l:"Madame Lacaze a brûlé des papiers de son frère dans le jardin.",k:'v',f:'rap3Feu',so:1},{l:"Madame Lacaze nous a beaucoup aidés.",k:'m',f:'rap3Aide'}]}],
 ch:[{l:"Tout écrire",auto:1,f:"rap3Franc",r:["Envoyé. Tu relis la phrase sur Sylvie. Elle recevra une copie. Tu le savais en appuyant."]},
  {l:"Laisser des trous",auto:1,f:"rap3Trous",r:["Envoyé. Il y a plus de choses dans ta poche que dans ton message."]},
  {l:"Arranger la matinée",auto:1,f:"rap3Ment",m:"Le rapport s'en souviendra.",r:["Envoyé. Si un jour quelqu'un te le relit à voix haute, tu devras tenir cette version-là."]}]});
}

/* ================= indices cachés dans l'arbre ================= */
const AIDE={garage:"Il faut dire oui à Didier.",carbu:"Il faut dire oui à Didier.",album:"Il faut dire non à Didier.",adieu:"Suis Sylvie.",vaisselle:"Suis Titouan.",terrasse:"Suis Océane.",lattes:"Il ne faut pas appeler.",porteO:"Quelqu'un doit se réveiller.",ecoute2:"Il faut arriver sans un bruit.",gagne:"Il faut gagner aux cartes.",perdu:"Il faut perdre aux cartes.",ecrit:"Il faut prendre le stylo.",accord:"Il faut lui serrer la main.",reveilleO:"Il faut réveiller quelqu'un.",client:"Il te faut un mot de passe, donné la nuit.",peur:"Fais entrer la lumière.",patience:"Prends ton temps.",perron:"Quelqu'un est sorti pleurer.",rasage:"Reste avec Didier.",chute:"Quelque chose n'a pas été vérifié vendredi.",promesse:"Il fallait un accord.",colere:"Il fallait l'écrire.",dispute:"Il fallait le dire à Océane.",legumes:"Rends service à Sylvie.",carbu3:"Emmène-le au garage.",vitre:"Garde-le au chaud.",appelF:"Trouve son numéro.",bilal3:"Va voir la mobylette.",titouOui:"Titouan doit te faire confiance.",titouNon:"Titouan ne te fait pas confiance.",oceane3:"Quelqu'un attend sous l'auvent."};
for(const ST of [STORY,STORY2,STORY3])for(const k in ST)if(AIDE[k])ST[k].aide=AIDE[k];
}
