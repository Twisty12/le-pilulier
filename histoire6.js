// Chapitre 6 : « Le 15 ». Dimanche, de 4 h 53 à 9 h 40. Même format que histoire5.js.
const INDICES6={
 leger:["Il se levait pour le chat","Océane dit que son père a toujours eu le sommeil léger : il se levait la nuit pour le chat des voisins. Sylvie dit le contraire."],
 litFait:["Le canapé au carré","À cinq heures du matin, le lit de Sylvie était encore bordé, sans un pli. Personne n'avait dormi dedans."],
 tension6:["La tension de Didier","La docteure Haddad a pris la tension de Didier deux fois, parce qu'elle n'y croyait pas. Beaucoup trop haute. Le comprimé rose servait à ça."],
 appelS:["L'appel de cinq heures et demie","Pendant que les secours étaient là, Sylvie a téléphoné dans le jardin. Elle a demandé si « dix heures, demain » tenait toujours."],
 scelle:["Le pilulier sous plastique","L'adjudante Rocher a mis le pilulier dans un sachet, avec un numéro. Elle a noté ce qu'il y avait dans chaque case, et qui avait le code du cadenas."],
 jouve6:["Madame Jouve, par sa fille","La fille de Madame Jouve a retrouvé le cahier de novembre. Elle l'a lu, puis elle a téléphoné à l'agence."]
};
// le temps perdu avant l'appel : chaque détour compte
const RETARD=s=>["perdSecoue","perdAttend","perdJardin","perdLourd","perdTait"].filter(k=>s.f[k]).length;
// ce qu'il advient de Didier dépend de ce qu'il a avalé, du temps perdu et de ce que tu as dit
const SUITE6=s=>{const d=DOSE(s);return d>=1.5&&RETARD(s)>=2?"mort6":d>=1||d>0&&(RETARD(s)>0||!s.f.dit15Pil)||d==0&&!s.f.dit15Rose?"part6":"reste6"};
const SAIT15=s=>s.f.saitDormir||s.ind.includes("dormir")||s.ind.includes("plaquette");
const STORY6={
/* ---------------- la chambre ---------------- */
eveil6:{n:"Quatre heures cinquante-trois",h:"4 h 53",img:"c5-fin",c:0,r:1,amb:"nuit",jeu:"signes6",t:[
 "« Laissez-le dormir. Il a toujours eu le sommeil lourd. »",
 "Tu n'as pas allumé. La lumière vient du couloir, et elle s'arrête au bord du lit, pile sur sa main.",
 [F("saitSignes"),"« S'il ronfle, il dort. S'il ne répond plus, ou s'il oublie de respirer entre deux fois, vous faites le 15. Pas moi. Le 15. » Madame Aubry l'a dit deux fois."],
 [NON("saitSignes"),"Tu as eu une formation d'une journée. Il y avait un mannequin sans jambes et un formateur qui mangeait des pistaches. Tu essaies de te rappeler l'ordre."],
 "Tu t'agenouilles. Il sent le savon et le drap chaud."],
 ch:[{l:"Aller au téléphone. Maintenant",to:"ligne6",big:1,f:"vite6",r:["Tu n'as pas répondu à Sylvie. Tu l'as poussée un peu, de l'épaule, pour passer.","Elle s'est laissé pousser. Elle est légère. Tu ne l'aurais pas cru."]},
  {l:"Essayer encore de le réveiller",to:"secoue6",big:1,f:"perdSecoue",r:["Une minute. Tu te donnes une minute."]},
  {l:"« Venez voir, Sylvie. Dites-moi si c'est normal. »",to:"couloir6",big:1,tr:{sylvie:1},f:"demandeS6",r:["Elle ne bouge pas tout de suite. Elle regarde ses pieds nus, comme si c'étaient eux qui devaient décider."]}]},

secoue6:{n:"Fermé",h:"4 h 55",img:"c6-secoue",c:1,r:0,amb:"nuit",sfx:"coeur",t:[
 "Tu allumes la lampe. Tu dis son nom, son nom de famille, monsieur Lacaze, chef.",
 [F("methodeFab"),"Tu essaies le truc de Fabienne. « Votre 204 est mal garée, Didier. » Rien. Il laisse passer une 204."],
 [F("motReveil"),"Tu essaies la phrase qu'il t'a donnée vendredi. « Didier, y a un client qui attend. » Rien. Le client attend."],
 [s=>DOSE(s)==0,"Ses yeux suivent la lampe. Il est là, juste derrière. Sa bouche forme un « o », un seul côté de sa bouche, et il ne sort qu'un peu d'air."],
 [s=>DOSE(s)>0,"Sa tête roule du côté où tu la poses. Elle y reste. Sous les paupières, rien ne bouge."],
 "Dans le couloir, une porte s'ouvre. Océane est là, en tee-shirt de judo, les cheveux dans la figure.",
 "Océane|Qu'est-ce qu'il a ?"],
 ch:[{l:"« Reste avec lui. J'appelle. »",to:"ligne6",big:1,f:["oceaneVeille","vite6"],tr:{oceane:1},m:"Océane s'en souviendra.",r:["Elle entre sans te demander quoi que ce soit. Elle prend la main de son père, deux doigts sur le poignet, les yeux sur l'horloge.","Océane|Je sais faire ça. Vas-y. Ça, je sais le faire."]},
  {l:"« Il dort mal. Va te recoucher. »",to:"couloir6",tr:{oceane:-1},f:"ecarteO6",m:"Océane s'en souviendra.",r:["Océane|Tu me prends pour qui ?","Elle entre quand même. Elle te contourne comme on contourne un meuble."]}]},

couloir6:{n:"Le sommeil lourd",h:"4 h 57",img:"c6-couloir",c:2,r:2,amb:"nuit",t:[
 "Sylvie a mis son cardigan sur sa chemise de nuit. Elle se tient dans l'encadrement, une main de chaque côté. Elle ne barre pas le passage. C'est la porte qui est étroite.",
 "Sylvie|Il était comme ça, enfant. Mon père le mettait debout dans le couloir, et il continuait à dormir debout.",
 [s=>s.f.secoueD||DOSE(s)>0,"Sylvie|Si vous appelez, ils vont l'emmener. Ils vont l'attacher sur un brancard, et il va se réveiller là-dedans tout seul. Vous voulez ça ?"],
 [s=>DOSE(s)==0&&!s.f.secoueD,"Elle s'est penchée sur lui, et elle a vu ses yeux ouverts. Elle a reculé d'un pas. Elle ne s'attendait pas à ça.","Sylvie|Il… il me regarde ?"],
 "Océane est arrivée derrière elle, en tee-shirt de judo.",
 "Océane|Papa a jamais eu le sommeil lourd. Il se levait la nuit pour le chat des voisins.",
 "Il y a un blanc. Tu entends le radiateur."],
 ch:[{l:"« J'appelle. Poussez-vous. »",to:"ligne6",big:1,i:"leger",f:["oceaneVeille","tiensTete6"],so:1,m:"Sylvie s'en souviendra.",r:["Elle s'écarte. Elle a porté sa main à sa bouche, et elle mord son index, sans s'en rendre compte.","Océane s'est déjà assise au bord du lit. Elle compte."]},
  {l:"« D'accord. Dix minutes. S'il ne bouge pas, j'appelle. »",to:"attend6",big:1,i:"leger",f:"perdAttend",tr:{sylvie:1,oceane:-1},m:"Tout le monde s'en souviendra.",r:["Sylvie|Voilà. Dix minutes. On est raisonnables.","Elle s'assoit sur le lit. Elle lui remonte la couverture jusqu'au menton. Elle a fait ça toute sa vie, ça se voit à la façon dont ses mains n'hésitent pas."]},
  {l:"« Depuis quand il a le sommeil lourd ? »",to:"ligne6",i:"leger",f:["oceaneVeille","questionLourd"],tr:{oceane:1},r:["Sylvie|Depuis…","Océane|Depuis trois semaines.","Elles l'ont dit en même temps. L'une s'est arrêtée, l'autre non. Tu es déjà dans le couloir."]}]},

attend6:{n:"Dix minutes",h:"5 h 04",img:"c6-attend",c:3,r:3,amb:"nuit",sfx:"claque",t:[
 "Le réveil de Didier fait un bruit de vieux moteur. Tu n'avais jamais remarqué.",
 "Deux minutes. Sylvie lui caresse le front avec le pouce.",
 "Quatre minutes. Océane ne regarde pas son père. Elle te regarde, toi.",
 [s=>DOSE(s)>1,"Six minutes. Une respiration. Tu attends la suivante. Tu attends encore. Océane s'est levée d'un bond quand elle est enfin venue."],
 [s=>DOSE(s)<=1&&DOSE(s)>0,"Six minutes. Il respire. Tu ne sais plus si c'est plus lent, ou si c'est toi qui vas plus vite."],
 [s=>DOSE(s)==0,"Six minutes. Une larme est sortie de son œil gauche, et elle a coulé dans son oreille. Il n'a pas pu l'essuyer."],
 "Sept minutes. Titouan est en haut de l'escalier. Il a son bonnet. Il dort peut-être avec."],
 ch:[{l:"« Ça suffit. J'appelle. »",to:"ligne6",big:1,f:"oceaneVeille",r:["Personne ne dit que les dix minutes ne sont pas finies.","Sylvie n'essaie pas de te retenir. Elle regarde le pouce avec lequel elle caressait son front. Il tremble."]},
  {l:"Aller au bout des dix minutes",to:"ligne6",f:"perdLourd",sa:-1,r:["Huit. Neuf. Dix.","Tu te lèves. Tu as respecté ta parole. Tu ne sais plus à qui tu l'avais donnée.","Océane|Je te le pardonnerai jamais, s'il…","Elle ne finit pas. Elle prend la main de son père."]}]},

/* ---------------- le téléphone ---------------- */
ligne6:{n:"Une prise, six mètres",h:"4 h 57",img:"entree2",c:4,r:1,amb:"maison",t:[
 "Le portable n'accroche rien, dans cette maison. Il cherche. Il cherche toujours.",
 [F("fixeRebranche"),"Mais le téléphone de l'entrée marche. Tu l'as rebranché hier matin, et tu n'en as parlé à personne. Sur le moment, ça t'avait paru un peu ridicule."],
 [NON("fixeRebranche"),"Le téléphone de l'entrée est là, sur son meuble, avec sa prise par terre. Il y a de la poussière partout, sauf sur la prise."],
 "En passant devant le salon, tu vois le canapé. Les draps sont tendus, la couverture est bordée au carré. L'oreiller n'a pas un creux.",
 "Personne n'a dormi là-dedans."],
 ch:[{l:"Décrocher",si:F("fixeRebranche"),to:"appel6",big:1,i:"litFait",f:"fixe6",r:["La tonalité. Un son parfaitement idiot, toujours le même, et tu pourrais l'embrasser.","Un. Cinq."]},
  {l:"Rebrancher la prise",si:NON("fixeRebranche"),to:"appel6",big:1,i:"litFait",mini:"prise6",f:["fixe6","fixeRebranche"],r:["Clic. Tu décroches. La tonalité. Le téléphone n'a jamais été en panne une seule seconde de sa vie.","Un. Cinq."]},
  {l:"Courir au fond du jardin avec ton portable",to:"jardin6",i:"litFait",f:"perdJardin",r:["Tu pars en chaussettes. La porte de derrière claque contre le mur."]}]},

jardin6:{n:"Deux barres, encore",h:"5 h 03",img:"jardin",c:5,r:3,amb:"pluie",sfx:"pas",t:[
 "L'herbe est trempée. Tu glisses devant le barbecue, tu te rattrapes au composteur.",
 "Une barre. Rien. Une barre. Tu lèves le téléphone au-dessus de ta tête comme si tu l'offrais à quelqu'un.",
 "De loin, la maison est très petite. La lumière de la cuisine vient de s'allumer. Quelqu'un ouvre l'eau, une ombre passe et repasse devant la vitre.",
 [F("oceaneVeille"),"Océane est avec lui. Tu te le répètes. Océane est avec lui."],
 [NON("oceaneVeille"),"Tu as laissé Didier avec tout le monde. Tu ne sais pas qui est tout le monde."],
 "Deux barres."],
 ch:[{l:"Un. Cinq",to:"appel6",auto:1,f:"cuisineRangee",r:["Ça décroche à la deuxième sonnerie. Tu as de l'eau dans l'oreille."]}]},

appel6:{n:"Le 15",h:"4 h 59",img:"c6-appel",variante:s=>s.f.fixe6?"c6-appel":"jardin",c:6,r:1,amb:"nuit",mini:"appel15",t:[
 "Le 15|Samu, bonjour. Dites-moi où vous êtes.",
 "C'est une voix de femme, pas pressée. On dirait qu'elle a toute la nuit. C'est la première personne calme que tu entends depuis vendredi."],
 ch:[{l:"Lui dire le reste",to:"dit6",auto:1,r:["Le 15|L'équipe part. Onze minutes. Vous restez avec moi.","Le 15|Maintenant, la question importante."]}]},

dit6:{n:"Ce que tu sais, ce que tu vois",h:"5 h 08",img:"c6-appel",variante:s=>s.f.fixe6?"c6-appel":"jardin",c:7,r:1,amb:"nuit",sfx:"coeur",mini:"chrono6",t:[
 [F("fixe6"),"Sylvie est à deux mètres. Elle s'est appuyée au mur, contre les manteaux. Elle fait non de la tête, tout doucement. Pas comme on interdit. Comme on supplie."],
 [NON("fixe6"),"Quelqu'un a marché dans l'herbe derrière toi. Sylvie a mis les bottes de Didier. Elle s'arrête à deux mètres, sous la pluie, et elle fait non de la tête, tout doucement."],
 "Le 15|Qu'est-ce qu'il a pris, hier soir ? Tout. Même ce qui vous paraît bête.",
 "Si tu te trompes, c'est ton nom. Si tu te tais, c'est ton nom aussi."],
 ch:[{l:"« Un comprimé pour dormir qui n'est pas à lui. Et depuis trois semaines, il ne prend plus celui pour la tension. »",si:s=>SAIT15(s)&&s.ind.includes("roses"),to:"attente6",big:1,f:["dit15Pil","dit15Rose"],so:2,m:"Tout le monde s'en souviendra.",r:["Tu l'as dit d'un trait. Les deux secrets de cette maison, dans la même phrase, à quelqu'un que tu ne connais pas.","Le 15|Très bien. C'est très bien, ça. Je le transmets. Vous avez le comprimé ?","Sylvie ne fait plus non de la tête. Elle regarde le mur."]},
  {l:"« Un comprimé pour dormir. Il n'est pas sur son ordonnance. »",si:SAIT15,to:"attente6",big:1,f:"dit15Pil",so:2,m:"Sylvie s'en souviendra.",r:["Le 15|Combien ? Quand ?",[s=>DOSE(s)==0,"« Hier, je ne lui ai pas donné. Mais il en a pris les autres soirs, depuis trois semaines. »"],[s=>DOSE(s)>0,"« Vers dix-neuf heures trente. Peut-être un deuxième, dans son dessert. Je ne sais pas combien. »"],"Le 15|D'accord. Je le dis au médecin. Gardez tout. Les boîtes, les bols, tout."]},
  {l:"« Il ne prend plus son traitement pour la tension. Depuis le 5 février. »",si:s=>s.ind.includes("roses"),to:"attente6",big:1,f:"dit15Rose",tr:{didier:-1},m:"Didier s'en souviendra.",r:["Tu avais promis de ne pas en parler, ou tu ne l'avais pas promis, tu ne sais plus. Ce n'est plus le sujet.","Le 15|Trois semaines sans rien pour la tension ? Après un AVC ?","Elle ne te fait pas de reproche. Elle tape. Tu entends chaque touche.","Sylvie s'est redressée.","Sylvie|Vous le saviez. Vous le saviez, et vous l'avez laissé…"]},
  {l:"« Je ne sais pas ce qu'il a pris. Je vous dis ce que je vois. »",to:"attente6",f:"dit15Vu",r:["Le 15|Alors dites-moi ce que vous voyez. C'est déjà beaucoup.","Tu lui dis la main, la bouche, le temps entre deux respirations. Tu ne dis pas le reste. Le reste te brûle la langue.","Le 15|Et il ne manque rien ? Rien qui vous revient ?","« Non. »"]},
  {l:"« Il a toujours eu le sommeil lourd, d'après sa sœur. »",to:"attente6",f:"perdTait",me:1,tr:{sylvie:1,oceane:-1},m:"C'est enregistré.",r:["Tu entends ta voix dire ça. C'est ta voix, et c'est la phrase de quelqu'un d'autre.","Le 15|D'accord. On passe voir quand même. Ça descend d'un cran dans l'ordre des départs, je vous préviens.","Sylvie a fermé les yeux. Elle a dit merci, sans le son."]}]},

/* ---------------- onze minutes ---------------- */
attente6:{n:"Onze minutes",h:"5 h 11",img:"c6-attend",c:8,r:1,amb:"nuit",t:[
 "Tu es de retour dans la chambre. Le 15 est en haut-parleur sur la table de nuit, ou bien Océane le relaie depuis l'entrée en criant. Tout le monde crie doucement.",
 "La maison entière est debout, et chacun cherche quoi faire de ses mains.",
 [F("cuisineRangee"),"La cuisine est éclairée. L'évier est mouillé. Tout est propre, d'une propreté qui n'y était pas à minuit."]],
 max:3,to:"arrivee6",fin:["Au bout de la rue, quelque chose de bleu glisse sur les volets des voisins. Sans la sirène. À cette heure-ci, ils ne la mettent pas."],
 ch:[{l:"Le tourner sur le côté",si:NON("surCote"),mini:"pls6",f:"pls6",sa:1,r:["C'est lourd, un homme. Mais il est sur le côté, la bouche libre, la main sous la joue.","Océane|T'as oublié de plier la jambe. Voilà. C'est bien, sinon.","Le 15|Très bien. Laissez-le comme ça."]},
  {l:"Vérifier qu'il est bien resté sur le côté",si:F("surCote"),f:"pls6",sa:1,r:["Le coussin est toujours là, dans son dos. Tu l'avais mis hier soir, sans trop savoir pourquoi.","Le 15|Vous l'avez déjà installé ? Depuis quand ?","« Vingt et une heures. »","Le 15|Eh ben. Bonne idée."]},
  {l:"« Titouan, va ouvrir le portail et allume dehors. »",tr:{titouan:1},f:"portail6",r:["Il part en courant, en pyjama, avec une lampe de poche. Il est parti si vite qu'il a oublié d'avoir peur.","Par la fenêtre, tu le vois debout au milieu de la rue, qui fait de grands signes à personne. Pas encore."]},
  {l:"Rassembler les boîtes, l'ordonnance et le cahier",f:"boites6",r:["Quatre boîtes, une feuille plastifiée, le cahier à spirale. Tu poses le pilulier par-dessus.",[F("piegeCase"),"Avant de le prendre, tu regardes la case de dimanche soir. Le comprimé que tu avais mis debout est couché. Quelqu'un est revenu."],[PREUVE5,"Tu touches ta poche, aussi. Un vieux réflexe de deux jours."],"Sylvie|Laissez, je vais les ranger.","« Non. »"]},
  {l:"Regarder ce que fait Sylvie",i:"appelS",f:"voitAppelS",r:["Elle n'est plus dans le couloir. Elle est dehors, au fond du jardin, avec le téléphone de Titouan. Tu ouvres la fenêtre de la salle de bains, d'un doigt.","Sylvie|… oui, je sais l'heure qu'il est, je laisse un message. C'est pour demain. Pour dix heures. Je voulais savoir si ça tenait toujours, si jamais il y avait un… un petit contretemps.","Elle raccroche. Elle reste dehors, sous la pluie, à regarder ses bottes."]},
  {l:"Parler à Didier",mu:1,tr:{didier:1},f:"parle6",r:["Tu lui dis que des gens arrivent. Tu lui dis qu'ils vont se garer n'importe comment, et qu'il faudra qu'il leur explique.",[s=>DOSE(s)==0,"Le coin gauche de sa bouche remonte. Un millimètre. Tu l'as vu."],[s=>DOSE(s)>0,"Sa main est chaude. C'est tout ce que tu peux en dire."]]}]},

arrivee6:{n:"Les gens en blanc",h:"5 h 19",img:"c6-secours",c:9,r:1,amb:"maison",sfx:"serrure",mini:"passe6",t:[
 "Ils sont trois. Ils ont des chaussures énormes, et ils ne font aucun bruit avec.",
 "Une petite femme aux cheveux courts pose un sac rouge au pied du lit, et elle remonte ses manches.",
 "Dr Haddad|Docteure Haddad. C'est vous qui avez appelé ? Bon. Vous restez à côté de moi, et vous me donnez ce que je demande.",
 [F("portail6"),"Titouan les a guidés jusqu'à la porte. Il est resté dans le couloir, avec sa lampe allumée, au garde-à-vous."],
 [NON("portail6"),"Dr Haddad|On a tourné quatre minutes. Il n'y a pas un numéro lisible dans cette rue."],
 "Elle a déjà les mains sur lui."],
 ch:[{l:"Reculer pour la laisser travailler",auto:1,to:"part6",i:"tension6",r:["Dr Haddad|Tension ?","Son collègue lit le chiffre. Elle lui demande de recommencer. Il recommence. Il lit le même.",[F("dit15Rose"),"Dr Haddad|Trois semaines sans son traitement. Vous l'avez dit au téléphone. Heureusement que vous l'avez dit."],[NON("dit15Rose"),"Dr Haddad|Il prend quelque chose contre ça ? Il le prend vraiment ? Quelqu'un vérifie ?","Personne ne répond. Elle regarde tout le monde, une seconde chacun."],[F("dit15Pil"),"Dr Haddad|Et l'autre, le petit blanc. On me l'a transmis. On va faire avec."],[s=>!s.f.dit15Pil&&DOSE(s)>0,"Elle soulève une paupière avec son pouce, elle passe la lampe. Elle fronce les sourcils.","Dr Haddad|Il a pris de quoi dormir, ce monsieur. Pas qu'un peu. Personne ne me l'a dit."]]}]},

/* ---------------- trois suites ---------------- */
reste6:{n:"C'est quoi, ce cirque ?",h:"5 h 47",img:"c6-reste",c:10,r:0,amb:"maison",ent:s=>{s.f.reste6=1;delete s.f.part6;delete s.f.mort6},t:[
 "Le produit passe dans son bras depuis dix minutes. Le chiffre descend. Tout le monde regarde le chiffre, c'est plus facile que de regarder Didier.",
 "Didier|C'est… quoi…",
 "Tout le monde s'arrête de respirer.",
 "Didier|C'est quoi, ce cirque ?",
 "Océane a fait un bruit. Un rire, ou l'autre chose.",
 [s=>DOSE(s)==0,"Dr Haddad|Un petit accident, qui est passé tout seul. C'est un avertissement, monsieur Lacaze. Votre tension. La prochaine fois, il ne passera pas."],
 [s=>DOSE(s)>0,"Dr Haddad|Trop de tension, et quelque chose pour dormir par-dessus. Vous avez de la chance que quelqu'un l'ait vu, monsieur Lacaze."],
 "Dr Haddad|Je préférerais vous emmener.","Didier|Et moi, je préférerais avoir trente ans."],
 ch:[{l:"« Il faut y aller, Didier. »",to:"gend6",tr:{didier:-1},f:"pousseHop",r:["Didier|Non.","Il l'a dit clairement, avec les deux côtés de la bouche. La docteure lui fait répéter. Elle lui demande la date, le président, où il est. Il répond à tout, vexé.","Dr Haddad|Il est lucide, il refuse, c'est son droit. Je reviens ce soir, ou un confrère. Et il prend le rose. Devant quelqu'un."]},
  {l:"« C'est à lui de décider. »",to:"gend6",big:1,tr:{didier:1},f:"decideD6",m:"Didier s'en souviendra.",r:["Dr Haddad|C'est exactement ce que dit la loi.","Elle lui pose cinq questions. Il en réussit cinq. À la dernière, il ajoute qu'elle est mal garée.","Dr Haddad|Bon. Vous restez là, vous prenez votre comprimé rose, et je vous appelle à quatorze heures. Si vous ne décrochez pas, je reviens avec la sirène.","Didier avale le rose. Une gorgée, un comprimé. Il ouvre la bouche, pour montrer."]}]},

part6:{n:"Qui monte avec lui ?",h:"5 h 52",img:"c6-part",c:10,r:2,amb:"pluie",ent:s=>{s.f.part6=1;delete s.f.reste6;delete s.f.mort6},t:[
 "Ils l'ont mis sur le brancard avec sa couverture à lui. C'est Titouan qui l'a demandé.",
 "Dehors, il pleut dans la lumière bleue. Bilal est à sa fenêtre, en face, une main à plat contre la vitre.",
 "Dr Haddad|Il est stable. On l'emmène, on surveille, on lui prend du sang. S'il se réveille bien, il est rentré ce soir. S'il se réveille bien.",
 "Dr Haddad|J'ai une place. Une. Qui monte ?",
 "Océane a déjà un pied sur la marche. Sylvie a déjà son sac.",
 "Les deux te regardent. C'est absurde : tu n'es pas de la famille. C'est peut-être pour ça."],
 ch:[{l:"« Océane. »",to:"gend6",big:1,f:"hopO",tr:{oceane:1,didier:1},so:1,m:"Océane s'en souviendra.",r:["Elle monte. Elle s'assoit à côté de sa tête, elle demande à l'infirmier ce qu'il y a dans la poche, et il lui explique, comme à une collègue.","Sylvie reste sur le trottoir, avec son sac contre elle. Elle lève la main quand l'ambulance part. Elle oublie de la baisser."]},
  {l:"« Sylvie. C'est sa sœur. »",to:"gend6",big:1,f:"hopS",tr:{sylvie:1,oceane:-1},m:"Océane s'en souviendra.",r:["Sylvie monte. Avant que la porte se ferme, tu l'entends parler à la docteure, très vite, très bas.","Sylvie|Vous savez, il cache ses comprimés. Il fait n'importe quoi avec. On en a trouvé vingt-deux…","La porte se ferme.","Océane te regarde comme si tu venais de lui prendre quelque chose dans les mains."]},
  {l:"« C'est à vous deux de voir. »",to:"gend6",f:"hopN",r:["Elles se regardent. Ça dure trop longtemps.","Dr Haddad|Bon. Personne. Je n'ai pas le temps.","La porte claque. L'ambulance part. Elles restent l'une à côté de l'autre sous la pluie, sans se toucher."]}]},

mort6:{n:"L'ambulance ne démarre pas",h:"5 h 48",img:"c6-mort",c:10,r:3,amb:"pluie",ent:s=>{s.f.mort6=1;delete s.f.reste6;delete s.f.part6;s.sante=0},t:[
 "Ils l'ont installé dans l'ambulance. Les portes sont fermées. Le moteur tourne.",
 "Elle ne démarre pas.",
 "Vous êtes quatre sur le trottoir. Titouan tient encore sa lampe de poche. Il éclaire l'arrière du camion, comme si ça pouvait aider.",
 "À travers la vitre dépolie, on voit une ombre qui se penche, et qui se redresse, et qui se penche. Longtemps.",
 "Puis l'ombre s'arrête.",
 "La lumière bleue continue de tourner. Quelqu'un, à l'intérieur, finit par l'éteindre.",
 "La docteure Haddad descend. Elle a retiré ses gants. Elle cherche des yeux qui elle doit regarder.",
 "Dr Haddad|Je suis désolée."],
 ch:[{l:"Prendre la lampe des mains de Titouan",to:"gend6",big:1,tr:{titouan:1},f:"lampeT",r:["Il ne la lâche pas tout de suite. Tu dois ouvrir ses doigts, un par un.","Titouan|Il a pas fini la mobylette.","Tu éteins. Le jour ne s'est pas encore levé, et il fait beaucoup plus noir qu'avant."]},
  {l:"Rester à côté d'Océane",to:"gend6",big:1,tr:{oceane:1},mu:1,f:"tientO6",r:["Elle ne pleure pas. Elle fixe la plaque d'immatriculation.","Océane|J'ai compté. Toute la nuit j'aurais pu compter. Je sais compter.","Elle s'est appuyée contre ton épaule. Elle est toute raide."]},
  {l:"Regarder Sylvie",to:"gend6",f:"vuS6",r:["Elle s'est assise sur le muret, dans l'eau. Elle regarde ses deux mains, posées sur ses genoux, les paumes vers le haut.","Sylvie|Il dormait. Il devait juste dormir.","Elle l'a dit si bas que tu doutes des mots. Personne d'autre n'a entendu."]}]},

/* ---------------- les gendarmes ---------------- */
gend6:{n:"Deux gendarmes et un café",h:"7 h 05",img:"c6-gend",c:11,r:1,amb:"maison",t:[
 [NON("mort6"),"Ils sont deux. Ils ont essuyé leurs chaussures, ce que personne n'avait fait cette nuit."],
 [F("mort6"),"Ils sont deux. Ils ont retiré leur képi en entrant, et ils n'ont pas su où le poser."],
 "Rocher|Adjudante Rocher. Voici le gendarme Costa. La docteure nous a appelés. Quand les comprimés ne correspondent pas à la feuille, elle est obligée.",
 "Elle a une cinquantaine d'années, des lunettes au bout d'un cordon, et elle a l'air d'avoir déjà vu beaucoup de cuisines.",
 [F("reste6"),"Didier dort dans sa chambre, d'un vrai sommeil, avec Océane sur une chaise. On l'entend ronfler. Tu n'aurais jamais cru aimer ce bruit."],
 [F("part6"),"De l'hôpital, pour l'instant, il n'y a pas de nouvelles. Le téléphone de l'entrée est posé au milieu de la table, avec son fil tendu à travers le couloir."],
 [F("mort6"),"Personne n'a fait de café. Le gendarme Costa finit par le faire, en ouvrant tous les placards."],
 [F("hopO"),"Océane est rentrée en taxi. Ils ne gardent pas les familles, le dimanche. Elle a encore un bracelet de visiteur au poignet."],
 [F("hopS"),"Sylvie est rentrée en taxi. Ils ne gardent pas les familles, le dimanche. Elle a encore un bracelet de visiteur au poignet."],
 "Rocher|Qui a le code du cadenas ?",
 "Tout le monde regarde quelqu'un d'autre."],
 max:3,to:"cahier6",fin:["Rocher|Bien. Et maintenant, le cahier.","Elle met ses lunettes. Elle ne l'ouvre pas à la première page. Elle l'ouvre à la dernière."],
 ch:[{l:"« Sylvie, Océane, moi. Et Didier. »",i:"scelle",f:"ditCode",so:1,r:["Rocher|Et vous, vous l'avez depuis quand ?","« Vendredi. »","Rocher|Et les comprimés qui n'allaient pas, ça date de quand ?","« Trois semaines. »","Costa lève la tête de son ordinateur. Il compte sur ses doigts, sous la table.","Rocher glisse le pilulier dans un sachet transparent. Elle écrit dessus, avec l'heure."]},
  {l:"« J'ai gardé celui de samedi soir. »",si:s=>s.f.gardeBlanc||s.f.leurrePil||s.f.pilPoche,f:"remisPil",so:2,m:"Tout le monde s'en souviendra.",r:["Tu poses le petit blanc sur la toile cirée. Il a pris un peu de peluche de ta poche.","Rocher|Pourquoi vous ne l'avez pas donné hier soir à quelqu'un ?","« À qui ? »","Elle ne répond pas. Elle regarde la famille, puis elle le met dans un deuxième sachet. Une lune, un numéro."]},
  {l:"« Il y a un bol de compote sous mon lit. »",si:F("echantillon"),f:"remisBol",so:3,m:"Sylvie s'en souviendra.",r:["Costa|Pardon ?","Tu vas le chercher. Avec le film bien lisse et ton écriture dessus : samedi, 19 h 45.","Sylvie s'est levée. Elle a pris l'éponge. Elle essuie un endroit de la table où il n'y a rien.","Rocher|Ça part au laboratoire. On est dimanche. Mardi, au mieux."]},
  {l:"« J'ai mangé de cette compote, moi aussi. »",si:F("goute"),f:"ditGoute6",so:2,r:["Tu racontes les trois cuillères, la joue sur ta chaussure, le mot « lampe » qui ne venait pas.",[F("noteGoute"),"Tu lui donnes la page écrite à 3 h 20. Elle lit l'heure, la signature, l'écriture qui penche.","Rocher|Ça, c'est quelqu'un qui n'a pas inventé."],[NON("noteGoute"),"Rocher|Vous l'avez écrit quelque part ?","« Non. »","Rocher|Dommage."],"Rocher|On va vous prendre un peu de sang, à vous aussi. Le plus tôt possible."]},
  {l:"« Il y a trois semaines que quelqu'un le fait dormir. »",ded:"depuis5",lib:1,f:"ditDate6",tr:{oceane:1},r:["Tu lui dis les dates. Le 5 février, l'écriture de Fabienne qui change, le sommeil qui devient lourd.","Rocher|Vous êtes là depuis vendredi, et vous me racontez février.","« Février est dans le cahier. »","Elle retourne quelques pages en arrière. Elle lit. Elle arrête de sourire poliment."]},
  {l:"« Demandez aux autres. Moi, je suis là depuis vendredi. »",f:"renvoie6",tr:{oceane:-1,titouan:-1},r:["Rocher|C'est ce que je vais faire. Mais eux, ils n'ont pas signé.","Titouan regarde sa tartine. Il y a mis du beurre des deux côtés."]},
  {l:"Ne rien ajouter, et regarder qui parle le premier",mu:1,i:"scelle",f:"muet6",r:["Quatre secondes. Six.","Sylvie|Je ne voudrais accuser personne. Mais depuis vendredi, ça va moins bien.","Rocher|Depuis vendredi.","Sylvie|Je dis juste les dates.","Rocher prend le pilulier, elle le met dans un sachet, elle écrit. Elle n'a regardé personne."]}],
 pr:{qui:"rocher",filmPli:{f:"remisFilm",so:2,r:["Tu lui montres les deux photos. Le film lisse à midi, froissé le soir. La cuillère.","Rocher|Et qui est allé dans ce frigo ?","« Tout le monde. »","Océane a rougi. Costa l'a vu, et il l'a écrit."]},presse:{f:"remisPresse",so:3,r:["Le presse-ail sort de ta chambre dans son essuie-tout. Rocher le regarde longtemps, sans le toucher.","Rocher|Vous l'avez pris dans la poubelle ?","« Hier soir. »","Rocher|Avec des gants ?","Tu fais oui. C'est la première fois qu'elle a l'air contente de toi."]},pageFab:{f:"remisPage",so:2,r:["Elle lit la page de Fabienne debout. Puis elle s'assoit pour la relire.","Rocher|« J'ai prévenu quelqu'un de la famille. » Qui ?","Personne ne tousse. Même le frigo s'est arrêté.","Rocher|Je vais appeler cette dame."]},lunesParties:{f:"remisTraits",so:1,r:["« Les bons sont revenus dans la nuit. »","Rocher|Donc ce pilulier que je viens de mettre dans un sachet, il est parfaitement en règle.","« Oui. »","Rocher|C'est pratique.","Elle n'a pas précisé pour qui."]},vernon:{f:"remisVernon",so:3,r:["Vernon, le 3 février. Tu lui dis où tu l'as vue, et dans quelle voiture.","Rocher|Vous fouillez les voitures ?","« Celle-là, oui. »","Sylvie|C'est pour moi. Je dors mal. J'ai le droit de dormir mal ?","Elle a répondu sans qu'on lui demande. Rocher écrit la réponse, puis elle écrit la question."]}}},

cahier6:{n:"C'est votre signature ?",h:"7 h 40",img:"c6-cahier",c:12,r:1,amb:"maison",mini:"audit6",t:[
 "Elle a tourné le cahier vers toi. Ta page du samedi. L'encre a bavé près de ton nom.",
 "Rocher|C'est votre signature ?",
 "« Oui. »",
 "Rocher|Alors on va lire ensemble. Je lis, et vous me dites si c'est ce qui s'est passé. Si vous voulez changer quelque chose, c'est maintenant. Après, ça devient plus long."],
 ch:[{l:"Tout ce qui est écrit est vrai",to:"apres6",auto:1,f:"auditOk",r:["Rocher referme le cahier.","Rocher|Bon. Vous écrivez ce que vous voyez. C'est rare, vous n'imaginez pas.","Elle met le cahier dans un sachet. Il est trop grand, il dépasse."]},
  {l:"Tu as corrigé la page devant elle",to:"apres6",auto:1,f:"auditCorr",r:["Costa a tapé tes corrections. Ça fait un paragraphe entier, avec « déclare revenir sur ».","Rocher|Vous l'avez dit vous-même, avant qu'on le trouve. Je le note aussi. Dans la vie, ça change beaucoup de choses. Au tribunal, un peu."]},
  {l:"Tu as confirmé quelque chose de faux",to:"apres6",auto:1,f:"auditFaux",me:1,m:"C'est écrit, signé, et redit.",r:["Rocher|Très bien.","Elle a retiré ses lunettes. Elle t'a regardé un peu plus longtemps qu'il ne fallait.","Rocher|Ne quittez pas la commune d'ici demain, s'il vous plaît."]}]},

apres6:{n:"Pendant qu'ils tapent",h:"8 h 15",img:"c6-gend",c:13,r:1,amb:"maison",t:[
 "Costa tape avec deux doigts. Rocher téléphone dans l'entrée. La maison s'est vidée d'un coup, chacun dans une pièce.",
 "Tu as le temps d'aller voir une ou deux personnes. Tu n'as plus tellement la force d'en voir trois."],
 max:2,to:"karine6",fin:["Le téléphone de l'entrée sonne. Rocher décroche, elle écoute, et elle te le tend.","Rocher|C'est pour vous. Votre agence. Elle mange quelque chose."],
 ch:[{l:"Titouan, sur la marche du haut",big:1,f:"voitT6",tr:{titouan:1},r:["@c4-titouan",[NON("mort6"),"Titouan|Si quelqu'un sait un truc et qu'il l'a dit trop tard, c'est grave comment ?"],[F("mort6"),"Titouan|Si je l'avais dit hier. Il serait… On aurait…"],[F("promesseT5"),"« J'ai promis que je dirais que tu n'y es pour rien. Je le dirai. »","Titouan|Même à elle ? Avec le pistolet ?","« Surtout à elle. »"],[NON("promesseT5"),"« Ce n'est pas toi qui as fait quelque chose. »","Titouan|J'ai pas fait. Justement."],"Il tire son bonnet sur ses yeux. Il pleure là-dessous, à l'abri, sans bruit."]},
  {l:"Océane, dans la chambre de son père",big:1,f:"voitO6",tr:{oceane:1},r:[[F("reste6"),"@c6-reste","Elle tient le poignet de Didier. Elle ne compte plus, elle le tient, c'est tout.","Océane|Tu sais ce que j'ai pensé, quand t'as appelé ? J'ai pensé : c'est à moi de le faire. Et j'ai pas bougé."],[F("part6"),"Elle est assise sur le lit vide. Elle a gardé la casquette de son père sur les genoux.",[F("didierPil"),"Océane|Y a un truc dans la doublure.","Elle te le montre. Le petit blanc, avec sa lune. « Si on le veut, faudra me décoiffer. »"]],[F("mort6"),"Elle est assise sur le lit vide. Elle a mis la casquette de son père. Elle est trop grande.",[F("didierPil"),"Océane|Y a un truc dans la doublure.","Elle te le montre. Le petit blanc, avec sa lune. Il l'avait gardé pour le prouver à quelqu'un."]],[s=>s.f.accuseO&&!s.f.excuseO,"Océane|Ils vont croire que c'est moi. Toi, tu l'as bien cru."],[s=>!(s.f.accuseO&&!s.f.excuseO),"Océane|Ils m'ont demandé ce que je faisais comme études. J'ai dit infirmière. J'ai vu leur tête."]]},
  {l:"Sylvie, devant l'évier",big:1,f:"voitS6",tr:{sylvie:1},r:["@c6-evier","Elle lave une tasse. Elle la rince, elle la regarde à la lumière, elle la relave.",[NON("mort6"),"Sylvie|Vous croyez qu'ils vont décaler ? Demain ? Le docteur ?"],[F("mort6"),"Sylvie|Il faut que j'appelle. Pour demain. Il faut dire que ce n'est plus la peine. Dix heures, ce n'est plus la peine."],"« Votre lit n'était pas défait. »","La tasse tourne entre ses doigts.","Sylvie|On ne dort pas, quand on a quelqu'un de malade à côté. Vous verrez.",[F("mort6"),"Elle pose la tasse. Elle n'a rien d'autre à laver. Elle reste là, avec les mains dans l'eau."]]},
  {l:"« Vous n'avez pas dormi, Sylvie. Pas une minute. »",ded:"pasDormi",f:"ditPasDormi",so:2,m:"Sylvie s'en souviendra.",r:["@c6-evier","Elle ne se retourne pas. Tu lui parles du canapé au carré, de la cuisine à une heure, de l'appel dans le jardin.","Sylvie|Et alors ? C'est interdit, de veiller ?","« Non. Mais il faut dire à l'adjudante que vous veilliez. »","Elle ferme le robinet. On entend les deux doigts de Costa, dans la pièce d'à côté.","Sylvie|Vous êtes là depuis vendredi. Moi, je suis là depuis juin. Vous ne savez pas ce que c'est, juin."]},
  {l:"Bilal, derrière la grille",si:s=>s.ind.includes("video")||s.f.videoSue,big:1,f:"voitB6",tr:{bilal:1},r:["@portail","Il est en pyjama sous sa doudoune. Il tient son vélo, pour avoir l'air de passer.",[NON("mort6"),"Bilal|Il est vivant ? Dites juste oui ou non.","« Oui. »","Il souffle. Ça fait un nuage énorme."],[F("mort6"),"Il a vu la lumière bleue s'éteindre, depuis sa fenêtre. Il ne demande rien.","Bilal|Il m'avait dit qu'on finissait dimanche."],"Bilal|La vidéo. Elle s'efface toute seule samedi. J'ai regardé. Je l'ai pas effacée. Je vous dis juste.","Il regarde la voiture des gendarmes, et il part à pied, en poussant son vélo."]},
  {l:"Sortir respirer cinq minutes",mu:1,f:"respire6",r:["@c3-auvent","Tu t'assois sur la chaise en plastique. Elle est mouillée, tu commences à la connaître.","Il va faire beau, on dirait. C'est presque vexant."]}]},

/* ---------------- Karine, et la fin ---------------- */
karine6:{n:"La fille de Madame Jouve",h:"8 h 50",img:"entreeJ",c:14,r:1,amb:"maison",i:"jouve6",t:[
 "Karine|C'est moi. J'ai deux appels de gendarmes et un dimanche fichu. Tu vas bien ? Réponds pas, je sais.",
 [F("mort6"),"Elle ne mange rien. Il n'y a aucun bruit derrière elle.","Karine|Je suis désolée. Vraiment. Je ne sais pas dire ces choses-là."],
 "Karine|Y a autre chose. La fille de Madame Jouve m'a appelée hier soir. Elle vide l'appartement de sa mère, elle est tombée sur ton cahier de novembre.",
 "Karine|Dix-neuf heures, traitement donné. Et le comprimé, elle l'a retrouvé derrière la table de nuit. Avec la date sur la plaquette.",
 [F("passeDit"),"Karine|Toi, tu me l'avais dit. Vendredi. Alors j'ai pu lui répondre : je sais, c'est dans le dossier, et voilà ce qu'on a fait. Tu n'imagines pas la différence."],
 [NON("passeDit"),"Karine|Et moi, j'ai coché « non ». Vendredi, à neuf heures du soir. Avec toi au bout du fil."],
 [F("karineCalme"),"Karine|Et hier, tu m'as dit que tu exagérais. Je l'ai noté aussi. Je note tout, moi, maintenant."]],
 ch:[{l:"« Merci. Je peux finir ici ? »",si:F("passeDit"),to:"fin6",big:1,i:"jouve6",f:"karineReste",tr:{karine:1},m:"Karine s'en souviendra.",r:["Karine|Tu finis. Et tu écris tout. Et si l'adjudante te demande quel genre de personne tu es, tu lui donnes mon numéro.",[F("remplaceDim"),"Karine|Pour ce soir, dix-huit heures, j'annule Josiane. Elle va râler, elle avait fait un gâteau."],"Elle raccroche. Elle rappelle tout de suite.","Karine|Et mange un truc."]},
  {l:"« Je t'ai laissée te tromper. C'est ma faute. »",si:NON("passeDit"),to:"fin6",big:1,i:"jouve6",f:["karineLache","avoueK6"],tr:{karine:1},m:"Karine s'en souviendra.",r:["Tu lui racontes. Les mains prises, le verre d'eau, la signature d'avance. Ça prend moins d'une minute. Ça aurait pris moins d'une minute vendredi aussi.","Karine|Merci. J'aurais préféré vendredi.","Karine|Je ne peux plus te couvrir. Josiane prend le relais ce soir, à dix-huit heures. Mais si on me demande, je dirai que tu me l'as dit. Tard, mais dit."]},
  {l:"« Elle doit confondre avec quelqu'un d'autre. »",si:NON("passeDit"),to:"fin6",big:1,i:"jouve6",me:1,f:["karineLache","mentK6"],tr:{karine:-2},m:"Karine s'en souviendra. L'adjudante aussi.",r:["Karine|Y a ton écriture. Je connais ton écriture, tu fais les sept comme des haches.","Un long silence.","Karine|Bon. L'adjudante m'a demandé si je pouvais répondre de toi. J'ai dit que je la rappellerais. Je vais la rappeler.","Karine|Josiane sera là à dix-huit heures. Laisse les clés sur la table."]}]},

fin6:{n:"La personne arrivée vendredi",h:"9 h 38",img:"c6-fin",c:15,r:1,amb:"maison",fin:1,t:[
 "Tout le monde est revenu dans la cuisine. Personne ne l'a demandé, c'est la pièce qui fait ça.",
 "Rocher|Voilà où on en est. On est dimanche. Le laboratoire est fermé, le juge est à la messe ou à la pêche. Je ne peux emmener personne sur une impression.",
 [s=>s.f.remisPil||s.f.remisBol||s.f.remisPresse,"Rocher|J'ai de quoi faire analyser. J'aurai des réponses. Pas aujourd'hui."],
 [s=>!(s.f.remisPil||s.f.remisBol||s.f.remisPresse),"Rocher|Pour l'instant, je n'ai qu'un pilulier parfaitement en règle. Et des gens qui me disent qu'il ne l'était pas."],
 [F("mort6"),"Rocher|Pour monsieur Lacaze, un médecin va faire des examens. On saura. Je repasse demain à dix heures."],
 [NON("mort6"),"Rocher|Le docteur passe demain à dix heures, si j'ai compris. Je passerai aussi."],
 [F("part6"),"Le téléphone sonne. Tout le monde sursaute. C'est l'hôpital : il a ouvert les yeux, il a demandé qui avait déplacé ses pantoufles. S'il continue comme ça, il sera là ce soir."],
 "Rocher|D'ici là, réfléchissez. Chacun. Une nuit, ça se raconte de plusieurs façons, et moi, j'ai tout mon temps.",
 [F("auditFaux"),"Elle a dit « chacun ». Elle regardait ta signature."],
 "Elle se lève. À la porte, elle s'arrête, elle relit son carnet.",
 "Rocher|Une dernière chose. Le seul nom qu'il y a en bas de la page d'hier, c'est celui de la personne qui est arrivée vendredi.",
 "Personne ne dit le contraire. Ils te regardent tous. Même Titouan, un tout petit peu."],ch:[]}
};
STORY6.arrivee6.versSi=SUITE6;
STORY6.karine6.ent=s=>{if(s.f.passeDit)delete s.f.karineLache};
// l'heure de l'appel dépend du temps perdu
Object.defineProperty(STORY6.ligne6,"h",{enumerable:true,get(){try{const s=JEU.S.s;return s.f.perdAttend?(s.f.perdLourd?"5 h 14":"5 h 09"):s.f.perdSecoue?"4 h 59":"4 h 57"}catch{return "4 h 57"}}});
Object.defineProperty(STORY6.appel6,"h",{enumerable:true,get(){try{const s=JEU.S.s;return s.f.perdAttend?(s.f.perdLourd?"5 h 16":"5 h 11"):s.f.perdJardin?"5 h 04":"4 h 59"}catch{return "4 h 59"}}});
{const D={jardin6:"5 h 03",dit6:"5 h 04",attente6:"5 h 07",arrivee6:"5 h 16"},M={jardin6:3,dit6:4,attente6:7,arrivee6:15};
for(const k in D)Object.defineProperty(STORY6[k],"h",{enumerable:true,get(){try{const s=JEU.S.s,a=4*60+57+(s.f.perdSecoue?2:0)+(s.f.perdAttend?10:0)+(s.f.perdLourd?4:0)+(s.f.perdJardin&&k!="jardin6"?5:0)+(s.f.perdTait&&k=="arrivee6"?9:0)+M[k];return Math.floor(a/60)+" h "+String(a%60).padStart(2,"0")}catch{return D[k]}}})}

Object.assign(self.DEDUC,{
 depuis5:{de:[["leger"],["avant","debut","sommeil","vernon","heure"]],n:"Le sommeil lourd a une date",t:"Didier se levait pour un chat. Depuis le 5 février, rien ne le réveille. On ne change pas de sommeil à soixante et un ans, du jour au lendemain.",ou:"À dire à l'adjudante, avec les dates."},
 pasDormi:{de:[["litFait"],["appelS","debout","lunesParties"]],n:"Elle a passé la nuit debout",t:"Un canapé au carré à cinq heures du matin. Sylvie n'a pas dormi une minute, et elle n'en a parlé à personne.",ou:"À lui dire, devant l'évier."}
});
{const A={secoue6:"Essaie de le réveiller.",couloir6:"Demande à Sylvie.",attend6:"Laisse-toi convaincre.",jardin6:"Sors téléphoner.",reste6:"Appelle vite, et dis ce que tu sais.",part6:"Il a avalé quelque chose, ou tu n'as pas tout dit.",mort6:"Une double dose, et trop de temps perdu."};for(const k in A)STORY6[k].aide=A[k]}
