// Chapitre 8 : « Dix heures ». Lundi 1er mars, de 7 h à midi, et après. Même format que histoire5.js.
const INDICES8={
 infirmiere:["Le trait, pas la lune","Christelle, l'infirmière, a confirmé par écrit : les petits blancs qu'elle met dans le pilulier ont un trait au dos. Jamais une lune."],
 horloge8:["L'horloge de Didier","Lundi, devant le docteur Vasseur, Didier a dessiné une horloge. Les aiguilles sont à la bonne place."],
 premiere8:["Ce que Sylvie n'a pas dit","Quand le docteur Vasseur a demandé qui avait choisi l'heure du rendez-vous, Sylvie a regardé la cafetière."]
};
// Didier peut-il répondre pour lui-même ? Tout ce que tu as fait depuis vendredi se retrouve ici.
const FORCE8=s=>(s.sante>=5?1:0)+(s.sante>=7?1:0)+(s.f.entraine7?1:0)+(s.f.rosesFini||s.f.reste6?1:0)+(s.f.lieuGarage?1:0)+(s.tr.didier>=1?1:0)+(s.f.videoClaire?1:0)+(s.f.cassetteOk?1:0)-(s.f.endormi8?4:0);
const LUCIDE=s=>!s.f.mort6&&FORCE8(s)>=3;
const FAUX8=s=>s.f.auditFaux||s.f.mentK6||s.f.cahier5Faux&&!s.f.auditCorr;
const DEVANT8=s=>s.f.accuseO7&&!s.f.excuseO7;
const STORY8={
/* ---------------- le matin ---------------- */
aube8:{n:"Lundi",h:"7 h 02",img:"c8-aube",variante:s=>s.f.parti7?"c8-cheztoi":"c8-aube",c:0,r:1,amb:"matin",ch:[
  {l:"Se lever",auto:1,big:1,f:"lundi8",r:[]}],to:"christelle8",max:1,t:[
 [F("parti7"),"Chez toi, le frigo est vide et le plafond est blanc. Pas un seul dauphin.","Tu as ouvert les yeux à six heures cinquante, sans réveil. Pour donner un traitement à quelqu'un qui est à quarante kilomètres.","Le téléphone est sur la table de la cuisine, écran vers le haut."],
 [NON("parti7"),"Tu as dû dormir trois heures. Le soleil est posé sur les dauphins du couvre-lit.",
  [NON("mort6"),"Quelqu'un siffle dans la salle de bains. Faux, et fort. C'est une chanson de Dalida.","Tu gardes les yeux fermés encore une minute, à écouter un homme qui siffle."],
  [F("mort6"),"La maison est silencieuse. Personne n'a allumé la radio. On ne s'en rend compte que maintenant : c'était lui, le bruit de cette maison."],
  "C'est lundi. Dix heures, c'est dans trois heures."]]},

christelle8:{n:"Six passages en retard",h:"7 h 10",img:"c8-christelle",c:1,r:1,amb:"maison",sfx:"porte",t:[
 "Christelle|Je bouge dans cinq minutes, promis ! Alors, ce week-end ? Tranquille ?",
 "Elle a la même doudoune bleue. Elle voit ta tête. Elle pose sa mallette.",
 [F("part6"),"Elle a eu le message de l'hôpital. Elle ne l'a pas lu en entier, elle conduisait."],
 "Elle prend la tension de Didier. Elle regarde le chiffre, elle hoche la tête, elle le marque sur sa main, au stylo.",
 "Didier|J'ai pris le rose. Écris-le plus gros.",
 "Christelle|Et le pilulier ? Où est mon pilulier ?",
 "« Chez les gendarmes. »",
 "C'est la première fois que tu la vois ne pas regarder sa montre."],
 ch:[{l:"« Le petit blanc que vous mettez, il a quoi au dos ? »",big:1,to:"toilette8",i:"infirmiere",f:"infirmiere8",tr:{didier:1},m:"Christelle s'en souviendra.",r:["Christelle|Un trait. C'est toujours le même, je pourrais le remplir les yeux fermés.","Elle s'entend le dire.","Christelle|Enfin non. Je ne le remplis pas les yeux fermés.","« Vous pouvez l'écrire ? Avec la date ? »","Elle arrache une page de son bloc. Elle écrit debout, contre le frigo, avec son nom, son numéro, et l'heure. Elle appuie très fort."]},
  {l:"« Vous m'aviez dit qu'il était plus fatigué le matin. »",to:"toilette8",f:"christelleSait",r:["Christelle|Je l'ai dit à sa sœur. Trois fois. Elle m'a dit que c'était le temps.","Elle range son tensiomètre. Elle le range mal, elle recommence.","Christelle|Et je l'ai crue, parce que j'avais six passages. Voilà. C'est tout ce qu'il y a à savoir sur moi."]},
  {l:"« Il s'est passé quelque chose. Je vous raconterai. »",to:"toilette8",f:"christelleRien",r:["Christelle|D'accord. Appelez-moi à midi. À midi et demi. Ce soir.","Elle est déjà dans la voiture. Elle cale en première."]}],
 pr:{qui:"christelle",plaquette:{i:"infirmiere",f:"infirmiere8",r:["Tu lui montres la photo de la plaquette, et le petit blanc à côté.","Christelle|Ça, ce n'est pas à moi.","Elle le répète. « Ce n'est pas à moi. » Puis elle demande une feuille et un stylo."]},troisLunes:{i:"infirmiere",f:"infirmiere8",r:["« Trois lunes. Dans vos cases. »","Christelle|Je ne mets pas de lunes, moi. Je mets des traits.","Elle prend une feuille de son bloc, et elle l'écrit, avec l'heure."]}}},

toilette8:{n:"La cravate du Mans",h:"7 h 45",img:"c8-cravate",c:2,r:1,amb:"maison",mini:"noeud8",t:[
 "Il a sorti trois cravates sur le lit. Une noire, une rayée, et une avec des petites voitures.",
 "Didier|La noire, c'est les enterrements. La rayée, c'est la banque. Alors c'est les voitures.",
 "« Vous avez aussi la banque, à quatorze heures. »",
 "Didier|Ils verront les voitures.",
 "Il tient un bout de la main gauche. Il te tend l'autre. Il sait très bien faire un nœud de cravate. Il lui manque juste une main.",
 [F("ditVerite7"),"Il n'a pas reparlé de sa sœur. Mais il a mis deux tasses sur la table de nuit, au lieu d'une. Il attend quelqu'un."]],
 ch:[{l:"Reculer pour voir si c'est droit",auto:1,to:"dossier8",sa:1,f:"cravate8",tr:{didier:1},r:["C'est un peu à gauche. Il la redresse lui-même, avec le pouce.","Didier|J'ai l'air de quoi ?","« De quelqu'un qui va répondre. »","Il regarde la glace encore un moment. Il n'enlève pas sa casquette."]}]},

/* ---------------- trois petits déjeuners ---------------- */
bols8:{n:"Le café de Sylvie",h:"8 h 15",img:"c8-bols",c:3,r:0,amb:"table",mini:"bonneteau8",t:[
 "Sylvie a fait le petit déjeuner. Il y a des tartines grillées, de la confiture d'abricots, et trois bols blancs, tout pareils, alignés à côté de la cafetière.",
 "D'habitude, Didier a un bol avec un coq.",
 "Sylvie|Il est au lave-vaisselle. On n'en meurt pas, de changer de bol.",
 "Elle a dit ça, et elle a rougi jusqu'au cou.",
 "Elle te tourne le dos pour verser le café. Tu vois son coude. Il bouge une fois de trop."],
 ch:[{l:"Tu as suivi le bon bol",auto:1,to:"dossier8",f:"bolOk",so:2,m:"Sylvie s'en souviendra.",r:["Tu prends le bol qui était devant Didier, tu le poses devant ta place, et tu lui donnes le tien. Sans rien dire. Personne ne parle.","Didier|Tu me prends mon café, maintenant ?","Sylvie regarde le bol. Tu regardes Sylvie. Tu ne le bois pas.",[NON("sangPris"),"Quand elle sort, tu le vides dans un bocal à cornichons. Tu visses le couvercle. Il y a un dépôt, au fond."],"Il est huit heures vingt-trois, et tu as encore gagné une heure et demie de Didier."],me:0},
  {l:"Ce n'était pas le bon bol",auto:1,to:"dossier8",f:"endormi8",sa:-3,m:"Tu t'en souviendras.",r:["Tu échanges deux bols. Didier boit. Il dit que le café est amer.","Sylvie|C'est la nouvelle marque.","Tu goûtes le tien. Il est très bon. Il n'est pas amer du tout.","Tu comprends une seconde trop tard. Le bol de Didier est vide."]}]},

parole8:{n:"Deux tasses",h:"8 h 15",img:"c8-parole",c:3,r:2,amb:"maison",t:[
 "La porte de Didier est fermée. Il y a deux voix derrière. Une qui parle, et une qui se tait très fort.",
 "Titouan est dans le couloir, son cartable sur le dos. Il n'y a pas école, il a mis son cartable quand même.",
 "Titouan|Ça fait douze minutes.",
 "Vous attendez tous les deux, comme devant une salle d'opération.",
 "On entend une chaise. On entend Didier dire un chiffre. On entend Sylvie se moucher. Et puis on entend, très nettement, une petite cuillère qui tourne dans une tasse.",
 "La porte s'ouvre. Sylvie a les yeux gonflés, et elle a boutonné son cardigan de travers."],
 ch:[{l:"Ne rien demander",big:1,mu:1,to:"dossier8",f:"parole8",tr:{sylvie:1},r:["Elle passe devant toi. Elle s'arrête. Elle te prend la main, et elle met quelque chose dedans, puis elle referme tes doigts dessus.","Une plaquette. Il en reste quatre.","Sylvie|Je lui ai dit pour l'argent. Je n'ai pas réussi à dire le reste. Je le dirai devant le docteur. Il faut que quelqu'un me regarde, sinon je ne le dirai pas.",[NON("mort6"),"Dans la chambre, Didier est assis au bord du lit. Il regarde la deuxième tasse. Elle n'a rien bu."]]},
  {l:"« Vous lui avez tout dit ? »",big:1,to:"dossier8",f:"parole8",r:["Sylvie|La moitié.","« Laquelle ? »","Sylvie|La plus chère. Pas la pire.","Elle te donne une plaquette entamée. Elle a l'air de te rendre un livre emprunté.","Sylvie|Devant le docteur. Vous me regardez, et je le dis. Si vous regardez ailleurs, je ne le dirai pas."]}]},

argent8:{n:"Au cas où",h:"8 h 15",img:"c8-bols",c:3,r:3,amb:"table",t:[
 "Sylvie a mis la confiture d'abricots, parce que tu en avais repris samedi. Elle te sert avant tout le monde.",
 "Elle ne parle pas. Elle ne te regarde pas de travers. C'est la première fois depuis vendredi que quelqu'un, dans cette maison, a l'air de compter sur toi.",
 "À côté de ton bol, sous le bord de la soucoupe, il y a un petit comprimé blanc.",
 "Sylvie|Dans son café. Au cas où il serait trop en forme. Vous faites comme vous voulez. Moi, je n'arrive plus."],
 ch:[{l:"Le mettre dans ta poche, et rendre l'enveloppe",big:1,to:"dossier8",f:["rendArgent","bolOk"],so:4,tr:{didier:1},m:"Sylvie s'en souviendra.",r:["Tu poses les quatre mille euros à côté du beurre.","Elle regarde l'enveloppe, puis le comprimé, puis toi. Elle fait le compte. Elle est bonne en calcul.","Sylvie|Vous m'avez laissé dormir. Cette nuit. J'ai dormi pour la première fois depuis six mois."]},
  {l:"Le laisser là où il est",big:1,mu:1,to:"dossier8",f:"laisseBol",r:["Tu bois ton café. Tu manges ta tartine. Le comprimé reste sous la soucoupe.","Quand elle débarrasse, elle le voit. Elle le met dans la poche de son tablier, avec les miettes."]},
  {l:"Le laisser tomber dans le café de Didier",to:"dossier8",f:"endormi8",sa:-3,tr:{sylvie:1},me:1,m:"Tu t'en souviendras toute ta vie.",r:["Ça ne fait pas de bruit. Ça fait une toute petite bulle.","Didier arrive, avec ses voitures sur la poitrine. Il boit. Il dit qu'il est amer.","Personne ne lui répond. Titouan a reposé sa cuillère. Il a tout vu. Il voit toujours tout."]}]},

/* ---------------- quand il est trop tard, ou trop loin ---------------- */
costume8:{n:"La cravate du Mans",h:"7 h 50",img:"c8-tard",c:1,r:2,amb:"maison",t:[
 "Il y a trois cravates sur le lit fait. Une noire, une rayée, et une avec des petites voitures.",
 "Océane|Ils veulent une tenue pour midi.",
 "Elle les regarde comme si l'une des trois allait lever la main.",
 "Titouan|La noire, il disait que c'est pour les enterrements.",
 "Personne ne rit. Et puis Titouan se rend compte de ce qu'il a dit, et c'est lui qui commence. Un rire minuscule. Océane s'y met. Ça ne dure pas.",
 "Dans la cuisine, on entend Sylvie qui range. Elle range la même chose depuis cinq heures du matin."],
 ch:[{l:"« Les voitures. »",big:1,to:"dossier8",f:"voitures8",tr:{oceane:1,titouan:1},r:["Océane|Les voitures.","Elle la plie en trois. Elle la glisse dans l'enveloppe avec les objets d'hier. Il y a un bout de roue qui dépasse."]},
  {l:"« C'est à vous de choisir. »",to:"dossier8",f:"choisissent8",r:["Ils choisissent les voitures. Évidemment. Ils avaient juste besoin que quelqu'un attende dans la pièce."]},
  {l:"Aller voir Sylvie",big:1,to:"dossier8",f:"voitS8",r:["Elle a sorti le bol au coq. Elle l'a posé à sa place, avec la cuillère à droite, puis elle l'a mise à gauche.","Sylvie|Il était gaucher depuis juin. J'oubliais tout le temps.",[F("promesseS7"),"Sylvie|Je vais le dire. À la gendarme. Je le dirai si vous êtes là. Ne regardez pas ailleurs."],[NON("promesseS7"),"Elle prend le bol, elle le remet dans le placard, tout au fond, derrière les autres."]]}]},

loin8:{n:"Quarante kilomètres",h:"8 h 05",img:"c8-cheztoi",c:1,r:3,amb:"vent",t:[
 "Le téléphone sonne. C'est le numéro de la maison.",
 [NON("mort6"),[F("ditJosiane2"),"Josiane|J'ai regardé au dos. Comme vous avez dit. Y en a un avec une petite lune. Je ne l'ai pas donné. J'ai bien fait ?"],[NON("ditJosiane2"),"Josiane|Il est bizarre, ce matin, le monsieur. Il m'appelle Corinne. J'ai donné les quatre, comme vous m'aviez dit. C'est normal, Corinne ?"]],
 [F("mort6"),"Josiane|La gendarme demande si vous revenez. Elle a dit : dix heures. Elle ne l'a pas dit méchamment."],
 "Derrière elle, tu entends la voix de Titouan. Il demande si c'est toi. Puis il demande si tu es déjà en route.",
 "Il y a un train à huit heures vingt-six. Dans l'autre sens."],
 ch:[{l:"Prendre le train de huit heures vingt-six",big:1,to:"dossier8",f:"revient8",tr:{titouan:1,didier:1},m:"Titouan s'en souviendra.",r:["Tu cours. Tu as une chaussette de chaque couleur.",[F("argent7"),"Tu as pris l'enveloppe. Tu sais exactement où tu vas la poser."],"Dans le train, tu écris tout ce que tu sais au dos d'un horaire. Ça tient. Ça tient même assez bien."]},
  {l:"« Je ne travaille plus là. »",to:"fmontre8",f:"reste8",mu:0,r:["Josiane|Ah. Bien sûr. Excusez-moi.","Elle ne raccroche pas tout de suite. On entend une cuillère qui tourne dans une tasse, à quarante kilomètres.","Titouan|C'était qui ?","Josiane|Personne."]}]},

/* ---------------- le dossier ---------------- */
dossier8:{ent:s=>{if(s.f.revient8&&!s.f.ditJosiane2&&!s.f.mort6)s.f.endormi8=1},n:"Dans l'ordre",h:"8 h 50",img:"c7-nuit",c:4,r:1,amb:"maison",mini:"dossier8",t:[
 [F("revient8"),"Titouan t'ouvre avant que tu sonnes. Il a ton livre à la main. « Tu l'avais oublié », il dit. Tu l'avais oublié, oui."],
 [F("rendArgent"),"Tu n'as plus quatre mille euros dans la poche. Tu respires mieux du côté gauche."],
 [s=>s.f.argent7&&!s.f.rendArgent&&s.f.revient8,"La première chose que tu fais, c'est de poser l'enveloppe du Relais sur le buffet, sous la pomme. Sylvie la voit. Elle ne dit rien.","~froisse"],
 [F("cacheVue"),"Tu récupères tes papiers, toujours rangés par taille. Il n'en manque pas. Quelqu'un les a lus, et les a laissés."],
 [NON("cacheVue"),"Tu récupères tes papiers. Personne n'y a touché."],
 "Des preuves en tas, ça ne prouve rien. C'est juste un tas. Il faut que ça se lise tout seul, comme un cahier bien tenu.",
 "Tu as de quoi faire, et une heure devant toi."],
 ch:[{l:"C'est clair, du premier jour au dernier",auto:1,to:"vasseur8",f:"dossierOk",r:["Une page. Pas d'adjectif. Des dates, des heures, et ce que tu as vu.","Tu relis. On dirait quelqu'un de sérieux. Tu te demandes qui."]},
  {l:"C'est un peu mélangé",auto:1,to:"vasseur8",f:"dossierFlou",r:["Il y a des flèches et des ratures. Toi, tu t'y retrouves. Tu espères que quelqu'un d'autre s'y retrouvera aussi."]}]},

vasseur8:{n:"En avance",h:"9 h 25",img:"c8-vasseur",c:5,r:1,amb:"maison",sfx:"serrure",t:[
 "Un monsieur très grand, un peu voûté, frotte ses pieds sur le paillasson. Il a un cartable d'écolier et une tache d'œuf sur son écharpe.",
 "Dr Vasseur|Docteur Vasseur. Je suis en avance, c'est exprès. Les gens préparent les dix heures. Personne ne prépare les neuf heures vingt-cinq. Il reste du café ?",
 "Sylvie enlève son tablier, elle le remet, elle l'enlève. Rocher est arrivée juste derrière lui. Elle s'est assise dans l'entrée, à côté du téléphone, sans rien demander.",
 "Dr Vasseur|Monsieur Lacaze. On s'installe où ? C'est chez vous."],
 max:1,to:"examen8",
 ch:[{l:"« Dans le salon, c'est prêt », dit Sylvie. Ne rien dire",f:"lieuSalon",mu:1,r:["Elle a préparé le salon. Le fauteuil est bas et mou, le volet est à moitié fermé, il fait trop chaud. On a envie de dormir rien qu'en passant la porte.","Didier s'enfonce dans le fauteuil. On ne voit plus que la casquette et les voitures."]},
  {l:"« Dans le garage. C'est là qu'il est chez lui. »",big:1,f:"lieuGarage",tr:{didier:1},so:1,m:"Didier s'en souviendra.",r:["Sylvie|Dans le garage ? Il fait six degrés !","Dr Vasseur|J'ai mon écharpe.","Didier est déjà parti devant. Il marche mieux. Il allume le néon, il pousse un bidon du pied, il offre une caisse de bière retournée au docteur, comme un fauteuil.","Dr Vasseur|C'est une 103 ?","Didier|Vous vous y connaissez ?","Dr Vasseur|Pas du tout. C'est écrit dessus."]},
  {l:"« À la table de la cuisine. Tout le monde s'y met toujours. »",f:"lieuCuisine",r:["Didier prend sa place, celle qui voit la porte. Il aligne sa cuillère avec les carreaux orange. Il attend, les mains à plat, comme à l'examen."]}]},

examen8:{n:"Tenez, vous aussi",h:"9 h 45",img:"c8-examen",variante:s=>s.f.lieuGarage?"c8-garage":"c8-examen",c:6,r:1,amb:"maison",mini:"mots8",t:[
 "Le docteur sort deux feuilles de son cartable. Il en donne une à Didier.",
 "Il te donne l'autre.",
 "Dr Vasseur|Vous aussi. Si, si. Quand on est deux, c'est un jeu. Quand on est seul, c'est un procès.",
 "Didier te regarde par-dessus ses lunettes.",
 [F("entraine7"),"Didier|On s'est entraînés. Je préfère le dire."],
 [NON("entraine7"),"Didier|T'as intérêt à t'accrocher."],
 [F("endormi8"),"Il a dit ça lentement. Il cherche son stylo. Il est dans sa main."]],
 ch:[{l:"Poser ton stylo",auto:1,to:"famille8",i:s=>LUCIDE(s)?"horloge8":null,f:"exam8",r:[
  [LUCIDE,"Le docteur prend les deux feuilles. Il les compare. Il a un petit sourire du côté gauche.","Dr Vasseur|Monsieur Lacaze, vous avez cinq mots sur cinq et une horloge impeccable. À côté de vous, on a fait un peu moins bien.","Didier|C'est la jeunesse.","Il a gardé la feuille. Il la plie en quatre, il la met dans sa casquette. Le docteur la lui redemande. Il la rend à regret."],
  [s=>!LUCIDE(s)&&s.f.endormi8,"Il en retrouve deux. Il s'arrête. Il regarde la fenêtre, la bouche un peu ouverte.","Son horloge a douze chiffres. Ils sont tous du même côté.","Sylvie s'est appuyée contre la porte. Elle ferme les yeux. Elle n'a pas l'air contente. Elle a l'air de quelqu'un qui pose une valise."],
  [s=>!LUCIDE(s)&&!s.f.endormi8,"Il en retrouve trois. Le quatrième est là, tu le vois monter, et il ne sort pas.","Didier|C'est un… ça se mange. Enfin non.","Son horloge est juste, mais il a mis quatre minutes. Le docteur écrit quelque chose. Il écrit longtemps."]]}]},

/* ---------------- la famille ---------------- */
famille8:{n:"Tout le monde a une chaise",h:"10 h 05",img:"c8-famille",variante:s=>s.f.mort6?"c6-gend":"c8-famille",c:7,r:1,amb:"table",sfx:"claque",jeu:"contre8",t:[
 "Il y a sept chaises autour de la table de la cuisine. Tu ne savais pas qu'il y en avait sept dans cette maison.",
 [F("mort6"),"Rocher a posé trois sachets devant elle, et un café qu'elle ne boit pas. La chaise de Didier est restée vide. Personne ne l'a dit, tout le monde l'a contournée.","Rocher|Le médecin a appelé à neuf heures. Il y avait bien de quoi dormir, dans son sang. Trop. Je vous écoute."],
 [NON("mort6"),"Dr Vasseur|Maintenant, la famille. Un par un, et le monsieur reste. C'est de lui qu'on parle, il a le droit d'entendre."],
 [F("fabVient"),"~porte","La porte s'ouvre sans qu'on ait sonné. Fabienne a une blouse blanche, repassée, avec un pli sur chaque manche. Elle n'a pas de porte-clés tournesol, ou alors elle le tient très fort dans sa poche.",[NON("mort6"),"Didier|T'es en retard. De quatre jours."],[F("mort6"),"Elle regarde la chaise vide. Elle pose sa main sur le dossier, et elle reste debout derrière."]],
 [F("bilalVient"),"Bilal arrive par le jardin. Il a mis un casque de vélo. Il a sa mère avec lui. Ce n'était pas prévu."],
 [F("oceaneDira"),"Océane|Je commence. Mille huit cents euros. C'était moi. En novembre. Voilà. Maintenant plus personne ne peut me faire de cadeau avec ça.","Sylvie a ouvert la bouche. Il ne lui reste plus rien à mettre dedans."],
 [DEVANT8,"Océane s'est assise le plus loin possible de toi. Elle a son sac sur les genoux."],
 "Puis c'est le tour de Sylvie. Elle a préparé trois phrases. On voit qu'elle les a répétées."],
 max:3,to:"question8",fin:["Un stylo s'arrête. Tout le monde a tourné la tête en même temps. Vers toi."],
 ch:[{l:"« Titouan n'y est pour rien. Je l'ai promis, je le dis devant tout le monde. »",si:F("promesseT5"),big:1,f:"tenuT8",tr:{titouan:2},m:"Titouan s'en souviendra toute sa vie.",r:["Tu le dis à l'adjudante. Surtout à elle.","Rocher|C'est noté. Mot pour mot.","Titouan enlève son bonnet. Tu ne l'avais jamais vu sans. Il a un épi énorme, tout droit, à l'arrière de la tête.","Titouan|J'ai vu un truc. Vendredi. Je peux le dire moi-même."]},
  {l:"Sortir le bol au coq du placard",si:F("bolOk"),big:1,f:"montreBol8",so:2,r:["Tu poses le bocal à cornichons sur la table. Du café froid, un dépôt blanc.","Rocher|C'est quoi, ça ?","« Son petit déjeuner. »","Didier regarde le bocal. Puis il regarde sa sœur. Il met longtemps à passer de l'un à l'autre."]},
  {l:"« C'est vous qui avez choisi dix heures, Sylvie ? »",i:"premiere8",f:"demande10",so:1,r:["Sylvie|C'est… c'était la place qui restait.",[NON("mort6"),"Dr Vasseur|Ah non. Je vous en avais proposé trois. Vous avez pris la première."],[F("mort6"),"Rocher|J'ai appelé le docteur. Il lui en avait proposé trois. Elle a pris la première."],"Sylvie regarde la cafetière, comme si elle pouvait répondre à sa place."]},
  {l:"« Fabienne, dites-le comme sur votre page. »",si:F("fabVient"),big:1,f:"fabDit8",r:["Fabienne|Jeudi vingt-cinq. Le petit blanc du soir n'avait plus de trait. J'ai prévenu madame Sylvie, à onze heures dix. À onze heures vingt-quatre, je n'avais plus de travail.","Elle l'a dit d'une traite, les mains sur le dossier d'une chaise.","Fabienne|Je l'avais écrit. La page n'y est plus. Alors je l'ai réécrite. J'ai une bonne mémoire, c'est mon métier."]},
  {l:"« Vas-y, Bilal. Mets la vidéo. »",si:F("bilalVient"),big:1,f:"bilalDit8",tr:{bilal:1},r:["Seize secondes. Le téléphone passe de main en main. On entend sept fois la même mauvaise chanson.","Rocher|Tu roulais sans casque ?","Bilal|J'en ai un, là.","Sa mère lui prend le bras. Elle ne le lâchera plus de la matinée."]},
  {l:"« Il y a une cassette. Il l'a enregistrée hier soir. »",si:s=>s.f.cassetteOk&&!s.f.mort6,big:1,f:"passeK7",sa:1,tr:{didier:1},m:"Didier s'en souviendra.",r:["Titouan apporte le magnétophone. Tu appuies. Un souffle, puis la voix de Didier, celle du soir, en plein milieu de la matinée.","« … ma signature, elle est moche, mais elle est à moi. »","Didier s'écoute. Il corrige sa position sur la chaise, comme si quelqu'un le photographiait.","À la fin, on entend : « Bonne nuit, docteur. » Et le docteur, sans réfléchir, répond : « Bonne nuit. »"]},
  {l:"« D'une traite ? Dans un canapé bordé au carré ? »",ded:"traite",lib:1,f:"ditTraite8",so:1,r:["Tu dis l'heure, les draps, la cuisine allumée à une heure du matin.","Sylvie|J'ai dit ça comme ça. On dit ça, « d'une traite ».","Titouan regarde sa mère. Il a l'air de lui souffler la suite."]},
  {l:"« Vous m'avez proposé quatre mille euros. Pour un mot. »",ded:"paie",lib:1,f:"ditPaie8",so:2,r:["On n'entend plus que le frigo.","« Quel mot ? », demande quelqu'un.","« Fatigué. »"]},
  {l:"Regarder Didier, et attendre",si:NON("mort6"),mu:1,tr:{didier:1},f:"attend8",r:["Il a posé sa main gauche à plat sur la table. Il ne regarde personne. Il écoute, les yeux fermés, comme il écoute les moteurs."]}],
 pr:{qui:"vasseur",vuT:{f:"trahitT",tr:{titouan:-3},r:["« Titouan a vu sa mère ouvrir le pilulier. Vendredi. »","Tout le monde se tourne vers lui. Il a quatorze ans, et un cartable sur les genoux.","Titouan|C'est vrai.","Il l'a dit à la table. Sa mère tend la main vers lui. Il ne la prend pas. Il ne te regarde pas non plus."]},requete:{f:"montreReq",r:["La copie, la photo, ou juste tes mots : dix ans, tous les comptes, et qu'on ne l'entende pas.",[NON("mort6"),"Dr Vasseur|Qu'on ne l'entende pas. Tiens. Moi, je l'ai entendu. Il parle même assez fort."],[F("mort6"),"Rocher|« Qu'on ne l'entende pas. » Bon."]]},kevin:{f:"montreKevin",r:["La fiche de Kévin. Samedi, quatorze heures cinquante, une panne trouvée à l'oreille.",[NON("mort6"),"Dr Vasseur|À quatorze heures cinquante. Et le matin ?","« Le matin, il dort encore. Même debout. »"],[F("mort6"),"Rocher lit, puis elle retourne la feuille. Au dos, Didier avait dessiné le joint."]]},sommeil:{r:["Tu donnes les heures. Le comprimé, la phrase qui s'arrête au milieu, le matin dans le brouillard. Le stylo court sur le papier."]},infirmiere:{f:"montreInf",r:["La page de Christelle. « Un trait. Jamais une lune. » Signée contre un frigo.","Le papier fait le tour de la table. Quand il arrive devant Sylvie, elle le passe tout de suite à son voisin, comme s'il était chaud."]}}},

question8:{n:"Et vous ?",h:"10 h 31",img:"c8-question",c:8,r:1,amb:"tension",sfx:"coeur",t:[
 [NON("mort6"),"Dr Vasseur|Et vous ? Vous l'avez trouvé comment, monsieur Lacaze ?","C'est une petite question. Il l'a posée en rebouchant son stylo. Il doit la poser à tous les gens comme toi, dans toutes les cuisines."],
 [F("mort6"),"Rocher|Et vous ? Vous l'avez trouvé comment, monsieur Lacaze ?","Elle ne demande pas l'heure. Elle ne demande pas la position. Elle demande vendredi, samedi, dimanche."],
 [s=>s.f.argent7&&!s.f.rendArgent&&!s.f.revient8,"Contre ta hanche, l'enveloppe ne pèse rien du tout. Sylvie a les yeux sur ta poche."],
 [F("promesseS7"),"Sylvie te regarde. Elle attend que tu la regardes."],
 "Le frigo démarre. Quelque part dehors, quelqu'un essaie de faire démarrer une voiture, et n'y arrive pas."],
 ch:[{l:"« Fatigué. »",to:"fmontre8",big:1,f:"finMontre",me:1,m:"C'est ce qui restera.",r:["Un mot.","Le stylo se débouche. Il écrit le mot. Il ne lui faut même pas une seconde."]},
  {l:"« Demandez-le-lui. Il est juste là. »",si:NON("mort6"),to:"fparle8",big:1,f:"finParle",tr:{didier:1},m:"Didier s'en souviendra.",r:["Tu as montré la chaise du menton. Tout le monde regarde Didier, comme si on venait de l'apporter.","Il se lève. Il n'est pas obligé. Il se lève quand même."]},
  {l:"« Endormi. Par quelqu'un. Et je peux le montrer. »",to:"fplainte8",big:1,f:"finPreuve",m:"Tout le monde s'en souviendra.",r:["Tu poses tes papiers sur la toile cirée, dans l'ordre. Ils ont encore les plis de la cachette.","Personne ne parle. On entend chaque feuille."]},
  {l:"Regarder Sylvie, et attendre",si:s=>s.f.promesseS7,to:"fparle8",big:1,mu:1,f:"finAveu",m:"Sylvie s'en souviendra.",r:["Tu ne réponds pas au stylo. Tu la regardes, elle. C'est ce qu'elle avait demandé.","Quatre secondes. Cinq.","Sylvie|C'est moi."]},
  {l:"« C'est Océane. »",si:DEVANT8,to:"fpers8",big:1,f:"finPers",tr:{oceane:-3,titouan:-2},m:"Personne ne l'oubliera.",r:["Tu as les cours, la carte, la cuisine à une heure du matin. Tu as tout. Ça se tient.","Océane ne se défend pas. Elle te regarde comme on regarde un accident."]}]},

/* ---------------- les six fins ---------------- */
fparle8:{n:"Il parle lui-même",h:"10 h 34",img:"c8-parle",variante:s=>s.f.mort6?"c8-aveu":"c8-parle",c:9,r:0,amb:"maison",t:[
 [F("finAveu"),"Elle l'a dit à la cafetière. Alors elle le redit, à eux.","Sylvie|C'est moi. Les comprimés du soir. Un seul, au début. Je les ai eus à Vernon, je disais que c'était pour moi. C'était presque vrai.","Sylvie|Je n'ai jamais voulu… Je voulais qu'il soit fatigué jusqu'à dix heures. C'est tout. Jusqu'à ce matin, dix heures."],
 [NON("mort6"),
  [NON("finAveu"),"Didier|Moi, je me suis trouvé fatigué. Au début. Après, je me suis trouvé fatigué exprès.","Didier|Je m'appelle Didier Lacaze. On est le premier mars. J'ai eu une attaque en juin, j'ai une main qui boude, et j'ai caché vingt-deux comprimés dans une boîte à café parce que personne ne voulait compter avec moi.","Didier|Le matin, je dis des bêtises. L'après-midi, je répare des mobylettes. Vous êtes docteur : c'est quoi, une maladie qui s'arrête à midi ?","Le docteur Vasseur a enlevé ses lunettes. Il ne note plus."],
  "Didier s'est tourné vers sa sœur. Il a mis du temps. C'est la main qui tourne en dernier.",
  "Didier|Sylvie. Je le sais depuis samedi. J'attendais que tu me le dises.",
  "Elle ne pleure pas. Elle s'assoit, d'un coup, sur la chaise de Titouan. Titouan se pousse pour lui faire de la place.",
  "Didier|Tu pouvais demander. T'avais neuf ans, t'as planté la 4L dans le poulailler, tu m'as demandé. Tu demandais tout, avant."],
 [F("mort6"),"Rocher a posé son stylo.","Rocher|Vous savez ce que ça veut dire, ce que vous me dites.","Sylvie|Oui. Laissez-moi juste finir la vaisselle.","Personne ne bouge. Et l'adjudante, au bout d'un moment, dit : d'accord."]],
 max:1,to:"apres8",
 ch:[{l:"Rendre l'enveloppe à Sylvie",si:s=>s.f.argent7&&!s.f.rendArgent,big:1,f:"rendFin",r:["Tu la poses devant elle. Elle la pousse vers son frère. Il la pousse vers le milieu de la table.","Titouan|C'est à qui, alors ?","C'est à des gens qui se marient en août. On les appellera cet après-midi."]},
  {l:"« Vous voulez porter plainte, Didier ? »",si:NON("mort6"),big:1,f:"demandePlainte",r:["Rocher a tourné une page neuve. Elle attend, elle aussi.","Didier regarde le stylo. Il regarde Titouan.","Didier|Elle me doit soixante-trois mille euros et un rétroviseur. On va commencer par le rétroviseur."]},
  {l:"Sortir, et les laisser entre eux",big:1,mu:1,f:"sortFin",r:["Tu refermes la porte de la cuisine derrière toi. C'est la première fois de tout le week-end que tu n'écoutes pas.",[NON("mort6"),"Au bout d'un moment, quelqu'un met la radio."],[F("mort6"),"Au bout d'un moment, tu entends l'eau couler. Une assiette. Puis une autre."]]},
  {l:"« Il est dix heures quarante. Il n'a pas encore mangé. »",si:NON("mort6"),f:"mangeFin",r:["Tout le monde te regarde, puis tout le monde regarde la pendule.","Didier|Il reste du rôti.","Il reste du rôti. Il est froid depuis hier midi. On le coupe. Le docteur en prend deux tranches."]}]},

fplainte8:{n:"La plainte",h:"10 h 36",img:"c8-plainte",c:9,r:2,amb:"maison",t:[
 "Rocher s'est levée de sa chaise. Elle lit debout, un papier après l'autre, sans rien dire. Ses lèvres bougent un peu.",
 [s=>PREUVES(s).includes("comprime"),"Le petit blanc, dans son sachet, avec sa lune."],
 [s=>PREUVES(s).includes("analyse"),"Le reste de compote, la poudre, ce que le laboratoire pourra dire."],
 [s=>PREUVES(s).includes("page"),"La page de Fabienne, avec l'heure."],
 [s=>PREUVES(s).includes("banque"),"Les virements vers « L.R. »."],
 [s=>PREUVES(s).includes("video"),"Seize secondes de Bilal, une portière, une page arrachée."],
 [s=>PREUVES(s).includes("aveu"),"La voix de Sylvie, avec le bruit des pinces à linge."],
 [s=>s.f.infirmiere8,"L'écriture de Christelle, qui appuie trop fort."],
 [F("dossierOk"),"Rocher|C'est vous qui avez mis tout ça dans l'ordre ? On se plaint toujours des gens qui écrivent trop. Jamais vous n'aurez ce problème avec moi."],
 [F("dossierFlou"),"Rocher|Il y a une flèche, là. Elle va où ?","Tu expliques la flèche. Elle fait signe à Costa de noter la flèche."],
 [s=>s.f.argent7&&!s.f.rendArgent,"Tu poses l'enveloppe du Relais par-dessus. Quatre mille euros, moins rien. Rocher la regarde, puis elle te regarde. « Vous auriez pu commencer par celle-là. »"],
 "Rocher|Madame Sylvie Lacaze. Je vais vous demander de prendre un manteau.",
 "Sylvie regarde ses mains. Elles sont mouillées. Elle cherche le torchon, et c'est Océane qui le lui tend.",
 [NON("mort6"),"Didier|Il fait froid. Prends le mien."],
 [F("mort6"),"Elle prend le manteau brun, à la patère, celui de son frère. Personne ne l'arrête."]],
 max:1,to:"apres8",
 ch:[{l:"« Titouan reste avec nous. »",big:1,f:"gardeT8",tr:{titouan:1},r:["Rocher|Il y a quelqu'un pour s'occuper de lui ?","Trois personnes disent oui en même temps. Bilal en fait partie.","Titouan court jusqu'à la voiture. Il frappe à la vitre. Il ne dit rien. Il montre à sa mère qu'il a mis son écharpe."]},
  {l:"Raccompagner Sylvie jusqu'à la voiture",big:1,f:"raccS8",r:["Vous marchez sur l'allée. Elle a gardé ses chaussons.","Sylvie|Vous avez bien fait.","Elle ouvre la portière elle-même.","Sylvie|Je voudrais que vous sachiez que je vous déteste. Les deux sont vrais."]},
  {l:"Rester avec les papiers",mu:1,f:"papiers8",r:["Tu les remets en pile. Tu ne sais pas pourquoi tu les ranges, ils vont tous partir dans des sachets.","Océane pose un café à côté de toi. Elle n'a pas demandé si tu prenais du sucre. Elle s'en souvenait."]}]},

fmontre8:{n:"Là où elle montre",h:"10 h 58",img:"c8-montre",c:9,r:3,amb:"maison",t:[
 [s=>s.f.reste8&&!s.f.mort6,"On te l'a raconté plus tard. Titouan, surtout. Alors tu vois la scène comme si tu y étais, avec une chaise vide à ta place."],
 [F("mort6"),
  [F("reste8"),"Rocher a fini par te poser sa question au téléphone. Tu as répondu un seul mot, debout devant ton évier."],
  "« Fatigué. » L'adjudante relève la tête. Elle te laisse le temps d'ajouter quelque chose. Puis elle écrit.",
  [NON("reste8"),"Il faut une signature en bas de ta page. Encore une. Sylvie te prête son stylo. C'est celui du Relais."],
  "Rocher|C'est tout ?","« C'est tout. »",
  "Elle range ses trois sachets dans une serviette. Elle ira jusqu'au bout, elle te le dit. Ce sera juste beaucoup plus long. Et peut-être que ça n'ira nulle part."],
 [NON("mort6"),
  [F("finParle"),"Didier est debout. Il a la bouche ouverte. La phrase est là, on la voit presque.","Didier|Je m'appelle… Je voudrais dire que…","Il regarde le plafond. Il regarde ses voitures.","Didier|C'était quoi, la question ?"],
  [F("finPreuve"),"Le docteur lit tes papiers. Il les lit vraiment. Il y en a trop peu, et ils sont tous de ton écriture.","Dr Vasseur|Je vous crois peut-être. Mais je ne peux pas écrire « peut-être ». Monsieur Lacaze, vous, qu'est-ce que vous en dites ?","Didier cherche. Il cherche longtemps. Il finit par te sourire, pour s'excuser."],
  "Le docteur remplit une feuille bleue. Il met la date. Il met « altération ». Il souffle sur l'encre, par habitude.",
  "Sylvie apporte l'autre feuille. Elle s'accroupit à côté de la chaise de son frère. Elle met son doigt en bas de la page.",
  "Sylvie|Là, Didier.","Didier|Là ?","Sylvie|Là. Et là. Et encore une fois là.",
  "Il signe de la main gauche, avec application. Il tire un peu la langue. Il signe là où elle montre."],
 [s=>s.f.argent7&&!s.f.rendArgent,"Dans ta poche, il y a quatre mille euros."]],
 max:1,to:"apres8",
 ch:[{l:"Lui dire au revoir",si:s=>!s.f.mort6&&!s.f.reste8,big:1,f:"adieuD8",r:["Didier|Tu t'en vas ? T'as même pas vu la 505.","Tu l'as vue. Vendredi, samedi. Il te l'a montrée deux fois.","« La prochaine fois. »","Didier|C'est ça. Et te gare pas sur la tache."]},
  {l:"Laisser l'enveloppe sur la table",si:s=>s.f.argent7&&!s.f.rendArgent,big:1,f:"laisseArgent8",r:["Tu la poses à côté des bols. Personne ne la prend. Personne ne la regarde.","Tu te sens un tout petit peu mieux, et tu sais que ce n'est pas honnête, de se sentir mieux."]},
  {l:"Partir sans te retourner",mu:1,f:"partFin8",r:["Tu entends la porte derrière toi. Puis tu entends des pas qui courent dans l'allée, et qui s'arrêtent au portail. Tu sais à qui ils sont. Tu ne te retournes pas."]}]},

fsign8:{n:"C'est votre signature",h:"10 h 38",img:"c6-cahier",c:10,r:2,amb:"tension",t:[
 "Rocher ouvre le sachet. Elle en sort le cahier à spirale. Elle l'ouvre à la dernière page.",
 "Rocher|« Samedi. » C'est vous. Vous l'avez signé, et dimanche matin, je vous ai demandé si c'était vrai.",
 [F("auditFaux"),"Rocher|Vous m'avez dit oui.","Tu te rappelles ses lunettes. La seconde de trop."],
 [NON("auditFaux"),"Rocher|Et ce n'était pas vrai."],
 [F("mentK6"),"Rocher|J'ai eu votre agence, aussi. Et la fille d'une madame Jouve. « Elle doit confondre avec quelqu'un d'autre. » Vous confirmez ça aussi ?"],
 [NON("mentK6"),"Rocher|J'ai eu votre agence, aussi. En novembre, une madame Jouve. La même chose. Le même mot. « Donné. »"],
 "Elle pose les deux pages côte à côte. Deux dames, deux maisons, la même écriture. Les sept comme des haches.",
 "Rocher|Vous me dites que quelqu'un touche aux comprimés de ce monsieur. Et la seule personne dont je peux prouver qu'elle a menti sur ses comprimés, c'est vous.",
 "Tu regardes Sylvie. Elle regarde le cahier. Elle n'a pas l'air de triompher. Elle a l'air de quelqu'un qui vient de trouver une porte ouverte, et qui a honte d'entrer."],
 max:1,to:"apres8",
 ch:[{l:"« C'est ma signature. C'est vrai. Le reste aussi est vrai. »",big:1,f:"assumeFin",r:["Rocher|Je vais vérifier le reste. Je vérifie toujours. Mais ça va se faire sans vous.","Elle l'a dit presque gentiment. Costa te tient la porte."]},
  {l:"« Demandez à Didier. »",si:NON("mort6"),big:1,f:"demandeFin",r:["Didier|Moi, je l'aime bien.","C'est tout ce qu'il a trouvé. Rocher l'écrit. Elle écrit tout.","Didier|Il manque une photo dans mon album, aussi. Mais ça, c'est pas à cause du cahier."]},
  {l:"Ne rien répondre",mu:1,f:"muetFin",r:["Tu connais ce silence. C'est celui que tu laissais aux autres, pour qu'ils parlent. Personne ne vient te dire que tu peux arrêter."]}]},

fpers8:{n:"La mauvaise personne",h:"10 h 36",img:"c8-oceane",c:9,r:4,amb:"tension",t:[
 "Rocher prend son temps. Les cours surlignés, d'abord. Puis les 1 800 €. Puis « qu'est-ce que vous faisiez dans la cuisine à une heure du matin, mademoiselle ? »",
 "Océane répond à tout. Elle répond la vérité, dans l'ordre, et chaque réponse a l'air pire que la précédente.",
 "Océane|Je révisais. J'ai voulu savoir ce qu'il avait. J'ai surligné parce que ça lui ressemblait.",
 "Personne ne dit rien. Alors Sylvie dit quelque chose.",
 "Sylvie|Elle n'a pas voulu mal faire. C'est une petite qui a eu une année difficile.",
 "C'est la phrase la plus gentille qu'on ait prononcée dans cette cuisine. Océane se tourne vers sa tante. Tu vois le moment exact où elle comprend. Tu le vois, parce que tu comprends en même temps.",
 [NON("mort6"),"Didier|Non. Pas la petite. Pas la petite.","Il le répète. Il est debout. Il s'est mis à trembler, et les mots ne viennent plus que par deux.","Le docteur regarde sa montre, et il écrit : « agité ». "],
 [F("mort6"),"Titouan|C'est pas elle ! C'est pas elle, tu le sais, dis-lui !","C'est à toi qu'il parle."]],
 max:1,to:"apres8",
 ch:[{l:"« C'était une erreur. La mienne. »",big:1,f:"retireFin",r:["Rocher|Une erreur sur quoi ? Les cours ? L'argent ? L'heure ?","Rien de tout ça n'est faux. C'est bien ça, le problème.","Rocher|Je l'emmène pour l'entendre. Elle sera là ce soir. Vous, vous restez joignable."]},
  {l:"Suivre Océane jusqu'à la voiture",big:1,f:"suitOFin",r:["Elle s'assoit à l'arrière. Elle met sa ceinture toute seule, elle baisse la vitre de trois centimètres.","Océane|Je voulais te demander de rester, tu sais. Après lundi. J'avais demandé le prix à Karine."]},
  {l:"Regarder Sylvie faire du café",mu:1,f:"regardeFin",r:["Elle sort les tasses. Elle en sort une de moins que d'habitude. Elle s'arrête, elle en remet une.","Sylvie|Vous prenez du sucre ?","Sa main tremble tellement que les cuillères chantent."]}]},

ftard8:{n:"Trop tard",h:"10 h 40",img:"c8-aveu",c:10,r:3,amb:"maison",t:[
 "Rocher lit. La cuisine attend. La chaise de Didier est toujours vide, et maintenant tout le monde la regarde.",
 [s=>PREUVES(s).length>=3,"Il y a tout. Les dates, le comprimé, l'argent, la page. Il ne manque rien. Il a juste manqué quelqu'un pour le dire samedi soir.","Rocher|Madame Sylvie Lacaze.","Sylvie s'est levée avant la fin de son nom."],
 [s=>PREUVES(s).length<3,"Il y a de quoi se poser des questions. Il n'y a pas de quoi y répondre.","Rocher|Je vais chercher. Je cherche bien. Mais je ne vous promets rien, à aucun de vous.","Sylvie regarde ses mains."],
 "Sylvie|Un seul, je me disais. Un seul, ça ne fait rien. C'est écrit sur la boîte, un seul.",
 [s=>s.f.donneTout,"Elle ne dit pas qui a porté le plateau. Elle ne te regarde même pas. Tu aurais préféré qu'elle te regarde."],
 "Titouan est allé chercher la casquette dans la chambre. Il l'a posée sur la table, devant la chaise vide.",
 [F("didierPil"),"Il y a une petite bosse dans la doublure. Rocher la découd avec la pointe de son stylo. Une lune roule sur la toile cirée. Il l'avait gardée. Il attendait lundi pour la montrer."],
 [NON("didierPil"),"Dans la doublure, il y a un bout de papier. C'est la liste de ce qu'il voulait dire au docteur. Il avait écrit : 1. BONJOUR."]],
 max:1,to:"apres8",
 ch:[{l:"« Je l'ai vu samedi soir. Je n'ai pas appelé. Écrivez-le. »",big:1,f:"assumeTard",r:["Rocher|Vous voulez vraiment ?","« Écrivez-le. »","Elle l'écrit. Tu le signes. C'est la première fois depuis novembre que ta signature et ta phrase disent la même chose."]},
  {l:"Prendre la main de Titouan",big:1,f:"mainT8",tr:{titouan:1},r:["Il te la laisse. Elle est toute petite, pour quatorze ans, et pleine de cambouis.","Titouan|Bilal et moi, on va la finir, la mobylette."]},
  {l:"Remettre la chaise à sa place, celle qui voit la porte",mu:1,f:"chaise8",r:["Tu la pousses de dix centimètres. Les pieds retrouvent les quatre petites marques dans le lino."]}]},

/* ---------------- après ---------------- */
apres8:{n:"Un vendredi de mai",h:"17 h 52",img:"c8-apres",variante:s=>APRES8(s)[0],c:11,r:1,amb:"accueil",fin:1,ch:[],t:[
 [s=>FIN8(s)=="fparle8"&&!s.f.mort6,
  "Tu te gares là où il veut. Du premier coup. La canne tape deux fois sur la vitre : c'est bon.",
  "Karine t'a donné un contrat, un vrai, trois après-midi par semaine. Sur la fiche, à « motif », elle a mis : « demandé par le client. En criant. »",
  "Le docteur Vasseur a écrit une page. La dernière ligne disait : « Monsieur Lacaze est en mesure de décider, et il y tient. »",
  "Le Relais a fermé. Sylvie fait la cuisine dans une cantine, à Vernon. Elle rend trois cents euros le premier du mois, dans une enveloppe. Didier compte devant elle. Ils sont fâchés. Elle vient quand même le dimanche.",
  "Il y a un juge, aussi. Il l'a convoquée en juin. Didier lui a dit qu'il viendrait. Il n'a pas dit de quel côté il s'assiérait.",
  [F("oceaneDira"),"Océane a repris l'école en avril. Elle met encore les bottes."],[NON("oceaneDira"),"Océane a repris l'école en avril. Elle s'arrête au feu, et elle repart."],
  "Didier|T'as vu l'heure ? Il est dix-sept heures cinquante-deux. T'as toujours été en avance.",
  "Dehors, une mobylette bleue passe devant la fenêtre. Bilal a un casque. Il en a mis un deuxième au guidon, pour sa mère.",
  "Sur le guidon, à gauche, il y a un rétroviseur tout neuf."],
 [s=>FIN8(s)=="fparle8"&&s.f.mort6,
  "Tu passes par le village parce que c'était sur ta route. Ce n'était pas du tout sur ta route.",
  "Sylvie attend son jugement chez une cousine. Elle a tout dit, et elle l'a redit, à chaque fois de la même façon. L'adjudante dit que c'est rare. Elle dit que ça comptera.",
  "Titouan habite avec Océane. Ils ont repeint la chambre du bas. Ils n'ont pas touché aux marques sur le montant de la porte.",
  "La mobylette bleue est contre le mur. Elle marche. Bilal l'a finie un dimanche.",
  "Titouan|Maman m'écrit. Je lui réponds une fois sur deux. C'est bien, une fois sur deux ?",
  "« C'est bien. »",
  "Il te montre comment te garer. À gauche. Non, l'autre gauche."],
 [s=>FIN8(s)=="fplainte8",
  "La lettre du tribunal est arrivée chez toi un vendredi. Tu es témoin. Il y a ton nom, bien orthographié, et une date en septembre.",
  "Le laboratoire a répondu en trois lignes. Ça suffisait.",
  "Le Relais est devenu une boulangerie. Le L et le R sont restés sur la vitre, en plus clair, là où le soleil n'était pas passé.",
  "Tu vas voir Didier le mercredi. Il va bien. Il se lève à sept heures. Il parle de voitures, de Bilal, du docteur qui avait de l'œuf sur l'écharpe.",
  "Il ne parle pas de sa sœur. Un jour, il a mis trois assiettes au lieu de deux. Il a regardé la troisième, et il l'a laissée.",
  [F("gardeT8"),"Titouan mange dedans. Il a pris la chambre aux dauphins. Il dit que c'est provisoire. Il a accroché un poster."],
  [NON("gardeT8"),"Titouan est chez son père, à Rouen. Il envoie des vidéos à son oncle. Il y en a eu onze. Dans toutes, il y a un moteur."],
  "Didier|T'as bien fait, tu sais.",
  "Il l'a dit en regardant la rue. Il a ajouté tout de suite :",
  "Didier|On n'est pas obligés d'en être contents."],
 [s=>FIN8(s)=="fmontre8"&&!s.f.mort6,
  [F("reste8"),"C'est Titouan qui a retrouvé ton numéro. Il t'a écrit : « Il est au Clos des Tilleuls. Chambre 12. Il demande des fois. »"],
  [NON("reste8"),"C'est Océane qui t'a donné l'adresse. Le Clos des Tilleuls, chambre 12. Elle ne t'a pas demandé si tu irais."],
  "La maison est vendue. Sylvie a payé le mardi, comme elle l'avait dit. Le Relais a rouvert. Il y a de nouveau un menu à treize euros.",
  "Didier est dans un fauteuil, devant une fenêtre qui donne sur le parking. Il va très bien. C'est ce que dit la dame de l'accueil : « Il est revenu à lui en trois semaines, on n'a pas compris pourquoi. »",
  "Toi, tu as compris pourquoi. Plus personne n'écrasait rien dans sa compote.",
  "Didier|Ah. C'est toi.","Il sait parfaitement qui tu es. Il sait parfaitement quel jour on est, et ce qu'il a signé.",
  "Didier|Celui-là, regarde. Il va prendre deux places. Ça y est. Il prend deux places.",
  "Vous regardez le parking tous les deux, jusqu'à l'heure du repas.",
  [s=>s.f.argent7&&!s.f.rendArgent&&!s.f.laisseArgent8,"Tu avais apporté l'enveloppe. Elle est encore dans ton manteau quand tu ressors."]],
 [s=>FIN8(s)=="fmontre8"&&s.f.mort6,
  "L'affaire est « en cours ». C'est le mot. Tu as appelé deux fois. La troisième, on t'a demandé de quelle famille tu étais.",
  "Tu travailles ailleurs. Une dame très gentille, un quatrième étage, un perroquet. Le soir, tu comptes les comprimés. Tu les retournes. Tous. Des deux côtés.",
  "Elle te demande ce que tu cherches.",
  "« Rien. Une lune. »",
  "Elle rit. Elle croit que c'est une expression.",
  "Le vendredi, vers dix-huit heures, quand quelqu'un se gare mal sous la fenêtre, tu entends encore une canne taper sur une vitre."],
 [s=>FIN8(s)=="fsign8",
  "Tu ne fais plus ce métier. Pas tout de suite, en tout cas. Il y a un papier qui le dit, avec une durée dessus.",
  "Rocher a rappelé en avril. Elle n'était pas obligée.",
  "Rocher|J'ai vérifié le reste. Vous aviez raison. Ça m'a pris sept semaines. Si je vous avais cru tout de suite, ça en aurait pris zéro.",
  [NON("mort6"),"Rocher|Il va mieux. Il est chez sa fille. Il m'a demandé si vous aviez appris à vous garer."],
  [F("mort6"),"Rocher|Sa sœur a parlé. Pas à moi. À son fils. C'est lui qui m'a appelée."],
  "Un vendredi, tu vas chez la fille de Madame Jouve. Tu sonnes. Tu as préparé trois phrases.",
  "Elle n'écoute pas la première. Elle va chercher deux tasses.",
  "Il y a le cahier de novembre, sur la table. Elle l'a gardé. Elle pose un stylo à côté.",
  "Tu barres « donné ». Et tu écris ce qui s'est passé."],
 [s=>FIN8(s)=="fpers8",
  "Ils ont relâché Océane le soir même. Il n'y avait rien. Il n'y avait rien, mais tout le village l'avait vue monter dans la voiture.",
  "Elle n'a pas repris l'école. Elle travaille dans un entrepôt, à Évreux. Elle est très forte pour les listes.",
  [NON("mort6"),"Didier dort beaucoup. Sylvie dit que c'est le chagrin."],
  [F("mort6"),"Sylvie met des fleurs le dimanche. Des fausses, elles tiennent mieux."],
  "Un vendredi, ton téléphone vibre. Un numéro inconnu, une photo, sans texte.",
  "C'est une boîte bleue, avec les jours. La case du soir est ouverte. Il y a un petit comprimé, retourné, et le pouce d'un enfant à côté, pour montrer la taille.",
  "Puis trois petits points, qui bougent, qui s'arrêtent, qui recommencent.",
  "Titouan|Je le savais depuis le début. J'ai essayé de te le dire. Tu m'as demandé pour les lacets."],
 [s=>FIN8(s)=="ftard8",
  [s=>PREUVES(s).length>=3,"Sylvie a été jugée au printemps. Tu as parlé onze minutes. Tu as compté après, en relisant les heures. Onze minutes, comme l'ambulance."],
  [s=>PREUVES(s).length<3,"Il n'y a pas eu de procès. Il y a eu un dossier, puis un tampon sur le dossier. Sylvie a vendu Le Relais. On dit qu'elle est partie. On dit plusieurs choses."],
  "Océane a gardé la maison. Titouan et elle ont mis la mobylette bleue dans l'entrée, à la place du meuble du téléphone.",
  "Le téléphone, ils l'ont laissé branché.",
  "Un vendredi, tu t'arrêtes au bout de la rue. Tu te gares. Tu regardes la fenêtre du salon, par habitude.",
  "Le rideau bouge. C'est Titouan. Il a une casquette trop grande. Il te fait signe : à gauche. Encore. Non.",
  "L'autre gauche."]]}
};
// quelle fin a été atteinte : la dernière scène de fin traversée
const FINS8=["fparle8","fplainte8","fmontre8","fsign8","fpers8","ftard8"];
function FIN8(s){return [...s.hist].reverse().map(h=>h[0]).find(k=>FINS8.includes(k))||"fmontre8"}
function APRES8(s){const f=FIN8(s),m=s.f.mort6;return [f=="fparle8"&&!m||f=="ftard8"?"c8-apres":f=="fmontre8"&&!m?"c8-tilleuls":f=="fpers8"?"c8-photo":f=="fplainte8"?"c8-apres":f=="fparle8"?"c8-apres":"c8-ailleurs"]}
// les chemins
STORY8.aube8.versSi=s=>s.f.parti7?"loin8":s.f.mort6?"costume8":"christelle8";
STORY8.toilette8.ch[0].to="bols8";
STORY8.toilette8.versSi=s=>s.f.promesseS7?"parole8":s.f.argent7?"argent8":"bols8";
STORY8.dossier8.versSi=s=>s.f.mort6?"famille8":"vasseur8";
STORY8.question8.versSi=s=>{const f=s.f,n=PREUVES(s).length,m=f.mort6;
 if(f.finPers)return "fpers8";if(f.finAveu)return "fparle8";if(f.finMontre)return "fmontre8";
 if(f.finParle)return LUCIDE(s)?"fparle8":"fmontre8";
 if(n>=3)return m?"ftard8":"fplainte8";if(FAUX8(s))return "fsign8";return m?"ftard8":LUCIDE(s)?"fparle8":"fmontre8"};

Object.assign(self.DEDUC,{});
{const A={bols8:"Sylvie a encore quelque chose dans la manche.",parole8:"Donne-lui la nuit pour le dire.",argent8:"Il faut avoir pris l'enveloppe.",costume8:"Il est trop tard pour Didier.",loin8:"Il faut avoir quitté la maison dimanche soir.",fparle8:"Didier doit être en état de répondre. Ou Sylvie, de parler.",fplainte8:"Il faut au moins trois preuves solides.",fmontre8:"Un mot suffit.",fsign8:"Ta parole ne vaut que ce que vaut ton cahier.",fpers8:"Il faut se tromper jusqu'au bout.",ftard8:"Il aurait fallu appeler plus tôt."};for(const k in A)STORY8[k].aide=A[k]}
