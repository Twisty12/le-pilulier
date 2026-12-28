// Chapitre 2 : « La boîte à café ». Même format que histoire1.js. Une scène avec « issues » finit par un choix automatique.
const INDICES2={
 roses:["Vingt-deux comprimés roses","Didier cache son comprimé pour la tension dans une vieille boîte à café. Il ne l'a pas pris une seule fois depuis le 5 février."],
 debut:["Le 5 février","C'est le premier soir où Didier a caché son comprimé. C'est aussi le premier matin où Fabienne a écrit « dur à réveiller »."],
 avaleblanc:["Il avale le petit blanc","Didier jette le rose, mais il avale le petit blanc tous les soirs. « Celui-là, il passe tout seul. »"],
 portable:["Le portable en réparation","Le téléphone de Didier est chez le réparateur depuis décembre. Il n'y a pas de réparateur sur la place, il a fermé l'an dernier."],
 ecole:["Le mot qu'Océane cherchait","Océane est en école d'infirmière, mais elle n'a pas su dire quel professeur la suit en ce moment."],
 phares:["Une voiture sans phares","À une heure du matin, la voiture de Sylvie s'est arrêtée devant la maison, phares éteints. Personne n'est descendu."],
 pasquier:["Madame Pasquier","Lundi à 14 h, à la banque, Didier veut reprendre la main sur ses comptes. C'est Sylvie qui s'en occupe depuis juin."]
};
const STORY2={
reveil:{n:"Les dauphins",h:"23 h 38",img:"reveil",c:0,r:1,amb:"nuit",t:[
 "Tu dors depuis vingt minutes sous une couette avec des dauphins quand quelque chose tombe dans la cuisine.",
 "Pas quelque chose de lourd. Une cuillère, peut-être.",
 "Tu attends. Une chaise racle le sol, très lentement, comme si quelqu'un la portait pour ne pas qu'elle racle.",
 [F("clochette"),"La clochette n'a pas sonné. Didier l'a sûrement oubliée. Ou alors il ne voulait pas que tu viennes."],
 [F("cleGarage"),"Tu penses à la clé du garage, sous l'oreiller de Didier."],
 [F("refuseCle"),"Didier t'avait demandé quelque chose à garder près de lui. Tu avais dit non."],
 "Ton téléphone n'a toujours pas de réseau. Il est 23 h 38, et tu es en chaussettes."],
 ch:[{l:"Y aller sans faire de bruit",to:"lattes"},
  {l:"Appeler : « Didier ? »",to:"porteO",f:"appele",r:["« Didier ? »","Dans la cuisine, plus rien. Le silence de quelqu'un qui retient sa respiration.","C'est une autre porte qui s'ouvre."]}]},

lattes:{n:"Le parquet",h:"23 h 40",img:"c2-couloir",c:1,r:0,amb:"nuit",mini:"lattes",t:[
 "Neuf mètres de couloir. Titouan avait compté sept pas entre ta porte et celle de Didier, mais il fait des grands pas.",
 "Les lattes ternes sont celles sur lesquelles tout le monde marche. Elles grincent. Celles qui brillent encore un peu n'ont presque jamais servi."],
 ch:[{l:"Arriver sans bruit",to:"cuisineN",auto:1,f:"silence",r:["La porte de la cuisine est entrouverte. Tu pousses avec un doigt."]},
  {l:"Faire grincer le couloir",to:"porteO",auto:1,f:"grince",sfx:"grince",r:["La dernière latte fait un bruit de canard qu'on écrase.","Une porte s'ouvre derrière toi."]}]},

porteO:{n:"Océane en tee-shirt",h:"23 h 41",img:"porte",c:2,r:0,amb:"nuit",t:[
 "Océane passe la tête. Elle a un tee-shirt « Interclubs de judo 2019 » et la marque de l'oreiller sur la joue.",
 "Océane|C'est papa ?",
 "Océane|Il se lève toujours la nuit. Il va pisser, il se perd, il mange du beurre. Laisse, j'y vais."],
 ch:[{l:"« Va dormir, je m'en occupe. »",to:"cuisineN",tr:{oceane:1},f:"oceaneDort",m:"Océane s'en souviendra.",r:["Elle hésite, avec un pied déjà dans le couloir.","Océane|Vraiment ? Bon, t'as l'habitude, toi. Merci.","Elle referme. Tu entends le lit encaisser d'un seul coup."]},
  {l:"« Tu te lèves souvent pour lui ? »",to:"cuisineN",i:"ecole",f:"demandeEcole",r:["Océane|Quand je suis là. Et en cours, je pense qu'à ça. Enfin, en cours.","« C'est qui, ton prof, en ce moment ? »","Tu as demandé ça pour être aimable. Elle ouvre la bouche, et rien ne vient.","Océane|C'est… ça change tout le temps. Bonne nuit."]}]},

cuisineN:{n:"Pas de lumière",h:"23 h 43",img:"cuisine2",c:3,r:1,amb:"nuit",t:[
 [F("silence"),"Didier vient de se rasseoir, trop vite. Au-dessus de lui, la porte du placard du haut se balance encore. Il pose les mains bien à plat, comme si elles avaient toujours été là."],
 [NON("silence"),"Didier est assis à la table, dans le noir, les mains bien à plat. Il a l'air d'attendre un train."],
 "La lampe du four éclaire une chaussette, un pied nu et une cuillère par terre.",
 "Didier|Je cherchais l'heure.",
 "« Dans le placard ? »",
 "Didier|Elle est quelque part.",
 "Il s'appuie au dossier. Il cligne des yeux longtemps, trop longtemps. Il a dormi deux heures, et on dirait qu'il sort d'une piscine.",
 "Didier|Fais-moi un café."],
 max:2,to:"decide",fin:"Didier|Bon. Et ce café ?",
 ch:[{l:"« Vous n'avez pas droit au café. »",r:["Didier|J'ai pas le droit au café, au sel, au garage, au téléphone et aux œufs. Les œufs, je sais même pas pourquoi.","Didier|J'ai le droit au yaourt."]},
  {l:"« Pourquoi vous voulez rester éveillé ? »",f:"pourquoiCafe",tr:{didier:1},m:"Didier s'en souviendra.",r:["Il regarde la table. Il répond à la table.","Didier|Parce que là, je suis là. Je suis lent, mais je suis là.","Didier|Si je me rendors, demain matin c'est l'autre qui se lève. Celui qui trouve pas la salle de bains.","Il a dit ça comme on parle d'un voisin."]},
  {l:"« Vous vouliez attraper quoi ? »",si:F("silence"),f:"vuPlacard",r:["Didier|Rien. Du sucre.","Le sucre est sur la table. Il est devant lui.","Didier|De l'autre sucre."]},
  {l:"Ramasser la cuillère",r:["Tu te baisses. Sous la table, il y a sa canne, un bouchon et une carte à jouer, un sept de pique.","Didier|Ah ! Le voilà, lui ! Je joue avec cinquante et une cartes depuis Noël."],f:"sept"}]},

decide:{n:"Un petit noir",h:"23 h 49",img:"cuisine2",c:4,r:1,amb:"nuit",t:[
 "Il ne supplie pas. Il te regarde avec un sourcil plus haut que l'autre, et il attend.",
 [F("sel"),"Didier|T'as bien passé le sel."],
 [F("croitDidier"),"Didier|T'as dit que tu me croyais. Ça vaut bien une tasse."],
 [F("croitPas"),"Didier|T'as qu'à écrire que je suis fou et que j'ai soif."],
 "Le café est en haut, à gauche, derrière la farine. Il l'a dit un peu vite, puis il a froncé les sourcils, comme s'il venait de se tromper."],
 ch:[{l:"« Un demi. Et on n'en parle pas. »",to:"boite",tr:{didier:1},f:"cafeOui",m:"Didier s'en souviendra.",r:["Didier|Un demi. Attends, je vais me lever, je sais où il est…","« Restez assis. »","Didier|Non mais je vais te le…","Tu as déjà ouvert le placard."]},
  {l:"« Je vous fais du déca. »",to:"boite",f:"deca",r:["Didier|Du déca. C'est comme danser avec sa sœur.","Il se redresse d'un coup.","Didier|Laisse, je vais le chercher.","Mais tu as déjà ouvert le placard."]},
  {l:"« Non. Une tisane, à la rigueur. »",to:"boite",tr:{didier:-1},f:"cafeNon",r:["Didier|Une tisane.","Il se lève. Il se lève vraiment, sans canne, en s'accrochant au frigo.","Didier|Chez moi, je me fais mon café.","Tu arrives au placard avant lui, surtout pour qu'il ne tombe pas."]}]},

boite:{n:"L'étagère du haut",h:"23 h 52",img:"etagere",c:5,r:1,amb:"nuit",mini:"regarde",t:[
 "Six boîtes en fer, alignées au millimètre. C'est Sylvie qui range ici, pas de doute.",
 "Regarde bien l'ordre. Il faudra tout remettre pareil."],
 ch:[{l:"Prendre la boîte à café",to:"compteR",auto:1,r:["Elle est légère. Elle ne sent pas le café.","Et elle fait un drôle de bruit. Un petit bruit sec, comme des grains de riz. Comme des bonbons.","Didier|Pas celle-là.","Didier|Le café est dans la verte."]}]},

compteR:{n:"Pas du café",h:"23 h 54",img:"roses",c:6,r:1,amb:"nuit",mini:"roses",t:[
 "Tu la renverses sur la toile cirée, doucement.",
 "Des comprimés roses. Un M au dos. Certains ont blanchi sur les bords, comme s'ils avaient fondu un peu dans une bouche.",
 "Didier ne dit rien du tout. C'est la première fois depuis que tu le connais."],
 ch:[{l:"Tu as compris depuis quand",to:"aveu",auto:1,i:"roses",r:["Le 5 février.",[s=>s.ind.includes("avant"),"Tu as déjà vu cette date. Dans le cahier de Fabienne : « Dur à réveiller. Bouche sèche. M'a appelée Corinne. »"],[s=>!s.ind.includes("avant"),"Trois semaines. C'est exactement ce que Sylvie a dit à table : « Tous les jours, depuis trois semaines à peu près. »"],"Il arrête son traitement, et il se met à tout mélanger. Le même jour.","Sylvie avait raison, alors. Et Océane. Et Karine, et tout le monde."]}]},

aveu:{n:"Le rose",h:"0 h 01",img:"aveu",c:7,r:1,amb:"nuit",t:[
 "Didier|C'est pas ce que tu crois.",
 "Didier|Enfin si, c'est ce que tu crois. Mais pas pour ce que tu crois.",
 "Il pousse un comprimé avec l'index, jusqu'au bord d'un carreau.",
 "Didier|Le rose, c'est pour la tension. Quand je le prends, j'ai les jambes en laine et j'ai envie de m'asseoir par terre au supermarché. J'ai soixante et un ans, pas cent dix.",
 "Didier|Si Sylvie voit ça, elle le montre au docteur, et lundi c'est plié. Je signe là où elle met le doigt, jusqu'à la fin de mes jours."],
 max:3,to:"cafetiere",fin:["Il remet les comprimés dans la boîte, un par un, avec la main gauche.","Didier|Bon. Il est où, mon café ?"],
 ch:[{l:"« Vous savez ce que vous risquez ? »",f:"risque",r:["Didier|Un deuxième. Oui. Merci. J'ai fait le premier, je te rappelle.","Il a parlé plus fort qu'il ne voulait. Vous regardez tous les deux le plafond, vers la chambre de Titouan.","Didier|Le premier, j'ai rien senti. J'ai juste vu la clé de douze tomber, et c'était ma main qui l'avait lâchée."]},
  {l:"« Et les trois autres, vous les prenez ? »",i:"avaleblanc",f:"demandeBlanc",r:["Didier|Ben oui. Je suis pas idiot.","Didier|La gélule, c'est pour l'estomac. Le gros, je sais plus, mais il a une bonne tête. Et le petit blanc, il passe tout seul.",[s=>s.ind.includes("marque"),"Le petit blanc. Celui qui a une lune au dos."],"Didier|C'est du petit blanc que je me méfie, d'ailleurs. Je l'ai dit à tout le monde. Mais bon, s'il est sur l'ordonnance…"]},
  {l:"« Fabienne était au courant ? »",f:"fabRoses",r:["Didier|Elle a trouvé la boîte mercredi. Elle voulait faire du café, elle aussi. Faut croire que c'est une mauvaise planque.","Didier|Elle m'a passé un savon. Et après elle a dit : c'est pas ça qui vous fait dormir comme ça, Didier. Ça devrait être le contraire.","Il répète la phrase plus lentement, comme s'il l'entendait pour la première fois.","Didier|Ça devrait être le contraire."],i:"debut"},
  {l:"« Vous m'avez menti, tout à l'heure. »",tr:{didier:-1},f:"reproche",r:["Tu lui as donné quatre comprimés, il en a avalé trois, et il t'a demandé si ça allait, chef.","Didier|Oui.","Didier|Tu m'aurais laissé faire, si je l'avais dit ?","Il attend vraiment la réponse. Tu n'en as pas de bonne."]}]},

cafetiere:{n:"La cafetière italienne",h:"0 h 09",img:"cafetiere",c:8,r:1,amb:"nuit",mini:"cafe",t:[
 [F("cafeNon"),"Tu as dit non au café. Mais il est minuit passé, il y a vingt-deux comprimés sur la table, et tu en veux un aussi."],
 [F("deca"),"Le déca est périmé depuis 2021. Tant pis pour le déca."],
 "La cafetière est une vieille italienne en alu. Quand elle a fini, elle siffle comme un train.",
 "Didier|Faut couper juste avant. Pas trop tôt, sinon c'est de l'eau. Et pas trop tard, sinon tu réveilles le département."],
 ch:[{l:"Couper juste à temps",to:"tartine",auto:1,tr:{didier:1},f:"bonCafe",r:["Didier sent la tasse avant de boire. Il ferme les yeux.","Didier|Oh la vache.","Il boit une gorgée minuscule, et il en garde le goût le plus longtemps possible."]},
  {l:"Couper trop tôt",to:"tartine",auto:1,f:"cafeEau",r:["Didier|C'est une tisane.","Il la boit quand même, jusqu'au fond."]},
  {l:"Laisser siffler",to:"tartine",auto:1,sfx:"siffle",f:"cafeSiffle",r:["La cafetière hurle. Tu la prends à pleine main, tu la lâches, tu la reprends avec un torchon.","À l'étage, un lit grince. Puis des pas. Puis plus rien.","Didier rit sans bruit, les épaules secouées, les larmes aux yeux.","Didier|Le département, je t'avais dit."]}]},

tartine:{jeu:"beurre",n:"Le beurre salé",h:"0 h 12",img:"tartine",c:9,r:1,amb:"nuit",t:[
 "Didier|Y a du pain ?",
 "Il y a du pain. Il y a aussi du beurre salé, caché derrière les yaourts, dans une boîte marquée « margarine ».",
 "Didier|C'est Sylvie qui l'achète. Elle le met dans la mauvaise boîte exprès. Officiellement, j'en ai pas.",
 "Tu tartines, il tient l'assiette pour qu'elle ne tourne pas. Vous avez l'air de deux gamins.",
 "Didier|Quand on était petits, c'est elle qui piquait et c'est moi qui prenais. À neuf ans, elle a sorti la 4L du père de la grange. Elle voyait pas au-dessus du volant.",
 "Didier|Elle a fini dans le poulailler. J'ai dit que c'était moi."],
 max:3,to:"cartes",fin:["Il ramasse les miettes du bout du doigt, une par une, en commençant par les grosses.","Didier|Bon. On joue ?"],
 ch:[{l:"« Vous vous entendez bien, tous les deux ? »",f:"soeur",r:["Didier|C'est ma sœur.","Il mâche un moment.","Didier|Elle a payé mes charges, en 2009, quand le garage a failli couler. Elle me l'a jamais redemandé. Elle me l'a rappelé, par contre. Souvent.","Didier|Je peux pas penser du mal d'elle. J'ai essayé, cet hiver. J'y arrive pas."]},
  {l:"« Et son restaurant, ça marche ? »",f:"restoD",r:["Didier|Du tonnerre, elle dit.","Didier|Elle a remplacé les nappes par du papier. Quand mon père a remplacé le café par de la chicorée, il disait aussi que c'était pour le goût."]},
  {l:"« Racontez-moi le jour de l'AVC. »",tr:{didier:1},f:"avc",r:["Didier|Un mardi. J'avais une Clio sur le pont. J'ai voulu dire « passe-moi la clé » et j'ai dit « lampadaire ».","Didier|J'étais tout seul, en plus. Je parlais au chat du voisin.","Didier|Après j'étais par terre et je voyais le dessous de la Clio. Je me suis dit : tiens, le pot est mort. Je l'ai pensé pendant quatre heures."]},
  {l:"Finir ta tartine en silence",tr:{didier:1},r:["Vous mangez. Il pleut sur le toit du garage. C'est une très bonne tartine.","Didier|Fabienne, elle parlait tout le temps. C'était bien aussi."]}]},

cartes:{n:"Le menteur",h:"0 h 16",img:"cartes",c:10,r:1,amb:"nuit",mini:"menteur",t:[
 [F("sept"),"Il range le sept de pique dans le paquet, enfin complet, avec beaucoup de cérémonie."],
 "Didier|Tu connais le menteur ? Je pose une carte à l'envers, je dis ce que c'est. Tu me crois ou tu me crois pas.",
 "Didier|Si je gagne, tu réponds à une question. Une vraie. Si tu gagnes, c'est moi.",
 "Il coince les cartes entre son bras droit et sa poitrine. Il a une façon à lui de les battre, d'une seule main. Ça prend du temps et tu ne proposes pas d'aider."],
 ch:[{l:"Gagner contre Didier",to:"gagne",auto:1,f:"menteurGagne",r:["Didier|Sept mois que j'ai pas perdu à ça.","Didier|Je joue contre Titouan, faut dire. Il devient rouge dès qu'il ment, ce gamin."]},
  {l:"Perdre contre Didier",to:"perdu",auto:1,f:"menteurPerd",r:["Didier|Eh ben. On te vendrait une voiture sans moteur.","Il ramasse les cartes, ravi, et il en fait tomber quatre."]}]},

gagne:{n:"Une vraie question",h:"0 h 31",img:"cartes",c:11,r:0,amb:"nuit",t:[
 "Didier|Vas-y. Une. Et je réponds pour de vrai.",
 "Il finit son café. Il a les yeux bien ouverts, maintenant. Il ressemble à celui du jeu télévisé."],
 ch:[{l:"« Il se passe quoi, avec votre argent ? »",to:"mains",f:"qArgent",i:"pasquier",r:["Il ne s'attendait pas à celle-là.","Didier|J'en sais rien. C'est bien le problème.","Didier|En juin, à l'hôpital, j'ai signé un papier pour que Sylvie paie les factures. J'étais content qu'elle le fasse. Depuis que je vais mieux, je demande à voir les comptes, et y a toujours un truc. L'imprimante. Le code. Demain.",
   "Didier|Alors j'ai pris rendez-vous. Madame Pasquier. Lundi, 14 h. Et t'as rien entendu."]},
  {l:"« Vous avez peur de quoi ? »",to:"mains",tr:{didier:1},f:"qPeur",m:"Didier s'en souviendra.",r:["Il met longtemps à répondre. Le frigo démarre, tourne, s'arrête.","Didier|Que ce soit vrai.","Didier|Qu'il y ait pas de bruit dans le moteur. Que ce soit juste moi."]},
  {l:"« Votre portable, il est vraiment en panne ? »",to:"mains",f:"qPortable",i:"portable",r:["Didier|Il s'allumait plus. Sylvie l'a porté chez le type de la place, à côté de la boulangerie.","Didier|Attends.","Tu vois ses lèvres bouger. Il refait la place dans sa tête, vitrine par vitrine.","Didier|Il a fermé, le type de la place. L'an dernier. C'est un tatoueur, maintenant."]}]},

perdu:{n:"À toi de répondre",h:"0 h 31",img:"cartes",c:11,r:1,amb:"nuit",t:[
 "Didier|Une vraie, j'ai dit.",
 "Il te regarde par-dessus sa tasse. Il a les yeux bien ouverts, maintenant.",
 "Didier|T'as déjà fait une connerie, dans ton boulot ? Une que t'as gardée pour toi ?",
 [F("passeDit"),"Tu l'as racontée à Karine il y a trois heures. Ça ne rend pas la deuxième fois plus facile."],
 [F("passeCache"),"Tu as dit « mets non » à Karine il y a trois heures. Ta bouche connaît déjà la réponse."]],
 ch:[{l:"Lui parler de Madame Jouve",to:"mains",tr:{didier:1},f:"ditJouve",m:"Didier s'en souviendra.",r:["Tu racontes le cahier signé d'avance, le verre d'eau, la dame endormie.","Didier|Et elle a rien eu ?","« Rien. »","Didier|Moi, j'ai rendu une R19 un samedi avec trois boulons de roue. Trois. J'ai couru derrière sur deux kilomètres.","Didier|Le client a cru que je voulais lui dire au revoir."]},
  {l:"« Non. Jamais. »",to:"mains",tr:{didier:-1},f:"mentDidier",m:"Didier s'en souviendra.",r:["Il hoche la tête. Il lisse sa moustache avec le pouce.","Didier|Tu vois, moi, quand je mens, je fais ça. Toi, tu réponds trop vite."]},
  {l:"« Je ne veux pas en parler. »",to:"mains",f:"refuseJouve",r:["Didier|Ça, c'est une réponse.","Il n'insiste pas. Il te ressert un fond de café."]}]},

mains:{n:"La main droite",h:"0 h 38",img:"mains",c:12,r:1,amb:"nuit",t:[
 "Il pose sa main droite sur la table, avec l'autre, comme un outil qu'on rapporte.",
 "Didier|Regarde. Je lui dis : ferme.",
 "Les doigts bougent un peu. Le pouce fait un effort.",
 "Didier|C'est Corinne qui disait que j'avais des mains intelligentes. Remarque, elle est partie avec un dentiste.",
 "Didier|Elle est à Pau. Elle envoie une carte à Noël. Avec un chien dessus, ils ont un chien. Océane y va l'été, elle revient bronzée et de mauvaise humeur.",
 "Il essaie d'attraper la cuillère avec la droite. Il la touche, elle tourne sur elle-même."],
 ch:[{l:"Faire l'exercice avec lui",mini:"poing",to:"cassettes",tr:{didier:1},f:"exercice",m:"Didier s'en souviendra.",r:["Vous continuez à deux. Ferme. Ouvre. Ferme.","À la onzième fois, la cuillère se soulève. D'un centimètre, pendant une seconde.","Il ne crie pas victoire. Il regarde la cuillère comme si elle venait de lui parler.","Didier|Dis-le à personne. Ils voudraient que je le refasse."]},
  {l:"« Vous rouvririez le garage, vous ? »",to:"cassettes",f:"parleGarage",r:["Didier|Avec Bilal, oui. Lui les bras, moi la tête. On ferait que des vieilles.","Didier|Sylvie dit que c'est un hangar à vendre avec une maison devant.","Il fait tourner la cuillère encore une fois, exprès."]},
  {l:"« Il est minuit et demi, Didier. »",to:"cassettes",tr:{didier:-1},r:["Didier|Oui, bon. On m'a pas sonné.","Il range sa main sous la table."]}]},

cassettes:{n:"Les cassettes",h:"0 h 41",img:"cassettes",c:13,r:1,amb:"nuit",t:[
 "Il veut te montrer quelque chose dans le salon. Il y va sans la canne, en touchant les meubles un par un, comme s'il les saluait.",
 "Dans le buffet, sous les photos, il y a un magnétophone et une boîte à chaussures pleine de cassettes.",
 "« R5 DE MME BLOT, TIC-TIC À CHAUD. » « 505, CLAQUE AU RALENTI. » « ???, 1994. »",
 "Didier|J'enregistrais les moteurs. Les gens, ils arrivaient et ça faisait plus le bruit. Alors je leur prêtais le magnéto.",
 "Didier|Corinne disait que c'était pas normal, comme collection. Elle collectionnait les cuillères."],
 max:2,to:"oreille",fin:"Il souffle sur une cassette et il l'enfonce avec le pouce.",
 ch:[{l:"« Vous les reconnaissez encore ? »",f:"reconnait",r:["Didier|Toutes. Le prénom des gens, je le perds. La dame blonde, le monsieur avec le chien. Mais le bruit, je l'ai.","Il tape sur sa tempe avec l'index.","Didier|C'est rangé dans un autre tiroir. Ils sont pas allés jusque-là."]},
  {l:"« C'est quoi, celle avec le cœur ? »",tr:{didier:1},f:"coeurK7",r:["Une cassette rose. Il l'avait oubliée, ou il espérait que tu la verrais.","Il appuie. Un moteur qui broute. Puis une toute petite voix, très sérieuse : « C'est les bougies, papa. »","Didier|Océane. Sept ans.","Didier|C'était les bougies.","Il rembobine. Il ne la remet pas dans la boîte, il la met dans sa poche de pyjama."]},
  {l:"« Et celle-là, sans étiquette ? »",f:"k7vide",r:["Il l'examine dans tous les sens.","Didier|Celle-là, elle est neuve. Elle sert à rien. Enfin, si tu veux enregistrer quelque chose un jour.","Il te la pose dans la main. Tu ne sais pas quoi en faire. Tu la gardes."]}]},

oreille:{n:"Un bruit dans le moteur",h:"0 h 43",img:"oreille",c:14,r:1,amb:"nuit",mini:"oreille",t:[
 "Didier|Celle-là, c'est une 404. Quatre cylindres. Y en a un qui fait semblant.",
 "Didier|Les autres poussent, lui il regarde. Écoute bien, et dis-moi lequel."],
 ch:[{l:"Trouver le cylindre qui ne travaille pas",to:"bruit",auto:1,tr:{didier:1},f:"oreilleOk",m:"Didier s'en souviendra.",r:["Didier|Ben voilà. T'as l'oreille.","Didier|Le client, il m'avait dit : elle marche très bien, elle est juste fatiguée. Je lui ai dit : non monsieur. Y en a un qui la fatigue.","Il s'arrête, le doigt sur le bouton.","Didier|Y en a un qui la fatigue."]},
  {l:"Donner sa langue au chat",to:"bruit",auto:1,f:"oreilleNon",r:["Didier|Le trois. Écoute. Poum, poum, rien, poum.","Maintenant qu'il l'a dit, tu n'entends plus que ça.","Didier|C'est toujours pareil. Tant qu'on te l'a pas montré, c'est juste une voiture fatiguée."]}]},

bruit:{n:"Quelqu'un descend",h:"0 h 44",img:"escalier",c:15,r:1,amb:"nuit",sfx:"grince",t:[
 "L'escalier craque. Une marche. Deux marches.",
 [F("cafeSiffle"),"C'est sûrement la cafetière qui a réveillé quelqu'un."],
 "Sur la table, il y a la boîte, ouverte, deux tasses et cinquante-deux cartes.",
 "Didier|Merde, merde, merde."],
 ch:[{l:"Cacher la boîte sous ton pull",mini:"maracas",to:"titouanN",tr:{didier:1},f:"cacheBoite",m:"Didier s'en souviendra.",r:["Vingt-deux comprimés contre ton ventre. Tu croises les bras et tu essaies d'avoir l'air de quelqu'un qui a froid."]},
  {l:"Fermer la boîte et la laisser là",to:"titouanN",f:"laisseBoite",r:["C'est une boîte à café, à côté de deux cafés. Personne ne regarde une boîte à café.","Didier la regarde tellement fort que n'importe qui la regarderait."]},
  {l:"Ne toucher à rien",to:"titouanN",tr:{didier:-1},f:"rienCache",r:["Didier tend le bras pour attraper le couvercle. Il est du côté droit. Sa main ne va pas jusqu'au bout."]}]},

titouanN:{n:"Le lait",h:"0 h 45",img:"lait",c:16,r:1,amb:"nuit",t:[
 "C'est Titouan. Il a gardé son bonnet pour dormir.",
 "Titouan|Vous jouez aux cartes ?",
 "Didier|C'est médical.",
 "Titouan se sert un verre de lait. Il voit les tasses. Il sent l'odeur. Il décide de ne pas l'avoir sentie.",
 [F("rienCache"),"Puis il voit la boîte ouverte, et les comprimés roses. Il compte, tu en as l'impression. Il ne pose pas de question."],
 [F("laisseBoite"),"Puis il voit la boîte. Il tend la main vers elle, il la touche, et il la repousse droite contre le mur, sans l'ouvrir."],
 [s=>s.f.cacheBoite&&s.f.cliquette,"Tu respires. Tu cliquettes. Il regarde ton pull et il boit son lait plus vite."],
 [s=>s.f.cacheBoite&&!s.f.cliquette,"Tu respires à peine. Rien ne sonne. Il regarde quand même tes bras croisés, puis Didier, puis la place vide entre les deux tasses."],
 [F("assisTitouan"),"Titouan|C'est bien, là. Il respire normal."],
 "Titouan|Tonton. T'as pris tous tes comprimés, ce soir ?"],
 ch:[{l:"Répondre à sa place : « Oui, tous. »",to:"partT",f:"mentTitouan",tr:{didier:1,titouan:-1},m:"Titouan s'en souviendra.",r:["Titouan|Ah.","Tu pensais que ça le rassurerait. Son visage fait exactement le contraire.","Titouan|Le blanc aussi ?","Didier|Le blanc aussi, docteur."]},
  {l:"Laisser Didier répondre",to:"partT",r:["Didier|Tous ceux qui sont bons.","Titouan ne rit pas.","Titouan|Et le blanc ?","Didier|Avalé. Pourquoi, t'en voulais un ?"],f:"laisseRep"},
  {l:"« Pourquoi tu demandes ça ? »",to:"partT",tr:{titouan:1},f:"pourquoiT",m:"Titouan s'en souviendra.",r:["Titouan|Pour savoir.","Il a de la moustache de lait. Il ne l'essuie pas.","Titouan|Si un jour il en prend pas un, il se passe quoi ? Genre un seul. Le blanc, par exemple."]}]},

partT:{n:"Bonne nuit",h:"0 h 49",img:"cadenas",c:17,r:1,amb:"nuit",t:[
 "Il rince son verre. Il le sèche. Il le range. Il cherche visiblement un quatrième truc à faire avec ce verre.",
 "Titouan|Maman, elle vient à quelle heure, demain ?",
 "Didier|Onze heures. Pour le pot-au-feu. Pourquoi, tu te languis ?",
 "Titouan|Non, non.",
 "Il s'arrête devant le petit cadenas du placard. Il le tourne, pour que les chiffres soient de l'autre côté.",
 "Titouan|Des fois, elle vient plus tôt.",
 "Et il remonte. Cette fois, il évite la marche qui craque."],
 ch:[{l:"Le laisser partir",to:"grand",sec:1},
  {l:"« Plus tôt ? Quand ça ? »",to:"grand",f:"plusTot",r:["Il est déjà à la moitié de l'escalier.","Titouan|Je sais pas. J'ai dit ça comme ça.","Didier|Il est bizarre en ce moment. C'est l'âge. Moi, à son âge, je mangeais du mastic."]}]},

grand:{n:"Vingt-deux comprimés",h:"0 h 53",img:"aveu",c:18,r:1,amb:"nuit",t:[
 "La boîte est entre vous. Le cahier est dans le placard, à un mètre. Océane dort au bout du couloir.",
 "Didier|Alors. T'écris quoi ?",
 "Tu penses à Karine. « Si c'est pas écrit, c'est pas arrivé. »",
 [s=>s.cahier.prise=="pris","Et tu as signé « traitement pris », tout à l'heure. Ce n'est pas vrai. Il en manque un."],
 [s=>s.cahier.prise=="gorgees","Tu avais écrit trois gorgées pour quatre comprimés. Tu tenais le bon bout."],
 "Didier|Je te demande pas de mentir. Je te demande d'attendre lundi."],
 ch:[{l:"L'écrire dans le cahier",mini:"cadenas",to:"ecrit",big:1,tr:{didier:-1,sylvie:1},f:"ecritRoses",m:"Didier s'en souviendra. Sylvie aussi."},
  {l:"Passer un accord avec Didier",to:"accord",big:1,tr:{didier:1},f:"accord",m:"Didier s'en souviendra."},
  {l:"Réveiller Océane",to:"reveilleO",big:1,tr:{didier:-1,oceane:1},f:"ditOceane",m:"Océane s'en souviendra."}]},

ecrit:{n:"Noir sur blanc",h:"0 h 55",img:"page",c:19,r:0,amb:"nuit",sfx:"papier",t:[
 "Le cadenas s'ouvre. Le stylo, la page de vendredi, la ligne d'en dessous.",
 "« 0 h 55. Trouvé vingt-deux comprimés pour la tension cachés dans une boîte à café. Monsieur Lacaze dit ne plus les prendre depuis le 5 février. »",
 "C'est exact. Il n'y a pas un mot de trop.",
 "Didier lit par-dessus ton épaule. Il lit jusqu'au point.",
 "Didier|T'as une belle écriture."],
 ch:[{l:"Ajouter ce qu'il t'a expliqué",to:"couche",tr:{didier:1},f:"ecritRaison",r:["« Il explique que ce médicament lui donne des vertiges. Il demande à en parler à un médecin. »","Didier|J'ai rien demandé.","Didier|Mais c'est pas bête."]},
  {l:"Signer et refermer",to:"couche",f:"ecritSec",r:["Il se lève. Il prend sa canne, cette fois.","Didier|Demain, ma sœur va lire ça avec ses lunettes de fête.","Il n'est pas en colère. C'est pire, il est poli."]}]},

accord:{n:"Cochon qui s'en dédit",h:"0 h 55",img:"accord",c:19,r:1,amb:"nuit",t:[
 "« Vous prenez le rose, demain matin, devant moi. Et lundi, vous le dites vous-même au médecin. »",
 "Didier|Et toi, t'écris rien.",
 "« Jusqu'à lundi. »",
 "Il réfléchit. Il a l'air de lire le contrat en entier, avec les petites lignes.",
 "Il te tend la main gauche. Puis il se ravise, et il soulève la droite, avec l'autre, jusqu'à la tienne.",
 "Didier|Puisqu'on en est là. Tu fumes pas ?"],
 ch:[{l:"« Non. »",to:"couche",i:"pasquier",f:"saitBanque",r:["Didier|Tant mieux. Alors dans le bureau, y a un vieux paquet de cigarettes. Dedans, c'est mon rendez-vous. Lundi, 14 h, madame Pasquier, à la banque.",[s=>s.ind.includes("banque"),"Tu l'as déjà vu. Tu ne dis rien, et il lève un sourcil : il a compris."],"Didier|Je veux voir mes comptes. Tout seul, avec mes yeux. Si je suis plus là lundi, enfin si je suis pas en état, tu y vas."]}]},

reveilleO:{n:"La fille de son père",h:"0 h 56",img:"auvent",c:19,r:2,amb:"pluie",t:[
 "Océane met trois secondes à comprendre, et trois autres à mettre un pull. Elle t'entraîne dehors, sous l'auvent, pour ne pas crier dans la maison.",
 "Océane|Vingt-deux ?",
 "Océane|Vingt-deux. Après un AVC. Mais il est… Je lui ai DEMANDÉ. Dimanche dernier, je lui ai demandé s'il prenait tout, il m'a juré sur la 504.",
 "Elle marche en rond entre les chaises en plastique.",
 "Océane|Alors c'est ça. Tata avait raison. C'est lui, depuis le début, c'est lui qui se fait ça."],
 ch:[{l:"« Ça ne le ferait pas dormir autant. »",to:"couche",i:"debut",f:"doutO",r:["Océane|Quoi ?","« Ne plus prendre un comprimé pour la tension. Ça n'endort pas les gens. Enfin, je crois. »","Elle s'arrête de tourner. Elle devrait savoir répondre. Elle regarde ses chaussons.","Océane|Je sais pas. Je… on n'a pas encore vu ça."]},
  {l:"« Attends lundi avant d'en parler. »",to:"couche",tr:{oceane:-1},f:"oceaneAttend",r:["Océane|Lundi, il y a le médecin. C'est à lui qu'il faut le dire, non ?","Océane|Je dirai rien ce soir. Je promets pas pour demain."]},
  {l:"« Il a eu peur de vous le dire. »",to:"couche",tr:{oceane:1,didier:1},f:"oceanePeur",r:["Elle s'assoit sur une chaise mouillée. Elle ne le remarque pas.","Océane|Il a peur de moi ?","Océane|J'ai dix-neuf ans. Je sais même pas faire marcher la machine à laver du foyer."]}]},

couche:{n:"Le mur du fond",h:"1 h 00",img:"coucher",c:20,r:1,amb:"nuit",t:[
 "Il ne dit plus rien jusqu'à la chambre. Ce n'est pas la bouderie de tout à l'heure. Le café ne fait plus effet, et l'autre chose revient.",
 "Il cherche ses mots. Il dit « lampe » pour « couverture ». Il s'en rend compte, et il s'arrête de parler exprès.",
 [F("exercice"),"Sa main droite est posée sur le drap. Ferme. Ouvre. Ferme. Il continue tout seul."],
 [F("coeurK7"),"Il a sorti la cassette rose de sa poche et il l'a mise contre la photo d'Océane."],
 "Didier|Demain, si je te reconnais pas…",
 "Il laisse la phrase en plan. Il cherche au plafond."],
 max:2,to:"rangement",fin:"Tu éteins. Il respire déjà autrement, plus lourd, plus loin. Il est exactement une heure.",
 ch:[{l:"« Je vous redirai mon nom. »",tr:{didier:1},f:"redire",m:"Didier s'en souviendra peut-être.",r:["Didier|{p}.","Il l'a dit tout de suite, pour vérifier. Il a l'air soulagé.","Didier|{p}, qui se gare comme un pied."]},
  {l:"« Je vous parlerai de la 504 dans l'étang. »",si:s=>s.f.parleOceane||s.f.teste,tr:{didier:1},f:"mot504",r:["Didier|Elle est repartie en roulant.","« Et il n'a jamais payé. »","Didier|Il a jamais payé, le salaud.","Il sourit les yeux fermés. Si demain il se souvient de l'étang, ce sera un bon signe."]},
  {l:"« C'est quoi, la chose à vous dire pour vous réveiller ? »",f:"motReveil",r:["Il réfléchit très sérieusement.","Didier|Dis-moi qu'un client attend."]},
  {l:"Remonter la couverture",r:["Tu remontes la lampe, donc.","Didier|Merci pour la lampe."]}]},

rangement:{n:"Comme si de rien n'était",h:"1 h 04",img:"etagere",c:21,r:1,amb:"nuit",mini:"range",t:[
 "Didier est au lit. Il a laissé la porte ouverte, « au cas où tu t'ennuies ».",
 "Tu laves les tasses. Tu ranges les cartes. Il reste les six boîtes sur le plan de travail, et une étagère vide.",
 "Sylvie arrive demain à onze heures. Sylvie range ses boîtes au millimètre."],
 ch:[{l:"Tout remettre à sa place",to:"phares",auto:1,f:"etagereOk",r:["Tu recules d'un pas. C'est la même étagère. Même la poussière a l'air d'accord."]},
  {l:"Une étagère presque pareille",to:"phares",auto:1,f:"etagereFaux",m:"Sylvie s'en apercevra.",r:["Tu recules d'un pas. Il y a quelque chose qui cloche, et tu n'arrives pas à voir quoi.","Sylvie, elle, verra."]}]},

phares:{n:"Une heure dix",h:"1 h 10",img:"phares",c:22,r:1,amb:"pluie",t:[
 "Tu éteins la lampe du four. C'est là que tu l'entends, à travers la fenêtre. Un moteur, tout près, qui tourne sans avancer.",
 "Une voiture est arrêtée devant le portail, phares éteints. Un vieux break vert.",
 "Tu ne vois pas l'intérieur. Tu vois juste un point rouge, qui s'allume, qui s'éteint. Une cigarette.",
 "Le service finit à vingt-trois heures. Le Relais est à cinq minutes."],
 ch:[{l:"Rester dans le noir et regarder",mini:"guet",to:"fin2",i:"phares",f:"regardeS",r:["Tu ne bouges pas. Elle non plus. Ça dure le temps d'une cigarette, puis d'une deuxième."]},
  {l:"Allumer la lumière",to:"fin2",i:"phares",tr:{sylvie:-1},f:"allumeS",m:"Sylvie s'en souviendra.",r:["Tu appuies sur l'interrupteur. La cuisine apparaît d'un coup dans la vitre, avec toi au milieu.","Le point rouge disparaît."]},
  {l:"Sortir la voir",to:"fin2",i:"phares",f:"sortS",tr:{sylvie:1},m:"Sylvie s'en souviendra.",r:["Le temps de trouver des chaussures, tu es à mi-chemin du portail. La vitre se baisse de trois centimètres.","Sylvie|Je rentrais. J'ai vu de la lumière. Tout va bien ?","« Tout va bien. »","Sylvie|Vous êtes debout tard.","Tu pourrais lui dire la même chose. Elle remonte la vitre."]}]},

fin2:{n:"Le rideau",h:"1 h 21",img:"rideau",c:23,r:1,amb:"nuit",fin:1,t:[
 "La voiture recule doucement, sans phares, jusqu'au coin de la rue. Ils ne s'allument que là-bas.",
 [NON("sortS"),"Elle n'est pas entrée. Elle n'a pas appelé. Elle avait ses clés, pourtant : elles pendaient au contact, tu les as vues briller."],
 [F("sortS"),"« J'ai vu de la lumière. » Tu te retournes vers la maison. De la rue, la cuisine ne se voit pas."],
 [F("ecritRoses"),"Dans le placard, le cahier dit que Didier ne prend plus son traitement. Elle le lira demain."],
 [F("accord"),"Dans le placard, le cahier ne dit rien. Il n'y a que Didier et toi à savoir. Et Fabienne."],
 [F("ditOceane"),"La lumière d'Océane est encore allumée, sous la porte."],
 "En te couchant, tu refais le compte. Vingt-deux roses qu'il ne prend pas. Et tout le reste, qu'il avale.",
 [F("fabRoses"),"« C'est pas ça qui vous fait dormir comme ça. »"],
 [s=>s.ind.includes("avaleblanc")&&s.ind.includes("marque"),"Le petit blanc passe tout seul. Le petit blanc a une lune au dos."],
 "À l'étage, juste au-dessus de toi, quelqu'un marche jusqu'à la fenêtre. Le plancher craque, le rideau glisse sur sa tringle.",
 "Titouan regardait aussi.",
 "Et il est resté là longtemps après que la voiture a disparu."],ch:[]}
};
if(typeof module!='undefined')module.exports={STORY2,INDICES2};
