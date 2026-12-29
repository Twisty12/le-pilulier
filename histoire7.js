// Chapitre 7 : « La version de chacun ». Dimanche, de 15 h à 23 h 20. Même format que histoire5.js.
const INDICES7={
 versionS:["« D'une traite »","Sylvie a dit à tout le monde qu'elle avait dormi de dix heures à cinq heures, d'une traite. Tu l'as vue debout, ou tu as vu son lit."],
 vuT:["Ce que Titouan a vu, en entier","Vendredi, à dix-huit heures une, pendant que tu te garais, Titouan a vu sa mère ouvrir le pilulier. Elle a remplacé un comprimé dans chaque case du soir."],
 film7:["Seize secondes","La vidéo de Bilal, jeudi. Sylvie fait monter Fabienne dans le break vert. Elle tient une page de cahier arrachée."],
 offre:["Quatre mille euros","Sylvie t'a tendu une enveloppe du Relais. Elle voulait que tu répondes « fatigué », demain, si on te demande."],
 aveuS:["Presque tout","Au milieu des draps, Sylvie a reconnu l'argent et les comprimés du soir. Elle a dit : « Je voulais juste qu'il dorme jusqu'à lundi. »"],
 carteDite:["Océane l'a dit","Océane a parlé elle-même des 1 800 €. Sylvie n'a plus rien pour la tenir."]
};
const VISITES7=["titou7","bilal7","oceane7","fab7"];
const APRES7=(s,ici)=>VISITES7.filter(k=>k==ici||s.hist.some(h=>h[0]==k)).length<3?"hub7b":"linge7";
const VU7=(s,k)=>s.hist.some(h=>h[0]==k);
// quelqu'un arrive-t-il à dix-huit heures pour prendre ta place ?
const RELEVE7=s=>!!(s.f.karineLache||s.f.remplaceDim&&!s.f.karineReste);
const SOIR7=s=>s.f.mort6?"vide7":"didier7";
// les sept preuves du jeu, relues au chapitre 8
const PREUVES=s=>[["comprime",PREUVE5(s)||s.f.remisPil||s.f.parole8],["analyse",s.f.montreBol8||s.f.bolOk||s.f.echantillon||s.ind.includes("presse")||s.f.noteGoute],["page",s.ind.includes("pageFab")],["banque",s.ind.includes("releve")||s.ind.includes("brule")],["video",s.f.video7],["aveu",s.f.aveu7],["infirmiere",s.f.infirmiere8]].filter(x=>x[1]).map(x=>x[0]);
const STORY7={
/* ---------------- la cuisine ---------------- */
cuisine7:{n:"Cinq versions, quatre chaises",h:"15 h 04",img:"c7-cuisine",c:0,r:1,amb:"table",jeu:"versions7",t:[
 "Il y a un rôti au milieu de la table. Un vrai, pas un petit. Sylvie l'avait mis au four à midi, parce qu'il était prévu, et personne n'a eu le courage de lui dire que ça n'avait plus de sens.",
 "Il est froid. Personne ne l'a coupé.",
 [F("mort6"),"La casquette de Didier est accrochée au dossier de sa chaise. On ne sait pas qui l'a mise là. On s'est tous assis ailleurs."],
 [F("part6"),"La chaise de Didier est vide. L'hôpital a rappelé : il râle, il mange, il rentre ce soir vers dix-neuf heures."],
 [F("reste6"),"Didier dort dans sa chambre, la porte ouverte. La docteure a appelé à quatorze heures pile. Il a décroché lui-même, et il lui a dit qu'elle dérangeait."],
 "Titouan|Elle a dit de réfléchir à nos versions, la gendarme.",
 "Océane|C'est pas des versions. Y a ce qui s'est passé, et c'est tout.",
 "Sylvie|Alors commence, ma puce.",
 "Chacun raconte sa nuit. Toi, tu écoutes. Tu as un avantage sur eux : tu l'as passée debout."],
 ch:[{l:"« Sylvie, le presse-ail n'est pas cassé. Et vous n'avez pas dormi. »",si:F("coinceS"),to:"hub7",big:1,i:"versionS",so:3,f:"accuseS7",m:"Tout le monde s'en souviendra.",r:["Elle pose son couteau bien parallèle à son assiette.","Sylvie|J'ai soixante heures de sommeil en retard. Je ne sais plus ce que j'ai dormi.","« Vous avez dit : d'une traite. »","Titouan s'est arrêté de mâcher. Il ne mangeait rien.","Sylvie|Mangez. Ça va être froid.","C'est déjà froid. Elle se lève, elle sort par la porte du jardin, et elle ne la ferme pas."]},
  {l:"« Océane. Les cours sur les somnifères, la carte de ton père, la cuisine à une heure. Tu expliques ? »",si:DOSSIERO,to:"hub7",big:1,tr:{oceane:-3},f:"accuseO7",m:"Océane s'en souviendra. Tout le monde aussi.",r:["Tu l'as dit calmement. Les pièces s'emboîtent si bien que tu as à peine eu besoin de respirer.","Océane devient blanche. Elle regarde sa tante.","Sylvie|Quels cours ? Quelle carte ?","Elle l'a dit avec une demi-seconde de retard. Elle savait. Tu le vois, et tu as déjà fini ta phrase.","Océane|C'est toi qui…","Elle ne va pas plus loin. Elle sort. On entend la fermeture éclair d'un sac, là-haut."]},
  {l:"« On a tous arrangé un peu. Moi, c'était en novembre. »",si:s=>s.ind.includes("retard"),to:"hub7",big:1,f:"ditJouve7",tr:{oceane:1,titouan:1},m:"Tout le monde s'en souviendra.",r:["Tu leur racontes Madame Jouve. La signature d'avance, le comprimé derrière la table de nuit.","Tu ne sais pas pourquoi tu fais ça. Peut-être pour que quelqu'un d'autre ait envie de commencer.","Océane|Moi, j'ai menti sur le frigo.","Titouan|Moi j'ai dit que j'avais rien entendu.","Sylvie regarde son rôti.","Sylvie|Eh bien. On est propres."]},
  {l:"Ne rien dire. Regarder qui débarrasse",to:"hub7",mu:1,f:"muet7",r:["Personne ne débarrasse. C'est la première fois. Le rôti reste au milieu de la table comme une question."]}],
 pr:{qui:"tous",dormir:{f:"ditDormir7",so:1,r:["« C'était quelque chose pour dormir. Dans ses comprimés. »","Titouan|Un truc de docteur ?","« Un truc de quelqu'un qui voulait qu'il dorme. »","Sylvie se sert un verre d'eau. Elle le remplit jusqu'au bord, et elle ne peut plus le soulever."]},requete:{f:"ditRequete7",tr:{titouan:1},r:["« Lundi à dix heures, il devait être assez fatigué pour ne plus décider. C'est écrit sur la feuille que tu devais signer, Océane. »","Titouan lit dans les yeux de tout le monde, un par un. Il a compris plus vite que toi, et depuis plus longtemps."]}}},

/* ---------------- l'après-midi : trois visites ---------------- */
hub7:{n:"Chacun dans un coin",h:"15 h 40",img:"couloirJ",c:1,r:1,amb:"maison",t:[
 "Il fait beau. Ça n'aide personne. Un carré de soleil traverse le couloir et s'arrête à la porte de Didier.",
 "Tout à l'heure, Sylvie t'a dit qu'elle aurait besoin de toi pour étendre du linge. À cinq heures. Elle a donné une heure, pour du linge.",
 "D'ici là, tu as le temps de voir trois personnes. Pas quatre. Il va falloir laisser quelqu'un de côté."],
 ch:[{l:"Titouan, dans la cabane du jardin",to:"titou7",big:1},{l:"Bilal, au garage",to:"bilal7",big:1},{l:"Océane, dans sa chambre",to:"oceane7",big:1},{l:"Fabienne, au téléphone",si:s=>s.ind.includes("numero")||s.f.pageSignee,to:"fab7",big:1}]},

hub7b:{n:"Il reste du temps",h:"16 h 20",img:"couloirJ",c:3,r:1,amb:"maison",t:[
 "Le carré de soleil a avancé de trois lattes. Dans la buanderie, une machine essore. Toute la maison tremble un peu.",[s=>VISITES7.filter(k=>VU7(s,k)).length>1,"Une personne encore. Après, il y a le linge."],[s=>VISITES7.filter(k=>VU7(s,k)).length<2,"Tu regardes tes mains. Tu as noté trois mots au stylo sur le pouce, pour ne pas les perdre."]],
 ch:[{l:"Titouan, dans la cabane du jardin",to:"titou7",big:1,si:s=>!VU7(s,"titou7")},{l:"Bilal, au garage",to:"bilal7",big:1,si:s=>!VU7(s,"bilal7")},{l:"Océane, dans sa chambre",to:"oceane7",big:1,si:s=>!VU7(s,"oceane7")},{l:"Fabienne, au téléphone",si:s=>(s.ind.includes("numero")||s.f.pageSignee)&&!VU7(s,"fab7"),to:"fab7",big:1}]},

titou7:{n:"La cabane",h:"15 h 55",img:"c7-cabane",c:2,r:0,amb:"vent",t:[
 "C'est une cabane pour un enfant de sept ans. Il en a quatorze. Il a les genoux sous le menton, et son bonnet touche le toit.",
 [F("mort6"),"Titouan|C'est tonton qui l'a faite. Il a dit : elle durera plus que moi. C'était pour rire."],
 [NON("mort6"),"Titouan|C'est tonton qui l'a faite. Y a que des vis, pas un clou. Il dit que les clous, c'est pour les feignants."],
 [F("promesseT5"),"Titouan|T'as promis. Que je n'y étais pour rien. Tu l'as dit à la gendarme ?","« Je lui ai dit. Et je le redirai demain. »"],
 [F("accuseO7"),"Titouan|C'est pas Océane.","Il te l'a jeté au visage avant même que tu t'assoies."],
 "Il a dessiné quelque chose dans la terre avec un bâton. Sept cases. Il efface avec son pied quand il voit que tu regardes."],

 ch:[{l:"« Raconte-moi vendredi. Dans l'ordre. »",si:PARLET,to:"hub7b",big:1,mini:"vendredi7",i:"vuT",f:"titouDit7",m:"Titouan s'en souviendra. Longtemps.",r:["Il a tout remis dans l'ordre. On dirait qu'il a posé un sac.","Titouan|C'était pendant que tu te garais. Tonton te faisait des signes. Il t'a fait recommencer, alors elle a eu le temps.","Il ne te le reproche pas. Il donne juste l'heure.","Titouan|Elle va aller en prison ?","« Je ne sais pas. »","Titouan|D'habitude, les adultes disent non."]},
  {l:"« Raconte-moi vendredi. »",si:s=>!PARLET(s),to:"hub7b",f:"titouRate7",r:["Titouan|Vendredi, y avait des poireaux. Non, c'était samedi, les poireaux.","Il parle longtemps des poireaux. Il en parle si bien que tu comprends qu'il ne parlera de rien d'autre.","Titouan|Si je te le dis, tu vas le dire. T'es comme ça, toi. Tu dis les choses."]},
  {l:"« Tu n'as rien à raconter. Je reste là un moment, c'est tout. »",to:"hub7b",big:1,mu:1,tr:{titouan:1},f:"assisT7",r:["Tu t'assois à moitié dehors, il n'y a pas la place. Vous regardez une fourmi traîner une miette de rôti. D'où elle la sort, mystère.","Titouan|Elle me fait des crêpes, le mercredi. Ma mère. Elle les rate, et on les mange quand même.","Il renifle.","Titouan|Tu peux pas dire que quelqu'un est méchant, si tu sais comment il rate les crêpes."]}],
 pr:{qui:"titouan",ail:{r:["« Le presse-ail, tu l'as entendu. Tu avais raison. »","Titouan|Je sais. J'ai une bonne oreille. C'est tonton qui le dit."]},boiteT:{tr:{titouan:1},r:["« Tu m'as dit que quelqu'un avait rouvert la boîte. »","Titouan|J'ai dit quelqu'un. J'aurais pu dire un monsieur. J'ai pas menti, tu vois. J'ai fait attention."]}}},

bilal7:{n:"Seize secondes",h:"16 h 05",img:"c7-bilal",c:2,r:2,amb:"garage",t:[
 [F("mort6"),"Bilal est assis par terre à côté de la mobylette. Il a remis le carburateur tout seul. Il ne l'a pas essayée."],
 [NON("mort6"),"Bilal frotte le réservoir de la mobylette avec sa manche. Il est déjà brillant."],
 [s=>s.ind.includes("video")||s.f.videoSue,"Bilal|Vous venez pour la vidéo.","« Je viens te voir. »","Bilal|Et pour la vidéo."],
 [s=>!(s.ind.includes("video")||s.f.videoSue),"Bilal|J'ai filmé un truc, jeudi. Avec Fabienne. J'en ai parlé à personne. On me voit rouler dessus, sans casque et sans permis."],
 "Il sort son téléphone. L'écran est fendu en étoile. Il ne te le donne pas.",
 "Bilal|Ma mère va me tuer. Après elle va me nourrir. Après elle va me retuer."],
 ch:[{l:"« Montre-la-moi. Je dirai que je savais, pour la mobylette. »",to:"hub7b",big:1,si:s=>(s.tr.bilal||0)>=0,mini:"video7",tr:{bilal:1},i:"film7",f:["video7","couvreB7"],m:"Bilal s'en souviendra.",r:["Il te l'envoie. Ton téléphone vibre dans ta main : une barre, juste assez.","Bilal|Elle a la page dans la main. J'avais jamais regardé jusque-là. Je m'arrêtais toujours au moment où on me voit pas trop mal.","Bilal|Vous direz que je conduis bien, quand même ?"]},
  {l:"« Demain, il y aura une adjudante. Tu pourrais la lui donner toi-même. »",to:"hub7b",big:1,mini:"video7",i:"film7",f:["video7","bilalVient"],tr:{bilal:1},m:"Bilal s'en souviendra.",r:["Il regarde l'image arrêtée. La main de Sylvie, la page, la portière.","Bilal|Devant tout le monde ?","« Avec un casque, si tu veux. »","Il rit. Puis il réfléchit.","Bilal|Dix heures. J'ai sport. Je dirai que j'ai mal au dos, comme Fabienne."]},
  {l:"« Garde-la. Ce n'est pas à toi de porter ça. »",to:"hub7b",f:"laisseB7",r:["Il range le téléphone. Il a l'air soulagé une seconde, et plus lourd la seconde d'après.","Bilal|Elle s'efface samedi. Je dis ça, je dis rien."]}]},

oceane7:{n:"Le sac à moitié fait",h:"16 h 10",img:"c7-oceane",c:2,r:3,amb:"maison",t:[
 [F("accuseO7"),"Elle jette des pulls dans son sac sans les plier. Elle ne s'arrête pas quand tu entres.","Océane|Y a un train à dix-huit heures vingt-deux. Tu peux dire à la gendarme que je suis en fuite, ça ira bien avec le reste."],
 [NON("accuseO7"),"Elle est assise par terre, le dos contre l'armoire. Autour d'elle, il y a des relevés, des tickets, une carte bancaire coupée en deux."],
 [F("mort6"),"Océane|Je lui avais rien dit. Pour l'école. Pour l'argent. Je me disais : lundi. On disait tous lundi."],
 [NON("mort6"),"Océane|Papa va se réveiller, et il faudra lui dire tout d'un coup. Je répète depuis une heure. Je commence toujours par la fin."]],
 ch:[{l:"« J'ai eu tort, tout à l'heure. Devant tout le monde. »",si:F("accuseO7"),to:"hub7b",big:1,f:"excuseO7",tr:{oceane:2},m:"Océane s'en souviendra.",r:["Elle s'arrête, un pull à la main.","Océane|T'as eu tort, ou t'as peur d'avoir tort ?","« Tort. J'ai vu la tête de ta tante quand j'ai parlé de la carte. Elle savait. Elle a fait semblant. »","Océane s'assoit sur le sac. Il fait un bruit d'air.","Océane|Ça fait trois mois qu'elle fait semblant. Elle est bonne, hein ?"]},
  {l:"« Dis-le toi-même, pour la carte. Avant que quelqu'un le dise pour toi. »",si:s=>s.ind.includes("carte")||s.f.parleCarte,to:"hub7b",big:1,i:"carteDite",f:"oceaneDira",tr:{oceane:1},m:"Océane s'en souviendra.",r:["Océane|À qui ?",[NON("mort6"),"« À lui. Ce soir. »"],[F("mort6"),"« À l'adjudante. Et à ta mère. »"],"Elle prend les deux moitiés de la carte. Elle les met bord à bord, sur son genou.","Océane|Mille huit cents euros. J'ai fait des courses, un mois de loyer, et une paire de bottes. C'est les bottes que j'arrive pas à dire.","Elle a déjà commencé. C'est comme ça que ça commence."]},
  {l:"« Tu crois toujours que c'est ton père qui se trompe ? »",to:"hub7b",f:"questionO7",tr:{oceane:1},r:["Océane|Non.","Elle le dit en regardant la porte.","Océane|Je sais qui c'est depuis samedi soir. J'arrive pas à faire la phrase. Je mets un nom, et après y a le verbe, et je m'arrête.","« Tu n'es pas obligée de la faire toute seule. »","Océane|Si. Un peu, si."]},
  {l:"L'aider à plier ses pulls",mu:1,to:"hub7b",tr:{oceane:1},f:"plieO7",r:["Vous pliez. Elle fait des carrés, toi des rouleaux. Elle regarde tes rouleaux avec pitié.","Au cinquième, elle ne range plus : elle ressort. Elle remet un pull dans l'armoire, puis un autre.","Océane|Je prends pas ce train."]}]},

fab7:{n:"Dimanche soir",h:"16 h 15",img:"c3-jardin",c:2,r:4,amb:"vent",t:[
 "Le fond du jardin, les deux barres. Tu ne regardes même plus le barbecue.",
 [F("fabLundi"),"Ça décroche avant la première sonnerie.","Fabienne|J'ai repassé la blouse. Je l'ai repassée deux fois. Alors ?"],
 [NON("fabLundi"),"Fabienne|C'est vous. Je savais que vous rappelleriez, vous êtes du genre."],
 [F("mort6"),"Tu lui dis. Tu entends quelque chose tomber, une cuillère, et la télé qu'on éteint.","Fabienne|À quelle heure ?","Elle veut savoir l'heure. Vingt-six ans de métier."],
 [NON("mort6"),"Tu lui racontes la nuit. Elle dit « mon Dieu » à tous les endroits où tu l'as pensé."]],
 ch:[{l:"« Venez demain. À dix heures. »",si:s=>s.f.fabLundi||s.f.pageSignee,to:"hub7b",big:1,f:"fabVient",m:"Fabienne s'en souviendra.",r:["Fabienne|Elle va porter plainte.","« Elle ne portera rien du tout. »","Un long silence. Une plante, qu'elle arrose, tu l'entends goutter.",[F("clesRendues"),"Fabienne|Il faudra m'ouvrir. J'ai rendu mes clés.","« Je serai à la porte. »"],[NON("clesRendues"),"Fabienne|Vous aurez mes clés ? Avec le tournesol ? Alors je sonnerai pas. Je déteste sonner."]]},
  {l:"« Qui aviez-vous prévenu, jeudi ? »",to:"hub7b",big:1,f:"fabNom",r:["Fabienne|Vous le savez.","« J'ai besoin que quelqu'un le dise. »","Fabienne|Madame Sylvie. À onze heures dix. Elle m'a remerciée. Elle m'a apporté mon sac elle-même. J'ai trouvé ça gentil, le sac.","Elle souffle dans l'appareil.","Fabienne|Voilà. C'est dit. J'ai cru que ça ferait plus de bruit."]},
  {l:"« Je voulais juste vous donner des nouvelles. »",to:"hub7b",f:"fabNouvelles",r:["Fabienne|C'est gentil. C'est rare, qu'on me donne des nouvelles. D'habitude, on me donne des dates de fin."]}]},

/* ---------------- le linge ---------------- */
linge7:{n:"Du linge à étendre",h:"17 h 08",img:"c7-linge",c:4,r:1,amb:"vent",sfx:"froisse",mini:"etend7",t:[
 "Trois draps, deux taies, un pyjama à rayures bleues. Le soleil est bas, le jardin sent la lessive et l'herbe mouillée.",
 [F("mort6"),"Ce sont ses draps. Elle les a lavés deux fois.","Sylvie|Il faut bien les laver. On ne va pas les laisser comme ça."],
 [NON("mort6"),"Sylvie|Ses draps. Il sera content d'avoir des draps qui sentent le dehors."],
 [F("accuseS7"),"Elle ne parle pas du déjeuner. Elle te tend un coin, comme hier soir."],
 [F("accuseO7"),"Sylvie|C'est courageux, ce que vous avez dit à table. Pour Océane. Je n'aurais pas osé.","Elle ne te regarde pas en le disant."],
 "Derrière le drap, on ne voit d'elle que ses chaussures et ses doigts. C'est peut-être pour ça qu'elle a choisi du linge."],
 ch:[{l:"Tenir la dernière pince",auto:1,to:"offre7",f:"ecouteS7",r:["Le drap se gonfle entre vous. Il ne reste qu'une pince, et elle est dans sa main."]}]},

offre7:{n:"Quatre mille euros",h:"17 h 26",img:"c7-offre",c:5,r:1,amb:"vent",t:[
 "Elle sort une enveloppe de la poche de son tablier. « LE RELAIS », avec un L et un R entrelacés. Elle est épaisse.",
 "Sylvie|C'est l'acompte d'un mariage. Pour août. Ils ne savent pas encore qu'il n'y aura pas de salle.",
 "Sylvie|Quatre mille. Comptez, si vous voulez.",
 [NON("mort6"),"Sylvie|Demain, le docteur va vous poser une question. Une seule, ils font toujours ça avec les aides. « Et vous, vous l'avez trouvé comment ? » Vous répondez : fatigué. C'est vrai, il est fatigué."],
 [F("mort6"),"Sylvie|Demain, elle va revenir, la gendarme. Elle va vous demander comment il était. Vous répondez : fatigué. C'est vrai. Il était fatigué.","Sa voix est toute plate. On dirait qu'elle lit."],
 "Sylvie|Un mot. Vous rentrez chez vous, et je trouve une solution. Je trouve toujours.",
 [F("photoS5"),"Tu penses à la photo du fond, celle qu'on ne voit pas à cause du saladier. Un garçon qui attend sur un parking, avec ses cours sur les genoux."],
 "L'enveloppe tremble un peu. C'est le vent. Il n'y a presque pas de vent."],
 ch:[{l:"Prendre l'enveloppe",to:"releve7",big:1,i:"offre",f:"argent7",so:-4,tr:{sylvie:3},m:"Sylvie s'en souviendra. Toi aussi.",r:["Elle ne la lâche pas tout de suite. Vous la tenez tous les deux.","Sylvie|Merci.","Puis elle fait une chose à laquelle tu ne t'attendais pas. Elle te remonte le col, comme à un enfant qui part à l'école.","Ça fait un poids idiot dans ta poche. Quatre mille euros, c'est beaucoup moins gros qu'on ne croit."]},
  {l:"« Non. »",to:"releve7",big:1,i:"offre",f:"refuse7",so:3,m:"Sylvie s'en souviendra.",r:["Tu l'as dit sans phrase autour. Elle attend la phrase. Il n'y en a pas.","Sylvie|Vous êtes jeune, ou quoi ? Vous croyez que ça sert à quelque chose, d'être honnête ? J'ai été honnête onze ans. Regardez.","Elle montre le jardin. Tu ne vois pas ce qu'elle montre. Elle non plus, à la fin."]},
  {l:"Faire semblant d'accepter, ton téléphone dans la poche",to:"releve7",big:1,mini:"feint7",i:"aveuS",f:["feint7","aveu7"],so:-2,tr:{sylvie:1},m:"Le téléphone s'en souviendra.",r:["Tu prends l'enveloppe entre deux doigts, par le coin. Dans ta poche, le téléphone enregistre depuis le deuxième drap.","Sylvie|Vous êtes quelqu'un de bien.","Tu as toutes ses phrases. Tu as aussi celle-là. Tu aimerais bien pouvoir effacer celle-là."]},
  {l:"« Dites-le-lui vous-même. Avant dix heures. »",si:s=>s.f.assisS||s.f.parleChez||s.f.photoS5||s.f.voitS6||s.f.drapOk||s.soup<=3,to:"releve7",big:1,i:"aveuS",f:"promesseS7",so:-1,tr:{sylvie:1},m:"Sylvie s'en souviendra.",r:[[NON("mort6"),"Sylvie|Lui dire quoi ? Bonjour Didier, tu sais, ton argent ?","« Oui. Exactement comme ça. »","Elle a un petit rire, qui se casse. Elle remet l'enveloppe dans son tablier.","Sylvie|Il m'attendait sur les parkings. Il ne m'a jamais demandé à quelle heure je sortais. Et moi, je lui compte ses cuillères.","Sylvie|Laissez-moi la nuit."],[F("mort6"),"Sylvie|Je ne peux plus lui dire.","« À Océane. À Titouan. »","Elle s'est assise dans l'herbe mouillée, d'un coup, entre deux draps.","Sylvie|Laissez-moi la nuit. S'il vous plaît. Une nuit."]]}],
 pr:{qui:"sylvie",vuT:{so:2,f:"trahitT",tr:{titouan:-2},r:["« Titouan vous a vue. Vendredi, à dix-huit heures une. »","Tout s'arrête. Même le drap.","Sylvie|Titouan ?","Tu viens de comprendre ce que tu as fait. C'est trop tard pour reprendre la phrase.","Sylvie|Il était dans l'escalier. Il est toujours dans l'escalier, ce gosse. Il a vu ça."]},vernon:{so:2,f:"ditVernon7",r:["« Le 3 février. À Vernon. À votre nom. »","Sylvie|J'avais fait quarante kilomètres pour que personne ne me voie. Et je me suis fait un ticket."]},releve:{so:2,f:"ditReleve7",r:["« Neuf mille euros en octobre. »","Sylvie|Ça, c'est octobre. Il y a eu d'autres mois."]}}},

/* ---------------- dix-huit heures ---------------- */
releve7:{n:"Dix-huit heures",h:"18 h 00",img:"c7-josiane",c:6,r:1,amb:"maison",sfx:"serrure",t:[
 "On sonne. Deux coups, puis un troisième, au cas où.",
 "Une dame est sur le perron, avec un manteau à carreaux et un gâteau sous une cloche en plastique.",
 [RELEVE7,"Josiane|Josiane ! C'est l'agence qui m'envoie, je vous remplace. J'ai fait un marbré. Il est où, le monsieur ? Et la notice des cachets ?","Elle a déjà un pied dans l'entrée. Elle parle depuis le portail, tu crois."],
 [s=>!RELEVE7(s),"Josiane|Josiane ! Je sais, je sais, c'est annulé, Karine m'a dit. Mais le gâteau était fait. Alors je l'apporte.","Elle regarde par-dessus ton épaule.","Josiane|Ça va, ici ? On dirait que quelqu'un vient de casser un plat."],
 [F("mort6"),"Personne ne l'a prévenue. Elle le lit sur ta figure. Elle serre son gâteau contre elle.","Josiane|Oh. Oh, mon petit."],
 [F("argent7"),"L'enveloppe est contre ta hanche. Tu as l'impression qu'elle fait du bruit."]],
 ch:[{l:"Lui donner les clés, et partir",si:RELEVE7,to:"part7",big:1,f:"parti7",m:"Tout le monde s'en souviendra.",r:["Tu poses les clés sur la table. Tu lui montres le placard, le cadenas, le numéro du 15 écrit sur un papier.","Josiane|Et y a des choses à savoir ?","Tu cherches par où commencer. Tu regardes l'heure du train."]},
  {l:"« Vous pouvez dire à Karine que je reste. Même sans paie. »",si:RELEVE7,big:1,to:"didier7",f:"reste7",tr:{didier:1,titouan:1,oceane:1},m:"Tout le monde s'en souviendra.",r:["Josiane te regarde, puis elle regarde derrière toi. Titouan est dans l'escalier. Océane est à la porte de la cuisine. Personne ne dit rien.","Josiane|Ah. D'accord. C'est une maison comme ça.","Elle te met le gâteau dans les bras.","Josiane|Moi, je n'ai vu personne. J'ai crevé en route. Je suis nulle pour changer une roue, tout le monde vous le dira."]},
  {l:"Prendre le gâteau, et lui dire merci",si:s=>!RELEVE7(s),big:1,to:"didier7",f:"marbre7",r:["Josiane|Vous avez une petite mine. Coupez-vous une grosse part.","Elle repart en faisant au revoir à toutes les fenêtres. Titouan mange trois tranches debout. C'est la première fois qu'il mange depuis hier."]},
  {l:"« Vous avez cinq minutes ? Il faut que quelqu'un sache. »",si:s=>!RELEVE7(s),to:"didier7",f:"ditJosiane",r:["Tu lui racontes sur le perron, à toute vitesse. Elle a posé le gâteau par terre pour mieux écouter.","Josiane|J'en ai eu une, comme ça. Il y a dix ans. Je n'ai rien dit. J'y pense quand je fais la vaisselle.","Elle te serre le bras, très fort.","Josiane|Si on vous demande, vous me l'avez raconté dimanche, à dix-huit heures. Je le dirai."]}]},

part7:{n:"Dix-huit heures vingt-deux",h:"18 h 22",img:"c7-gare",c:7,r:3,amb:"vent",t:[
 "Le quai est vide. Ta voiture n'a pas voulu démarrer, évidemment, et tu n'as demandé à personne d'écouter le moteur.",
 "Ton sac est plus léger qu'à l'aller. Tu as oublié tes lunettes de soleil, ou un livre. Quelque chose est resté là-bas.",
 "Le téléphone vibre. Un numéro que tu ne connais pas.",
 "Josiane|C'est encore moi. Juste une question. Les comprimés, le soir… il y en a combien, normalement ?"],
 ch:[{l:"« Quatre. Comptez-les. Et regardez ce qu'ils ont au dos. »",to:"fin7",big:1,f:"ditJosiane2",r:["Josiane|Au dos ?","« Au dos. »","Le train arrive. Tu cries le reste. Tu ne sauras pas ce qu'elle a entendu."]},
  {l:"« Quatre. »",to:"fin7",f:"taitJosiane",r:["Josiane|Quatre. Parfait. Bonne route !","Le train arrive. Il est à l'heure. C'est la seule chose à l'heure de tout le week-end."]}]},

/* ---------------- le soir ---------------- */
didier7:{n:"Cinq mots",h:"19 h 10",img:"c7-didier",c:8,r:1,amb:"maison",jeu:"cinq7",t:[
 [F("part6"),"~porte","Un taxi blanc. Océane fait le tour pour lui ouvrir. Il descend tout seul, avec un bracelet en plastique au poignet et un sac de la pharmacie de l'hôpital.","Didier|Ils ont de la purée en poudre. En poudre. Dans un hôpital."],
 [F("reste6"),"Il s'est levé à dix-huit heures. Il a demandé pourquoi il y avait du soleil sur du linge et pas de musique."],
 "Il est assis à la table de la cuisine. Il est pâle, mais ses yeux ne lâchent rien.",
 "Didier|Demain, dix heures. Je sais ce qu'ils demandent. Ils donnent cinq mots, ils te parlent d'autre chose, et après ils veulent les cinq mots. L'infirmière me l'a fait deux fois.",
 "Didier|Vas-y. Toi aussi, tu joues. C'est pas juste, sinon."],
 max:2,to:"cassette7",fin:["Didier|Bon. Je vais me coucher. Et ce soir, c'est toi qui comptes, et c'est moi qui regarde.","Un rose, une gélule, un gros blanc, un petit avec un trait. Il les regarde un par un, des deux côtés. Puis il te regarde, toi, et il avale."],
 ch:[{l:"« C'est Sylvie. »",big:1,si:s=>s.ind.includes("vuT")||s.ind.includes("aveuS")||s.ind.includes("offre")||s.f.fabNom||s.f.accuseS7,f:"ditVerite7",tr:{didier:1},m:"Didier s'en souviendra.",r:["Il ne sursaute pas. Il pousse une miette du bout du doigt, jusqu'au bord de la table.","Didier|Un salaud, j'aurais su faire.","Le frigo démarre. Vous l'écoutez tous les deux.","Didier|Elle avait seize ans. Elle me payait en gâteaux.",[F("promesseS7"),"« Elle m'a demandé la nuit. Pour vous le dire elle-même. »","Didier|Alors tu m'as rien dit. On va faire comme ça."],[NON("promesseS7"),"Didier|Tu le diras, demain ?","« Et vous ? »","Il n'a pas répondu. Il a remis la miette au milieu."]]},
  {l:"« C'est Océane. »",si:s=>s.f.accuseO7&&!s.f.excuseO7,f:"ditFaux7",tr:{didier:-2,oceane:-1},m:"Didier s'en souviendra.",r:["Didier|Non.","« Il y a les cours, la carte, le… »","Didier|Non.","Il s'est levé. Il tient debout sans la canne, de colère.","Didier|Ma fille, elle me volerait mon portefeuille. Elle me volerait pas mes matins."]},
  {l:"« Dites-lui, Océane. »",si:F("oceaneDira"),big:1,f:"carteD7",tr:{oceane:1,didier:1},m:"Océane s'en souviendra.",r:["Elle est contre le frigo. Elle commence par les bottes. Puis le loyer. Puis l'école. Elle fait tout à l'envers.","Didier l'écoute sans bouger. À la fin, il regarde ses pieds.","Didier|C'est celles-là ? Les bottes ?","Océane|Oui.","Didier|Elles sont bien.","Il ouvre le bras gauche. Elle met un moment à comprendre que c'est pour elle."]},
  {l:"« Et les roses ? Vous allez les prendre, maintenant ? »",sa:1,f:"rosesFini",tr:{didier:1},r:["Didier|La petite docteure m'a montré le chiffre. J'en ai vu, des compteurs dans le rouge. Jamais avec moi dessous.","Il ouvre le sac de l'hôpital, il sort une boîte neuve, et il la pose devant toi.","Didier|Je te l'ai fait payer, mon mensonge. T'as signé dessous. Pardon."]},
  {l:"« Demain, si on me demande comment je vous ai trouvé, je dis quoi ? »",f:"demandeD7",tr:{didier:1},r:["Il réfléchit, vraiment.","Didier|Dis que je t'ai appris à te garer."]},
  {l:"Ne rien lui dire, pour l'enveloppe",si:F("argent7"),mu:1,f:"taitArgent",me:1,r:["Didier|T'as froid ? Tu gardes la main dans ta poche.","« Un peu. »","Il se lève, et il va monter le radiateur. Pour toi."]}],
 pr:{qui:"didier",releve:{f:"didierArgent",tr:{didier:1},r:["Il lit les trois lignes. Il les relit avec le doigt.","Didier|Soixante-trois mille, en tout. J'ai fini par compter tout seul. Je voulais que quelqu'un d'autre compte."]},carteDite:{r:["Didier|Je le savais, pour la carte. La banque m'avait écrit, en novembre. J'attendais qu'elle me le dise. J'ai de la patience, moi, avec les gens qui bafouillent."]}}},

cassette7:{n:"Au cas où",h:"20 h 25",img:"cassettes",c:9,r:0,amb:"maison",mini:"voix7",t:[
 "Tu crois qu'il dort. Il t'appelle. Pas avec la clochette, avec ton prénom.",
 "Didier|{p}. Viens voir. Ferme.",
 "Il a sorti le magnétophone. Il a mis une cassette neuve dedans. Il l'a prise par le mauvais bout, il l'a retournée, il n'a pas demandé d'aide.",
 "Didier|D'habitude, j'enregistre des moteurs qui vont mourir. Pour qu'il en reste quelque chose.",
 "Didier|Demain matin, si je suis dans le brouillard, tu leur fais écouter. Comme ça ils entendront celui du soir.",
 "Il appuie sur la touche rouge. La bande tourne. Il regarde la bande tourner, et il a oublié de parler."],
 ch:[{l:"La cassette est entière",auto:1,to:"nuit7",f:"cassetteOk",tr:{didier:1},m:"La cassette s'en souviendra.",r:["Clac.","Il écrit dessus, de la main gauche. DIDIER, 61 ANS, TOURNE BIEN. Il manque un N à « tourne », et il en rajoute un par-dessus.","Didier|Garde-la. Moi, je vais la ranger, et je ne saurai plus où."]},
  {l:"On entend ta voix par-dessus la sienne",auto:1,to:"nuit7",f:"cassetteSouffle",r:["Clac. Il rembobine. Il veut s'écouter.","On l'entend chercher. On t'entend trouver, juste avant lui, à chaque fois.","Didier|On dirait que c'est toi qui es malade.","Il rit. Mais il garde la cassette de son côté du lit."]}]},

vide7:{n:"Le tiroir de la table de nuit",h:"19 h 10",img:"c7-vide",c:8,r:2,amb:"nuit",jeu:"objets7",t:[
 "Les pompes funèbres ont laissé une liste. Une tenue, et « quelques objets personnels, si la famille le souhaite ».",
 "Océane te l'a tendue sans un mot. Elle s'est assise sur le lit. Titouan est par terre, le dos contre l'armoire.",
 "Océane|Je sais pas quoi prendre. Tu l'as connu deux jours. Choisis avec nous.",
 "Dans le tiroir, il y a une vie de garagiste. Rien ne vaut plus de dix euros."],
 max:2,to:"nuit7",fin:["Océane ferme le tiroir. Il coince. Il faut le soulever un peu, à gauche. Elle le sait, elle le fait sans regarder."],
 ch:[{l:"« Il avait raison. Du début à la fin. »",big:1,f:"ditRaison7",tr:{oceane:1,titouan:1},m:"Ils s'en souviendront.",r:["Titouan|Pour quoi ?","« Pour les comprimés. Il l'avait dit au facteur. »","Océane rit en pleurant. Ça fait un bruit horrible, et ça lui fait du bien.","Océane|Il l'a dit à tout le monde. On trouvait ça mignon."]},
  {l:"« C'est moi qui ai porté le plateau. »",si:F("donneTout"),big:1,f:"avoue7",tr:{oceane:1},m:"Océane s'en souviendra.",r:["Tu le dis à la liste, pas à eux.","Océane met longtemps à répondre.","Océane|Je sais. J'étais là. Je regardais la compote.","Elle pose sa main sur la liste, à côté de la tienne.","Océane|On était cinq, dans cette pièce."]},
  {l:"« J'aurais dû appeler plus tôt. »",f:"regret7",r:["Personne ne dit le contraire. Personne ne dit que si. Titouan te passe la moitié de sa part de marbré."]},
  {l:"« Il m'a appris un truc. Pour les moteurs. »",mu:0,sv:null,f:"raconte7",tr:{oceane:1,titouan:1},r:["Tu leur racontes la vis qui se serre en dernier, l'oreille posée sur le capot, le client de six heures qui revient toujours. Tu les racontes mal. Titouan te corrige.","Au bout d'un moment, vous êtes trois à le corriger, lui, comme s'il était là."]}]},

/* ---------------- la nuit ---------------- */
nuit7:{n:"Une enveloppe pour demain",h:"22 h 06",img:"c7-nuit",c:10,r:1,amb:"nuit",mini:"cache7",t:[
 "Tu étales tout sur les dauphins. Deux jours et demi de poches vidées.",
 [s=>PREUVES(s).length>=4,"Ça fait beaucoup. Mis côte à côte, ça ne ressemble plus à une impression. Ça ressemble à un dossier."],
 [s=>PREUVES(s).length>=2&&PREUVES(s).length<4,"Ça tient dans une seule main. Ça commence à raconter quelque chose, à condition de le raconter bien."],
 [s=>PREUVES(s).length<2,"Ça ne fait pas grand-chose. Une impression, surtout. Madame Aubry disait qu'une impression, ça se garde mal."],
 [F("argent7"),"Et puis il y a l'enveloppe du Relais. Tu ne l'as pas mise avec le reste."],
 "Quelqu'un marche dans la maison. Il faut que tout ça tienne jusqu'à dix heures."],
 ch:[{l:"La cachette tient",to:"fin7",auto:1,f:"cacheOk",r:["Tu reviens par le couloir, sur les lattes qui brillent. Personne ne t'a entendu. Tu commences à bien connaître cette maison."]},
  {l:"Quelqu'un a ouvert la cachette",to:"fin7",auto:1,f:"cacheVue",so:1,r:["À onze heures, tu retournes vérifier. Tout est là. Rien ne manque.","Mais les papiers sont rangés par taille. Toi, tu les avais mis en vrac."]}]},

fin7:{n:"Quelqu'un devant la porte",h:"23 h 20",img:"c7-fin",variante:s=>s.f.parti7?"c7-gare":"c7-fin",c:11,r:1,amb:"nuit",fin:1,t:[
 [F("parti7"),"Le train roule dans le noir. Dans la vitre, il n'y a que ton visage et le reflet des sièges.","Demain, à dix heures, un médecin va entrer dans une cuisine orange. Il posera sa question à quelqu'un d'autre.",[F("argent7"),"Tu comptes les billets, une fois, dans les toilettes du train. Il y a bien quatre mille euros. Tu les recomptes. Comme si le compte pouvait ne pas être bon."],[NON("argent7"),"Tu cherches dans ta poche, et tu trouves un petit ticket de vestiaire, ou de pharmacie, tout mou. Tu le gardes."]],
 [NON("parti7"),"Tu n'arrives pas à dormir. Tu te lèves boire un verre d'eau. Un vrai.",
  [NON("mort6"),"Sylvie est assise par terre, dans le couloir, le dos contre la porte de son frère. Elle a les genoux remontés, comme une fille qui attend qu'on l'emmène quelque part."],
  [F("mort6"),"Sylvie est assise par terre, dans le couloir, le dos contre la porte de la chambre vide. Elle a gardé son manteau."],
  "Elle tient l'enveloppe du tribunal sur ses genoux, avec un stylo posé dessus. Elle ne lève pas la tête.",
  [F("promesseS7"),"Sylvie|Je répète.","Tu entends ses lèvres bouger. Tu ne comprends que le premier mot, et c'est « Didier »."],
  [F("argent7"),"Sylvie|Un mot. Vous vous souvenez ? Un seul."],
  [s=>!s.f.promesseS7&&!s.f.argent7,"Sylvie|Demain, à cette heure-ci, ce sera fini. D'une façon ou d'une autre. Vous ne trouvez pas ça reposant ?"],
  "Derrière la fenêtre, le pyjama à rayures sèche encore, tout seul sur le fil. Quelqu'un a oublié de le rentrer."]],ch:[]}
};
VISITES7.forEach(k=>{STORY7[k].versSi=s=>APRES7(s,k);STORY7[k].ch.forEach(c=>delete c.to);STORY7[k].max=1;STORY7[k].to="hub7b"});
STORY7.releve7.versSi=s=>s.f.parti7?"part7":SOIR7(s);
STORY7.releve7.ch.forEach(c=>{delete c.to});STORY7.releve7.max=1;STORY7.releve7.to="didier7";
const H7={};for(const k of VISITES7)H7[k]=["15 h 50","16 h 15","16 h 42"];
for(const k in H7)Object.defineProperty(STORY7[k],"h",{enumerable:true,get(){try{const l=[...new Set(JEU.S.s.hist.map(h=>h[0]).filter(x=>H7[x]))],i=l.indexOf(k);return H7[k][Math.min(2,i<0?l.length:i)]}catch{return H7[k][0]}}});
// Titouan parle si on lui a donné une raison de le faire
function PARLET(s){return !s.f.accuseO7&&(s.f.promesseT5||(s.tr.titouan||0)>=2)||(s.tr.titouan||0)>=3}
// de quoi accuser Océane : les apparences suffisent
function DOSSIERO(s){return ["carte","cours","ecoleFinie","ecole"].filter(i=>s.ind.includes(i)).length>=1&&(s.ind.includes("debout")||s.ind.includes("filmPli")||s.ind.includes("odeur"))}

Object.assign(self.DEDUC,{
 traite:{de:[["versionS"],["litFait","debout","presse","appelS"]],n:"Sa nuit ne tient pas",t:"Elle a dormi d'une traite, dans un lit resté bordé, avec un verre d'eau à une heure du matin. Une version qui ne tient pas, c'est déjà presque un aveu.",ou:"À garder pour demain."},
 paie:{de:[["offre"],["saisie","erreur","releve"]],n:"Elle paie avec ce qu'elle n'a plus",t:"Quatre mille euros d'un mariage qui n'aura pas lieu, quand on a un huissier dans sa cuisine. Il faut avoir très peur d'un seul mot.",ou:"À garder pour demain."}
});
{const A={titou7:"Va voir dans la cabane.",bilal7:"Va au garage.",oceane7:"Monte voir Océane.",fab7:"Il faut le numéro de Fabienne.",part7:"Il faut que quelqu'un prenne ta place.",didier7:"Didier doit être là, le soir.",cassette7:"Didier a encore quelque chose à te demander.",vide7:"Il est trop tard pour Didier."};for(const k in A)STORY7[k].aide=A[k]}
