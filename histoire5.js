// Chapitre 5 : « Le comprimé blanc ». Samedi, 19 h, jusqu'à dimanche, 5 h. Même format que histoire4.js.
const INDICES5={
 plaquette:["Un trait, pas une lune","La vraie plaquette de Salvitine est restée dans le placard. Dessus, chaque comprimé a un trait. Celui de la case du soir a une lune."],
 dormir:["Quelque chose pour dormir","Le petit blanc à la lune n'est pas dans le traitement de Didier. Madame Aubry est formelle : c'est un comprimé qui fait dormir."],
 ail:["Le bruit du presse-ail","Titouan a entendu quelqu'un se servir du presse-ail vers dix-sept heures. Il n'y avait pas d'ail dans le repas du soir."],
 regards:["Qui regardait quoi","Quand Didier a pris son plateau, Sylvie regardait l'horloge, Océane regardait la compote et Titouan regardait ses chaussures. Personne ne regardait Didier."],
 odeur:["Océane a soulevé le film","Océane a ouvert le bol du soir pour sentir la compote. Elle dit que la petite cuillère était déjà là, avec sa trace blanche."],
 presse:["Le presse-ail mal rincé","Le presse-ail était au fond de la poubelle, entouré d'essuie-tout. Il reste une poudre blanche dans les trous. Ça ne sent pas l'ail."],
 vif:["Il ne dort pas","Sans le petit blanc et sans la compote, Didier est resté bien réveillé toute la soirée. Ça ne lui était pas arrivé depuis le 5 février."],
 sommeil:["Endormi au milieu d'une phrase","Didier s'est endormi en parlant, et il respire très lentement. Le bruit, la lumière, ta voix : rien ne le réveille vraiment."],
 lunesParties:["Les lunes ont disparu","Le petit blanc de samedi soir avait une lune. Cette nuit, ceux de dimanche, de lundi et de mardi ont un trait. Quelqu'un a mis les vrais à leur place."],
 debout:["Deux personnes debout","À une heure du matin, Océane et Sylvie étaient levées toutes les deux. Elles ont dit exactement la même phrase : « J'avais soif. »"]
};
// ce que Didier a vraiment avalé ce soir (relu au chapitre 6) : 0, un demi, un, un et demi ou deux
const DOSE=s=>(s.f.donneTout?1:0)+(s.f.compoteTout?1:s.f.compoteDemi?.5:0);
const PREUVE5=s=>!!(s.f.gardeBlanc||s.f.leurrePil||s.f.pilGardee||s.f.photoLune||s.f.didierPil||s.f.pilPoche);
const APRES5=(s,ici)=>{const n=["veille5","dort5","oceane5","sylvie5","poubelle5"].filter(k=>k==ici||s.hist.some(h=>h[0]==k)).length;return s.f.goute?"dors5":n<3?"hub5b":"nuit5"};
// la première visite de la soirée, ou la deuxième ?
const DEJA5=(s,k)=>["veille5","dort5","oceane5","sylvie5","poubelle5"].some(x=>x!=k&&s.hist.some(h=>h[0]==x));
const STORY5={
/* ---------------- le plateau ---------------- */
plateau5:{n:"Quatre dans la soucoupe",h:"18 h 56",img:"c5-plateau",c:0,r:1,amb:"maison",jeu:"plaquette",t:[
 "Un, neuf, six, cinq. Le cadenas s'ouvre. Le pilulier, la case du samedi soir, la soucoupe.",
 "Un rose, une gélule, un gros blanc, un petit blanc. Quatre. Vendredi aussi, il y en avait quatre.",
 "Sylvie a posé la compote de Didier près du radiateur, pour qu'elle ne soit pas glacée. Elle est partie lui monter le son de la télé.",
 [F("oceaneSait"),"« Montre. »","Océane est derrière toi. Tu ne l'as pas entendue arriver. Elle avait dit qu'elle voulait les voir avant toi, et elle tient parole.","Océane|Les boîtes sont là. Compare avec les boîtes. C'est la première chose qu'on nous apprend. Après, on nous apprend à le faire même quand on est pressé."],
 [NON("oceaneSait"),"Au fond du placard, derrière les pansements, il y a les boîtes. Celles d'où viennent les comprimés, avant que l'infirmière les range par jour.","Personne ne t'a jamais dit de comparer avec les boîtes. Personne ne t'a dit de ne pas le faire non plus."],
 "Tu sors les quatre plaquettes. Tu as peut-être trois minutes."],
 ch:[{l:"Sortir les poubelles, avec ton téléphone",to:"jardin5",big:1,f:"sortAppel",r:["Tu glisses le petit blanc dans ta poche, et tu attrapes le sac. Il est à moitié vide. Tu le secoues un peu, pour qu'il ait l'air plein.","Sylvie|Laissez donc, Titouan le fera !","« J'ai besoin d'air. »","Ça, au moins, c'est vrai."]},
  {l:"Décrocher le téléphone de l'entrée",si:F("fixeRebranche"),to:"fixe5",big:1,f:"fixeAppel",r:["Tu l'as rebranché ce matin, et personne ne le sait. Il est à six mètres de la cuisine. Il faudra parler très bas.","Tu prends le petit blanc avec toi. Il ne pèse rien. Tu le sens quand même."]},
  {l:"N'appeler personne. Tu as peut-être mal vu",to:"retour5",f:"sansAppel",r:["Une lune, un trait. C'est peut-être un nouveau modèle. C'est peut-être la lumière.","Tu ranges les plaquettes. Tu as gardé le petit blanc dans la main, sans y penser. Tu as vu ce que tu as vu, et tu vas devoir décider avec ça.","Sylvie revient plus vite que prévu."]}]},

jardin5:{n:"Deux barres",h:"19 h 04",img:"jardin",c:1,r:1,amb:"vent",mini:"aubry",t:[
 "Le fond du jardin, encore. Il ne pleut plus, mais tout goutte.",
 "À la fenêtre de la cuisine, il y a une silhouette. Elle ne bouge pas. Tu ranges un bac qui n'en a pas besoin, pour elle.",
 [F("nuitPharma"),"Le numéro est sur le sachet que madame Aubry t'a donné. Ça sonne une fois.","Mme Aubry|Pharmacie de la place. Je baissais le rideau. C'est vous, n'est-ce pas ?"],
 [NON("nuitPharma"),"Le numéro est imprimé sur le sachet de la pharmacie, dans ta poche. Tu l'as pris dans le placard. Ça sonne quatre fois.","Mme Aubry|Pharmacie de la place, je suis de garde. Dites-moi.","« Je m'occupe de Didier Lacaze, jusqu'à lundi. J'ai un comprimé dans la main, et je ne sais pas ce que c'est. »"]],
 ch:[{l:"Raccrocher",to:"texto5",auto:1,i:"dormir",f:"saitDormir",r:["Mme Aubry|Je laisse le téléphone à côté du lit. Et monsieur ou madame, je ne sais pas comment vous appeler…","« {p}. »","Mme Aubry|{p}. Un comprimé peut tomber dans la mauvaise case. Un. Pas trois semaines de suite. Bonne nuit, si vous pouvez."]}]},

fixe5:{n:"Six mètres",h:"19 h 02",img:"c5-fixe",c:1,r:0,amb:"maison",mini:"aubry",t:[
 "La tonalité te paraît énorme. Tu poses la main autour du combiné, comme si ça pouvait la cacher.",
 "Au bout du couloir, la porte de la cuisine est entrouverte. Une ombre passe, avec un chignon.",
 "Le numéro est sur le sachet de la pharmacie. Le cadran met un temps fou à revenir, surtout sur les neuf.",
 "Mme Aubry|Pharmacie de la place. Parlez plus fort, je ne vous entends pas.",
 "« Je ne peux pas. »",
 "Un silence. Puis elle parle bas, elle aussi.",
 "Mme Aubry|D'accord. Alors vous posez les questions, et je réponds. Vite."],
 ch:[{l:"Reposer le combiné sans bruit",to:"titouan5",auto:1,i:"dormir",f:"saitDormir",r:["Mme Aubry|Je laisse le téléphone à côté du lit. Appelez.","Tu reposes le combiné comme un œuf.","Quand tu te retournes, il y a deux baskets blanches sur la troisième marche de l'escalier, et des genoux au-dessus."]}]},

texto5:{n:"Pendant que ça capte",h:"19 h 12",img:"jardin",c:2,r:1,amb:"vent",mini:"sms",t:[
 "Tu as encore deux barres et une minute. Le téléphone en profite pour tout livrer d'un coup."],
 sms:[
  {de:"Karine",si:F("remplaceDim"),m:["Demain 18h c'est Josiane qui te remplace. Elle est bien, elle parle beaucoup","Laisse-lui un mot clair sur les médicaments stp"],rep:[
   {tag:"Répondre",l:"Il y a un comprimé qui n'est pas à lui. La pharmacie confirme.",f:"karineSoir",tr:{karine:1},s:["Quoi","Tu l'écris dans le cahier, tu le gardes, et tu ne le donnes pas","Je mange, mais je lis"]},
   {tag:"Répondre",l:"D'accord. Je lui ferai un mot.",f:"motJosiane",s:["Merci. Tu vois que ça se passe bien"]},
   {tag:"Ignorer",f:"tuKarine5"}]},
  {de:"Karine",si:NON("remplaceDim"),m:["Tout va bien chez les Lacaze ? Réponds même si c'est non"],rep:[
   {tag:"Répondre",l:"Il y a un comprimé qui n'est pas à lui. La pharmacie confirme.",f:"karineSoir",tr:{karine:1},s:["Quoi","Tu l'écris dans le cahier, tu le gardes, et tu ne le donnes pas","Je mange, mais je lis"]},
   {tag:"Mentir",l:"Tout va bien. Ils regardent la télé.",me:1,f:"mentKarine5",s:["Parfait","Je coupe le téléphone alors, à demain"]},
   {tag:"Ignorer",f:"tuKarine5"}]},
  {de:"Bilal",m:["cest bilal jai eu ton numero par titouan","didier il va bien ? sa lumiere elle est deja allumée dans sa chambre d'habitude cest pas avant 20h",s=>s.ind.includes("video")||s.f.videoSue?"et pour la video de jeudi jy pense. jy pense beaucoup":"bon sinon la mobylette elle est au sec"],rep:[
   {tag:"Répondre",l:"Qui est dans sa chambre ? Il est au salon, là.",f:"bilalFenetre",tr:{bilal:1},s:["je vois pas","quelqu'un qui fait son lit je crois","ou qui cherche un truc sous l'oreiller"]},
   {tag:"Répondre",l:"Il va bien. Garde la vidéo, surtout.",si:s=>s.ind.includes("video")||s.f.videoSue,f:"bilalGarde",tr:{bilal:1},s:["ok","elle est dans trois endroits"]},
   {tag:"Ignorer",f:"tuBilal5"}]}],
 ch:[{l:"Ranger le téléphone",to:"titouan5",auto:1,r:["Tu te retournes pour rentrer. Il y a quelqu'un près de la cabane."]}]},

titouan5:{n:"Il ne part pas",h:"19 h 15",img:"c5-titouan",variante:s=>s.f.fixeAppel?"c4-titouan":"c5-titouan",c:3,r:1,amb:"vent",jeu:"patience",t:[
 [NON("fixeAppel"),"C'est Titouan. Il a les baskets trempées, donc il est là depuis un moment.","Il a tout entendu. Il ne fait même pas semblant du contraire."],
 [F("fixeAppel"),"Titouan tient son téléphone, l'écran allumé, pour faire croire qu'il regardait ses photos. Il est assis assez près pour avoir tout entendu.","Il ne fait même pas semblant du contraire."],
 [F("promisTitouan"),"Tu lui avais promis de ne pas dire que ça venait de lui. Il te regarde comme quelqu'un qui vérifie le contrat."],
 [F("soupconneO"),"Tout à l'heure, tu as accusé Océane devant lui. Il ne l'a pas oublié."],
 "Il ouvre la bouche. Il la referme. Il ne dit rien, mais il ne part pas."],
 ch:[{l:"« Qu'est-ce que tu as vu, Titouan ? »",to:"retour5",big:1,f:"presseT",m:"Titouan s'en souviendra.",r:[
   [s=>s.f.patienceOk||(s.tr.titouan||0)>=2,"Titouan|Vu, rien. J'ai entendu.","Il parle à ses chaussures.","Titouan|Vers cinq heures, dans la cuisine. Le presse-ail. Il grince, on le reconnaît. Crouic, crouic.","« Et alors ? »","Titouan|Y a pas d'ail, ce soir. C'est de la soupe à la tomate en brique.","Il a compris ce qu'il venait de dire. Il recule d'un pas.","Titouan|Je sais pas qui c'était. J'ai pas regardé. J'ai fait exprès de pas regarder."],
   [s=>!(s.f.patienceOk||(s.tr.titouan||0)>=2),"Titouan|Rien.","Il l'a dit trop vite, comme on rend une balle.","Titouan|J'ai rien vu du tout. Faut que je mette la table.","Il s'en va. Au bout de trois pas, il se retourne.","Titouan|Et il aime pas la compote, le samedi. Vous pouvez lui dire qu'il aime pas ça ?"]],i:s=>s.f.patienceOk||(s.tr.titouan||0)>=2?"ail":null},
  {l:"« Tu n'as pas à me dire. Rentre au chaud. »",to:"retour5",big:1,f:"laisseT",tr:{titouan:1},m:"Titouan s'en souviendra.",r:["Il hoche la tête. Il a l'air soulagé, et déçu, dans cet ordre.","Vous rentrez ensemble. Il marche dans tes traces, pour ne pas se remouiller les pieds.","Titouan|Si je vous dis juste un mot, ça compte comme si j'avais rien dit ?","« Ça dépend du mot. »","Titouan|Compote.","Il accélère, et il passe devant toi."]},
  {l:"« Quoi qu'il arrive, je dirai que tu n'y es pour rien. »",to:"retour5",big:1,f:"promesseT5",tr:{titouan:1},m:"Titouan s'en souviendra. Longtemps.",i:"ail",r:["Il lève la tête d'un coup.","Titouan|Même si c'est grave ?","« Surtout si c'est grave. »","Il réfléchit à la valeur d'une phrase comme ça. Il décide qu'elle vaut quelque chose.","Titouan|Quelqu'un s'est servi du presse-ail, vers cinq heures. Il grince. Et y a pas d'ail, ce soir. C'est de la tomate en brique.","Titouan|C'est tout. Je sais rien d'autre. Et je veux pas savoir."]}]},

/* ---------------- la décision ---------------- */
retour5:{n:"Il en manque un",h:"19 h 26",img:"c5-bol",c:4,r:1,amb:"maison",t:[
 "Le plateau est prêt : le verre au lapin, et la soucoupe avec trois comprimés. Sylvie les a comptés. Elle compte avec le menton.",
 "Le quatrième est toujours dans ta main.",
 "Sylvie|Il en manque un, dites.",
 [s=>s.soup>=5,"Elle sourit, mais elle s'est mise entre la porte et toi."],
 [s=>s.soup<5,"Elle ne dit pas ça comme un reproche. Elle dit ça comme quelqu'un qui remarque une fourchette de travers."],
 "Elle a le bol de compote dans une main, la petite cuillère dans l'autre.",
 "« Il a roulé. » Tu le montres au creux de ta main.","Sylvie|Ah. Bon. Il n'aime pas attendre, vous savez.",
 [F("saitDormir"),"Quelque chose pour dormir. Tu sais ce que c'est. Tu ne sais pas encore si elle le sait."],
 "Du salon, Didier demande si on a perdu la cuisine."],
 ch:[{l:"Reposer le petit blanc avec les autres, et porter le plateau",to:"avale5",big:1,f:"donneTout",tr:{sylvie:1},m:"Le plateau est complet.",r:["Il retombe dans la soucoupe avec un bruit minuscule.",[F("saitDormir"),"Tu te dis qu'une personne sur le canapé, une dans la chambre du fond et toi, ça fait trois pour surveiller. Tu te dis que tu parleras demain.","Tu te dis beaucoup de choses en huit mètres."],[NON("saitDormir"),"C'est la prescription. C'est ton travail. Tu te répètes ces deux phrases jusqu'au salon."],"Sylvie|Vous êtes un ange."]},
  {l:"Garder le petit blanc, et porter les trois autres",to:"avale5",big:1,f:"gardeBlanc",so:2,m:"Sylvie s'en souviendra.",r:["Tu refermes la main. Le comprimé retourne dans ta poche.","« Celui-là est tombé par terre. Je ne le donne pas. »","Sylvie|Par terre ? Je l'ai lavé ce matin, le par terre.","« C'est la règle. »","Elle regarde ta poche. Puis elle te regarde, toi. Elle remet la petite cuillère bien droite dans le bol.","Sylvie|La règle. Bien sûr. Il aura sa compote, au moins."]},
  {l:"L'échanger contre un vrai, pris dans la plaquette",to:"avale5",big:1,mini:"tour",f:"leurrePil",m:"Le petit blanc à la lune est dans ta poche.",r:[[NON("passeVu"),"Trois gestes. Un comprimé avec un trait a pris la place d'un comprimé avec une lune. De loin, ce sont les mêmes. De près, il faudrait une loupe, ou une raison.","Sylvie|Allez, on y va, ça va refroidir.","« Ça se mange froid, une compote. »","Sylvie|Oui. Je dis ça par habitude."],[F("passeVu"),"L'échange est fait. Mais au troisième geste, Sylvie avait la tête tournée vers toi.","Elle n'a peut-être rien vu. Elle n'a rien dit. Elle a regardé la soucoupe un peu plus longtemps que toutes les autres fois."]]},
  {l:"Le dire. Devant tout le monde",to:"haut5",big:1,f:"ditHaut",so:3,tr:{didier:1},m:"Tout le monde s'en souviendra.",r:["Tu poses la soucoupe et le verre devant Didier. Trois comprimés. Le petit blanc, tu l'as gardé dans ta main fermée.","Sylvie|Vous en oubliez un.","« Non. »"]}]},

haut5:{n:"Dans la paume de ta main",h:"19 h 29",img:"c5-haut",c:5,r:0,amb:"tele",t:[
 "Tu ouvres la main sous la lampe. Quelqu'un coupe le son. C'est Océane.",
 "« Ce comprimé était dans la case de ce soir. Il n'est pas dans l'ordonnance. »",
 [F("saitDormir"),"« J'ai appelé la pharmacie. C'est pour dormir. »"],
 "Il y a un silence avec l'horloge dedans.",
 "Sylvie|C'est un générique. Ils changent la forme tous les mois, vous n'avez pas idée. On ne va pas affoler tout le monde pour un générique.",
 "Didier ne regarde pas sa sœur. Il regarde le comprimé. Il a la tête d'un homme à qui on rend un outil perdu depuis longtemps.",
 "Didier|Trois semaines que je le dis.",
 "Didier|Trois semaines. Au facteur, je l'ai dit."],
 ch:[{l:"« Il est à vous, Didier. C'est vous qui décidez. »",to:"compote5",big:1,f:"didierPil",tr:{didier:1},m:"Didier s'en souviendra.",r:["Il le prend entre deux doigts de la main gauche. Il le tourne vers la lampe.","Didier|Une lune. Et on me dit que c'est moi qui suis dedans.","Il enlève sa casquette, il pose le comprimé dans la doublure, et il remet sa casquette.","Didier|Voilà. Si on le veut, faudra me décoiffer."]},
  {l:"« Océane, tu en penses quoi ? »",to:"compote5",f:["demandeO5","pilPoche"],r:[[CH("oceane",1),"Elle s'approche. Elle ne prend pas le comprimé. Elle se penche, les mains dans le dos, comme à l'école.","Océane|Ça vient pas de sa boîte. Sa boîte, elle a un trait.","Elle l'a dit à voix haute. Elle a l'air la première surprise.","Sylvie|Ma puce, tu n'as même pas fini ta…","Elle s'arrête. Didier tourne la tête.","Didier|Fini sa quoi ?"],[MOINS("oceane",1),"Océane|Pourquoi tu me demandes ça à moi ?","Elle a reculé. Elle regarde sa tante, puis la porte.","Océane|Je suis pas infirmière."],"Le comprimé est toujours dans ta main. Tu le remets dans ta poche, et personne ne te le réclame."],i:s=>(s.tr.oceane||0)>=1?"plaquette":null},
  {l:"Le tendre à Sylvie. « Regardez vous-même. »",to:"compote5",f:"pilPerdue",tr:{sylvie:1},m:"Sylvie s'en souviendra.",r:["Elle le prend. Elle met ses lunettes, elle l'approche, elle l'éloigne.","Sylvie|Vous avez raison, il est bizarre. Je vais le jeter, on ne sait jamais.","L'eau coule dans la cuisine avant que quelqu'un ait eu le temps de dire non.","Didier|Eh ben voilà. Il est parti voir la mer.",[s=>!(s.f.pilGardee||s.f.photoLune),"C'était ta seule preuve. Tu viens de la lui mettre dans la main."],[s=>s.f.pilGardee||s.f.photoLune,"Il te reste celui de ce matin, ou sa photo. Mais elle ne le sait pas, et tu gardes ça pour toi."]]}]},

avale5:{n:"Personne ne le regarde",h:"19 h 31",img:"c5-avale",c:5,r:1,amb:"tele",jeu:"regards",t:[
 "Tu poses la soucoupe. Didier coupe le son de la télé lui-même. Il compte avec les yeux.",
 [s=>!s.f.gardeBlanc,"Didier|Quatre."],
 [F("gardeBlanc"),"Didier|Trois.","Il te regarde. Il ne dit pas « il en manque un ». Il attend de voir si toi, tu le dis.","« Trois, ce soir. »","Didier|Ah ben voilà. On progresse."],
 "Toute la famille est là. C'est drôle, d'habitude ils ont toujours quelque chose à faire à cette heure-ci.",
 "Il prend le verre au lapin. Une gorgée. Tu as une dizaine de secondes, et tu peux choisir qui tu regardes, toi."],
 ch:[{l:"« Ça va, Didier ? »",to:"compote5",tr:{didier:1},r:["Didier|Je viens d'avaler de la craie avec de l'eau. C'est la fête.",[F("donneTout"),"Il ouvre la bouche et il lève la langue, pour te montrer. Personne ne lui a demandé.","Le petit blanc est passé avec les autres."],[F("leurrePil"),"Il ouvre la bouche et il lève la langue, pour te montrer. Il est le seul dans la pièce à avoir pris exactement ce qu'il devait prendre."],[F("gardeBlanc"),"Il se penche vers toi.","Didier|Il est où, le petit ?","Tu touches ta poche, du bout du doigt. Il hoche la tête, et il s'intéresse beaucoup à la télé."]]},
  {l:"« Vous attendez quelque chose, Sylvie ? »",to:"compote5",so:1,tr:{sylvie:-1},f:"piqueS",r:["Elle quitte l'horloge des yeux.","Sylvie|Moi ? Le journal. Et vous ?","Elle le dit en souriant, mais le bol a tinté contre sa bague."]},
  {l:"Ne rien dire, et garder ce que tu as vu",to:"compote5",mu:1,f:"muet5",r:["Tu ramasses la soucoupe vide. Titouan ramasse le verre. Vos mains se touchent presque.","Il a les doigts gelés."]}]},

/* ---------------- la compote ---------------- */
compote5:{n:"La petite cuillère",h:"19 h 40",img:"c5-compote",c:6,r:1,amb:"tele",t:[
 [F("ditHaut"),"Didier a pris les trois autres d'une seule traite, sans quitter sa sœur des yeux.","Elle a attendu que tout le monde se rassoie. Elle a gardé le bol dans les mains pendant tout ce temps."],
 "Sylvie pose le bol sur les genoux de son frère. L'étiquette est tournée vers lui, comme pour un anniversaire.",
 "Sylvie|Allez. Tu l'as réclamée toute la journée.",
 "Didier plante la cuillère. Il la lève de la main gauche. Et là, il s'arrête, et il te regarde par-dessus.",
 [s=>s.ind.includes("filmPli"),"Le film froissé. La cuillère toute seule dans le frigo, avec sa trace blanche. Tu n'as rien de plus que ça."],
 [F("laisseT"),"« Compote. » Titouan ne t'a dit qu'un mot, et c'était celui-là."],
 [F("saitEcrase"),"Madame Aubry a dit que ça s'écrasait, et que ça ne se voyait pas."],
 "Il ne te demande pas la permission. Il te demande ton avis. C'est la première fois que quelqu'un te le demande, dans cette maison."],
 ch:[{l:"Lui faire un sourire. C'est de la compote",to:"souper5",big:1,f:"compoteTout",tr:{sylvie:1},r:["Il mange. Il racle le fond, il lèche la cuillère, il fait durer.","Didier|Elle est bonne. Un peu amère, sur la fin. T'as changé les pommes ?","Sylvie|C'est la cannelle.","Elle reprend le bol vide, et elle va le laver tout de suite."]},
  {l:"« Gardez-en la moitié pour demain. »",to:"souper5",f:"compoteDemi",r:["Didier|Tu me rationnes, toi aussi ?","Il en mange la moitié, il trace une ligne avec la cuillère, et il s'arrête pile dessus. Un travail de géomètre.","Sylvie|Il ne finit jamais, en ce moment.","Elle emporte le bol. Tu entends l'eau couler avant même qu'elle ait allumé la cuisine. Il n'en restera pas pour demain."]},
  {l:"Le pouce vers le bas, contre ta jambe",si:CH("didier",1),to:"yucca5",big:1,f:"signeD",tr:{didier:1},m:"Didier s'en souviendra.",r:["Un tout petit geste. Il l'a vu. Il a passé quarante ans à lire des signes par-dessus le bruit des moteurs.","Didier|Hum. Elle est chaude.","Sylvie|Elle sort du frigo.","Didier|Alors elle est froide. Je souffle quand même."]},
  {l:"Faire tomber le bol",to:"renverse5",big:1,f:"compoteRenversee",so:1,sfx:"assiette",r:["Tu te lèves pour ramasser le programme télé. Ton coude fait le reste.","Le bol tourne sur lui-même, très lentement, tu as le temps de voir l'étiquette passer deux fois."]},
  {l:"« Je peux goûter ? »",to:"goute5",f:["goute","compoteDemi"],m:"Tu as pris trois cuillères.",r:["Didier|Vas-y. Mais c'est mon nom dessus."]},
  {l:"« Attendez, elle est à la cannelle ? Je vous en ouvre une autre. »",ded:"deuxEndroits",to:"souper5",big:1,f:["echantillon","compoteSaine"],so:2,m:"Tu as gardé le bol.",r:["« Fabienne a noté qu'il ne supportait pas la cannelle. »","Fabienne n'a jamais noté ça. Tu as déjà le bol dans les mains.","Sylvie|Il en mange depuis…","« Dans le placard, il y a des pots tout faits. Pomme nature. Pour les enfants. »","Didier|J'adore quand c'est pour les enfants.","Il mange un pot entier avec un ours dessus. Le bol, lui, est dans ta chambre, sous ton lit, avec un film bien lisse par-dessus.","Sylvie n'a pas insisté. Elle a dit « comme vous voulez ». Puis elle a rangé la petite cuillère dans sa poche, comme on range un briquet."]}],
 pr:{qui:"didier",filmPli:{f:"didierFilm",tr:{didier:1},r:["« Le film était froissé, tout à l'heure. »","Tu l'as dit sur le ton de la météo. Didier baisse les yeux vers son bol.","Didier|Ah oui ? Chez moi, quand un plomb est cassé, on roule pas."]},ail:{tr:{didier:1},r:["« Vous aimez l'ail, Didier ? »","Didier|Pas dans la compote.","Il a répondu pour rire. Il cesse de rire à peu près au milieu."]},dormir:{r:["« C'est quelque chose pour dormir », tu lui dis tout bas, en ramassant le programme.","Didier|Pour qui ?","Tu ne réponds pas. Il hoche la tête comme si tu avais répondu."]}}},

goute5:{n:"Trois cuillères",h:"19 h 42",img:"c5-compote",c:7,r:0,amb:"tele",t:[
 "La première a le goût de la pomme. La deuxième aussi.",
 "À la troisième, il y a quelque chose derrière. Un goût de cachet qu'on a laissé fondre trop longtemps.",
 "Sur sa chaise, Sylvie a levé une main vers le bol. Puis elle l'a reposée sur ses genoux, avec l'autre.",
 "Sylvie|Vous n'avez pas assez dîné, vous."],
 ch:[{l:"Finir la quatrième, en la regardant",to:"souper5",f:"defiS",so:2,r:["Tu avales. Elle compte, tu le jurerais. Elle compte ta cuillère.","Sylvie|Laissez-lui-en un peu.","Didier termine ce qui reste. La moitié, à peu près. Vous partagez le même bol. Dans quelques heures, tu sauras exactement ce qu'il ressent le matin."]},
  {l:"« Elle est amère. »",to:"souper5",f:"ditAmere",r:["Sylvie|C'est la cannelle.","Didier|Y a de la cannelle ? Moi j'ai le nez cassé depuis 79.","Il prend deux cuillères de plus, par politesse, puis il pose le bol. Il en reste au fond.","Sylvie lave le bol avant que tu aies pu dire que tu t'en occupais."]}]},

renverse5:{n:"À quatre pattes",h:"19 h 42",img:"c5-renverse",c:7,r:2,amb:"tele",t:[
 "Il y en a sur le tapis, et un peu sur la pantoufle de Didier.",
 "Didier|Et voilà. J'ai été sage pour rien.",
 "Sylvie est déjà à genoux, avec le torchon. Elle ne crie pas. Elle ramasse très vite, avec les mains, comme si c'était du verre.",
 "Tu te baisses aussi. Vous êtes face à face, à quatre pattes, de chaque côté d'une compote."],
 ch:[{l:"Garder ce qui reste au fond du bol",to:"souper5",big:1,f:"echantillon",sv:null,r:["Tu te relèves avec le bol. « Je m'en occupe. »","Sylvie|Donnez, je vais le…","« Vous avez les mains pleines. »","C'est vrai, elles sont pleines. Dans la cuisine, tu mets un film dessus, bien lisse. Il reste deux cuillères. Ça ira sous ton lit, derrière ton sac."]},
  {l:"« Pardon. Je suis d'une maladresse… »",to:"souper5",tr:{sylvie:1},so:-1,f:"excuseBol",r:["Sylvie|Ce n'est rien. Ce n'est que de la compote.","Elle le dit deux fois. La deuxième, c'est pour elle.","Quand elle emporte le torchon, le bol et la cuillère, il ne reste rien par terre. Même pas une odeur."]},
  {l:"« Vous avez l'air d'avoir peur, Sylvie. »",to:"souper5",so:2,tr:{sylvie:-1},f:"ditPeur",m:"Sylvie s'en souviendra.",r:["Elle s'arrête. Elle a de la compote jusqu'aux poignets.","Sylvie|J'ai peur tous les jours depuis juin. Je suis contente que quelqu'un le remarque.","Elle se relève en s'appuyant sur le fauteuil de son frère. Il lui tend la main gauche. Elle la prend. Ils ont fait ça tous les deux sans y penser."]}]},

yucca5:{n:"Le yucca",h:"19 h 43",img:"c5-yucca",c:7,r:3,amb:"tele",mini:"couvrir",t:[
 "À gauche du fauteuil, il y a un yucca. Il est là depuis 1998. Il a survécu au tabac, au chien et à deux déménagements de meubles.",
 "Didier le regarde. Il te regarde. Il remue sa compote.",
 "Tu comprends. Il ne reste plus qu'à occuper Sylvie."],
 ch:[{l:"Le yucca a tout mangé",to:"souper5",auto:1,f:"compoteCachee",tr:{didier:1},m:"Didier s'en souviendra.",r:["Didier racle le bol vide, bien fort.","Didier|Terminé ! Y a du dessert ?","Sylvie|C'était le dessert.","Il s'essuie la moustache. Il n'a rien dessus. Le yucca, lui, a une feuille qui brille."]},
  {l:"Sylvie se retourne trop tôt",to:"souper5",auto:1,f:["compoteDemi","yuccaVu"],so:1,r:["Didier a la cuillère au-dessus du pot de fleurs.","Sylvie|Mais qu'est-ce que tu fabriques ?","Didier|Je lui parle. On dit qu'il faut leur parler.","Il ramène la cuillère à sa bouche, et il avale, parce qu'elle le regarde. Puis une autre. La moitié du bol y passe, sous surveillance.","Il ne t'en veut pas. Il fait juste une petite grimace, comme quand une pièce ne rentre pas."]}]},

souper5:{n:"Soupe à la tomate",h:"19 h 55",img:"c5-souper",c:8,r:0,amb:"table",t:[
 "Dans cette maison, Didier prend le dessert avant la soupe, le samedi. C'est à cause des cachets : il faut quelque chose de doux dessus. C'est Sylvie qui l'a décidé.",
 "Quatre bols, et le tien. Du pain. La louche de Sylvie tape le bord de la soupière à chaque service, toujours au même endroit.",
 [s=>DOSE(s)==0,"Didier|Elle est bonne. Elle a le goût de la boîte, mais d'une bonne boîte.","Il sale. Il goûte. Il resale. Il a décidé de profiter de sa soirée."],
 [s=>DOSE(s)>0&&DOSE(s)<=1,"Didier mange lentement. Au milieu du bol, il cligne des yeux, longtemps, comme on change de chaîne."],
 [s=>DOSE(s)>1,"Didier a déjà les paupières lourdes. Sa cuillère fait la moitié du chemin, elle oublie le reste, et il recommence."],
 [F("ditHaut"),"Personne ne parle du comprimé. C'est très bruyant, quatre personnes qui ne parlent pas d'un comprimé."],
 "Titouan souffle sur sa soupe depuis cinq minutes. Elle doit être gelée."],
 max:2,to:"cahier5",fin:["Sylvie ramasse les bols avant que le dernier ait fini. Le dernier, c'est toi."],
 ch:[{l:"« Il y a de l'ail, là-dedans ? »",si:s=>s.ind.includes("ail"),so:1,f:"demandeAil",m:"Titouan s'en souviendra.",r:["La cuillère de Titouan s'arrête. Il devient aussi rouge que la soupe.","Sylvie|De l'ail ? Non. Didier le digère mal.","« Ah. J'avais cru entendre le presse-ail. »","Océane tourne la tête vers l'égouttoir. Il est vide.","Sylvie|Il est cassé depuis Noël.",[F("promesseT5"),"Titouan te regarde. Tu n'as pas dit son nom. Il vérifie dans sa tête, et il recommence à respirer."],[NON("promesseT5"),"Titouan se lève pour chercher du pain. Il y en a déjà sur la table."]]},
  {l:"« Et demain, c'est quoi le programme ? »",f:"programmeDim",r:["Sylvie|Demain, on mange tous ensemble à midi. J'ai pris un rôti. Un vrai, pas un petit.","Didier|En quel honneur ?","Sylvie|En l'honneur de rien. On peut bien manger un rôti.","Elle coupe son pain en quatre morceaux égaux. Elle n'en mange aucun.","Sylvie|Après, tout le monde sera moins disponible. Moi la première."]},
  {l:"« Titouan, raconte ta partie de dames. »",tr:{titouan:1},f:"parleDames",r:["Titouan|J'ai pris trois pions d'un coup.","Didier|C'est moi qui lui ai laissé.",[s=>DOSE(s)>1,"Il l'a dit avec du retard. Tout le monde a attendu la phrase, et tout le monde a fait semblant de ne pas l'attendre."],[s=>DOSE(s)<=1,"Didier|Il a la main, le petit. Il avance, il réfléchit après. Comme moi à son âge."],"Titouan|Tonton, si un pion, il voit un autre pion tricher, il fait quoi ?","Didier|Un pion, ça voit pas, bonhomme. Ça avance.","Titouan regarde sa soupe. C'était une vraie question."]},
  {l:"« Océane, ça se passe bien, les cours ? »",f:"coursTable",tr:{oceane:-1},m:"Océane s'en souviendra.",r:[[s=>s.ind.includes("ecoleFinie")||s.f.oceaneAvoue,"Tu connais déjà la réponse. Elle sait que tu la connais.","Océane|Très bien.","Elle l'a dit en te regardant dans les yeux. Il y a une prière dedans, et un peu de haine."],[s=>!(s.ind.includes("ecoleFinie")||s.f.oceaneAvoue),"Océane|Ça va.","Sylvie|Elle travaille trop. Hein, ma puce ?","Océane|Oui, tata.","Elle a répondu à sa tante. Pas à toi."],"Didier|Elle sera la première de la famille à savoir ce qu'il y a dans mes cachets.","Personne ne rit. Il cherche pourquoi."]},
  {l:"Compter les cuillères de Didier",mu:1,sa:1,f:"compteSoupe",r:["Onze. Il en a renversé une. Il l'a essuyée tout seul, avec son pain, avant que quelqu'un tende une serviette.","Tu n'écriras pas ça dans le cahier. Tu le gardes quand même."]}],
 pr:{qui:"oceane",filmPli:{tr:{oceane:1},r:["Tu fais glisser ton téléphone vers elle, sous le bord de la nappe. Le bol, le film froissé.","Océane|Tout à l'heure. Dehors.","Elle a parlé sans bouger les lèvres. Elle a repris du pain."]}}},

/* ---------------- le cahier ---------------- */
cahier5:{n:"Ta page du samedi",h:"20 h 22",img:"c5-cahier",c:9,r:1,amb:"maison",mini:"mots5",t:[
 "Le cahier, ta page, le stylo qui bave un peu. Samedi 27 février.",
 "Sylvie essuie la vaisselle derrière toi. Elle essuie la même assiette depuis que tu as écrit la date.",
 [F("saitCahier"),"« Ce que vous avez vu. Pas ce que vous croyez. » Tu entends encore madame Aubry."],
 [F("arrachePage"),"La page d'hier manque toujours. Les petits bouts de papier sont restés dans les anneaux, à côté de ceux de Fabienne."],
 "C'est ton nom, en bas. Un jour, quelqu'un lira ça sans toi à côté pour expliquer."],
 ch:[{l:"Signer ce que tu as vu",to:"hub5",auto:1,f:"cahier5Vrai",r:["Sylvie s'approche. Elle ne fait plus semblant.","Elle lit avec le doigt. Le doigt s'arrête une fois. Il repart.","Sylvie|Vous écrivez tout, vous.","« C'est ce qu'on me demande. »","Sylvie|Non. On vous demande d'écrire ce qui compte.","Elle referme le cahier, très doucement, et elle pose sa main à plat dessus."]},
  {l:"Signer avec des blancs",to:"hub5",auto:1,f:"cahier5Trous",r:["Sylvie lit la page. Elle remarque ce qui n'y est pas. Tu le vois, parce qu'elle a l'air de te remercier.","Sylvie|C'est clair. C'est très bien."]},
  {l:"Signer quelque chose de faux",to:"hub5",auto:1,f:"cahier5Faux",me:1,m:"C'est écrit, et c'est signé.",r:["Ton écriture est très belle, ce soir. On écrit toujours mieux quand on n'écrit pas la vérité.","Sylvie|Parfait.","Tu refermes le stylo. Il y a de l'encre sur ton pouce, et maintenant il y en a aussi sur la page, juste à côté de ta signature."]}]},

/* ---------------- la soirée : deux moments sur quatre ---------------- */
hub5:{n:"La maison se range",h:"20 h 40",img:"c4-buffet",variante:s=>s.f.feuilleDechiree||s.f.feuillePhoto||s.f.feuilleLaissee?"c2-couloir":"c4-buffet",c:10,r:1,amb:"tele",t:[
 "La télé est éteinte. Didier est dans sa chambre, en pyjama. Tu lui as retiré ses chaussettes toi-même, une par une, et il a dit merci deux fois.",
 [F("feuilleVolee"),"~papier","Dans le salon, l'enveloppe est ouverte sur le buffet. À côté, bien dépliée, il y a la notice d'un aspirateur.","Sylvie ne t'a rien demandé. Elle a juste laissé la notice à la page « En cas de blocage »."],
 [F("feuilleDechiree"),"Dans le salon, le saladier a changé de place. Sylvie a cherché dessous, derrière et dedans. Elle a rangé les pommes par taille."],
 [s=>s.f.feuillePhoto||s.f.feuilleLaissee,"L'enveloppe a quitté le buffet. Elle est dans le sac de Sylvie, maintenant. On voit un coin blanc."],
 [s=>!s.f.oceaneSigne,"L'enveloppe est revenue sur le buffet, avec un stylo neuf. Sylvie n'a pas renoncé."],
 [NON("goute"),"La maison se range. Chacun part dans son coin. D'ici minuit, tu as du temps pour trois choses. Pas quatre."],
 [F("goute"),"La maison se range. Tu t'appuies au mur. Tes jambes sont en coton, et le motif du papier peint respire un peu.","La compote. Trois cuillères, il y a une heure. Tu as de la force pour une seule chose, et après il faudra t'allonger."]],
 ch:[{l:"Rester près de Didier",to:"veille5",big:1,si:s=>DOSE(s)==0},
  {l:"Rester près de Didier",to:"dort5",big:1,si:s=>DOSE(s)>0},
  {l:"Rejoindre Océane sous l'auvent",to:"oceane5",big:1},
  {l:"Aider Sylvie à faire son lit sur le canapé",to:"sylvie5",big:1},
  {l:"Regarder ce qu'on a jeté dans la cuisine",to:"poubelle5",big:1}]},

hub5b:{n:"Et après ?",h:"21 h 35",img:"c2-couloir",c:12,r:0,amb:"maison",ent:s=>{if(s.hist.filter(h=>H5[h[0]]).map(h=>h[0]).filter((x,i,l)=>l.indexOf(x)==i).length>1)s.f.tard5=1},t:[
 [s=>!s.f.tard5,"Un robinet, une porte, un matelas qui grince. Il est neuf heures et demie passées. Personne ne dort encore vraiment."],[F("tard5"),"Il est dix heures et quart. Les lumières s'éteignent une par une sous les portes. Il te reste un dernier moment."]],
 ch:[{l:"Aller voir Didier",to:"veille5",big:1,si:s=>DOSE(s)==0&&!s.hist.some(h=>h[0]=="veille5")},
  {l:"Aller voir Didier",to:"dort5",big:1,si:s=>DOSE(s)>0&&!s.hist.some(h=>h[0]=="dort5")},
  {l:"Rejoindre Océane sous l'auvent",to:"oceane5",big:1,si:s=>!s.hist.some(h=>h[0]=="oceane5")},
  {l:"Aider Sylvie à faire son lit sur le canapé",to:"sylvie5",big:1,si:s=>!s.hist.some(h=>h[0]=="sylvie5")},
  {l:"Regarder ce qu'on a jeté dans la cuisine",to:"poubelle5",big:1,si:s=>!s.hist.some(h=>h[0]=="poubelle5")}]},

veille5:{n:"Pas sommeil",h:"22 h 00",img:"c5-veille",c:11,r:0,amb:"nuit",jeu:"kim",t:[
 "Il a allumé la petite lampe. Il est assis bien droit contre ses oreillers, et il a les yeux grands ouverts.",
 "Didier|Il est quelle heure ?",
 [s=>RANG5(s,"veille5")==2,"« Dix heures et demie. »"],[s=>RANG5(s,"veille5")==1,"« Bientôt dix heures. »"],[s=>!RANG5(s,"veille5"),"« Neuf heures. »"],
 "Didier|Du soir ? Et je suis là ?",
 "Il tend sa main gauche devant lui. Il la regarde. Elle ne tremble pas.",
 "Didier|D'habitude, à cette heure-ci, y a longtemps qu'on m'a débranché. Je sens même pas la prise partir.",
 "Il a l'air d'un gosse qu'on a oublié de coucher. Il attrape le plateau, et il vide dessus tout ce qu'il y a dans le tiroir de la table de nuit.",
 "Didier|On va jouer. Mais cette fois, c'est moi qui te fais passer l'examen."],
 max:2,to:"hub5b",fin:["Il éteint lui-même. Dans le noir, tu l'entends encore parler.","Didier|{p}. J'ai même pas la bouche sèche."],
 ch:[{l:"« Depuis quand vous n'avez pas veillé ? »",tr:{didier:1},sa:1,r:["Didier|Depuis la boîte à café. Le 5 février, un vendredi. J'ai pas fini le film.","Il réfléchit.","Didier|C'était un film avec un train. Tu sais comment ça finit, toi, quand y a un train ?"]},
  {l:"« Ce soir, vous n'avez pas pris le petit blanc. »",si:s=>s.f.gardeBlanc||s.f.leurrePil||s.f.ditHaut,f:"ditPasPris",tr:{didier:1},m:"Didier s'en souviendra.",r:[[F("leurrePil"),"« Je l'ai échangé. »","Didier|T'as fait un tour de cartes avec mes cachets. Devant tout le monde."],[NON("leurrePil"),"Didier|Non. Et je suis là, et je te parle, et je sais que t'as mis ton pull à l'endroit."],"Il regarde la porte fermée.","Didier|Alors c'est pas ma tête.","Il le répète, moins fort. Sa voix se casse sur le dernier mot, et il fait semblant de tousser.","Didier|C'est pas ma tête, {p}."]},
  {l:"« Demain matin, il faudra faire semblant d'aller mal. »",f:"planMatin",m:"Didier s'en souviendra.",r:["Didier|Faire semblant ?","« Si vous êtes en forme à huit heures, quelqu'un saura que ça n'a pas marché. »","Il y pense sérieusement. Il essaie une tête. Elle est ridicule.","Didier|Je peux saluer le frigo. Ça, il paraît que je le fais bien."]},
  {l:"« Qui vous fait ça, à votre avis ? »",f:"demandeQuiD",r:["Il met longtemps à répondre. Assez longtemps pour que tu regrettes d'avoir demandé.","Didier|À mon avis, c'est quelqu'un qui remonte ma couverture après.","Didier|C'est ça qui m'embête. Un salaud, je saurais faire."]},
  {l:"« C'était quoi, votre première voiture ? »",sv:"premiere",tr:{didier:1},r:["Didier|Une 4L. Beige. Enfin, beige et rouille. Sylvie avait mis un rideau à l'arrière, avec des cerises.","Didier|Elle avait seize ans. Je l'emmenais partout, elle disait que c'était son taxi. Elle me payait en gâteaux.","Il range les objets un par un dans le tiroir. Il a gardé un petit bout de tissu dans la main. Il y a des cerises dessus."]}],
 pr:{qui:"didier",dormir:{tr:{didier:1},r:["« La pharmacienne dit que c'est pour dormir. »","Didier|Je dors pas, moi, le soir. Je tombe.","Il cherche le mot exact, et il le trouve tout seul.","Didier|On m'éteint."]},regards:{r:["Tu lui racontes qui regardait quoi.","Didier|Et moi ? Je regardais qui ?","« Moi. »","Didier|Ben oui. T'étais le seul endroit où y avait quelque chose à voir."]}}},

dort5:{n:"Au milieu d'une phrase",h:"20 h 48",img:"c5-dort",c:11,r:1,amb:"nuit",jeu:"souffle5",t:[
 [s=>!DEJA5(s,"dort5"),"Didier|Tu sais ce qui m'embête, avec les sangliers ? C'est que…","Tu attends la suite. Il n'y a pas de suite.","Sa tête est partie sur le côté. La main gauche est restée en l'air une seconde, comme s'il allait la reposer lui-même. Puis elle est tombée sur la couverture."],
 [s=>DEJA5(s,"dort5"),"Titouan est assis par terre devant la porte.","Titouan|Il me parlait des sangliers. Il s'est arrêté au milieu. J'attends la fin depuis tout à l'heure.","Il va se coucher. Toi, tu entres. La lampe est restée allumée, la casquette dessus. Didier dort assis, la tête sur le côté, la main ouverte sur la couverture."],
 [s=>DOSE(s)>=1.5,"« Didier ? » Tu lui touches l'épaule. Rien. Tu recommences plus fort. Un œil s'ouvre à moitié, il regarde à travers toi, et il se referme."],
 [s=>DOSE(s)<1.5,"« Didier ? » Il grogne. Il ne s'est pas réveillé, il a grogné comme on repousse un chat."],
 "Il respire. Tu décides de compter."],
 max:2,to:"hub5b",fin:["Tu laisses la porte ouverte, de la largeur d'une main."],
 ch:[{l:"L'installer sur le côté, avec un coussin dans le dos",i:"sommeil",f:"surCote",sa:1,r:["C'est lourd, un homme qui dort comme ça. Il se laisse tourner comme un tapis.","Tu cales le coussin. Tu mets sa bonne main à plat, sous sa joue. Il respire un peu mieux. Ou c'est toi qui l'entends mieux."]},
  {l:"Régler ton réveil pour revenir à une heure",i:"sommeil",f:"reveilUne",r:["Une heure, puis trois heures, puis cinq heures. Tu écris les trois sur ta main.","Personne ne t'a demandé ça. C'est la première chose de la soirée qui ne te fait pas hésiter."]},
  {l:"Essayer de le réveiller vraiment",i:"sommeil",f:"secoueD",r:["La grande lumière. La fenêtre. Son nom, trois fois. Tu lui pinces même un peu la main, comme on t'a appris.","Il fronce les sourcils. Il dit « fermé ». Puis plus rien.","Océane passe la tête par la porte.","Océane|Il est toujours comme ça. C'est ça que je te disais, vendredi. Il s'endort avant.",[F("saitSignes"),"Il a réagi. Madame Aubry a dit : s'il ne répond pas du tout. Il a répondu. Un peu."]]},
  {l:"Lui parler quand même",mu:1,tr:{didier:1},f:"parleDort",r:["Tu lui racontes la fin du film avec le sanglier. Il n'y a pas de film avec un sanglier.","Tu lui dis pardon, aussi. Tu ne précises pas pour quoi. Tu verras demain."]}]},

oceane5:{n:"Ce qu'elle cherchait dans le frigo",h:"21 h 05",img:"terrasse",c:11,r:2,amb:"pluie",t:[
 "Océane est adossée au mur, les bras croisés. La pluie est revenue. Elle ne fume pas, elle a juste froid exprès.",
 [F("accuseO"),"Océane|Tu viens me redemander si j'empoisonne mon père ?"],
 [s=>!s.f.accuseO&&s.f.demandeFrigo,"Océane|Tu m'as demandé ce que je faisais dans le frigo. J'ai dit du jus. Y a pas de jus."],
 [s=>!s.f.accuseO&&!s.f.demandeFrigo,"Océane|Tout à l'heure, tu m'as vue sortir de la cuisine. T'as rien dit. Du coup j'y pense depuis deux heures."],
 [s=>DOSE(s)>0,"Océane|Il dort déjà ? Il dort toujours déjà."],
 [s=>DOSE(s)==0,"Océane|Y a de la lumière dans sa chambre. À cette heure-là. T'as vu ?"]],
 max:2,to:"hub5b",fin:["Océane|Je vais me coucher. Enfin, je vais aller dans mon lit."],
 ch:[{l:"« Alors, le frigo ? »",i:"odeur",f:"frigoDit",si:s=>!s.f.accuseO||s.f.excuseO||(s.tr.oceane||0)>=1,r:["Océane|J'ai enlevé le film. J'ai senti. J'ai rien senti. J'ai remis le film n'importe comment, parce que j'ai entendu quelqu'un.","Océane|Je sais même pas ce que je cherchais. Une odeur de quoi ? De crime ?","« Et la petite cuillère ? »","Océane|Elle était déjà là. Dans le frigo, toute seule. J'ai trouvé ça bizarre. Tata range les cuillères par taille."]},
  {l:"« Alors, le frigo ? »",f:"frigoTait",si:s=>s.f.accuseO&&!s.f.excuseO&&(s.tr.oceane||0)<1,r:["Océane|Non.","« Non quoi ? »","Océane|Non, je te le dis pas. Tu m'as déjà rangée dans une case. T'as qu'à regarder dans la case.","Elle ne dit pas ça méchamment. Elle dit ça comme on ferme un volet."]},
  {l:"« C'était pour dormir. Le petit blanc. »",si:F("saitDormir"),tr:{oceane:1},f:"oceaneDormir",m:"Océane s'en souviendra.",r:["Elle ne bouge plus.","Océane|Confusion au réveil. Bouche sèche. Je l'ai surligné. Je l'ai surligné, {p}, et je suis allée manger des pâtes.","Elle s'essuie le nez avec sa manche.","Océane|Il faut le dire à qui, un truc comme ça ? Y a un numéro ?","« Y en a plusieurs. »"]},
  {l:"« On ne regarde pas une compote comme ça pour rien. »",ded:"horloge",lib:1,f:"ditRegard",r:["Océane|Quoi ?","« Ce soir. Tu regardais le bol. »","Océane|Parce que je me disais : si je lui dis de pas la manger, je passe pour une folle. Et si je lui dis rien et qu'il se passe quelque chose, je suis quoi ?","La pluie remplit le silence. Elle le remplit bien."]},
  {l:"« Tu crois que c'est qui ? »",f:"demandeQuiO",r:["Océane|Arrête.","Elle resserre son écharpe.","Océane|On est cinq. J'enlève papa. J'enlève Titouan. Je m'enlève moi. Toi, t'es là que depuis vendredi.","Elle s'est arrêtée toute seule. Elle regarde ses doigts, elle en a encore un de levé.","Océane|Arrête, je te dis."]},
  {l:"Rester dehors avec elle, sans parler",mu:1,tr:{oceane:1},f:"assisO5",r:["Elle te pousse la chaise en plastique du pied. Elle est mouillée. Tu t'assois quand même.","Au bout d'un moment, elle rit.","Océane|T'as le cul trempé.","« Oui. »","Océane|Merci."]}],
 pr:{qui:"oceane",presse:{tr:{oceane:1},f:"oceanePresse",r:["Tu lui montres le presse-ail, dans son essuie-tout.","Océane|C'est à mamie. Il grince.","Elle touche la poudre, et elle met son doigt sous l'eau de la gouttière tout de suite après.","Océane|Ça, je sais ce que c'est. Je sais pas lequel. Mais je sais ce que c'est."]},plaquette:{tr:{oceane:1},r:["« Sur la plaquette, il y a un trait. »","Océane|Et dans la case, une lune. Oui. Je l'ai vu aussi.","Elle l'avait vu. Elle attendait que quelqu'un d'autre le voie."]}}},

sylvie5:{n:"Le canapé",h:"21 h 10",img:"c5-canape",c:11,r:3,amb:"maison",jeu:"drap",t:[
 "Sylvie a sorti des draps qui sentent la lavande et un peu la cave. Elle a défait ses chaussures. Sans elles, elle est plus petite.",
 "Sylvie|Vous prenez l'autre bout ? Toute seule, je fais ça comme une voile.",
 [s=>s.soup>=5,"Elle a mis son sac contre l'accoudoir, du côté où elle posera la tête. La lanière est enroulée autour de son poignet."],
 [s=>s.soup<5,"Elle te tend deux coins, et elle attend, comme si vous aviez fait ça toute votre vie."]],
 max:2,to:"hub5b",fin:["Elle éteint la grande lampe.","Sylvie|Vous devriez dormir. Vous avez une tête à faire peur. Enfin. Je peux parler."],
 ch:[{l:"« Vous ne rentrez jamais chez vous ? »",tr:{sylvie:1},f:"parleChez",r:["Sylvie|Chez moi, c'est au-dessus du restaurant. On entend le frigo. Enfin, on entendait.","Elle s'est arrêtée net. Elle tapote l'oreiller.","Sylvie|Ici, au moins, il y a du monde qui respire."]},
  {l:"« Le Relais n'est pas en congés, n'est-ce pas ? »",si:s=>s.ind.includes("saisie")||s.f.vuRelais||s.ind.includes("dettes"),so:1,f:"ditRelais",m:"Sylvie s'en souviendra.",r:["Elle plie la couverture. Elle la déplie. Elle la replie dans l'autre sens.","Sylvie|Vingt-deux tables. J'ai choisi les chaises une par une, vous savez. J'en ai refusé, des chaises.","Sylvie|Quand on ferme, les gens disent : elle a mal géré. Ils ne disent pas : elle s'est levée à cinq heures pendant onze ans.","Tu ne sais plus très bien pourquoi tu as posé la question. Tu l'avais préparée comme un piège, et il y a quelqu'un dedans."]},
  {l:"« Le petit blanc, ce n'est pas son traitement. »",si:s=>s.f.saitDormir&&!s.f.ditHaut,so:3,tr:{sylvie:-1},f:"ditS5",m:"Sylvie s'en souviendra.",r:["Ses mains continuent. Elles lissent le drap, là où il est déjà lisse.","Sylvie|Vous avez appelé quelqu'un.","Ce n'était pas une question. Elle s'assoit sur le bord du canapé.","Sylvie|L'infirmière se sera trompée de boîte. Je l'appellerai lundi. Lundi, je vous promets que tout sera réglé.","Elle a dit « lundi » comme on dit « terre »."]},
  {l:"« Il a aimé sa compote ? »",si:s=>s.f.compoteTout||s.f.compoteDemi||s.f.compoteCachee,so:1,f:"ditCompoteS",r:["Sylvie|Il l'aime toujours.","Elle regarde l'heure sur son poignet. Elle n'a pas de montre. Elle a enlevé sa montre pour faire la vaisselle.","Sylvie|Vous irez le voir, cette nuit ? Une fois. Juste pour… Fabienne y allait.","Fabienne n'y allait pas. Elle dormait, c'est dans le cahier. Mais tu dis que tu iras."]},
  {l:"« Votre photo préférée, dans ce salon, c'est laquelle ? »",sv:"taxi",tr:{sylvie:1},f:"photoS5",r:["Elle n'hésite pas. Elle prend le petit cadre du fond, celui qu'on ne voit jamais à cause du saladier.","Sylvie|Là. J'ai seize ans, il m'emmène au bal, et il m'attend sur le parking jusqu'à deux heures du matin. Avec ses cours de mécanique sur les genoux.","Elle essuie le verre avec sa manche. Il était propre.","Sylvie|Il ne m'a jamais dit qu'il avait eu froid."]}],
 pr:{qui:"sylvie",presse:{so:3,f:"montrePresse",r:["Tu poses le presse-ail sur le drap blanc. Il fait une petite tache.","Elle le regarde comme on regarde un animal qu'on croyait dehors.","Sylvie|Il est cassé. Je l'avais jeté.","« Il y a de la poudre dedans. »","Sylvie|C'est vieux. Tout est vieux, ici."]},saisie:{so:1,f:"ditRelais",r:["« Un monsieur est venu chercher la chambre froide. »","Sylvie|Il est poli, hein ? Il essuie ses pieds avant de tout prendre."]}}},

poubelle5:{n:"Ce qu'on jette",h:"21 h 15",img:"c5-poubelle",c:11,r:4,amb:"maison",mini:"fouille",max:1,to:"hub5b",t:[
 "La cuisine est vide et propre. Trop propre pour une poubelle, justement : elle déborde.",
 "Tu t'accroupis devant le placard sous l'évier. Tu fais ton métier avec des gants. Ce soir, tu les mets aussi pour ça.",
 "Quatre endroits. Après, quelqu'un viendra boire un verre d'eau. Il y a toujours quelqu'un qui vient boire un verre d'eau."],
 fouille:{max:()=>4,vide:["Le fond du placard. Il est humide.","Un tuyau. Il goutte, il gouttait déjà en juin.","Du carrelage orange. Il ne sait rien."],spots:[
  {k:"presse",l:"Un essuie-tout roulé en boule",x:59.5,y:42,r:6,i:"presse",f:"presseTrouve",t:"C'est lourd pour du papier. Dedans, il y a un presse-ail en métal. Il a été rincé, mais mal : une poudre blanche est restée dans les petits trous. Tu le sens. Ça ne sent pas l'ail. Tu le gardes, dans son essuie-tout."},
  {k:"brique",l:"La brique de soupe",x:54,y:38,r:6,f:"briqueVue",t:"Soupe à la tomate, un litre. Tu lis les ingrédients, parce que tu en es là. Tomate, eau, sucre, sel, basilic. Pas d'ail."},
  {k:"pelures",l:"Les épluchures",x:67,y:42,r:6,f:"peluresVues",t:"Des épluchures de pomme, longues, fines, d'un seul morceau. C'est une main de restaurant. Elles sont brunes. La compote date de ce matin, au plus tard."},
  {k:"torchon",l:"Le torchon sur la porte",x:86,y:42,r:8,f:"torchonVu",t:"Celui d'Océane, tout à l'heure. Il est sec, maintenant. Il y a une tache de compote dans un coin. Une tache de doigt, pas de cuillère."},
  {k:"bouteille",l:"Les produits ménagers",x:29,y:66,r:10,sv:null,f:"produitsVus",t:"Javel, vinaigre, un produit pour l'argenterie que personne n'a jamais ouvert. Derrière, une boîte de pansements avec des dinosaures. Titouan avait cinq ans."}]},
 ch:[{l:"Refermer le placard",auto:1,f:"fouillePoubelle",r:[[s=>s.ind.includes("presse"),"Tu glisses le presse-ail dans ta manche. Il est froid jusqu'au coude."],[s=>!s.ind.includes("presse"),"Tu remets tout dans le même désordre. C'est plus dur que de ranger."],"La lumière du couloir s'allume. Titouan traverse la cuisine en pyjama, il boit un verre d'eau, il repart. Il ne t'a même pas demandé ce que tu faisais par terre."]}]},

/* ---------------- la nuit ---------------- */
nuit5:{n:"Quelqu'un d'autre ne dort pas",h:"0 h 52",img:"c5-nuit",c:13,r:1,amb:"nuit",mini:"noir5",t:[
 "@c2-couloir","Tu as dormi une heure, sans te déshabiller, par-dessus les dauphins.",
 "Un bruit t'a sorti la tête de l'oreiller. Ou l'absence d'un bruit : Sylvie ne ronfle plus.",
 [F("clochette"),"La clochette de Didier n'a pas sonné. Ça ne vient pas de lui."],
 [F("reveilUne"),"Ton réveil devait sonner à une heure. Tu l'éteins avant."],
 "@c5-nuit","Tu sors dans le couloir, sur les lattes qui brillent. Au bout, la cuisine est noire. Mais dans ce noir, il y a quelqu'un. Et peut-être quelqu'un d'autre."],
 ch:[{l:"La silhouette près de la table",to:"lampe5",auto:1,i:"debout",r:["Tu fais un pas. Elle allume son téléphone, et tu la reconnais à ses cheveux."]},
  {l:"La silhouette près de l'évier",to:"noir5",auto:1,i:"debout",r:["Tu fais un pas. Elle ne se retourne pas. Elle dit seulement ton prénom."]}]},

lampe5:{n:"La lampe du téléphone",h:"0 h 57",img:"c5-lampe",c:14,r:0,amb:"nuit",t:[
 "Océane est penchée sur la table. Le pilulier est ouvert, le cadenas est posé à côté. Elle tient son téléphone d'une main, et de l'autre un comprimé.",
 "Océane|J'avais soif.",
 "Il n'y a pas de verre.",
 "Derrière toi, dans le noir, quelqu'un d'autre se racle la gorge.",
 "Sylvie|Moi aussi, figurez-vous. J'avais soif.",
 "Vous êtes trois, debout, à une heure du matin, et personne n'ouvre le robinet."],
 ch:[{l:"« Qu'est-ce que tu tiens, Océane ? »",to:"lunes5",tr:{oceane:-1},f:"surprendO",m:"Océane s'en souviendra.",r:["Océane|Je voulais comparer. Avec la photo de janvier. Je voulais juste comparer.","Elle a refermé la main. Elle la rouvre. C'est un petit blanc.","Sylvie|Ma puce. Repose ça.","Elle l'a dit avec beaucoup de douceur. Ça a l'air d'une phrase pour toi, plus que pour Océane."]},
  {l:"« Allez dormir, toutes les deux. Je range. »",to:"lunes5",tr:{oceane:1},f:"calmeNuit",r:["Océane pose le comprimé dans la case. Elle passe devant sa tante sans la regarder.","Sylvie reste une seconde de plus. Elle regarde le pilulier, puis toi, puis le pilulier.","Sylvie|Vous fermerez bien le cadenas."]},
  {l:"Ouvrir le robinet, et servir trois verres d'eau",to:"lunes5",tr:{oceane:1,sylvie:1},f:"troisVerres",sfx:"eau",r:["Vous buvez. Tous les trois. Debout, sans un mot, comme après un enterrement.","Océane finit la première. Elle rince son verre. Sylvie le prend et le rince encore.","Quand elles sont parties, il reste trois ronds d'eau sur la toile cirée, et un pilulier ouvert."]}]},

noir5:{n:"Le verre d'eau",h:"0 h 57",img:"c5-noir",c:14,r:2,amb:"nuit",t:[
 "Sylvie est devant l'évier, en chemise de nuit, avec son cardigan par-dessus. Elle a détaché ses cheveux. Tu ne savais pas qu'ils étaient si longs.",
 "Sylvie|J'avais soif.",
 "Elle tient un verre. Il est vide, il est sec.",
 "Sylvie|Je lavais le bol. Je crois que je l'ai déjà lavé.",
 "Une chaise bouge. Océane sort de l'ombre du frigo, avec son téléphone contre la poitrine.",
 "Océane|Moi aussi, j'avais soif."],
 ch:[{l:"« Vous voulez qu'on s'assoie, Sylvie ? »",to:"lunes5",tr:{sylvie:1},f:"assisS",m:"Sylvie s'en souviendra.",r:["Elle regarde la chaise. On dirait qu'elle calcule la distance.","Sylvie|Si je m'assois, je vais…","Elle ne dit pas ce qu'elle va. Elle pose le verre. Elle rate le bord de l'évier, et tu le rattrapes.","Sylvie|Lundi. Lundi, je m'assoirai."]},
  {l:"« Il est une heure. Qui a ouvert le cadenas ? »",to:"lunes5",so:1,f:"demandeCadenas",r:["Vous regardez tous les trois le placard. La porte est entrouverte. Le cadenas pend au bout de son anneau, ouvert.","Océane|C'était comme ça quand je suis arrivée.","Sylvie|C'était comme ça quand JE suis arrivée.","Elles se regardent. C'est la première fois de la journée qu'elles se regardent vraiment."]},
  {l:"Allumer la grande lumière",to:"lunes5",so:1,f:"allumeNuit",sfx:"choix",r:["Tout le monde ferme les yeux.","Dans la lumière, il n'y a pas de mystère. Il y a une femme en chemise de nuit, une fille en tee-shirt de judo, un bol propre et un placard ouvert.","Personne n'explique le placard. Elles s'en vont l'une après l'autre, en se laissant passer."]}]},

dors5:{n:"La langue lourde",h:"3 h 20",img:"reveil",c:13,r:3,amb:"nuit",sfx:"coeur",t:[
 "Tu ouvres les yeux. Tu es par terre, à côté du lit, avec ta joue sur ta chaussure.",
 "Tu cherches le mot pour « lampe ». Il ne vient pas. Tu connais l'objet, tu sais à quoi ça sert. Le mot est derrière une vitre.",
 "Tu as la bouche pleine de carton. Trois heures vingt. Tu voulais juste enlever tes chaussures, et il manque six heures.",
 "C'est donc ça, ses matins.",
 "Dans la maison, plus rien ne bouge. S'il s'est passé quelque chose cette nuit, ça s'est passé sans toi."],
 ch:[{l:"L'écrire tout de suite, avant d'oublier",to:"lunes5",big:1,f:"noteGoute",r:["Au dos de ton planning, tu écris : « goûté la compote, 19 h 42. Sommeil d'un coup, vers 21 h 30. Réveil 3 h 20, langue lourde, mots perdus. »","Ton écriture part de travers. Tu mets l'heure, et tu signes. C'est la page la plus honnête que tu aies écrite depuis vendredi."]},
  {l:"Aller voir Didier. Vite",to:"lunes5",tr:{didier:1},f:"voitD3",r:["Le couloir penche. Tu te tiens au mur, comme lui, la main sur les fleurs orange.","Il dort. Il respire. Tu restes contre la porte jusqu'à ce que le parquet redevienne plat."]}]},

lunes5:{n:"Trois petits blancs",h:"1 h 10",img:"c5-lunes",c:15,r:1,amb:"nuit",jeu:"verif",t:[
 [F("goute"),"Dans la cuisine, le cadenas est posé sur la table, ouvert. Le pilulier aussi est sur la table, et il est ouvert aussi. Tu mets un moment à comprendre ce que ça veut dire."],
 [NON("goute"),"Il n'y a plus que toi, le pilulier sur la table et la lumière de ton téléphone."],
 "Dimanche soir. Lundi soir. Mardi soir.",
 [s=>s.f.pilGardee,"Hier matin, tu avais pris le petit blanc de dimanche. La case devrait être à moitié vide. Elle ne l'est pas."],
 [s=>!s.f.pilGardee&&s.ind.includes("troisLunes"),"Hier matin, dans ces cases, tu avais vu des lunes."],
 [s=>!s.f.pilGardee&&!s.ind.includes("troisLunes"),"Celui de ce soir avait une lune. S'ils viennent du même endroit, ceux-là en ont une aussi."],
 "Tu retournes les petits blancs, un par un."],
 ch:[{l:"Tout photographier, avec l'heure",to:"fin5",big:1,f:"photoTraits",sfx:"photo",r:[
   [PREUVE5,"Une photo des traits. Et tu as toujours une lune, quelque part, qui prouve qu'il y a eu autre chose avant.","Mises côte à côte, elles racontent une histoire. Séparées, elles ne racontent rien."],
   [s=>!PREUVE5(s),"Une photo de trois comprimés parfaitement normaux. Tu la regardes. Elle prouve que tout va bien.","Tu n'as gardé aucune lune. À partir de maintenant, c'est ta parole, et la leur."]]},
  {l:"En laisser un debout, pour savoir si on y touche encore",to:"fin5",f:"piegeCase",r:["Tu cales le petit blanc de dimanche sur la tranche, contre la gélule. Au moindre geste, il tombera.","Tu refermes le couvercle au millimètre. Le cadenas. Les chiffres, tu les laisses sur 7, 3, 0, 2.","Si quelqu'un revient, tu le sauras. Tu ne sauras pas qui, mais tu le sauras."]},
  {l:"Garder aussi un des vrais, avec l'heure sur le sachet",ded:"efface",to:"fin5",big:1,f:"gardeTrait",m:"Tu as gardé la preuve du rangement.",r:["Celui de lundi. Tu le mets dans un sachet à goûter de Titouan, et tu écris : « 1 h 14, dans la case de lundi soir. »",[PREUVE5,"Une lune samedi, un trait dimanche. Un comprimé peut se tromper de case. Il ne peut pas changer de dessin tout seul."],[s=>!PREUVE5(s),"Il te manque la lune, pour aller avec. Mais si quelqu'un compte les cases demain, il verra qu'il en manque un, et il se demandera qui sait compter."],"À la place, tu laisses un trou. Que ça se voie."]},
  {l:"Tout refermer, et aller écouter Didier",to:"fin5",tr:{didier:1},f:"ecouteD5",r:["Un comprimé, c'est un comprimé. Lui, c'est quelqu'un.","Tu refermes, et tu vas t'asseoir par terre dans le couloir, le dos contre sa porte."]}]},

fin5:{n:"Quatre heures cinquante-deux",h:"4 h 52",img:"c5-fin",c:16,r:1,amb:"nuit",fin:1,t:[
 "@c2-couloir",
 "La nuit s'est mise en boule autour de la maison. Tu as fini par fermer les yeux, sans décider où.",
 [F("reveilUne"),"À trois heures, tu étais allé voir. Il respirait. Tu avais compté. Tu t'étais dit : on tient."],
 [F("goute"),"Tu as encore la bouche en carton, et des mots qui manquent. Tu te bats contre tes paupières depuis une heure."],
 [F("nuitPharma"),"Le sachet de madame Aubry est dans ta main, avec le numéro. Le papier est tout mou."],
 [F("clochette"),"~assiette","Et puis il y a la clochette.","Pas un coup de clochette. Le bruit d'une clochette qui tombe par terre, qui roule un peu, et qui s'arrête."],
 [NON("clochette"),"~canne","Et puis il y a la canne.","Pas un coup de canne. Le bruit d'une canne qui glisse le long d'un mur, et que personne ne rattrape."],
 "Il est quatre heures cinquante-deux.",
 "@c5-fin",
 "Tu pousses la porte. Sa main dépasse du lit. La gauche, la bonne. Elle est ouverte.",
 "« Didier ? »",
 [s=>DOSE(s)==0,"Il a les yeux entrouverts. Il t'entend, tu en es presque sûr. Sa bouche essaie quelque chose, et le quelque chose ne sort pas.","Il n'a rien avalé, ce soir. Rien. Tu y avais veillé."],
 [s=>DOSE(s)==.5,"Il respire. Il fronce les sourcils. Il ne se réveille pas."],
 [s=>DOSE(s)==1,"Il respire, très lentement. Il ne fronce même pas les sourcils."],
 [s=>DOSE(s)>1,"Tu comptes. Une respiration. Puis tu attends la suivante, et elle met si longtemps que tu arrêtes de respirer aussi."],
 "Au bout du couloir, le canapé grince. Des pieds nus se posent sur le parquet.",
 "Sylvie|Laissez-le dormir. Il a toujours eu le sommeil lourd."],ch:[]}
};
["veille5","dort5","oceane5","sylvie5","poubelle5"].forEach(k=>STORY5[k].versSi=s=>APRES5(s,k));

// l'heure de chaque visite dépend de l'ordre
const H5={veille5:["21 h 00","21 h 50","22 h 30"],dort5:["20 h 55","21 h 50","22 h 30"],oceane5:["21 h 05","21 h 50","22 h 30"],sylvie5:["21 h 10","21 h 50","22 h 30"],poubelle5:["21 h 15","21 h 50","22 h 30"]};
const RANG5=(s,k)=>{const l=[...new Set(s.hist.map(h=>h[0]).filter(x=>H5[x]))],i=l.indexOf(k);return Math.min(2,i<0?l.length:i)};
for(const k in H5)Object.defineProperty(STORY5[k],"h",{enumerable:true,get(){try{return H5[k][RANG5(JEU.S.s,k)]}catch{return H5[k][0]}}});
Object.defineProperty(STORY5.hub5b,"h",{enumerable:true,get(){try{return JEU.S.s.f.tard5?"22 h 15":"21 h 35"}catch{return "21 h 35"}}});
/* ---------------- liens, souvenirs, pistes ---------------- */
Object.assign(self.DEDUC,{
 deuxEndroits:{de:[["dormir","plaquette"],["ail","filmPli"]],n:"Il y en a peut-être un deuxième",t:"Un comprimé pour dormir dans le pilulier. Et quelqu'un a écrasé quelque chose, puis ouvert le bol du soir. Ce n'est pas un hasard, c'est une précaution.",ou:"À utiliser quand Didier aura la cuillère en main."},
 horloge:{de:[["regards"],["ail","filmPli","compoteSoir","odeur","presse"]],n:"Personne ne regardait Didier",t:"L'une surveillait l'heure, l'autre surveillait le bol, et le troisième ne voulait rien voir. Chacun attendait quelque chose.",ou:"À dire à Océane, sous l'auvent."},
 efface:{de:[["lunesParties"],["marque","troisLunes","plaquette","photoJanvier"]],n:"Quelqu'un range derrière lui",t:"Les vrais comprimés sont revenus cette nuit. Quelqu'un sait que tu as vu les lunes, et ne veut pas qu'un autre les voie lundi.",ou:"À utiliser tout de suite, devant le pilulier ouvert."}
});
Object.assign(self.SOUV,{
 premiere:["Le rideau aux cerises","photo","Un petit bout de tissu avec des cerises. C'était le rideau arrière d'une 4L beige et rouille, la première voiture de Didier."],
 taxi:["Le taxi du samedi soir","photo","Didier dort au volant de la 4L, sur un parking de bal, un cours de mécanique ouvert sur les genoux. C'est Sylvie qui a pris la photo, en sortant."]
});
{const A={fixe5:"Il faut avoir rebranché le téléphone de l'entrée.",jardin5:"Va téléphoner au fond du jardin.",texto5:"Va téléphoner au fond du jardin.",titouan5:"Appelle la pharmacie.",haut5:"Dis-le devant tout le monde.",avale5:"Porte le plateau.",goute5:"Goûte la compote.",renverse5:"Un coup de coude.",yucca5:"Il faut que Didier te fasse confiance.",souper5:"Passe à table.",veille5:"Il ne faut pas que Didier dorme.",dort5:"Didier doit avoir avalé quelque chose.",dors5:"Goûte la compote.",lampe5:"Dans le noir, regarde vers la table.",noir5:"Dans le noir, regarde vers l'évier.",poubelle5:"Regarde ce qu'on a jeté."};for(const k in A)STORY5[k].aide=A[k]}
