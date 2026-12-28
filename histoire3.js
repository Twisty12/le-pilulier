// Chapitre 3 : « Le brouillard ». Même format que histoire1.js, avec deux choses de plus :
// « max » et « i » peuvent être des fonctions de l'état, une ligne « @nom » dans un texte change l'image, et deux choix de même texte avec des « si » opposés mènent à des scènes différentes.
const INDICES3={
 matin:["Le brouillard du matin","À huit heures, Didier ne savait plus où il était. À midi, il répondait à tout. Quatre heures séparent les deux."],
 voitureVerte:["La voiture verte","Didier a vu Fabienne monter dans une voiture verte, jeudi. Il l'a dit le matin, quand personne ne l'écoute."],
 photoJanvier:["La photo de janvier","Sur la photo prise par Océane en janvier, le petit comprimé blanc a un trait au milieu. Pas de lune."],
 ecoleFinie:["Océane et l'école","Océane n'est plus en école d'infirmière depuis novembre. Son père ne le sait pas. Sylvie, si."],
 numero:["Le numéro de Fabienne","Son numéro de téléphone était marqué en creux sur la couverture du magazine de mots fléchés."],
 releve:["Le relevé d'octobre","Trois virements vers « L.R. », 9 000 € en un seul mois. Le Relais, sans doute. Didier n'en a jamais parlé."],
 brule:["La feuille brûlée","Le bas d'un relevé de banque, sorti du barbecue. On lit « L.R. » et trois zéros. Le reste est parti en fumée."],
 compteur:["Vingt-trois kilomètres","La mobylette « en panne » a fait vingt-trois kilomètres depuis mercredi. Quelqu'un s'en sert."],
 vernon:["L'ordonnance de Vernon","Dans la voiture de Sylvie : une facture de pharmacie du 3 février, à Vernon, à son nom à elle. Deux jours avant le premier mauvais matin."],
 plainte:["Pourquoi Fabienne se tait","Sylvie a dit à Fabienne qu'elle porterait plainte pour les comprimés roses. Fabienne les avait vus et n'avait rien écrit."],
 video:["La vidéo de Bilal","Bilal a filmé la rue, jeudi. Il ne veut pas la montrer : on l'y voit rouler sans permis, sans casque et avec le téléphone à la main."],
 compote:["La compote","Sylvie fait elle-même la compote de Didier. Son prénom est écrit dessus et personne d'autre ne doit y toucher."],
 troisLunes:["Trois lunes","Samedi, dimanche, lundi : dans les trois cases du soir, le petit comprimé blanc a une lune au dos."],
 arretFab:["L'arrêt de Fabienne","L'agence n'a jamais reçu d'arrêt maladie. C'est Sylvie qui a téléphoné pour dire que Fabienne ne viendrait plus."],
 lr:["Ce que Didier a signé","À l'hôpital, Didier a signé des feuilles que sa sœur lui tenait. Il pensait que c'était pour la mutuelle."],
 boiteT:["Ce que Titouan a vu","Il a vu quelqu'un ouvrir le pilulier après le passage de l'infirmière. Il n'a pas dit qui."]
};
const CH=(k,n)=>s=>(s.tr[k]||0)>=n,MOINS=(k,n)=>s=>(s.tr[k]||0)<n;
const court=s=>s.f.retardMatin||s.f.legumes;
const STORY3={
/* ---------------- le réveil : trois débuts ---------------- */
reveil3:{n:"Il est réveillé, mais non",h:"8 h 06",img:"c3-reveil",c:0,r:1,amb:"maison",t:[
 "C'est l'odeur de pain grillé qui te réveille. Il fait un jour gris, et il pleut toujours.",
 "Océane est dans le couloir, devant la porte de son père. Elle a une tartine dans la main et elle ne la mange pas.",
 "Océane|Il a les yeux ouverts. Je lui ai dit bonjour. Il m'a dit « on est fermé ».",
 "Océane|D'habitude j'attends que ça passe. Tu fais comment, toi, avec les autres ?",
 "Tu pousses la porte. Didier est assis dans son lit. Il regarde l'armoire comme si elle allait bouger.",
 [F("motReveil"),"Tu te rappelles cette nuit. Tu lui avais demandé quoi dire."],
 [F("mot504"),"Tu te rappelles la 504, celle de l'étang. Il avait souri les yeux fermés."],
 [s=>s.f.redire&&!s.f.motReveil&&!s.f.mot504,"Hier soir, il t'a demandé quoi faire si jamais il ne te reconnaissait pas."]],
 ch:[{l:"« Didier, y a un client qui attend. »",to:"client",si:F("motReveil"),f:"bonMot",tr:{didier:1}},
  {l:"« La 504 est repartie en roulant ? »",to:"client",si:s=>s.f.mot504&&!s.f.motReveil,f:"bonMot",tr:{didier:1}},
  {l:"Ouvrir les volets, en grand",to:"peur",f:"panique"},
  {l:"T'asseoir et prendre le temps qu'il faut",to:"patience",f:"retardMatin"}]},

client:{n:"Qu'il s'assoie, j'arrive",h:"8 h 09",img:"c3-lit",c:1,r:0,amb:"maison",t:[
 "Ça met trois secondes à descendre jusqu'à lui.",
 "Didier|Quel client ?",
 "« Une 504. Elle a dormi dans un étang. »",
 "Didier|Ah, lui. Dis-lui de s'asseoir. J'arrive. Elles sont où, mes chaussures ?",
 "Il pose un pied par terre, puis l'autre. Il ne sait pas quel jour on est, et il croit que le lit est un établi, mais il est debout.",
 "Océane te regarde comme si tu venais de démarrer un avion avec une cuillère.",
 "Océane|Ça fait trois semaines que j'essaie « bonjour papa »."],
 ch:[{l:"« C'est lui qui m'a donné le mot de passe. »",to:"corinne",tr:{oceane:1},m:"Océane s'en souviendra.",r:["Océane|Il te l'a donné à toi.","Elle hoche la tête plusieurs fois. Elle est contente, et ça lui fait un peu mal, les deux en même temps."]},
  {l:"Lui tendre ses chaussures et ne rien dire",to:"corinne",tr:{didier:1},r:["Il prend la gauche. Il la regarde, il la remet, il prend la droite.","Didier|Y a du monde, ce matin."]}]},

peur:{n:"Trop de lumière",h:"8 h 08",img:"c3-peur",c:1,r:1,amb:"maison",mini:"calme",sfx:"porte",t:[
 "Les volets claquent contre le mur. Le jour entre d'un seul coup.",
 "Didier ferme les yeux, puis il les rouvre d'un coup. Sa main gauche cherche le long du lit, et elle trouve la canne.",
 "Didier|C'est qui, ça ? Qui c'est ? Sylvie ! Y a quelqu'un dans ma chambre !",
 "Océane|Papa, c'est l'aide, c'est…",
 "Didier|Je vous connais pas !",
 "Il a peur. Ce n'est pas du tout la même voix qu'hier. Il tient la canne par le mauvais bout."],
 ch:[{l:"Il baisse la canne",to:"corinne",auto:1,f:"calmeOk",r:["Il baisse la canne, un centimètre après l'autre. Il la pose en travers de ses genoux.","Didier|Fallait le dire, que c'était le matin.","Dans le couloir, il y a Titouan, avec un téléphone à la main. Il le range tout de suite."]},
  {l:"Il frappe la lampe",to:"corinne",auto:1,tr:{didier:-1},f:"lampeCassee",sfx:"porte",r:["La canne part toute seule. Elle ne vise personne. Elle emporte la lampe, la casquette et la photo d'Océane.","Le verre se casse. Didier regarde les morceaux.","Didier|C'est moi qui ai fait ça ?","Dans le couloir, il y a Titouan, avec un téléphone à la main. Il était en train de filmer.","Titouan|C'est maman. Elle m'a dit de filmer si jamais ça arrivait. Pour le docteur."]}]},

patience:{n:"Quarante minutes",h:"8 h 12",img:"c3-lit",c:1,r:2,amb:"maison",mini:"reperes",t:[
 "Tu t'assois sur la chaise, celle avec les habits de la veille. Tu dis ton prénom. Tu dis samedi. Il répète samedi, poliment.",
 "Il a la bouche sèche. Il passe sa langue sur ses lèvres, il cherche un mot, il en attrape un autre à la place.",
 "Didier|Elle est où, la… le truc pour l'heure ?",
 "Il faut lui rendre sa chambre, un objet après l'autre."],
 ch:[{l:"Il revient petit à petit",to:"corinne",auto:1,tr:{didier:1},r:["Il touche chaque chose dans l'ordre, la montre, la casquette, la photo. Puis il recommence.","Didier|Je suis chez moi.","Ça a pris quarante minutes. Dehors, une voiture passe. Tu as déjà du retard sur toute la matinée."]}]},

/* ---------------- Corinne ---------------- */
corinne:{n:"Corinne",h:"8 h 50",img:"c3-corinne",c:2,r:1,amb:"maison",t:[
 "Océane revient avec un bol de café au lait, à moitié plein pour ne pas qu'il renverse. Elle flotte dans un vieux pull de son père.",
 [F("lampeCassee"),"Elle enjambe la pelle et la balayette. Elle a ramassé la photo d'elle, sans la vitre."],
 "Didier|Corinne. T'as pas pris ton manteau ? Il pleut, tu vas encore me faire une angine.",
 "Océane|C'est moi, papa.",
 "Didier|T'as coupé tes cheveux. Ça te va bien. La petite dort encore ?",
 "Elle pose le bol à sa gauche, du côté de la main qui marche. Elle le fait très soigneusement.",
 "Océane|Oui. Elle dort encore.",
 "Et elle sort. Tu entends la porte de derrière."],
 ch:[{l:"Rejoindre Océane dehors",to:"perron",tr:{oceane:1},f:"suitO3",m:"Océane s'en souviendra."},
  {l:"Rester avec Didier",to:"rasage",tr:{didier:1},f:"resteD3",m:"Didier s'en souviendra."}]},

perron:{n:"Sous l'auvent, encore",h:"8 h 54",img:"c3-auvent",c:3,r:0,amb:"pluie",t:[
 "Elle est assise sur la pile de chaises en plastique. Elle a pris la vapoteuse mais elle n'a pas pris la recharge. Elle tire dessus quand même.",
 "Océane|C'est bon, hein. Je suis pas en train de pleurer, c'est l'humidité.",
 "Océane|Le pire, c'est qu'il est gentil avec elle. Il a jamais été aussi gentil avec moi que quand il me prend pour ma mère.",
 [F("ditOceane"),"Océane|Et il s'arrête de prendre ses trucs pour la tension. Tout seul. Dans une boîte à café."]],
 max:3,to:"salleBain",fin:["À l'intérieur, une porte s'ouvre.","Océane|Faut y aller, il va encore confondre la salle de bains avec le garage."],
 ch:[{l:"« Tu n'es plus à l'école, c'est ça ? »",si:s=>s.ind.includes("ecole")||s.ind.includes("stage"),i:"ecoleFinie",f:"oceaneAvoue",m:"Océane s'en souviendra.",r:["Elle ne fait même pas semblant.","Océane|Depuis novembre. J'ai fait tomber un monsieur. Il a rien eu. Moi, je pouvais plus monter dans le bus.","Océane|Papa dit à tout le monde que je recouds des gens.","Océane|Tata le sait. Elle m'a dit qu'elle dirait rien. Elle me l'a redit la semaine dernière, d'ailleurs. Et la semaine d'avant.","Elle a dit ça comme une gentillesse. Puis elle s'entend, et elle fronce les sourcils."]},
  {l:"« Tu as retrouvé tes photos ? »",si:F("photos"),i:"photoJanvier",f:"photoVue",r:["Océane|Ah oui ! Attends. J'ai rechargé cette nuit.","Des chats, un quai, des pâtes. Puis une soucoupe, une feuille d'ordonnance, quatre comprimés bien rangés. Le 14 janvier.","Tu zoomes sur le petit blanc. Il est posé sur le dos. Il y a un trait au milieu.",[s=>s.ind.includes("marque"),"Hier soir, au même endroit, il y avait une lune."],[s=>!s.ind.includes("marque"),"Tu n'as pas retourné celui d'hier. Tu essaies de t'en souvenir, et tu n'y arrives pas."],"Océane|Quoi ? Ils changent de marque tout le temps, c'est les génériques.","Tu lui demandes de te l'envoyer. Ça part sur un quart de barre de réseau."]},
  {l:"« Il est comme ça tous les matins ? »",r:["Océane|Le week-end, oui. La semaine, je sais pas, je suis pas là. Fabienne disait que ça dépendait des jours.","Océane|Le dimanche soir, tata lui apporte de la compote, je me rappelle, et le lundi c'est une catastrophe. Enfin bon. C'est les lundis."],f:"compoteDim"},
  {l:"T'asseoir sur l'autre pile de chaises",tr:{oceane:1},r:["Elle est trempée. Tu restes là quand même, par principe.","Océane|On est bien, hein.","Vous riez bêtement, sous la gouttière qui déborde."]}]},

rasage:{n:"Ne bouge pas",h:"8 h 54",img:"c3-rasage",c:3,r:2,amb:"maison",jeu:"rasoir",t:[
 "Il veut être présentable, pour Corinne. Tu l'assois sur le tabouret de la salle de bains, une serviette autour du cou.",
 "Didier|D'habitude, je le fais moi-même. Mais aujourd'hui j'ai deux mains gauches. Enfin, une.",
 "La mousse, puis le rasoir. Il lève le menton et il ferme les yeux. Il te fait confiance, ou il a oublié qu'il ne te connaissait pas."],
 max:3,to:"salleBain",fin:"Tu rinces. Il se regarde dans la glace. Il se salue de la tête, comme un voisin.",
 ch:[{l:"« Fabienne vous rasait aussi ? »",i:"voitureVerte",f:"voitureVerte",r:["Didier|Elle me coupait toujours là. Regarde. Là.","Didier|Elle est partie avec la voiture verte. Elle a même pas dit au revoir.","« Quelle voiture verte ? »","Didier|La verte. Avec les cageots. Fabienne, elle était devant, elle pleurait. J'ai toqué au carreau, mais fort, hein. Avec la canne.","Il dit ça tranquillement, le menton en l'air. Dans une heure, il ne s'en souviendra peut-être plus. Ou alors il s'en souviendra, et personne ne voudra le croire."]},
  {l:"« On est chez vous, Didier. On est samedi. »",tr:{didier:1},r:["Didier|Samedi. Samedi, c'est le marché.","Didier|Tu prendras des endives pour Corinne.","Il se tait. Il ouvre un œil.","Didier|Elle est plus là, Corinne. Hein ?","« Non. »","Didier|Non. C'est bien ce que je me disais."]},
  {l:"Le laisser parler de Corinne",r:["Didier|Au début, elle venait au garage pour rien. Pour le niveau d'huile. Trois fois en un mois.","Didier|Je lui ai dit : madame, soit vous avez une fuite, soit vous avez une idée.","Il rit, et tu enlèves le rasoir juste à temps."],f:"rireCorinne"}]},

/* ---------------- la barre d'appui : conséquence du chapitre 1 ---------------- */
salleBain:{n:"La porte des toilettes",h:"9 h 15",img:"c3-wc",c:4,r:1,amb:"maison",t:[
 "Didier s'arrête devant la porte avec WC écrit dessus. Il te montre le couloir, du bout de la canne.",
 "Didier|Là, je rentre tout seul. Y a quand même des limites.",
 "Il tangue un peu. Il a une main à plat sur la porte, et rien pour s'accrocher.",
 [F("rampe"),"À l'intérieur, il y a la barre. Tu as remis les deux vis hier, avec une pièce de vingt centimes."],
 [NON("rampe"),"À l'intérieur, il y a une barre d'appui. Tu ne l'as pas vérifiée. Tu y penses maintenant, sans savoir pourquoi."]],
 ch:[{l:"Le laisser entrer seul",to:"caseS",si:F("rampe"),tr:{didier:1},f:"barreTient",m:"Didier s'en souviendra.",r:["La porte se ferme. Tu entends la canne, puis un grognement, puis son poids entier qui tombe sur quelque chose. Le mur craque.","La barre tient.","Didier|Dis donc ! Quelqu'un a réparé ce truc !","Il est resté debout. Hier soir, tu avais huit minutes, et tu en as mis trois là-dedans."]},
  {l:"Le laisser entrer seul",to:"chute",si:NON("rampe"),f:"chute",sfx:"porte",r:["La porte se ferme. Tu entends la canne, puis un grognement, puis son poids entier qui tombe sur quelque chose.","Et la barre qui s'arrache du mur."]},
  {l:"Entrer avec lui, même s'il râle",to:"caseS",tr:{didier:-1},f:"accompagne",m:"Didier s'en souviendra.",r:["Didier|Tu veux aussi compter les gouttes ?",[NON("rampe"),"Il pose la main sur la barre, et tu la vois bouger. Tu l'attrapes sous le bras. Il manque deux vis, elles sont dans le porte-savon.","Didier|Lâche-moi.","Il n'a rien vu. Il croit que tu l'as attrapé pour rien."],[F("rampe"),"La barre tient très bien. Tu regardes le carrelage pendant tout ce temps, et lui aussi."],"Il ne te parle plus jusqu'à la cuisine."]}]},

chute:{n:"Le carrelage",h:"9 h 17",img:"c3-chute",c:5,r:0,amb:"maison",mini:"quinze",t:[
 "Il est par terre, entre le mur et la baignoire. La barre est à côté de lui, avec deux vis au lieu de quatre. Les deux autres sont dans le porte-savon, bien rangées.",
 "Didier|J'ai rien. J'ai rien. Dis pas à ma sœur.",
 "Il a une bosse qui pousse au-dessus de l'œil.",
 [F("telephone"),"Le téléphone fixe est dans l'entrée, débranché. Tu le sais, tu l'as vu hier. Il suffit de remettre la prise. Océane y court."],
 [NON("telephone"),"Il n'y a pas de réseau dans la maison, et le téléphone de l'entrée ne marche pas. Océane court au fond du jardin, sous la pluie, le portable en l'air."],
 "Elle crie les questions du 15 depuis l'autre bout. À toi de regarder, et de répondre."],
 ch:[{l:"Rester près de lui",to:"caseS",auto:1,f:"appel15",r:["« Il reste chez lui, vous le surveillez, vous rappelez si quelque chose change. N'importe quoi. Même un détail. »",[F("telephone"),"L'appel a duré quatre minutes. La ligne marche très bien. Il n'y a jamais eu de panne."],[NON("telephone"),"L'appel a duré onze minutes, dont sept sans réseau."],"Vous le relevez à trois. Il est lourd et il s'excuse. Il réclame sa casquette, et il la descend sur la bosse.","Tu remets les vis. C'était l'affaire d'une pièce de vingt centimes."]}]},

/* ---------------- le petit déjeuner : trois scènes selon la nuit ---------------- */
caseS:{n:"Une demi-case",h:"9 h 24",img:"c3-case",c:6,r:1,amb:"maison",jeu:"lunes",t:[
 "Le cadenas, le pilulier, le cahier. Didier attend sur sa chaise, les mains à plat, comme chez le dentiste.",
 "La case du samedi matin : trois comprimés, et pas de petit blanc rond. Celui-là, c'est seulement le soir.",
 [s=>s.ind.includes("marque"),"Hier soir, le petit blanc avait une lune au dos. Tu te demandes si les autres en ont une aussi."],
 [s=>!s.ind.includes("marque"),"Tu n'as jamais vraiment regardé les cases du soir. L'infirmière les a remplies, c'est son travail."],
 "Il est en train de compter les carreaux de la toile cirée. Ça te laisse deux minutes."],
 ch:[{l:"Garder le petit blanc de dimanche soir",to:"dejeuner",big:1,i:"troisLunes",f:"pilGardee",m:"Il manque un comprimé dans la case de dimanche.",r:["Tu le plies dans un morceau de papier, et le papier va dans ta poche, sous les clés.","Tu viens de prendre un médicament dans le pilulier de quelqu'un. Dit comme ça, ce n'est pas très joli.","Didier|Vingt-six. En long. T'as fini ?"]},
  {l:"Les photographier et tout remettre",to:"dejeuner",i:"troisLunes",f:"photoLune",r:["La première est floue. La deuxième aussi. Pour la troisième, tu poses la règle de Titouan à côté, comme à la télé.","Tu remets chaque comprimé dans sa case. Personne ne saura que tu as regardé. C'est l'avantage, et c'est aussi le problème.","Didier|Tu fais des photos de mes cachets ? Y a des gens, ils font leur assiette."]},
  {l:"Refermer. Tu es là pour donner, pas pour fouiller",to:"dejeuner",tr:{didier:1},f:"refermeCase",r:["Tu refermes les trois petits couvercles. Clic, clic, clic.","Didier|Voilà quelqu'un qui se mêle pas de tout.","C'est un compliment. Il te gratte un peu quand même, toute la matinée."]}]},

dejeuner:{n:"Le bol à gauche",h:"9 h 32",img:"c3-dejeuner",c:7,r:1,amb:"maison",t:[
 "La case du samedi matin est vidée, notée, signée. Trois comprimés. Il les a pris sans demander combien.",
 "Titouan mange des céréales sans faire de bruit, ce qui est un exploit.",
 [F("chute"),"Titouan|Il va avoir un œil au beurre noir pour lundi.","Il a dit lundi. Il se remet à manger très vite."],
 "Didier regarde son pain. Il y a de la confiture dessus, et il a l'air de se demander qui l'a mise.",
 [F("accord"),"Il est en face de toi. Cette nuit, vous vous êtes serré la main."],
 [F("ecritRoses"),"Il est en face de toi. Il ne te regarde pas. Ça, au moins, il s'en souvient."],
 [F("ditOceane"),"Océane est debout derrière toi. Elle a la boîte à café dans les mains."]],
 ch:[{l:"Lui rappeler ce qu'il t'a promis",to:"promesse",si:s=>s.f.accord||!s.f.ecritRoses&&!s.f.ditOceane},
  {l:"T'asseoir quand même en face de lui",to:"colere",si:F("ecritRoses")},
  {l:"Rester pour ce qui va suivre",to:"dispute",si:F("ditOceane")}]},

promesse:{n:"Cochon qui s'en dédit",h:"9 h 36",img:"c3-rose",c:8,r:0,amb:"maison",t:[
 "Tu attends que Titouan soit remonté. Puis tu poses un comprimé rose devant Didier, sur un carreau orange.",
 "« Vous avez dit : demain matin, devant moi. »",
 "Didier|J'ai dit ça ?",
 "Didier|À qui ?",
 "Il est très poli. Il ne se souvient ni du café, ni des cartes, ni de ta main."],
 ch:[{l:"Poser ta main fermée sur la table",to:"karine3",si:F("exercice"),mini:"poing",tr:{didier:1},f:"rosePris",m:"Didier s'en souviendra.",r:["Sa main droite est arrivée à côté de la tienne avant lui. Ferme. Ouvre. Ferme.","Didier|La cuillère.","Didier|Tu l'as pas dit aux autres ?","Il prend le comprimé et il l'avale. Une gorgée, un comprimé. Il ouvre la bouche sans que tu demandes."]},
  {l:"« Vous m'avez donné votre parole. »",to:"karine3",si:CH("didier",1),tr:{didier:1},f:"rosePris",r:["Il te regarde longtemps. Il ne trouve pas le souvenir. Il trouve autre chose, on dirait.","Didier|Je sais pas qui t'es. Mais t'as pas une tête à me raconter des histoires.","Il l'avale. Il grimace, par principe."]},
  {l:"« Vous m'avez donné votre parole. »",to:"karine3",si:MOINS("didier",1),tr:{didier:-1},f:"roseRefuse",r:["Didier|Ça m'étonnerait.","Il fait glisser le comprimé jusqu'au bord de la table, et il le laisse tomber. On l'entend rouler jusque sous le frigo.","Didier|Je signe rien, moi, le matin."]},
  {l:"Laisser tomber pour ce matin",to:"karine3",f:"roseRefuse",r:["Tu ranges le comprimé dans ta poche. Didier a l'air soulagé.","Dans trois heures, il se souviendra peut-être de l'accord. Et il saura que tu ne l'as pas tenu, toi non plus."]}]},

colere:{n:"Très poli",h:"9 h 36",img:"c3-pain",c:8,r:1,amb:"maison",t:[
 "Didier|Je vous remercie, je n'ai besoin de rien.",
 "Il te vouvoie. Hier, il t'a appris à mentir aux cartes.",
 "Didier|C'est ma fille qui va me beurrer ça.",
 "Le cahier est dans le placard. Ta page est dedans, avec les vingt-deux comprimés écrits en toutes lettres. Sylvie arrive dans une heure ou deux, et elle lit tout.",
 "Le placard est ouvert, tu viens de ranger le pilulier. Il n'y a personne d'autre que vous deux."],
 ch:[{l:"Laisser la page où elle est",to:"karine3",f:"pageReste",r:["C'est vrai, c'est daté, c'est signé.","Tu refermes le cadenas. Didier écoute le petit clic. Il mange son pain sec."]},
  {l:"Arracher ta page",to:"karine3",big:1,mini:"arrache",tr:{didier:1},f:"arrachePage",m:"Quelqu'un comptera les pages.",r:["La feuille est dans ta poche. Il reste des petits ronds de papier sur la toile cirée. Tu les ramasses un par un.","Didier n'a rien raté.","Didier|C'est comme ça qu'ils ont fait, jeudi.","Il ne le dit pas méchamment. Il t'aide à chercher le dernier."]},
  {l:"Ajouter une ligne en bas de la page",to:"karine3",tr:{didier:1},f:"ligneAjout",r:["« 9 h 40. Monsieur Lacaze demande un rendez-vous avec son médecin à propos de ce traitement. »","Tu lui tends le stylo. Il signe de la main gauche, et ça ressemble à un accident de vélo.","Didier|Ça, c'est moi qui l'ai écrit. Ils pourront pas dire le contraire."]}]},

dispute:{n:"Vingt-deux fois",h:"9 h 36",img:"c3-dispute",c:8,r:2,amb:"maison",t:[
 "Océane retourne la boîte. Les comprimés roses courent sur la toile cirée, il y en a un qui tombe dans le bol.",
 "Océane|Vingt-deux fois, papa. Tu m'as regardée et tu m'as dit « avalé » vingt-deux fois.",
 "Didier|Vous êtes qui, mademoiselle ?",
 "Ça l'arrête net.",
 "Il ne le fait pas exprès. Il a vraiment cherché. Titouan a sorti la tête de son bol, et il regarde sa cuillère."],
 ch:[{l:"« Océane, pas maintenant. Pas le matin. »",to:"karine3",tr:{didier:1},f:"defendD",m:"Océane s'en souviendra.",r:["Océane|C'est quand, alors ? Il est midi moins quand, chez vous ?","Elle ramasse les comprimés à pleines mains. Elle monte avec la boîte, et la porte de sa chambre claque.","Les roses sont chez elle, maintenant. Si quelqu'un les cherche, c'est là qu'on les trouvera."]},
  {l:"L'aider à tout jeter dans l'évier",to:"karine3",tr:{oceane:1,didier:-1},f:"rosesJetes",r:["L'eau devient rose, puis plus rien. Vingt-deux soirs, en quarante secondes.","Océane|Voilà. Et ce soir, il en prend un vrai.","Tu y penses trop tard : c'était la seule preuve qu'il les cachait depuis le 5. Personne ne pourra plus compter."]},
  {l:"Montrer Océane à Didier : « C'est votre fille. »",to:"karine3",tr:{oceane:1,didier:1},f:"presente",r:["Tu vas chercher la photo, celle avec la clé à molette. Tu la poses à côté du bol.","Didier regarde la petite, puis la grande. Il fait l'aller-retour plusieurs fois.","Didier|T'as mangé, au moins ?","Océane pleure et rit en même temps, et elle se beurre une tartine pour lui obéir."]}]},

karine3:{n:"Un samedi matin",h:"10 h 02",img:"c3-jardin",c:9,r:1,amb:"vent",t:[
 "La pluie s'est arrêtée cinq minutes. Au fond du jardin, ton téléphone reprend vie d'un coup. Quatre messages de Karine. Le dernier dit : « Rappelle. Rien de grave. Rappelle. »",
 "Karine|Ah ! Je suis au marché, je te préviens, si je crie c'est pour les poireaux.",
 "Karine|Madame Lacaze m'a écrit à sept heures. Un samedi. Elle demande si j'ai quelqu'un d'autre sous la main, à tout hasard, pour lundi.",
 "Karine|Elle dit pas de mal de toi, hein. Elle dit que tu as « l'air de ne pas beaucoup dormir ».",
 [F("chute"),"« Didier est tombé, ce matin. »","Karine|Oh non. Oh la la. Il est entier ? T'as appelé le 15 ? Tu l'as noté ?","Elle n'a plus du tout la voix du marché."],
 "Karine|Alors ? C'est quoi, le problème, là-bas ?"],
 ch:[{l:"« C'est le pilulier. Il y a quelque chose qui cloche. »",to:"arrivee",big:1,f:"karineSait",m:"Karine s'en souviendra.",tr:{karine:1},r:["Le marché continue derrière elle. Quelqu'un vend des huîtres.",
   [F("passeDit"),"Karine|Hier, tu m'as raconté un truc que tu pouvais garder pour toi.","Karine|Donc je t'écoute. Écris-moi tout ça. Les heures, les comprimés. J'imprime et je mets une date dessus."],
   [NON("passeDit"),"Karine|Attends. T'as déjà eu un souci avec des médicaments, toi, non ? Quelqu'un m'a parlé d'une Madame Jouve. Pas toi.","Karine|Moi, je te crois. Mais lundi, ce sera la première chose qu'on te sortira."],
   [s=>s.f.pilGardee||s.f.photoLune,"« J'ai de quoi montrer. »","Karine|Alors tu le montres à personne d'autre que moi. Ni à la famille, ni au chien."],
   "Karine|Et tu gardes le sourire, d'accord ? C'est elle qui paie."]},
  {l:"« Fabienne n'est pas malade. »",to:"arrivee",big:1,f:"karineFab",i:"arretFab",m:"Karine va poser des questions.",r:["Karine|Si. Enfin. J'attends son arrêt, elle me l'a pas encore envoyé.","« C'est elle qui t'a appelée ? »","Un temps. Une caisse, un sac en plastique.","Karine|Non. C'est la sœur. Jeudi, vers seize heures. Elle m'a dit que Fabienne avait mal au dos et qu'elle osait pas m'appeler.","Karine|Vingt-six ans qu'elle fait ce métier. Elle m'a appelée d'un quai de gare, une fois, pour me dire qu'elle aurait six minutes de retard.","Karine|Bouge pas. Je tire ça au clair.","Elle raccroche avant que tu puisses lui dire d'attendre."]},
  {l:"« Rien. Tout va bien. »",to:"arrivee",f:"karineRien",tr:{karine:-1},r:["Karine|Ah, tant mieux. Tu me rassures. Alors je lui réponds que tout va bien ?","« Voilà. »","Karine|Super. Et dors un peu, quand même.","Tu restes un moment dans l'herbe mouillée, avec tes deux barres. Il n'y a personne d'autre à appeler. Pas encore."]}]},

/* ---------------- Sylvie arrive ---------------- */
arrivee:{n:"Trois quarts d'heure d'avance",h:"10 h 14",img:"c3-poireaux",c:10,r:1,amb:"maison",sfx:"porte",t:[
 "Elle avait dit onze heures. Il est dix heures et quart, et Sylvie est déjà dans l'entrée avec un poireau sous chaque bras.",
 "Sylvie|Ne bougez pas, c'est moi, j'ai mes clés ! Il est comment ?",
 [F("sortS"),"Sylvie|Vous avez réussi à dormir, finalement ? Moi, je suis rentrée direct.","Elle a répondu à une question que tu n'avais pas posée."],
 [F("allumeS"),"Elle ne parle pas de la lumière, cette nuit. Elle te regarde un tout petit peu trop longtemps, et elle sourit."],
 [F("lampeCassee"),"Titouan lui tend son téléphone. Elle regarde la vidéo dans l'entrée, le son coupé. On voit la canne, la lampe, et toi.","Sylvie|Garde-la bien, mon chéri. C'est pour le docteur."],
 [F("chute"),"Didier soulève sa casquette pour lui dire bonjour. Elle ne voit que la bosse.","Sylvie|Non. Non, non, non. Didier. Qui était avec toi ?","Elle ne te regarde pas en disant ça. Elle en fait plus d'effet."],
 "Elle ouvre le cadenas avec une main, le poireau toujours sous le bras, et elle prend le cahier.",
 [s=>s.f.ecritRoses&&!s.f.arrachePage,"Elle lit debout. Elle lit deux fois.","Sylvie|Vingt-deux.","Elle sort son téléphone et elle photographie ta page. Puis elle la photographie encore, parce que la première était floue.","Sylvie|Je suis désolée de vous dire merci pour ça. Mais merci. Lundi, il n'y aura plus rien à discuter."],
 [s=>s.f.ligneAjout&&!s.f.arrachePage,"Elle arrive à la dernière ligne, avec la signature de Didier. Elle prend son stylo, elle hésite, elle le range.","Sylvie|C'est lui qui a signé ça ? Il était dans quel état ?"],
 [F("arrachePage"),"Elle passe le doigt dans la spirale. Lentement, comme quelqu'un qui a déjà fait ce geste.","Sylvie|Il manque une page.","Elle ne dit pas laquelle. Elle referme le cahier et elle te regarde très gentiment.","Sylvie|Ça arrive. On se trompe, on recommence. On dira que ça reste entre nous."],
 [s=>s.f.accord,"Sylvie|« Rien à signaler cette nuit. » Eh bien, tant mieux. Il a dormi, alors ?"],
 [F("ditOceane"),"Sylvie|Océane m'a appelée. Pour les comprimés roses. Je m'en doutais, vous savez. Je m'en doutais depuis des semaines."],
 [F("pilGardee"),"Elle ouvre le pilulier, case après case. Elle compte sans bouger les lèvres. À dimanche, elle recompte.","Sylvie|Il en manque un. Vous l'avez fait tomber ?","« C'est possible. »","Sylvie|Ce n'est pas grave. J'en ai.","Elle s'arrête. Elle a dit ça trop vite, et elle le sait.","Sylvie|L'infirmière m'en laisse toujours un ou deux d'avance."],
 [F("karineFab"),"Sylvie|Karine m'a téléphoné. Dans la voiture. Elle veut un arrêt de travail pour Fabienne. Un samedi matin !","Elle rit. Elle a déjà un sac-poubelle à la main.","Sylvie|Je vais en profiter pour débarrasser ses affaires, dans votre chambre. Vous n'avez pas à dormir au milieu de ça."],
 [F("karineRien"),"Sylvie|Karine m'a répondu. Tout va bien, il paraît. Je suis contente. Je me fais toujours des idées."],
 [F("etagereFaux"),"Elle lève la tête vers l'étagère. Elle échange deux boîtes, sans même y penser. Puis elle s'arrête, la main sur la boîte à café."]],
 ch:[{l:"« Votre voiture était devant la maison, cette nuit. »",to:"sieste",tr:{sylvie:-2},f:"mefiante",m:"Sylvie s'en souviendra.",r:["Elle épluche une peau de poireau. Elle la plie en deux.","Sylvie|Je n'arrivais pas à dormir. Je passe, des fois. Je regarde si c'est allumé et je repars. Vous n'avez personne, vous, pour qui vous faites ça ?","C'est une bonne réponse. Elle sort quand même verrouiller sa voiture. Tu entends le bip deux fois."]},
  {l:"L'aider à préparer le pot-au-feu",to:"legumes",tr:{sylvie:1},f:"legumes",m:"Sylvie s'en souviendra."},
  {l:"Dire que tu vas voir Didier",to:"sieste",r:["Sylvie|Allez, allez. Moi, j'attaque les carottes. Et il ne mange rien avant midi !","Elle met la radio. Elle chante par-dessus, mais pas la même chanson."]}]},

legumes:{n:"En petits morceaux",h:"10 h 22",img:"c3-legumes",c:11,r:0,amb:"maison",jeu:"legumes",t:[
 "Elle te donne l'économe et un torchon. Elle a apporté ses propres couteaux, roulés dans un tablier.",
 "Sylvie|Au restaurant, j'avais deux commis. Ils épluchaient, moi je criais. C'était bien.",
 "Elle a dit « j'avais ». Elle n'a pas l'air de l'avoir entendu."],
 max:3,to:"sieste",fin:"Quand tu relèves la tête, il est onze heures. Tu as épluché de quoi nourrir un car de touristes, et la matinée est presque passée.",
 ch:[{l:"« Vous aviez deux commis ? »",f:"restoFini",r:["Le couteau ralentit.","Sylvie|En ce moment, c'est calme. Février. Tout le monde est calme en février.","Sylvie|J'ai trente-quatre mille euros de chambre froide dans ma cuisine, vous savez ce que c'est, une chambre froide vide ? Ça fait du bruit. On l'entend de la salle.","Elle rit, et elle se coupe. Un petit rien, au bout du doigt. Elle suce le sang et elle continue."]},
  {l:"« Vous lui faites aussi son dessert ? »",i:"compote",f:"compote",r:["Sylvie|Sa compote ? Ah oui. Sans sucre. C'est la seule chose qu'il finit toujours.","Elle montre un petit saladier, au fond du sac, avec un film plastique et un prénom écrit au feutre : DIDIER.","Sylvie|Personne d'autre n'y touche, hein ? Les enfants, ils se jettent sur tout."]},
  {l:"« Ça doit être dur, de le voir le matin. »",tr:{sylvie:1},r:["Sylvie|Je viens après dix heures. Exprès.","Elle a dit ça très vite, comme on enlève un pansement.","Sylvie|Vous me jugez.","« Non. »","Sylvie|Moi, si."],f:"vientTard"},
  {l:"« Je pourrais revoir l'ordonnance avec vous ? »",tr:{sylvie:-1},f:"demandeOrdo",r:["Sylvie|Elle est scotchée là. Elle n'a pas bougé.","Elle ne se retourne pas. Mais elle s'est arrêtée d'éplucher.","Sylvie|Vous avez vu quelque chose qui n'allait pas ?","« Non, non. »","Sylvie|Alors c'est parfait."]}]},

/* ---------------- la fouille : deux endroits sur quatre, ou un seul ---------------- */
sieste:{n:"Il s'est rendormi",h:"11 h 02",img:"c3-sieste",c:12,r:1,amb:"tele",t:[
 "Didier est habillé, casquette comprise. Il a tenu vingt minutes devant une émission de jardinage. Maintenant, il dort dans le fauteuil jaune, la bouche ouverte.",
 "Sylvie est dans la cuisine. Océane est sous la douche, la vraie. Titouan a disparu, ce qui veut dire qu'il est quelque part.",
 [court,"La matinée a filé. Tu n'auras le temps de voir qu'un seul endroit."],
 [s=>!court(s),"Il dort toujours une demi-heure. Tu as le temps de voir deux endroits. Pas trois."],
 [F("mefiante"),"La voiture de Sylvie est fermée à clé. Pour elle, tu peux oublier."],
 [F("karineFab"),"Ta chambre est très propre. Plus de chaussons, plus de lunettes, plus de magazine. Le sac-poubelle est fermé par un double nœud, sur la banquette du break."],
 "Ce que tu ne regardes pas maintenant, tu ne le verras peut-être plus."],
 max:s=>court(s)?1:2,to:"vide",fin:"Dans le salon, la télé parle de compost. Quelqu'un ouvre la porte du jardin.",
 ch:[{l:"Ta chambre : le magazine de Fabienne",si:NON("karineFab"),mini:"frottage",i:"numero",f:"vuChambre",r:["Elle avait écrit sur un papier, posé sur le magazine, en appuyant fort. Le papier n'est plus là. Le numéro, si.","06 39 98 41 27. Et en dessous, un prénom avec un rond sur le i : Fabienne.","Il te manque juste deux barres de réseau."]},
  {l:"Le bureau : la pile « BANQUE »",mini:"releve",i:"releve",f:"vuBureau",r:["Il n'y avait rien sur la pile. C'est derrière qu'il fallait chercher : une enveloppe glissée entre le meuble et le mur.","Octobre. Trois virements dans le même mois, vers « L.R. ». Trois mille, deux mille cinq cents, trois mille cinq cents.","Didier était à l'hôpital de jour, en octobre. Il apprenait à tenir une fourchette.","Tu prends la page en photo et tu remets l'enveloppe où elle était."]},
  {l:"Le garage : la mobylette en panne",mini:"compteur",i:"compteur",f:"vuGarage",r:["Vingt-trois kilomètres depuis mercredi. Pour une mobylette qui cale au bout de quatre secondes.","Il y a de la boue fraîche sous le garde-boue, et un ticket de station-service coincé dans la sacoche. Jeudi, 14 h 10.","Bilal t'a dit qu'il n'avait fait que souffler dedans."]},
  {l:"La voiture de Sylvie",si:NON("mefiante"),mini:"voitureS",i:s=>s.f.priseVoiture?null:"vernon",f:"vuVoiture",r:[[NON("priseVoiture"),"Sous les nappes en papier, il y a un sac de pharmacie avec une facture agrafée. Vernon, 3 février. « 1 boîte. Ordonnance : Mme Lacaze Sylvie. »","Elle ne dort pas bien. Elle a le droit de ne pas bien dormir. Mais la boîte n'est pas dans le sac."],
   [s=>!s.f.priseVoiture&&s.ind.includes("ticket"),"Hier, elle avait jeté un autre ticket de cette pharmacie dans un cageot. Il n'y est plus."],
   [F("priseVoiture"),"Le coffre se referme à dix centimètres de tes doigts.","Sylvie|Vous cherchez quelque chose ?","« Les… carottes. »","Sylvie|Je les épluche, les carottes.","Elle ferme à clé. Elle reste entre toi et la voiture jusqu'à ce que tu rentres."]]}]},

vide:{n:"Des vieux papiers",h:"11 h 38",img:"c3-barbecue",c:13,r:1,amb:"vent",t:[
 "Il ne pleut plus. Au fond du jardin, le barbecue rouillé fume. Sylvie est devant, avec une pince à saucisses et une pile de papier.",
 "Sylvie|Je fais du tri ! Sinon c'est la paperasse qui va nous manger !",
 [NON("vuBureau"),"Tu reconnais les étiquettes. EDF, 2019. MUTUELLE. Et une enveloppe avec le logo du Crédit rural, qui commence à brunir par le coin."],
 [s=>s.f.vuBureau&&!s.f.vuChambre&&!s.f.karineFab,"Des vieux journaux, un catalogue de volets. Et un magazine de mots fléchés. Celui de ta chambre."],
 [s=>s.f.vuBureau&&(s.f.vuChambre||s.f.karineFab),"Tu reconnais l'enveloppe d'octobre. Elle était derrière le meuble il y a une demi-heure. La photo est dans ton téléphone."],
 [F("priseVoiture"),"Un sac de pharmacie brûle très bien. Il est déjà presque fini."],
 "Elle remue avec la pince, pour que ça prenne partout."],
 ch:[{l:"Attraper l'enveloppe dans le feu",to:"midi",si:NON("vuBureau"),mini:"braises",i:"brule",tr:{sylvie:-1},f:"mainBrulee",m:"Sylvie s'en souviendra.",r:["« Pardon, il y avait un timbre dessus. »","C'est la pire excuse de ta vie. Sylvie regarde ta main, puis l'enveloppe, puis ta main.","Sylvie|Vous collectionnez les timbres.","« Oui. »","Il ne reste que le bas d'une page. On lit « L.R. », et trois zéros. Tu as aussi une cloque au pouce."]},
  {l:"« Vous brûlez quoi, exactement ? »",to:"midi",tr:{sylvie:-1},r:["Sylvie|Dix ans de factures. Vous en voulez ?","Elle t'en tend une, au bout de la pince. EDF, juin 2014.","Le reste devient noir, puis gris, puis plus rien. Tu ne sauras pas ce que c'était."],f:"laisseBruler"},
  {l:"La regarder faire, sans rien dire",to:"midi",tr:{sylvie:1},f:"laisseBruler",r:["Elle attend que la dernière feuille soit grise, et elle l'écrase avec la pince.","Sylvie|Ça fait du bien, non ? On se sent plus léger.","Elle a de la suie sur le front. Elle a l'air d'avoir dix ans."]}]},

/* ---------------- midi ---------------- */
midi:{n:"C'est quoi, ce boucan ?",h:"12 h 01",img:"c3-midi",c:14,r:1,amb:"tele",t:[
 "Didier|C'est quoi, cette odeur ? Elle brûle la baraque ?",
 "Il est droit dans le fauteuil. Sa casquette est droite. Il a les deux chaussettes aux pieds.",
 "Didier|{p}. Pourquoi tu me regardes comme ça ? J'ai du fromage sur la moustache ?",
 "« On est quel jour ? »",
 "Didier|Samedi. Pot-au-feu. Et toi, t'as mal dormi, ça se voit.",
 [F("chute"),"Il touche sa bosse, sous la casquette.","Didier|Et ça, c'est qui ?","Il ne se rappelle pas la salle de bains. Il ne se rappelle rien avant l'émission de jardinage."],
 [s=>s.f.accord&&s.f.roseRefuse,"Didier|On avait un accord, tous les deux. Je l'ai pris, le rose ?","Il faut bien dire non.","Didier|Fallait insister. Le matin, faut insister."],
 [F("rosePris"),"Didier|J'ai pris le rose. Je le sens dans les genoux. T'as tenu parole, je tiens la mienne."],
 [F("arrachePage"),"Il baisse la voix.","Didier|T'as encore la page ? Brûle-la pas. Garde-la. On sait jamais."],
 "De l'autre côté du mur, trois coups. Bilal.",
 [F("chute"),"Sylvie|Pas de garage ! Vu ta tête, tu restes assis !"],
 [NON("chute"),"Sylvie|On mange dans une heure ! Pas une heure dix !"]],
 ch:[{l:"L'emmener au garage",to:"carbu3",si:NON("chute"),i:"matin",tr:{didier:1},f:"garage3",m:"Didier s'en souviendra.",r:["Il est debout avant que tu aies fini la phrase."]},
  {l:"L'emmener par la porte de derrière, sans rien dire",to:"carbu3",si:F("chute"),i:"matin",tr:{didier:1,sylvie:-1},f:"enDouce",m:"Sylvie s'en souviendra.",r:["Didier traverse la buanderie sur la pointe des pieds. Il n'a jamais été aussi lent, ni aussi content."]},
  {l:"Le garder au chaud, près de la fenêtre",to:"vitre",i:"matin",tr:{sylvie:1},f:"vitre3",r:["Didier|À la fenêtre. Comme un géranium.","Il y va quand même. De là, on voit la porte du garage, et Bilal qui lève les bras."]}]},

carbu3:{n:"Les yeux fermés",h:"12 h 08",img:"c3-pieces",c:15,r:0,amb:"garage",mini:"toucher",t:[
 "Bilal a tout redémonté. Il dit que c'était pour comprendre. Les pièces sont dans une boîte à chaussures, en vrac.",
 "Didier|Donne.",
 "Il ferme les yeux. Il plonge la main gauche dans la boîte.",
 "Didier|J'en prends une, je dis ce que je sens, et toi tu me dis ce que c'est. Si t'as compris hier, tu dois savoir."],
 ch:[{l:"Tout reconnaître",to:"parle",auto:1,tr:{didier:1,bilal:1},f:"toucherOk",r:["Didier|Tu vois. C'est pas dans la tête, c'est dans les doigts.","Il remonte le carburateur les yeux fermés, d'une main, avec le genou pour tenir. Bilal ne respire plus.","La mobylette démarre. Cette fois, elle ne s'arrête pas.","Tu regardes l'heure. Midi vingt. À huit heures, cet homme parlait à son armoire."]},
  {l:"Reconnaître presque tout",to:"parle",auto:1,tr:{bilal:1},f:"toucherBof",r:["Didier|Bon. Tu feras la vaisselle.","Il remonte le carburateur les yeux fermés, d'une main, avec le genou pour tenir.","La mobylette démarre. Bilal fait deux fois le tour du pneu en criant.","Tu regardes l'heure. Midi vingt. À huit heures, cet homme parlait à son armoire."]}]},

vitre:{n:"Derrière le carreau",h:"12 h 08",img:"c3-vitre",c:15,r:2,amb:"vent",mini:"gestes",t:[
 "Bilal a roulé la mobylette jusque sous la fenêtre. Il montre une pièce, il hausse les épaules.",
 "Didier ne peut pas ouvrir, Sylvie a coincé la poignée à cause des courants d'air. Alors il fait des gestes.",
 "Didier|Il comprend rien. Toi, tu vas lui crier par la porte. Regarde bien ce que je fais."],
 ch:[{l:"Bien traduire",to:"parle",auto:1,tr:{didier:1,bilal:1},f:"gestesOk",r:["Bilal serre, tourne, souffle, essuie. Il donne un coup de pédale.","À travers le double vitrage, on n'entend rien. On voit juste la fumée, et Bilal qui saute sur place.","Didier tape sur le carreau avec sa bague.","Tu regardes l'heure. Midi vingt. À huit heures, cet homme parlait à son armoire."]},
  {l:"Traduire comme on peut",to:"parle",auto:1,f:"gestesBof",r:["Bilal a dévissé ce qu'il fallait serrer. Il y a de l'essence sur la terrasse.","Didier|C'est pas grave. Il a appris un truc.","Il a tout suivi, dans l'ordre, sans se tromper une fois. C'est toi qui n'as pas suivi.","Tu regardes l'heure. Midi vingt. À huit heures, cet homme parlait à son armoire."]}]},

parle:{n:"Ce qu'il sait à midi",h:"12 h 20",img:"c3-midi",c:16,r:1,amb:"tele",t:[
 "Il est revenu s'asseoir. Il sent l'essence, ou il croit qu'il la sent. Il a coupé le son de la télé, ce qu'il ne fait jamais.",
 "Didier|Bon. T'as une tête à poser des questions. Pose. J'en ai pour une heure ou deux avant de redevenir un légume.",
 "Il plaisante. Il a regardé l'horloge en le disant."],
 max:3,to:"dix",fin:"Didier|Allez, file. Et remets le son, sinon elle va croire qu'on parle.",
 ch:[{l:"Lui montrer ce que tu as trouvé sur ses comptes",si:s=>s.ind.includes("releve")||s.ind.includes("brule"),big:1,i:"lr",f:"didierArgent",m:"Didier s'en souviendra. Sauf demain matin, peut-être.",r:[
   [s=>s.ind.includes("releve"),"Il tient ton téléphone loin de ses yeux. Il agrandit l'image avec le pouce, comme Titouan lui a montré."],
   [s=>!s.ind.includes("releve"),"Il prend le bout de papier brûlé. Il a de la cendre sur les doigts et il ne l'essuie pas."],
   "Didier|L.R.","Didier|C'est pas la mutuelle, ça.","Il ne dit plus rien pendant très longtemps. À la télé, un monsieur muet montre un tas de compost.",
   "Didier|À l'hôpital, elle me tenait la feuille. Je voyais double. Elle me disait : là, et là. Moi, je signais là, et là.",
   "Didier|Tu dis rien. T'as compris ? C'est ma sœur. C'est moi qui lui dirai.","Il a dit ça sans colère. Il a juste l'air d'avoir pris dix ans et une caisse sur le dos."]},
  {l:"« Fabienne, jeudi, vous l'avez vue partir ? »",f:"demandeFab",r:[
   [F("voitureVerte"),"Didier|Jeudi ? Non. Jeudi, je dormais.","« Ce matin, vous m'avez dit qu'elle était montée dans une voiture verte. Et qu'elle pleurait. »","Didier|J'ai dit ça, moi ?","Il regarde ses mains. Puis la fenêtre. Puis le break vert, garé juste derrière.","Didier|J'ai toqué. Avec la canne. Elle a pas tourné la tête.","Il vient de le retrouver tout seul, sous tes yeux. Tu ne savais pas que ça se voyait."],
   [NON("voitureVerte"),"Didier|Non. Je dormais, moi, jeudi. On m'a dit qu'elle avait mal au dos.","Didier|Elle portait des bouteilles de gaz, Fabienne. Une dans chaque main.","Il fronce les sourcils. Il cherche quelque chose, et ça ne vient pas. À huit heures ce matin, il l'aurait peut-être su. Tu n'étais pas à côté de lui pour l'entendre."]]},
  {l:"« C'est comment, le matin ? »",tr:{didier:1},f:"brouillard",r:["Didier|T'as déjà ouvert les yeux sous l'eau ?","Didier|Tu vois qu'y a des gens. Tu vois qu'ils te parlent. T'as l'impression qu'ils sont gentils. Et toi t'es au fond, et tu dis n'importe quoi pour qu'ils s'en aillent.","Didier|Au début, après l'attaque, c'était pas comme ça. J'étais tordu, mais j'étais là. Ça, c'est depuis que ça va mieux. C'est bête, non ?","Tu ne trouves pas ça bête du tout."]},
  {l:"« Vous allez leur dire quoi, à la banque ? »",si:F("saitBanque"),f:"planBanque",r:["Didier|Que je veux voir mes comptes. Moi. Sur un papier, avec un café.","Didier|Le docteur passe à dix heures. S'il dit que je suis bon pour la casse, à quatorze heures ils me reçoivent même plus. C'est ma sœur qu'ils reçoivent.","Il compte sur ses doigts, ceux de la main gauche.","Didier|Quatre heures. Ça se joue à quatre heures. J'ai déjà refait un moteur en quatre heures."]},
  {l:"Lui raconter la chute",si:F("chute"),tr:{didier:1},f:"diteChute",r:["Il t'écoute sans t'interrompre. Il touche la bosse à travers la casquette.","Didier|Et j'ai dit quoi ?","« Que vous n'aviez rien. Et de ne pas le dire à votre sœur. »","Didier|Ben voilà. Même gaga, je suis pas complètement idiot."]},
  {l:"Lui dire que son petit comprimé blanc te gêne",si:s=>s.ind.includes("troisLunes")||s.ind.includes("marque"),f:"diteBlanc",r:["Didier|Celui qui passe tout seul ?","« Il n'a pas la même tête qu'en janvier. Je crois. Je ne sais pas encore. »",[s=>s.ind.includes("photoJanvier"),"Tu lui montres la photo d'Océane. Un trait. Puis tu lui parles de la lune, au dos de ceux d'ici. Il regarde la photo comme une bougie d'allumage."],"Didier|Le garagiste change la pièce, il te le dit. S'il te le dit pas, c'est qu'il a une raison.","Il ne demande pas qui. Il a posé la question avec les sourcils, et il a eu l'air de regretter."]}]},

/* ---------------- dix minutes, une seule personne ---------------- */
dix:{n:"Dix minutes avant la soupe",h:"12 h 24",img:"c3-lacets",c:17,r:1,amb:"maison",t:[
 "Sylvie met la table elle-même. Elle compte les assiettes sur ses doigts.",
 "Tu as dix minutes. Il y a plusieurs personnes à qui tu voudrais parler, et une seule que tu peux voir.",
 [s=>s.ind.includes("numero"),"Tu as le numéro de Fabienne dans la poche."],
 [s=>s.ind.includes("compteur"),"Bilal pousse la mobylette vers la rue, l'air de rien."],
 "Titouan est assis en bas de l'escalier. Il défait ses lacets et il les refait."],
 ch:[{l:"Appeler Fabienne depuis le jardin",to:"appelF",si:s=>s.ind.includes("numero"),big:1},
  {l:"Rattraper Bilal avant qu'il parte",to:"bilal3",si:s=>s.ind.includes("compteur"),big:1},
  {l:"T'asseoir à côté de Titouan",to:"titouOui",si:CH("titouan",1),big:1},
  {l:"T'asseoir à côté de Titouan",to:"titouNon",si:MOINS("titouan",1),big:1},
  {l:"Retrouver Océane sous l'auvent",to:"oceane3",big:1}]},

appelF:{n:"06 39 98",h:"12 h 26",img:"c3-jardin",c:18,r:0,amb:"vent",jeu:"numero",t:[
 "Entre le composteur et le barbecue encore tiède. Deux barres.",
 "Tu avais préparé une phrase. Tu l'oublies."],
 max:3,to:"couvert",fin:["Fabienne|Faut que je raccroche. Écoutez-moi. Si c'était rien, elle m'aurait laissé prendre mon manteau.","Elle a raccroché."],
 ch:[{l:"« Je m'occupe de Didier, à votre place. »",f:"fabParle",i:"plainte",r:["Un long silence. Une télé, derrière elle.","Fabienne|Il mange ?","Fabienne|Elle m'a dit que si j'appelais, elle porterait plainte. Pour les roses. Je les avais vus mercredi, et je ne les ai pas notés. C'est une faute, je le sais. Vingt-six ans de métier.","Fabienne|Alors je dis que j'ai mal au dos."]},
  {l:"« Qu'est-ce que vous aviez écrit, jeudi ? »",f:"fabPage",r:["Fabienne|Elle l'a enlevée, hein ? J'en étais sûre.","Fabienne|J'avais écrit que le petit blanc n'était pas le bon. Pas la même tête que d'habitude. J'allais à la pharmacie pour demander.","Fabienne|Elle m'a rattrapée au portail. Elle m'a dit : montez, je vous emmène. Elle m'a emmenée chez moi."]},
  {l:"« Vous avez laissé vos clés. »",f:"fabCles",r:["Fabienne|Je sais. Mon voisin m'a ouvert avec une radio des poumons.","Elle rit, puis ça tourne mal, puis elle se mouche.","Fabienne|Gardez-les. Si vous me les rapportez, ça voudra dire que c'est fini."]},
  {l:"« Vous témoigneriez, lundi ? »",f:"fabTemoin",r:["Fabienne|Devant elle ? Non.","Fabienne|Je sais pas. Rappelez-moi demain soir. Demain soir, je saurai."]}]},

bilal3:{n:"Vingt-trois kilomètres",h:"12 h 26",img:"c3-mob",c:18,r:1,amb:"garage",t:[
 "« Elle roule bien, pour une mobylette en panne. »",
 "Bilal|Elle… C'est nouveau. C'est depuis ce matin.",
 "« Vingt-trois kilomètres. »",
 "Il regarde le compteur comme s'il l'avait trahi.",
 "Bilal|Vous le dites pas à Didier. Il croit qu'elle marche pas. Il est tellement content de la réparer."],
 max:3,to:"couvert",fin:"Bilal|Faut que j'y aille. Ma mère croit que je suis à la piscine.",
 ch:[{l:"« Tu étais dehors, jeudi ? »",i:"video",f:"videoSue",tr:{bilal:1},m:"Bilal s'en souviendra.",r:["Bilal|Jeudi j'ai filmé pour tester le support de téléphone. Je passais devant la maison.","Il s'arrête.","Bilal|Y avait la dame qui pleurait. Fabienne. Et madame Lacaze qui criait, mais tout bas. Vous voyez, quand on crie tout bas ?","Bilal|Je peux pas la montrer. On me voit rouler. J'ai pas de casque, j'ai pas de permis, et je filme en conduisant. C'est genre trois prisons."]},
  {l:"« Tu l'as gardée, cette vidéo ? »",si:s=>s.f.videoSue,f:"videoGarde",r:["Bilal|Elle est dans mes « supprimés ». Ça reste trente jours. Je crois.","« N'y touche pas. »","Bilal|J'ai jamais rien supprimé de ma vie, moi. J'ai plus de place, même."]},
  {l:"« Donne-moi les clés. Tu roules plus la nuit. »",tr:{bilal:-1},f:"clesMob",r:["Il te les donne. Il a quatorze ans, il en a huit pendant une seconde.","Bilal|Vous êtes pas drôle, en fait."]},
  {l:"« Il le sait sûrement, Didier. »",tr:{bilal:1,didier:1},r:["Bilal|Vous croyez ?","« Il a écrit le kilométrage sur le mur. Tous les mercredis. »","Bilal réfléchit. Puis il devient tout rouge.","Bilal|Mais du coup… c'est lui qui remet de l'essence ?"],f:"didierSait"}]},

titouOui:{n:"Les lacets",h:"12 h 26",img:"c3-evier",c:18,r:2,amb:"maison",t:[
 "Il ne se pousse pas, mais il ne se lève pas non plus. Vous allez à l'évier, sans vous le dire. C'est plus facile de parler en lavant quelque chose.",
 [F("assisTitouan"),"Titouan|Il a pas ronflé bizarre, cette nuit. J'ai écouté. Vous non plus, vous dormiez pas."],
 [F("mentTitouan"),"Titouan|Hier, vous avez dit qu'il prenait tout. C'était pas vrai."],
 "Titouan|Si quelqu'un change un truc dans une boîte. Mais un tout petit truc. Et que la personne est juste plus fatiguée après. C'est grave ?"],
 ch:[{l:"« Quelle boîte ? »",to:"couvert",i:"boiteT",f:"titouBoite",m:"Titouan s'en souviendra.",r:["Titouan|Une bleue. Avec les jours.","L'éponge ne bouge plus.","Titouan|Vendredi, l'infirmière est partie. Et après, quelqu'un l'a rouverte. J'étais sur l'escalier. J'ai rien dit, parce que c'était peut-être normal.","« C'était qui ? »","Il te rend l'éponge. Il a les yeux rouges, et il dit que c'est les oignons."]},
  {l:"« Oui. C'est grave. Il faut le dire. »",to:"couvert",tr:{titouan:-1},f:"titouPresse",m:"Titouan s'en souviendra.",r:["Titouan|C'était pour un exposé.","Il pose l'assiette. Elle est encore sale.","Tu as eu raison, et tu l'as perdu, les deux à la fois."]},
  {l:"« Quoi que tu dises, je ne dirai pas que c'est toi. »",to:"couvert",tr:{titouan:1},i:"boiteT",f:"promisTitouan",m:"Titouan s'en souviendra.",r:["Titouan|Promis ?","« Promis. »","Il regarde la porte de la cuisine. Puis le placard. Puis le pilulier bleu, derrière le petit cadenas.","Titouan|Quelqu'un l'a rouvert. Vendredi. Après l'infirmière.","Il n'a pas dit qui. Tu viens de promettre de ne pas le citer. Lundi, ça va peut-être te coûter cher."]}]},

titouNon:{n:"Il refait ses lacets",h:"12 h 26",img:"c3-lacets",c:18,r:3,amb:"maison",t:[
 "Tu t'assois sur la marche. Il se décale, jusqu'au mur.",
 "Titouan|Ça va.",
 "Tu n'avais rien demandé.",
 [F("mereTitouan"),"Titouan|Vous allez le dire à ma mère, de toute façon."],
 [F("mentTitouan"),"Titouan|Hier, vous avez dit qu'il prenait tout. C'était pas vrai."],
 [F("titouanExpose"),"Titouan|C'est pas pour un exposé."]],
 ch:[{l:"« Tu voulais me dire quelque chose ? »",to:"couvert",f:"titouRate",r:["Titouan|Non.","Il se lève. Il a fait un double nœud à une chaussure et rien à l'autre.","Il s'arrête à côté du placard. Il met la main sur le petit cadenas. Puis Sylvie l'appelle pour porter le pain, et il l'enlève comme si ça brûlait."]},
  {l:"Lui montrer comment tu fais tes lacets",to:"couvert",tr:{titouan:1},f:"titouLacets",r:["Deux boucles, pas une. Il trouve ça nul. Il essaie quand même.","Titouan|C'est pour les bébés.","Il garde le nœud. Il ne te dit rien aujourd'hui. Mais il dit merci, en regardant la chaussure."]}]},

oceane3:{n:"Le capuchon du stylo",h:"12 h 26",img:"c3-cheveux",c:18,r:4,amb:"pluie",t:[
 "Océane est retournée sous l'auvent. Elle a les cheveux mouillés de la douche, et elle s'est remise dans le froid avec.",
 [F("suitO3"),"Océane|T'es encore là, toi. On va finir par payer un loyer, sous cet auvent."],
 [NON("suitO3"),"Océane|Tu m'as pas suivie, ce matin. T'as bien fait. J'étais pas jolie à voir."],
 "Dans la cuisine, Sylvie ouvre un tiroir, puis un autre. Elle cherche un stylo qui marche."],
 max:2,to:"couvert",fin:"Sylvie|À table dans dix minutes ! Et fermez cette porte, on chauffe le jardin !",
 ch:[{l:"« Sylvie t'a demandé de signer quelque chose ? »",f:"papierSu",r:["Océane|Pas encore. Elle m'a dit qu'il y aurait un papier. Pour la mutuelle de papa.","Océane|Elle m'a dit aussi qu'elle avait toujours rien raconté à papa, pour l'école.","Elle tire sur sa manche.","Océane|Elle a dit les deux dans la même phrase. C'est marrant, non ?","Ça ne la fait pas rire."]},
  {l:"« Ne signe rien sans l'avoir lu. »",f:"previensO",tr:{oceane:1},m:"Océane s'en souviendra.",r:["Océane|T'as l'air de papa quand il parle des vendeurs de fenêtres.","Océane|C'est tata. Elle m'a appris à nager.","Elle réfléchit. Une goutte tombe de la gouttière, pile dans son cou.","Océane|OK. Je lirai."]},
  {l:"« Il y a autre chose, Océane ? »",f:"autreChose",tr:{oceane:-1},r:["Océane|Non.","Elle a répondu avant la fin de la question.","Océane|Tout le monde a autre chose. Toi aussi, je suis sûre.","Elle ne te regarde plus. Elle regarde la fenêtre de la chambre de son père."]},
  {l:"Lui prêter ton écharpe",tr:{oceane:1},r:["Elle en a déjà une. Elle met la tienne par-dessus.","Océane|Fabienne faisait ça, aussi. Elle disait que j'avais le cou d'un oisillon.","Océane|Elle m'a pas répondu, tu sais. J'ai écrit trois fois."],f:"echarpe"}]},

couvert:{n:"Le plan de table",h:"12 h 44",img:"c3-table",c:19,r:1,amb:"maison",mini:"places",t:[
 "Sylvie a sorti les assiettes du dimanche. On est samedi, mais elle dit que ça revient au même. Dehors, il s'est remis à pleuvoir.",
 "Sylvie|Vous me mettez les gens ? Moi je suis près du feu. Océane, là, au milieu. Bilal en face, il prend de la place. Les autres, comme vous voulez.",
 "Elle pose la corbeille à pain à côté de l'assiette d'Océane. Elle la redresse. Elle la redresse encore.",
 "Il y a un coin de papier blanc qui dépasse de dessous. Elle le pousse avec un doigt."],
 ch:[{l:"Didier à côté d'Océane",to:"fin3",auto:1,f:"placeDidier",r:["Sylvie|Didier ? Il va lui raconter ses grenouilles pendant tout le repas.","Elle hésite. Elle déplace la corbeille de dix centimètres, du côté où il a la mauvaise main."]},
  {l:"Toi à côté d'Océane",to:"fin3",auto:1,f:"placeMoi",r:["Sylvie|Vous ? Ah. Oui. Bien sûr.","Elle déplace la corbeille de dix centimètres. De l'autre côté."]},
  {l:"Titouan à côté d'Océane",to:"fin3",auto:1,f:"placeTitouan",r:["Sylvie|Parfait. Ils se tiendront tranquilles.","Elle a l'air soulagée. Tu n'arrives pas à savoir de quoi."]}]},

fin3:{n:"Après le fromage",h:"12 h 58",img:"c3-repas",c:20,r:1,amb:"table",fin:1,t:[
 "Tout le monde est là. La marmite est au milieu. Bilal est revenu de la piscine avec les cheveux secs.",
 "Didier|Alors là, le gars me ramène une 504 qui a dormi dans un étang. En 91. Y avait une grenouille dans la boîte à gants. Vivante !",
 "Il raconte bien. Il fait la grenouille. Même Sylvie rit, la louche en l'air.",
 [F("lampeCassee"),"À côté du pain, le téléphone de Titouan est posé à l'envers. Ce matin est dedans."],
 [s=>s.f.ecritRoses&&!s.f.arrachePage,"Dans la poche du tablier de Sylvie, il y a la photo de ta page. Elle a déjà écrit au médecin, elle te l'a dit en passant le sel."],
 [F("arrachePage"),"Sylvie te sert en premier. Elle te donne le meilleur morceau. Tu as une page pliée en quatre dans la poche, et elle le sait."],
 [F("chute"),"Sous la casquette, Didier a la bosse violette. Sylvie a demandé à Océane de la prendre en photo, « pour l'assurance »."],
 [F("fabParle"),"Tu entends encore Fabienne. « Alors je dis que j'ai mal au dos. »"],
 [F("videoSue"),"Bilal mange les yeux baissés. Il a posé son téléphone sous sa cuisse."],
 [F("titouBoite"),"Titouan ne regarde pas sa mère. Il regarde le petit cadenas."],
 [F("promisTitouan"),"Titouan te regarde, toi. Il vérifie que tu tiens ta promesse."],
 "@c3-enveloppe",
 "Sylvie s'essuie les mains. Elle sort une grande enveloppe blanche de sous la corbeille à pain. Elle la pose à côté de l'assiette d'Océane, avec un stylo dessus.",
 "Sylvie|Ma chérie, tu me signes ça après le fromage ? C'est trois fois rien.",
 "La grenouille s'arrête en plein saut.",
 [s=>!s.f.placeMoi&&!s.f.placeTitouan,"Didier|C'est quoi ?","Sylvie|La mutuelle.","Didier|Ah.","Il tend la main gauche, celle qui marche, et il prend l'enveloppe avant tout le monde.",[F("didierArgent"),"Il ne regarde pas le papier. Il regarde sa sœur."],[F("previensO"),"Océane n'a pas touché au stylo."],"Didier|Depuis quand la mutuelle, elle écrit « tribunal » dessus ?"],
 [F("placeMoi"),"Océane|C'est quoi ?","Sylvie|La mutuelle.","L'enveloppe est à trente centimètres de ta main. Elle n'est pas collée. Tu vois trois lignes, à l'envers : « Tribunal judiciaire ». « Habilitation familiale ». « Monsieur Lacaze Didier, hors d'état de ».","Sylvie te regarde lire.","Océane a déjà enlevé le capuchon du stylo.",[NON("previensO"),"Océane|Je signe où, tata ?"],[F("previensO"),"Elle te regarde. Elle remet le capuchon.","Océane|Je lis d'abord, tata.","Sylvie|Mais c'est trois fois rien, je te dis."]],
 [F("placeTitouan"),"Océane|C'est quoi ?","Sylvie|La mutuelle.","Titouan a les coudes de chaque côté de la feuille. Il lit toujours ce qu'il a sous le nez, les boîtes de céréales, les notices. Il lit celle-là à voix haute, sans y penser.","Titouan|« Requête aux fins d'ha-bi-li-ta-tion. » C'est qui, « la personne à protéger » ?","Plus personne ne mâche.",[F("didierArgent"),"Didier ne regarde pas la feuille. Il regarde sa sœur."],"Didier|Lis la suite, mon grand."]],ch:[]}
};
