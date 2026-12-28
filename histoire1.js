// Chapitre 1 : « Les clés ». Texte et choix. Un battement = "texte", "Nom|texte", "@image" (change l'image) ou [condition, battement, ...]
// Une scène à questions (max) repropose ses choix jusqu'à la limite, puis va à « to ».
const F=k=>s=>!!s.f[k],NON=k=>s=>!s.f[k];
const INDICES={
 page:["Le bout de papier","Un petit morceau de feuille à carreaux, resté dans la spirale du cahier. On lit « le bl » et rien d'autre."],
 poubelle:["Les confettis","Dans la poubelle de la cuisine, des petits ronds de papier arrachés à une spirale. Le cahier de Didier est à spirale."],
 banque:["Le rendez-vous","Didier a rendez-vous à la banque lundi à 14 h. C'est écrit au crayon, à l'intérieur d'un paquet de cigarettes."],
 rampe:["La barre d'appui","Dans la salle de bains, la barre près des toilettes bougeait. Deux vis sur quatre."],
 mots:["Les mots fléchés","Fabienne, l'aide d'avant, a laissé son magazine, ses lunettes et ses chaussons. On ne part pas en maladie sans ses lunettes."],
 ticket:["Le ticket de Vernon","Sylvie a un ticket d'une pharmacie de Vernon, à quarante kilomètres. Il y en a une au bout de la rue."],
 avant:["L'écriture de Fabienne","Dans le cahier de Fabienne : jusqu'à la fin janvier, Didier se levait à sept heures. Depuis, elle notait presque chaque matin : « dur à réveiller »."],
 cles:["Les clés de Fabienne","Le manteau de Fabienne est resté dans l'entrée, avec ses clés de maison dans la poche."],
 marque:["Le rond blanc","Le petit comprimé rond et blanc du vendredi soir porte une lune gravée au dos."],
 heure:["Quarante-quatre minutes","Vendredi, Didier a pris ses comprimés à 20 h 03. À 20 h 47, il n'arrivait plus à parler correctement."],
 trois:["Trois gorgées","Didier avait quatre comprimés dans la main. Il a avalé trois fois."],
 fabienne:["Fabienne","C'est l'aide à domicile que tu remplaces. Elle vient depuis septembre. D'après Karine, elle est malade. D'après Didier, elle venait même avec de la fièvre."],
 stage:["Le stage d'Océane","À table, Océane a parlé d'un stage qui commence lundi. Dehors, elle a dit qu'elle n'avait rien de prévu cette semaine."],
 lundi:["Lundi, 10 h","Un médecin vient à la maison pour voir si Didier peut encore décider pour lui-même."],
 retard:["Madame Jouve","Dans ta mission d'avant, tu as signé une prise de médicament avant de la donner. Elle s'est endormie sans l'avoir pris."]
};
const PERSOS={
 didier:["Didier","61 ans, ancien garagiste. Il a eu un AVC en juin. Sa main droite ne serre plus bien.","fenetre"],
 sylvie:["Sylvie","57 ans, sa sœur. Elle a un restaurant et s'occupe de tout ici : les papiers, les repas, les rendez-vous.","entree"],
 oceane:["Océane","19 ans, sa fille, en école d'infirmière. Elle rentre le week-end.","oceane"],
 titouan:["Titouan","14 ans, le fils de Sylvie. Il n'enlève pas son bonnet à table.","table"],
 bilal:["Bilal","14 ans, le voisin. Il répare une mobylette dans le garage avec Didier.","diner"],
 karine:["Karine","Ta responsable à l'agence. Elle mange toujours quelque chose au téléphone.","voiture"]
};
const STORY={
/* ------------------------------------------------ */
voiture:{n:"Dans la voiture",h:"17 h 52",img:"voiture",c:0,r:1,amb:"pluie",t:[
 "Tu as onze minutes d'avance. Tu restes dans la voiture, le chauffage à fond, à regarder un pavillon où toutes les lampes sont allumées.",
 "Sur le côté, il y a un vieux garage avec une enseigne qu'on n'a pas démontée. GARAGE LACAZE. Il manque le Z.",
 "Ton téléphone vibre. C'est Karine, de l'agence.",
 "Karine|T'y es ? Dis-moi que t'y es.",
 "Karine|Bon. Didier Lacaze, 61 ans, AVC en juin. Il marche, il parle, il râle. Tu dors sur place jusqu'à lundi midi. Les repas, la toilette s'il veut bien, les médicaments. C'est l'infirmière qui remplit le pilulier, toi tu donnes et tu notes.",
 "Karine|Tu notes TOUT. Le cahier, c'est ce qui te protège. Si c'est pas écrit, c'est pas arrivé.",
 "Derrière elle, un autre téléphone sonne. Elle mange quelque chose de croquant."],
 max:3,to:"portail",fin:"Karine|Faut que je te laisse, j'ai Madame Ferrand qui a encore perdu son dentier. Allez, courage !",
 ch:[{l:"« Pourquoi c'est pas l'aide habituelle ? »",i:"fabienne",r:["Karine|Fabienne ? Malade.","Karine|Enfin, malade. Arrêtée. Ça s'est fait hier, c'est pour ça que je t'appelais à vingt-deux heures, je m'excuse encore.","Elle a dit ça très vite."]},
  {l:"« Il est comment, avec les gens ? »",r:["Karine|Pénible. Mais marrant. Fabienne l'adorait.","Karine|La sœur est très présente. Sylvie. C'est elle qui paie les factures, alors tu dis oui à Sylvie, d'accord ?"]},
  {l:"« Trois jours sans relève, c'est légal ? »",r:["Un temps. Elle avale.","Karine|Nadia passe samedi et dimanche après-midi, quatre heures, tu sors, tu fais ce que tu veux. Je te l'avais dit, non ?","Karine|Je te l'avais pas dit. Ben voilà, je te le dis."]}]},

portail:{n:"L'infirmière",h:"17 h 58",img:"portail",c:1,r:1,amb:"pluie",t:[
 "Une petite voiture blanche bloque l'entrée, moteur allumé, essuie-glaces en marche. Une femme en doudoune bleue sort de la maison en courant, une mallette sur la tête.",
 "Christelle|Vous êtes le week-end ? Christelle, l'infirmière. Je bouge, je bouge.",
 "Elle fouille ses poches. Les clés sont dans sa main.",
 "Christelle|Le pilulier est fait pour la semaine. Le matin, le soir, tout est dans les cases. L'ordonnance est scotchée dans le placard. Vous vérifiez, vous donnez, il râle, vous signez."],
 ch:[{l:"« Rien de spécial à savoir ? »",to:"fenetre",f:"demandeInf",r:["Christelle|Non, non. Enfin…","Elle regarde la maison, puis sa montre.","Christelle|Il est plus fatigué le matin, en ce moment. J'en ai parlé à sa sœur, elle m'a dit que c'était le temps. C'est vrai qu'il fait un temps pourri.","Christelle|J'ai encore six passages. Bon courage, hein !"]},
  {l:"« Vous revenez quand ? »",to:"fenetre",f:"demandeRetour",r:["Christelle|Lundi matin, sept heures. Avant le médecin.","« Quel médecin ? » Elle est déjà assise, la vitre à moitié remontée.","Christelle|Sylvie va vous expliquer !"]},
  {l:"La laisser partir, il pleut",to:"fenetre",r:["Tu lui fais signe d'y aller. Elle joint les deux mains comme si tu venais de lui sauver la vie, et elle cale en première."]}]},

fenetre:{n:"La place de parking",h:"18 h 01",img:"fenetre",c:2,r:1,amb:"pluie",t:[
 "Tu te gares là où elle était. À la fenêtre du salon, un homme en casquette te regarde faire. Il soulève un coin du rideau avec une canne.",
 "Tu coupes le moteur. Il secoue la tête.",
 "Il te fait signe : à gauche. Encore. Non, l'autre gauche."],
 ch:[{l:"Reculer et te garer comme il veut",mini:"creneau",to:"entree",tr:{didier:1},f:"gare",m:"Didier s'en souviendra.",r:["Tu coupes le moteur. Derrière la vitre, la canne redescend.","Il a l'air presque content. Tu es exactement au même endroit, mais plus droit."]},
  {l:"Couper le contact et sortir",to:"entree",tr:{didier:-1},r:["Tu sors sous la pluie avec ton sac. Le rideau retombe d'un coup.","De près, tu vois une grosse tache d'huile sous ta voiture. C'est là qu'il ne voulait pas que tu te mettes."]},
  {l:"Lui montrer ta place de parking en pouce levé",to:"entree",tr:{didier:1},f:"pouce",r:["Tu lèves le pouce, l'air de rien, avec une roue sur la pelouse.","Il te regarde longtemps. Puis il lève le sien, lentement. Tu ne sais pas du tout si c'est gentil."]}]},

entree:{n:"Sylvie",h:"18 h 04",img:"entree",c:3,r:1,amb:"maison",sfx:"porte",t:[
 "Sylvie|Ah, enfin ! Non, pardon, vous êtes à l'heure. C'est moi. Entrez, entrez, gardez vos chaussures. Non, enlevez-les, il a plu.",
 "Elle a les lunettes sur la tête et une autre paire autour du cou. Elle sent la friture et le savon.",
 "Sylvie|Sylvie, la sœur. J'ai le service à vingt heures trente, je tiens Le Relais, sur la place, vous avez dû passer devant. Donc on va faire vite et bien.",
 "Elle parle en marchant. Tu la suis en chaussettes.",
 "Sylvie|Là, le compteur, il saute si on fait tourner le four et la bouilloire. Là, votre chambre. Là, la salle de bains, il se lave seul, il dit. Là, le bureau, c'est fermé, c'est que de la paperasse. Et là, la cuisine."],
 ch:[{l:"La suivre dans la cuisine",to:"cuisine",sec:1},
  {l:"« Il est où, votre frère ? »",to:"cuisine",f:"demandeFrere",tr:{sylvie:-1},r:["Sylvie|Dans le salon. Il fait semblant de regarder la télé.","Elle baisse la voix, alors que la porte est ouverte.","Sylvie|Je préfère vous parler avant. Après il coupe tout le monde.","Depuis le salon, une voix d'homme.","Didier|J'ai rien dit !"]}]},

cuisine:{n:"Le placard",h:"18 h 09",img:"cuisine",c:4,r:1,amb:"maison",t:[
 "Le placard au-dessus du micro-ondes est fermé par un petit cadenas à vélo. Sylvie fait le code sans se cacher : 1, 9, 6, 5.",
 "Sylvie|L'année de naissance de Didier. Comme ça je m'en souviens et lui aussi, mais il n'arrive plus à tourner les molettes.",
 "Dedans, il y a des boîtes de médicaments, un pilulier bleu avec les jours de la semaine et un cahier à spirale.",
 "Sylvie|Matin, soir. Vous prenez la case, vous comparez à la feuille, il avale devant vous. Et vous écrivez. Moi je passe tous les jours et je lis tout. C'est pas pour surveiller, c'est pour suivre.",
 "Son téléphone sonne. Elle regarde l'écran, retourne l'appareil et le pose contre le grille-pain."],
 max:3,to:"salon",fin:["Le téléphone recommence à vibrer.","Sylvie|Bon. Venez, je vous présente le monstre."],
 ch:[{l:"« Pourquoi un cadenas ? »",f:"cadenas",r:["Sylvie|En décembre, il a pris deux fois ses comprimés du matin. Ou zéro fois. On n'a jamais su.","Sylvie|Il disait qu'on lui en avait changé un. Il l'a dit à la pharmacienne, au facteur, au monsieur des compteurs.","Elle rit un peu. Ses yeux ne rient pas, elle a surtout l'air de mal dormir."]},
  {l:"« Il vient pour quoi, le médecin, lundi ? »",si:F("demandeRetour"),i:"lundi",f:"saitLundi",tr:{sylvie:-1},r:["Elle s'arrête, la main sur le cadenas.","Sylvie|Qui vous en a parlé ? Christelle. Évidemment.","Sylvie|C'est un certificat. Pour que je puisse signer à sa place quand il n'est pas en état. L'assurance, la mutuelle, tout ça. Ne lui en parlez pas ce soir, il va s'énerver et c'est vous qui dormez là."]},
  {l:"« Il a des habitudes, le soir ? »",r:["Sylvie|Il mange à dix-neuf heures quinze. Pas trente. Le jeu à la télé, puis il vous dit qu'il n'est pas fatigué, puis il dort dans le fauteuil.","Sylvie|Pas de café. Pas de sel en plus. Pas de téléphone après vingt heures, il appelle des gens."]},
  {l:"« Vous avez l'air de porter beaucoup de choses. »",tr:{sylvie:1},f:"gentilSylvie",m:"Sylvie s'en souviendra.",r:["Elle ouvre la bouche, puis elle essuie le plan de travail qui est déjà propre.","Sylvie|C'est mon frère.","Sylvie|Personne ne me dit jamais ça, vous savez. On me dit « tu devrais dormir ». Merci, j'y avais pas pensé."]}]},

salon:{n:"Didier",h:"18 h 17",img:"didier",c:5,r:1,amb:"tele",t:[
 "Il est dans un fauteuil jaune qui a dû être beau en 1978. Une chaussette au pied, l'autre sur le genou.",
 "Sylvie|Didier, c'est la personne de l'agence. {p}.",
 [F("gare"),"Didier|Au bout de trois fois, j'ai cru qu'on allait y passer la nuit."],
 [F("pouce"),"Didier|Le pouce. J'ai trente-cinq ans de métier et on me met un pouce."],
 [s=>!s.f.gare&&!s.f.pouce,"Didier|Tu vas avoir de l'huile plein les pneus. Mais bon, on n'écoute pas les handicapés."],
 "Il tend la main droite, puis il s'aperçoit que c'est la droite. Elle reste à mi-chemin, les doigts un peu repliés."],
 ch:[{l:"Tendre ta main gauche",to:"chaussette",tr:{didier:1},f:"gauche",m:"Didier s'en souviendra.",r:["Il regarde ta main gauche. Il change de main sans rien dire et il serre beaucoup trop fort.","Didier|Celle-là, elle marche."]},
  {l:"Prendre doucement sa main droite",to:"chaussette",tr:{didier:-1},f:"droite",r:["Tu la prends dans les tiennes. Il la retire aussitôt.","Didier|C'est pas un oiseau.","Sylvie|Didier.","Didier|Quoi ? C'est pas un oiseau."]},
  {l:"Faire comme si de rien n'était",to:"chaussette",r:["Tu poses ton sac et tu dis bonsoir. La main redescend sur l'accoudoir, toute seule.","Didier|Bonsoir."]}]},

chaussette:{n:"La chaussette",h:"18 h 21",img:"chaussette",c:6,r:1,amb:"tele",mini:"attente",t:[
 "Sylvie repart à la cuisine sortir le gratin. Tu l'entends ouvrir et fermer des placards.",
 "Didier attrape la deuxième chaussette avec sa main gauche et se penche. Il ne te demande rien."],
 etapes:["Il ouvre la chaussette avec les dents.","Il la pose par terre et il essaie de viser avec le pied.","Il a attrapé deux orteils. Il jure contre le petit.","Il s'arrête pour souffler. Il regarde la télé, comme si c'était prévu.","Il y retourne. Le talon est sur le dessus, mais elle avance."],
 ch:[{l:"L'aider",to:"apres",tr:{didier:-1},f:"aide",r:["Tu t'accroupis et tu tires sur la chaussette. Ça prend trois secondes.","Il regarde son pied, puis toi.","Didier|Ben voilà. C'est réglé.","Il ne dit plus rien pendant un moment."]},
  {l:"Le laisser finir",to:"apres",auto:1,tr:{didier:1},f:"attendu",m:"Didier s'en souviendra.",r:["Il finit. Le talon est à l'envers. Il lève la jambe pour admirer.","Didier|Six minutes. En décembre, j'en mettais vingt.","Didier|Ma sœur, elle me les met avant que j'aie le temps de dire ouf. Je dis pas merci, elle croit que je suis mal élevé."]}]},

apres:{n:"Une demi-heure",h:"18 h 31",img:"didier",c:7,r:1,amb:"tele",t:[
 "On cogne à la vitre du garage, de l'autre côté du mur. Trois coups.",
 "Didier|C'est le gamin d'à côté. On a une mobylette en cours. Je lui ai dit dix minutes, il faut que je lui montre un truc.",
 "Il a déjà la main sur sa canne. Le couloir du garage est froid, avec deux marches.",
 "Sylvie|Tu restes assis, Didier ! Il fait quatre degrés là-dedans !",
 "Il te regarde. C'est à toi qu'il demande."],
 ch:[{l:"« Dix minutes. Je viens avec vous. »",to:"garage",tr:{didier:1,sylvie:-1},f:"garage",m:"Sylvie s'en souviendra.",r:["Didier|Tu vois, Sylvie ? C'est médical.","Dans la cuisine, un plat se pose un peu fort."]},
  {l:"« Demain. Il fait trop froid. »",to:"album",tr:{didier:-1,sylvie:1},f:"pasgarage",r:["Il se rassoit. Ça prend plus de temps que pour se lever.","Didier|Va lui dire, alors. Il attend.","Tu ouvres la porte du fond. Un garçon en doudoune orange hausse les épaules et repart en courant sous la pluie."]}]},

garage:{n:"La mobylette",h:"18 h 34",img:"garage",c:8,r:0,amb:"garage",t:[
 "Ça sent l'essence et le chien mouillé. Il n'y a pas de chien. Au milieu, sous un néon, une mobylette bleue est posée sur deux caisses de bière.",
 "Bilal|Elle démarre, elle tousse, elle crève. Comme ma tante.",
 "Didier|T'as nettoyé le gicleur ?",
 "Bilal|J'ai soufflé dedans.",
 "Didier|Il a soufflé dedans.",
 "Didier s'assoit sur un pneu, à côté du moteur. Il ne cherche plus ses mots. Il dit flotteur, pointeau, ressort, il montre du bout de la canne, et sa main gauche dévisse toute seule."],
 max:3,to:"carbu",fin:"Didier|Allez, on remonte le carbu avant que ma sœur débarque.",
 ch:[{l:"« Il est toujours comme ça, ici ? »",f:"bilalNormal",r:["Tu as demandé ça tout bas à Bilal.","Bilal|Normal, quoi. Après manger il est bien. Le matin c'est mort, il m'appelle Jean-Marc.","Bilal|Y a pas de Jean-Marc."]},
  {l:"Tenir la lampe",tr:{didier:1,bilal:1},r:["Didier|Plus haut. Non. Là. Bouge plus.","Tu ne bouges plus pendant trois minutes. Il remonte le carburateur d'une main, Bilal fait l'autre.","Didier|Fabienne, elle tenait la lampe comme ça. Très bonne lampe, Fabienne."]},
  {l:"« Vous l'avez trouvée où, cette mobylette ? »",f:"bilalMob",tr:{bilal:1},r:["Bilal|Elle était à son frère. Enfin à… Elle est à lui.","Didier|Elle est à moi. Je lui donne quand elle roule et quand il a quatorze ans.","Bilal|J'AI quatorze ans.","Didier|Alors quand elle roule.","Bilal regarde ses baskets. Il y a de la boue fraîche dessus, et aussi sur les pneus de la mobylette."]}]},

carbu:{n:"Le carburateur",h:"18 h 45",img:"garage",c:9,r:0,amb:"garage",mini:"carbu",t:[
 "Didier pousse un chiffon vers toi, avec quatre pièces dessus. Sa main droite reste sur son genou.",
 "Didier|À toi. J'ai qu'une main et lui, il a des gants de ski.",
 "Didier|Je le dis une fois. Le gicleur en premier, tout au fond. Après le flotteur. Après la cuve, qui ferme le tout. Et la vis en dernier, sinon t'as de l'essence plein les chaussures."],
 ch:[{l:"Remonté du premier coup",to:"sauce",auto:1,tr:{didier:1,bilal:1},f:"carbuParfait",m:"Didier s'en souviendra.",r:["Bilal donne un coup de pédale. Ça tousse, ça crache un nuage bleu, et ça tourne. Quatre secondes. Puis plus rien.","Bilal|QUATRE SECONDES !","Didier|Je t'embauche.","Didier|Et si ma sœur demande, on faisait de la rééducation."]},
  {l:"Remonté, avec quelques essais",to:"sauce",auto:1,tr:{bilal:1},f:"carbuEssais",r:["Bilal donne un coup de pédale. Ça tousse. Une goutte d'essence tombe sur ta chaussette.","Didier|C'est pas grave. Le premier que j'ai monté, il a pris feu.","Bilal te regarde avec beaucoup de respect.","Didier|Si ma sœur demande, on faisait de la rééducation."]}]},

album:{n:"Les voitures",h:"18 h 34",img:"album",c:8,r:2,amb:"tele",t:[
 "Il boude quatre minutes. Puis il te montre une photo du bout de la canne.",
 "Didier|Celle-là, une 504. Le type me l'a amenée en 91, elle avait dormi dans un étang.",
 "Didier|Elle est repartie en roulant. Il a jamais payé, d'ailleurs.",
 "Sur le buffet, il y a neuf photos. Sept voitures, une petite fille avec une clé à molette plus grande qu'elle, et une femme qu'on a coupée d'un coup de ciseaux. Il reste sa main sur l'épaule de la petite."],
 max:3,to:"sauce",fin:"Didier|Bon. On mange dans combien ? Quinze ? On mange toujours à quinze.",
 ch:[{l:"« C'est votre fille ? »",f:"parleOceane",tr:{didier:1},r:["Didier|Océane. Elle fait infirmière. Enfin l'école.","Didier|Elle savait changer une roue à huit ans. Maintenant, elle a peur quand je me lève pour pisser."]},
  {l:"« Et là, c'était qui ? »",tr:{didier:-1},r:["Tu montres la main sans bras.","Didier|Corinne. Elle vit à Pau avec un dentiste.","Didier|C'est pas moi qui ai coupé, c'est la petite. Moi j'aurais fait plus droit."]},
  {l:"« Vous vous souvenez de l'année, pour la 504 ? »",f:"teste",r:["Tu as demandé ça comme ça. Il te regarde par-dessous la casquette.","Didier|91. Mitterrand. On est vendredi, je m'appelle Didier et ça, c'est une canne.","Didier|Tu veux que je te compte à l'envers aussi ? La dame de l'hôpital, elle adorait."]}]},

sauce:{jeu:"vinaigrette",n:"La vinaigrette",h:"18 h 50",img:"cuisine",c:10,r:1,amb:"maison",t:[
 "Sylvie te met un bol et une fourchette dans les mains sans te demander ton avis.",
 "Sylvie|Vous savez faire une vinaigrette ? Tout le monde sait faire une vinaigrette. Moutarde d'abord.",
 "Elle épluche un oignon à une vitesse un peu inquiétante.",
 "Sylvie|Avant juin, il ne me laissait même pas entrer dans sa cuisine. Il mangeait des boîtes. Debout. Maintenant il me réclame du gratin, et après il dit que c'est fade.",
 "Sylvie|Le docteur nous a dit : il récupérera beaucoup, ou il récupérera un peu. Merci, docteur.",
 "Elle jette les épluchures à côté de la poubelle. Elle les regarde par terre un moment avant de se baisser."],
 max:2,to:"table",fin:"Sylvie goûte ta vinaigrette avec le doigt. Elle rajoute du vinaigre sans faire de commentaire.",
 ch:[{l:"« Il récupère beaucoup, ou un peu ? »",f:"etatSylvie",r:["Sylvie|À Noël, beaucoup. Il marchait sans la canne, il parlait de rouvrir le garage. Rouvrir le garage, avec une main !","Sylvie|Depuis fin janvier, un peu.","Elle coupe l'oignon encore plus petit. Il n'y en a presque plus.","Sylvie|Je préférais Noël. Évidemment que je préférais Noël."]},
  {l:"« Vous faites ça seule ? »",tr:{sylvie:1},r:["Sylvie|Océane a ses études. Mon mari est parti s'installer à Dieppe pour réfléchir. Ça fait trois ans qu'il réfléchit.","Sylvie|Fabienne m'aidait bien. Bon. Elle avait ses idées.","« Quelles idées ? »","Sylvie|Des idées. Passez-moi le sel. Non, pas pour lui, pour l'eau des haricots."]},
  {l:"« Et cette maison, il compte la garder ? »",f:"maisonSylvie",tr:{sylvie:-1},r:["Le couteau s'arrête.","Sylvie|Pourquoi, il vous en a parlé ?","« Non. Elle est grande, c'est tout. »","Sylvie|Elle est très grande. Il y a un couple qui est venu la voir, en novembre. Ils avaient déjà choisi la couleur des volets.","Sylvie|Didier leur a montré le vide sanitaire pendant une heure. Ils n'ont jamais rappelé."]}]},

table:{n:"Six assiettes",h:"18 h 58",img:"titouan",c:11,r:1,amb:"maison",t:[
 "Quand la vinaigrette est prête, un garçon en bonnet rouge est déjà en train de mettre la table sans faire un bruit. Il pose chaque fourchette comme si elle allait exploser.",
 "Sylvie|Mon fils, Titouan. Il dit bonjour.",
 "Titouan|Bonjour.",
 "Sylvie sort fumer « deux secondes ». Par la fenêtre, tu la vois rappeler le numéro du grille-pain. Elle fait des allers-retours devant les poubelles.",
 "Titouan a mis six assiettes. Il en reprend une, il la regarde, il la remet.",
 "Titouan|Vous restez la nuit aussi ?"],
 ch:[{l:"« Oui, jusqu'à lundi. »",to:"oceane",r:["Il hoche la tête.","Titouan|C'est vous qui donnez les médicaments, alors. Pas maman.","Ce n'est pas vraiment une question. Il va chercher le pain."]},
  {l:"« Pourquoi, tu crois que je vais m'enfuir ? »",to:"oceane",tr:{titouan:1},f:"titouanRire",m:"Titouan s'en souviendra.",r:["Il sourit sans le faire exprès.","Titouan|Fabienne, elle disait qu'il ronflait tellement qu'elle dormait avec un casque de chantier.","Titouan|Elle vous a laissé un truc ? Fabienne ?","« Non. Quel truc ? »","Titouan|Rien. Je demande."]},
  {l:"L'aider à mettre la table",mini:"verres",to:"oceane",tr:{titouan:1},f:"titouanTable",r:["Vous finissez à deux. Il retourne vérifier le verre au lapin.","Titouan|Tonton, il veut que celui-là. Si on se trompe, il boit pas.","Titouan|Et il faut le regarder jusqu'au bout. Quand il avale. Fabienne regardait jusqu'au bout."]}]},

oceane:{n:"Le train de 18 h 22",h:"19 h 09",img:"oceane",c:12,r:1,amb:"maison",sfx:"porte",t:[
 "La porte d'entrée claque. Une fille aux cheveux trempés pose un sac de sport énorme au milieu du couloir.",
 "Océane|Le train s'est arrêté vingt minutes à cause d'un sanglier. Un sanglier, papa.",
 "Didier|Il allait où ?",
 "Océane|Mais j'en sais rien, il était mort.",
 "Elle l'embrasse sur la casquette. Puis elle te voit, et son visage change un peu.",
 "Océane|Ah. C'est pas Fabienne."],
 ch:[{l:"« Je remplace. Tu peux me dire tu. »",to:"diner",tr:{oceane:1},f:"tuOceane",r:["Océane|Océane. La fille. Je te serre pas la main, j'ai touché la barre du train.","Océane|Tu fais ça depuis longtemps ?","« Assez. » C'est à moitié vrai."]},
  {l:"« Personne ne t'a prévenue ? »",to:"diner",tr:{sylvie:-1},f:"prevenue",r:["Océane|Si, si. Enfin, tata m'a envoyé « tout est réglé pour le week-end ». J'ai cru qu'elle parlait du plombier.","Elle regarde vers la cuisine. Elle prend son téléphone, elle le range."]},
  {l:"Prendre son sac et le porter",to:"diner",tr:{oceane:1},r:["Il pèse une tonne.","Océane|C'est mes cours. Laisse, je vais… Bon, merci.","En le posant dans sa chambre, tu entends des cintres. Il y a beaucoup de vêtements, pour deux jours."],f:"sacLourd"}]},

diner:{n:"Dix-neuf heures quinze",h:"19 h 15",img:"diner",c:13,r:1,amb:"table",t:[
 "Le gratin fume au milieu. Sylvie sert tout le monde et ne s'assoit pas. Bilal est revenu « rendre une clé de douze » et il a une assiette devant lui, on ne sait pas trop comment.",
 "Sylvie|Y a pas de sel dedans, Didier, je te préviens.",
 "Didier|Je vois ça. On dirait que ça a été fait à l'hôpital.",
 "Bilal|Moi je trouve ça super bon, madame.",
 "Didier|Toi, tu mangerais le chien.",
 "Océane|On n'a pas de chien.",
 "Didier|Ben voilà.",
 "Tout le monde parle en même temps. Tu as hérité de la chaise qui boite."],
 max:3,to:"volets",fin:"Sylvie finit par s'asseoir au bord de sa chaise, son manteau déjà sur le dossier.",
 ch:[{l:"Interroger Océane sur son école",i:"stage",f:"ecole",r:["« Ça se passe bien, l'école ? »","Océane|Ouais, ouais. Là j'ai un stage qui commence lundi. En chirurgie.","Didier|Elle recoud des gens. Moi à son âge, je recousais des sièges.","Sylvie coupe son gratin en très petits carrés.","Sylvie|En chirurgie, c'est bien, ça. Tu nous raconteras."]},
  {l:"Demander à Sylvie comment marche le restaurant",f:"resto",r:["Sylvie|Ça va ! Ça va très bien. On a refait la cuisine.","Bilal|Ma mère elle croyait que c'était fermé.","Sylvie|C'est fermé le midi. C'est tout. C'est fermé le midi, c'est un choix.","Titouan regarde son assiette."]},
  {l:"Passer le sel à Didier en douce",tr:{didier:1,sylvie:-1},f:"sel",m:"Didier s'en souviendra.",r:["Tu pousses la salière derrière la carafe. Il la prend sans te regarder. On dirait qu'il a fait ça toute sa vie.","Sylvie|Didier.","Didier|C'est du poivre.","Océane|Papa, c'est écrit SEL dessus."]},
  {l:"Dire que le gratin est très bon",tr:{sylvie:1},r:["Sylvie|C'est la recette de maman. Elle mettait de la muscade.","Didier|Elle mettait du sel, aussi.","Sylvie rit pour la première fois. Elle a le même rire que lui, en plus court."]},
  {l:"Laisser parler, et regarder",f:"observe",r:["Tu manges et tu écoutes.","Océane n'a pas quitté son écharpe. Titouan compte quelque chose dans sa tête. Bilal prend du pain pour plus tard. Sylvie a retourné son téléphone, il s'est allumé quatre fois.","Didier te regarde regarder. Il te fait un clin d'œil."]}]},

volets:{n:"Les volets gris",h:"19 h 34",img:"diner",c:14,r:1,amb:"table",t:[
 "C'est Bilal qui lance le sujet, sans le savoir.",
 "Bilal|Ma mère, elle dit que vous allez vendre. Elle voudrait des voisins avec une piscine.",
 "Sylvie|Personne ne vend rien, mange.",
 "Didier|Ah bon ? Et les deux, là, avec leur nuancier ? Ils venaient pour le gaz ?",
 "Sylvie|C'était pour savoir combien ça vaut. On a le droit de savoir combien ça vaut.",
 "Didier|Gris. Ils voulaient des volets GRIS.",
 "Océane|Papa, une résidence avec un jardin, on en avait parlé, c'était pas idiot…",
 "Didier|Y a pas de fosse dans une résidence.",
 "Océane|Une fosse ?",
 "Didier|Pour les vidanges !",
 "Ils se tournent tous vers toi. C'est affreux, on dirait un jury de télé-crochet."],
 ch:[{l:"« C'est à lui de décider, non ? »",to:"trou",tr:{didier:1,sylvie:-1},f:"campDidier",m:"Didier s'en souviendra.",r:["Didier|Voilà !","Sylvie|Bien sûr que c'est à lui. Personne n'a dit le contraire.","Elle pose la cuillère de service.","Sylvie|Tant qu'il peut."]},
  {l:"« Une résidence, ça peut être bien aussi. »",to:"trou",tr:{didier:-1,sylvie:1,oceane:1},f:"campSylvie",m:"Didier s'en souviendra.",r:["Didier|Elle t'a payé combien ?","Il a dit ça en rigolant. Océane, elle, te regarde comme si tu venais d'ouvrir une fenêtre."]},
  {l:"« Moi, je suis là pour le gratin. »",to:"trou",tr:{titouan:1,bilal:1},r:["Bilal|Pareil.","Titouan rit dans son verre et en met partout. Ça fait du bien à tout le monde, sauf à la nappe."]}]},

trou:{n:"Le pain",h:"19 h 41",img:"trou",c:15,r:1,amb:"table",t:[
 "Didier|Et le train, alors, il avait du retard ?",
 "Océane pose sa fourchette.",
 "Océane|Papa. Le sanglier.",
 "Didier|Quel sanglier ?",
 "On n'entend plus que le frigo. Bilal arrête de mâcher.",
 "Sylvie met sa main sur celle de son frère, la droite. Elle te regarde, l'air de dire : voilà.",
 "Didier|Ah oui. Le sanglier.",
 "Il ne s'en souvient pas du tout. Ça se voit à la façon dont il sourit."],
 ch:[{l:"« J'oublie tout, le soir, moi aussi. »",to:"lundi",tr:{didier:1},f:"couvre",m:"Didier s'en souviendra.",r:["Didier|Voilà. Merci. Enfin quelqu'un qui suit.","Sylvie|C'est pas pareil.","Elle l'a dit gentiment. C'est ça qui est embêtant, elle a l'air de le penser."]},
  {l:"« Ça lui arrive souvent ? »",to:"lundi",tr:{didier:-1,sylvie:1},f:"lui",r:["Sylvie|Tous les jours, depuis trois semaines à peu près.","Didier|« Lui », il est assis là.","Tu t'excuses. Il fait un geste avec sa fourchette, comme pour une mouche."]},
  {l:"Demander du pain",to:"lundi",r:["« Je peux avoir le pain ? »","Cinq mains partent vers la corbeille en même temps. Le bruit revient d'un coup, un peu trop fort."]}]},

lundi:{n:"Le mot de trop",h:"19 h 48",img:"diner",c:16,r:1,amb:"table",t:[
 "Sylvie|Bon, le programme. Demain midi je fais un pot-au-feu, on mange tous ensemble. Dimanche, repos. Et lundi matin…",
 "Elle s'arrête. Océane la fixe.",
 "Didier|Et lundi matin quoi ?",
 "Sylvie|Rien. Lundi matin, c'est lundi matin."],
 ch:[{l:"« Un médecin passe à dix heures, non ? »",to:"plateau",tr:{didier:1,sylvie:-1,oceane:1},i:"lundi",f:"ditLundi",m:"Tout le monde s'en souviendra.",r:["Tu l'as dit d'une voix normale. Ça suffit.","Didier|Quel médecin ?",[F("demandeRetour"),"Sylvie te regarde. Elle avait demandé de ne rien dire."],"Sylvie|Un contrôle, Didier. Un simple contrôle.","Didier|J'en ai eu un en janvier. Il m'a dit « à dans six mois ».","Il repose son verre au lapin, très exactement au milieu de son rond.","Didier|On est pas en juillet."],si:F("demandeRetour")},
  {l:"Regarder Océane",to:"plateau",i:"lundi",f:"regardeOceane",r:["Elle te fait non de la tête, à peine. Pas maintenant.","Plus tard, en débarrassant, elle te glisse :","Océane|Y a un médecin lundi à dix heures. Pour les papiers. Il sait pas. Je voulais lui dire dans le train, mais bon, au téléphone il entend rien."]},
  {l:"« Je vous débarrasse ? »",to:"plateau",tr:{sylvie:1},f:"changeSujet",r:["Tu te lèves et tu empiles les assiettes. Sylvie te souffle un merci sans le son.","Didier te suit des yeux.","Didier|Pratique, les assiettes."]}]},

plateau:{n:"Les quatre comprimés",h:"19 h 55",img:"plateau",c:17,r:1,amb:"maison",mini:"plateau",t:[
 "Un, neuf, six, cinq. Le cadenas s'ouvre.",
 "La case du vendredi soir est pleine. L'ordonnance est scotchée à l'intérieur de la porte. À toi de vérifier."],
 ch:[{l:"Porter le plateau",to:"compte",auto:1,sec:1}]},

compte:{n:"Compte-les",h:"20 h 01",img:"compte",c:18,r:1,amb:"tele",t:[
 "Tu poses la soucoupe et le verre au lapin sur la petite table. Dans la cuisine, l'eau coule. Sylvie chante quelque chose sans les paroles.",
 "Didier ne regarde pas les comprimés. Il te regarde, toi. Puis la porte. Puis toi.",
 "Didier|Compte-les.",
 "Il a dit ça tout bas. Ce n'est plus la voix du type qui fait des blagues."],
 ch:[{l:"« Quatre. Comme sur l'ordonnance. »",to:"avale",r:["Didier|Quatre.","Didier|Ouais. C'est toujours le bon nombre."]},
  {l:"Les recompter devant lui, un par un",to:"avale",tr:{didier:1},f:"recompte",m:"Didier s'en souviendra.",r:["Un rose. Une gélule bleue. Un gros blanc. Un petit blanc.","Tu les fais glisser l'un après l'autre avec l'ongle. Il suit le dernier des yeux.","Didier|Fabienne aussi, elle a recompté."]},
  {l:"« Pourquoi vous me demandez ça ? »",to:"avale",f:"pourquoi",r:["Il ouvre la bouche. L'eau s'arrête dans la cuisine.","Sylvie|Tout va bien ?","Didier|On parle cinéma !","Et à toi, sans bouger les lèvres :","Didier|Plus tard."]}]},

avale:{n:"Le verre au lapin",h:"20 h 03",img:"compte",c:19,r:1,amb:"tele",t:[
 "Il prend les comprimés dans sa main gauche. Il ferme le poing, il penche la tête, il boit. Une gorgée. Deux. Trois.",
 "Il repose le verre et il ouvre la bouche comme chez le dentiste.",
 "Didier|Ça va, chef ?"],
 ch:[{l:"« Parfait. Merci. »",to:"cahier",r:["Il s'essuie la moustache. Sa main gauche va se ranger dans la poche de son gilet."]},
  {l:"« Vous avez bu trois fois. »",to:"cahier",tr:{didier:-1},i:"trois",f:"troisDit",m:"Didier s'en souviendra.",r:["Didier|Et alors ? J'en ai pris deux d'un coup. J'ai une grande gueule, on t'a pas dit ?","Il rit. Sa main gauche va se ranger dans la poche de son gilet."]},
  {l:"Ne rien dire, mais le garder en tête",to:"cahier",i:"trois",f:"troisTu",r:["Quatre comprimés, trois gorgées. On peut en avaler deux d'un coup, ça arrive.","Sa main gauche va se ranger dans la poche de son gilet. Elle y reste."]}]},

cahier:{n:"Ta première page",h:"20 h 08",img:"plateau",c:20,r:1,amb:"maison",mini:"cahier",avant:[
  ["Mercredi 20 janvier","Levé tout seul à 7 h. Café (un seul !!). Marche jusqu'au portail et retour. A refusé le dentiste.",1],
  ["Samedi 30 janvier","S'est rasé lui-même, une coupure. Garage 1 h avec Bilal. Mots fléchés : a trouvé « palourde » avant moi.",1],
  ["Vendredi 5 février","Dur à réveiller, 9 h 20. Bouche sèche. M'a appelée Corinne. Après midi, tout va bien. Bizarre.",0],
  ["Vendredi 12 février","Encore dur à réveiller. Sylvie dit que c'est la fatigue de l'hiver. J'ai demandé à Didier, il dit que c'est le petit blanc.",0],
  ["Mercredi 24 février","A bien mangé. A battu le candidat trois fois. Demain je vois C.",1]],t:[
 "Tu t'installes à la table de la cuisine avec le cahier. Sylvie essuie la même casserole depuis un moment.",
 "Les pages d'avant sont pleines d'une écriture ronde, avec des petits soleils quand la journée était bonne. C'est Fabienne. La dernière date, c'est mercredi."],
 ch:[{l:"Signer",to:"lit",auto:1,sec:1}]},

lit:{n:"Elle lit tout",h:"20 h 14",img:"lit",c:21,r:1,amb:"maison",t:[
 "Sylvie prend le cahier avant que l'encre soit sèche. Elle change de lunettes.",
 [s=>s.cahier.prise=="pris","Sylvie|« Traitement pris. » Très bien."],
 [s=>s.cahier.prise=="donne","Sylvie|« Donné. » Vous écrivez « donné », vous n'écrivez pas « pris » ?"],
 [s=>s.cahier.prise=="donne","Sylvie|Non, vous avez raison. C'est plus juste."],
 [s=>s.cahier.prise=="gorgees","Sylvie|« Trois gorgées pour quatre comprimés. » Vous avez l'œil, dites donc.","Elle relit la ligne. Elle a l'air contente, et tu ne sais pas pourquoi ça te gêne."],
 [s=>s.cahier.humeur=="confus","Sylvie|« A oublié une conversation du repas. » Oui. C'est bien de l'écrire. C'est dur à lire, mais c'est bien."],
 [s=>s.cahier.humeur=="clair","Sylvie|« Précis et de bonne humeur. » Ah bon.","Sylvie|Vous l'avez vu une soirée. Attendez demain matin."],
 [s=>s.cahier.humeur=="fatigue","Sylvie|« Fatigué en fin de repas. » C'est gentil, dit comme ça."],
 [s=>s.cahier.note=="compte","Son doigt s'arrête sur la dernière ligne.","Sylvie|Il vous a demandé de compter, à vous aussi. Dès le premier soir."],
 [s=>s.cahier.note=="compte","Sylvie|Il va vous dire qu'on lui change ses comprimés. Il l'a dit à tout le monde. S'il vous plaît, ne rentrez pas là-dedans, après il ne dort plus."],
 [s=>s.cahier.note=="medecin","Son doigt s'arrête sur la dernière ligne.","Sylvie|Ça, on ne l'écrit pas ici. Il tombe dessus et c'est moi qui passe le week-end à m'expliquer.","Elle barre la phrase, proprement, à la règle."],
 "Elle referme le cahier et le remet dans le placard. Cadenas. Elle tire deux fois dessus.",
 "Sylvie|Il faut que je file. Titouan reste dormir, il a sa chambre en haut. Océane prend sa douche, ça dure des heures. Vous pouvez souffler un peu."],
 ch:[{l:"Raccompagner Sylvie à sa voiture",to:"adieu",f:"suitSylvie"},
  {l:"Faire la vaisselle avec Titouan",to:"vaisselle",f:"suitTitouan"},
  {l:"Rejoindre Océane sur la terrasse",to:"terrasse",f:"suitOceane"}]},

adieu:{n:"Le coffre de Sylvie",h:"20 h 21",img:"adieu",c:22,r:0,amb:"pluie",t:[
 "Il ne pleut presque plus. Le coffre de Sylvie est plein de cageots vides et de nappes en papier.",
 "Sylvie|Je sais ce que vous pensez. Que je suis tout le temps sur son dos.",
 "Elle cherche son briquet. Elle le trouve, elle n'a plus de cigarettes.",
 "Sylvie|En juin, il est resté quatre heures par terre dans le garage. Quatre heures. C'est moi qui l'ai trouvé, je venais lui rendre un moule à tarte."],
 ch:[{l:"« Je comprends. Je vous appelle s'il y a quoi que ce soit. »",to:"tournee",tr:{sylvie:1},f:"appelSylvie",i:"ticket",m:"Sylvie s'en souviendra.",r:["Sylvie|Moi. Vous m'appelez moi. Pas l'agence, ils mettent deux heures à décrocher.","Elle écrit son numéro sur un ticket de caisse. Le ticket vient d'une pharmacie de Vernon, à quarante kilomètres. Elle en prend un autre et elle jette le premier dans le cageot."]},
  {l:"« Et Fabienne, elle a quoi exactement ? »",to:"tournee",tr:{sylvie:-1},i:"fabienne",f:"demandeFab",m:"Sylvie s'en souviendra.",r:["Sylvie|Le dos.","Elle ferme le coffre. Un cageot dépasse, elle rouvre, elle referme.","Sylvie|Le dos, et puis elle prenait un peu trop de place. Voilà. Bonne nuit."]},
  {l:"« Vous avez combien de couverts, ce soir ? »",to:"tournee",r:["Elle met un temps à comprendre la question.","Sylvie|Quatre. Enfin, quatre réservés. Il y a toujours du passage.","Elle démarre. Dans la rue, il n'y a pas une voiture."]}]},

vaisselle:{n:"La vaisselle",h:"20 h 21",img:"vaisselle",c:22,r:1,amb:"maison",t:[
 "Titouan lave, tu essuies. Il a remonté ses manches mais pas enlevé son bonnet.",
 "Titouan|Si quelqu'un fait un truc pas bien, mais pour une bonne raison, on doit le dire quand même ?",
 "Il frotte le plat à gratin comme s'il voulait passer à travers.",
 "Titouan|C'est pour un exposé."],
 ch:[{l:"« Ça dépend si quelqu'un a mal. »",to:"tournee",tr:{titouan:1},f:"titouanMal",m:"Titouan s'en souviendra.",r:["Il réfléchit. L'eau coule pour rien.","Titouan|Et si on sait pas s'il a mal ?","Tu n'as pas de réponse toute prête. Il a l'air de préférer ça."]},
  {l:"« C'est quoi, comme exposé ? »",to:"tournee",tr:{titouan:-1},f:"titouanExpose",r:["Titouan|D'histoire.","Il rince. Il te passe le plat, propre, et une fourchette encore sale.","Titouan|Laissez tomber."]},
  {l:"« Oui. Toujours. »",to:"tournee",f:"titouanToujours",m:"Titouan s'en souviendra.",r:["Titouan|Même si c'est quelqu'un qu'on aime bien ?","« Même. »","Il hoche la tête plusieurs fois. Il ne dit plus rien jusqu'à la dernière assiette. C'est la sixième, celle qu'il avait hésité à enlever."]}]},

terrasse:{n:"Sous l'auvent",h:"20 h 21",img:"terrasse",c:22,r:2,amb:"pluie",t:[
 "La douche coule à l'étage, mais Océane est dehors, sèche, sous l'auvent en plastique. Elle vapote un truc à la mangue.",
 "Océane|Dis pas à papa. Je fais couler l'eau pour avoir la paix.",
 "Océane|Il t'a fait le coup du « compte-les » ?",
 "Elle n'attend pas la réponse.",
 "Océane|La première fois, j'ai recompté avec lui pendant une heure. J'ai sorti toutes les boîtes. J'ai pris des photos. Y avait rien. Et le lendemain, il m'a appelée Corinne toute la matinée."],
 ch:[{l:"« Et si on le croyait, pour voir ? »",to:"tournee",tr:{oceane:-1,didier:1},f:"croire",m:"Océane s'en souviendra.",r:["Océane|Tu crois que j'ai pas voulu ?","Elle souffle un nuage de mangue vers les poubelles.","Océane|C'est plus simple de se dire qu'il y a un méchant. Mais non, y a juste mon père qui va pas bien."]},
  {l:"« Tu tiens le coup, toi ? »",to:"tournee",tr:{oceane:1},i:"stage",f:"oceaneOk",m:"Océane s'en souviendra.",r:["Océane|Ouais. Franchement, ça va. J'ai rien de prévu cette semaine, je vais rester un peu, je crois.",[F("ecole"),"À table, elle avait un stage qui commençait lundi."],"Elle entend ce qu'elle vient de dire. Elle range la vapoteuse.","Océane|Enfin, rien avant lundi, quoi."]},
  {l:"« Ces photos, tu les as encore ? »",to:"tournee",f:"photos",r:["Océane|Des boîtes ? Peut-être. Pourquoi ?","Elle fait défiler avec le pouce. Des chats, un quai de gare, un plat de pâtes.","Océane|C'était en janvier. Je te cherche ça demain, là j'ai plus de batterie."]}]},

tournee:{n:"Huit minutes",h:"20 h 32",img:"couloir",c:23,r:1,amb:"nuit",mini:"tournee",t:[
 "Didier est devant son jeu télévisé. Il crie les réponses avant le candidat et il a souvent raison.",
 "La demi-finale commence dans huit minutes et il veut que tu joues avec lui.",
 "Ça te laisse le temps de faire un tour. Pas de tout voir, et les couloirs de cette maison grincent."],
 pieces:{
  poubelle:{l:"La cuisine",d:"Sortir la poubelle",min:3,img:"cuisine",i:"poubelle",t:["Le sac est presque plein. En le soulevant, tu vois au fond des petits ronds de papier, comme ceux qui tombent quand on arrache une feuille à spirale.","Il y en a peut-être trente. Une page, donc. Ou deux."]},
  bureau:{l:"Le bureau",d:"C'est fermé, paraît-il",min:5,img:"bureau",i:"banque",t:["La porte n'est pas fermée, elle coince. Il faut la soulever un peu.","Des piles de courrier, bien droites, avec des étiquettes de Sylvie. EDF. MUTUELLE. IMPÔTS. Sur la pile BANQUE, il n'y a rien.","Dans le pot à crayons, un vieux paquet de cigarettes. Dedans, une écriture qui penche, faite de la main gauche : « Lundi 14 h Crédit rural. Mme Pasquier. NE RIEN DIRE A S. »"]},
  sdb:{l:"La salle de bains",d:"Vérifier avant la nuit",min:3,img:"sdb",i:"rampe",f:"rampe",tr:{didier:1},t:["Tu appuies sur la barre près des toilettes, comme quelqu'un qui se lève. Elle vient avec toi.","Il manque deux vis. Elles sont dans le porte-savon, bien rangées, comme si quelqu'un avait voulu s'en occuper plus tard.","Tu les remets avec une pièce de vingt centimes. Ce n'est pas parfait, mais ça tiendra jusqu'à demain."]},
  chambre:{l:"Ta chambre",d:"Poser enfin ton sac",min:3,img:"chambre",i:"mots",t:["Un lit une place, une couette avec des dauphins. Quelqu'un dormait ici mercredi.","Sous la chaise, une paire de chaussons. Sur la table de nuit, un magazine de mots fléchés et des lunettes de lecture.","Dans la grille, une seule définition n'est pas remplie. À côté, au stylo : « demander à C. pour le petit blanc »."]},
  entree:{l:"L'entrée",d:"Essayer le téléphone fixe",min:2,img:"entree2",f:"telephone",t:["Le téléphone fixe est sur le meuble, à côté d'un saladier de clés. Il n'y a pas de tonalité.","La prise est débranchée et posée derrière le meuble. La poussière est partout sauf dessus."]}},
 pris:["Du salon, Didier crie que ça commence. Tu refermes la porte derrière toi et tu tombes nez à nez avec Océane, une serviette sur la tête.","Océane|Tu cherches quelque chose ?","« Les toilettes. »","Océane|C'est la porte avec écrit WC dessus."],
 ch:[{l:"Retourner au salon",to:"quiz",auto:1,sec:1}]},

quiz:{n:"Plus vite que Didier",h:"20 h 39",img:"didier",c:24,r:1,amb:"tele",mini:"quiz",t:[
 "Il t'a gardé une place sur le canapé, en poussant trois télécommandes et un pull.",
 "Didier|Assis. C'est la demi-finale. On joue : si tu réponds avant moi, t'as le point. Si tu te trompes, c'est pour moi."],
 questions:[["Combien de cylindres a une 2 CV ?",["Deux","Quatre","Un seul"],0,"Didier|DEUX ! À plat ! Refroidis par l'air !"],
  ["Quel légume donne sa couleur au bortsch ?",["La carotte","La betterave","Le poivron"],1,"Didier|La betterave. Ma belle-mère. Tous les dimanches. J'en rêve encore."],
  ["Quelle ville accueille les 24 Heures en juin ?",["Reims","Dijon","Le Mans"],2,"Didier|LE MANS ! Sept fois j'y suis allé ! Une fois j'ai vu la course !"],
  ["Combien y a-t-il de dents chez un adulte, sagesse comprise ?",["28","32","36"],1,"Didier|Trente-deux. Enfin, ça dépend de l'adulte."],
  ["Quel animal est le symbole de Peugeot ?",["Le lion","Le cheval","Le taureau"],0,"Didier|Le lion. Le cheval, c'est ceux qui ont de l'argent."]],
 ch:[{l:"Battre Didier",to:"jeu",auto:1,f:"batDidier",tr:{didier:1},m:"Didier s'en souviendra.",r:["Didier|Mouais. T'as triché, mais je sais pas comment.","Il a l'air ravi. Ça fait sans doute longtemps que personne ne joue pour de vrai avec lui."]},
  {l:"Perdre contre Didier",to:"jeu",auto:1,f:"perdDidier",r:["Didier|Et avec une main !","Tu ne vois pas le rapport. Lui non plus. Il est très content.","Ce n'est pas quelqu'un qui perd la tête, ça. Pas à 20 h 40."]}]},

jeu:{n:"Le candidat de Limoges",h:"20 h 43",img:"didier",c:25,r:1,amb:"tele",t:[
 "Didier|Chut. C'est la finale. Lui, là, il est de Limoges, il sait rien.",
 "À la télé, l'animateur a une veste violette. « En mécanique, quelle pièce mélange l'air et l'essence dans un moteur ancien ? »",
 "Didier|LE CARBU !",
 "« Le… radiateur ? » dit le candidat de Limoges.",
 "Didier met sa main sur ses yeux. Il a l'air de souffrir pour de vrai.",
 "« Question suivante. Quel fleuve traverse Rouen ? »"],
 ch:[{l:"« La Seine ! »",to:"jeu2",tr:{didier:1},f:"joue",r:["Didier|Trop facile, ça compte pas.","Il compte quand même. Il a plié un doigt pour toi et trois pour lui."]},
  {l:"« La Loire ! », pour voir",to:"jeu2",f:"piege",r:["Il se tourne vers toi, très lentement.","Didier|La Loire. À Rouen.","Didier|T'es pas du coin, ou tu vérifies si j'ai encore ma tête ?","« La Seine », dit le candidat de Limoges. Même lui."]},
  {l:"Le laisser répondre",to:"jeu2",r:["Didier|La Seine. Je l'ai pêchée. J'ai sorti un vélo, une fois.","« La Seine », dit le candidat de Limoges.","Didier|Il a triché."]}]},

jeu2:{n:"La dernière question",h:"20 h 46",img:"tele",c:26,r:1,amb:"tele",t:[
 "« Pour la finale. En quelle année le mur de Berlin est-il tombé ? »",
 "Tu attends qu'il crie. Il ne crie pas.",
 "Didier|C'est…",
 "Sa tête descend un peu. Il la remonte. Le jingle joue, le candidat de Limoges a gagné une cuisine équipée.",
 "Didier|C'était quoi, la question ?",
 "Il y a cinq minutes, il répondait avant tout le monde. Là, il parle comme si sa langue avait gonflé."],
 ch:[{l:"Regarder l'heure",to:"coucher",i:"heure",f:"heure",r:["20 h 47. Il a pris ses comprimés à 20 h 03.","C'est peut-être juste la journée. Il a soixante et un ans, il s'est levé, il a crié sur un candidat. Les gens s'endorment devant la télé."]},
  {l:"« 1989. Vous le saviez. »",to:"coucher",tr:{didier:1},r:["Didier|Évidemment que je le savais. J'étais sous une R5 quand ils l'ont dit à la radio.","Il cherche la télécommande. Elle est dans sa main."]},
  {l:"« Allez, au lit. »",to:"coucher",r:["Didier|Je suis pas fatigué.","Il tend le bras pour que tu l'aides à se lever. Il n'a pas fait ça une seule fois de la soirée."]}]},

coucher:{n:"Pas fatigué",h:"20 h 58",img:"coucher",c:27,r:1,amb:"nuit",t:[
 "Dans le couloir, il s'appuie sur le mur, puis sur toi, puis sur le mur. Il dit qu'il n'est pas fatigué.",
 "Dans la chambre, il ne veut d'aide que pour les boutons du bas. Il pose sa casquette sur la lampe. Sans elle, il a l'air plus vieux, avec une marque rouge sur le front.",
 "Didier|Elle est où, Fabienne ?",
 "« Malade, on m'a dit. »",
 "Didier|Fabienne ? Elle est venue avec trente-neuf de fièvre. J'ai dû la mettre au lit, c'était le monde à l'envers.",
 [F("ditLundi"),"Didier|Et ton médecin, là, de lundi. T'as bien fait de le dire. Eux, ils croient que je suis sourd en plus."],
 "Il te montre la table de nuit.",
 "Didier|Laisse-moi un truc. Le téléphone de la cuisine, ou la clé du garage. N'importe quoi que je puisse prendre tout seul."],
 ch:[{l:"Lui laisser ton propre numéro et une clochette",to:"jardin",tr:{didier:1},f:"clochette",r:["Tu trouves une clochette de Noël dans le tiroir du buffet. Il la secoue. C'est horrible.","Didier|Tu vas le regretter.","Il la pose près de lui, bien au bord, à gauche."]},
  {l:"Lui donner la clé du garage",to:"jardin",tr:{didier:1,sylvie:-1},f:"cleGarage",m:"Didier s'en souviendra.",r:["La clé est dans le saladier de l'entrée. Il la prend et il la glisse sous son oreiller, comme une dent.","Didier|J'irai pas. C'est juste pour l'avoir."]},
  {l:"« Je ne peux pas, Didier. »",to:"jardin",tr:{didier:-1},f:"refuseCle",r:["Didier|Ouais. Tu peux pas.","Il se tourne vers le mur. Il a gardé ses chaussettes."]}]},

jardin:{n:"Au fond du jardin",h:"21 h 12",img:"jardin",c:28,r:1,amb:"vent",t:[
 "Le réseau ne passe qu'au fond du jardin, entre le composteur et un barbecue rouillé. Deux barres. Karine a appelé trois fois.",
 "Karine|Ah ! Alors ? Il t'a pas jeté sa canne ? Super.",
 "Karine|Dis, je remplis ton dossier, je suis en retard sur tout. Y a une case que j'ai jamais cochée. « Incident lors d'une mission précédente. » Je mets non ?",
 "Tu penses à Madame Jouve, en novembre.",
 "Tu avais signé le cahier d'avance, parce que tu avais les mains prises. Dix-neuf heures, traitement donné. À ton retour avec le verre d'eau, elle dormait. Tu l'as laissée dormir. Il ne lui est rien arrivé.",
 "Tu n'as rien dit à personne. La signature est toujours là-bas, dans un cahier que tout le monde peut lire.",
 "Karine|Allô ? Je mets non ?"],
 ch:[{l:"« Mets oui. Je t'explique. »",to:"escalier",big:1,tr:{karine:1},i:"retard",f:"passeDit",m:"Karine s'en souviendra.",r:["Tu racontes. Ça prend moins d'une minute. Karine ne mange plus.","Karine|D'accord.","Karine|Bon. C'est pas la fin du monde. Mais faut que je l'écrive, tu comprends, et là, chez les Lacaze, tu me fais zéro écart. Zéro.","Karine|Merci de me l'avoir dit. J'en ai une, elle a mis trois ans."]},
  {l:"« Mets non. »",to:"escalier",big:1,tr:{karine:-1},i:"retard",f:"passeCache",m:"Le dossier s'en souviendra.",r:["Karine|Parfait. Non. Coché. Tu me simplifies la vie.","Tu entends le clic de la souris.","Karine|Allez, dors. Et ferme bien le placard, hein."]}]},

escalier:{n:"Le verre d'eau",h:"21 h 26",img:"c1-verre",c:29,r:1,amb:"nuit",t:[
 "Tu rentres par la porte du fond. Dans le couloir, tu manques de marcher sur quelqu'un.",
 "Titouan est assis par terre, dos au mur, juste à côté de la porte de Didier. Il a un verre d'eau qu'il n'a pas bu.",
 "Titouan|J'avais soif.",
 "La cuisine est de l'autre côté de la maison.",
 "Titouan|Des fois, il respire bizarre. Alors j'écoute un peu. Et après je remonte."],
 ch:[{l:"T'asseoir à côté de lui",to:"page",tr:{titouan:1},f:"assisTitouan",m:"Titouan s'en souviendra.",r:["Le parquet est glacé. Vous écoutez. De l'autre côté de la porte, Didier ronfle comme un camion dans une côte.","Titouan|Là, c'est normal.","Au bout d'un moment, il ajoute :","Titouan|En janvier il ronflait pas comme ça. C'est depuis qu'il dort trop.","Il finit son verre d'un trait et il monte sans dire bonne nuit. À la moitié de l'escalier, il dit bonne nuit."]},
  {l:"« Ta mère sait que tu fais ça ? »",to:"page",tr:{titouan:-1},f:"mereTitouan",r:["Titouan|Non.","Titouan|Lui dites pas. S'il vous plaît. Elle va croire que…","Il se lève trop vite et renverse la moitié du verre. Tu essuies avec ta manche, puis il essuie avec la sienne.","Titouan|Elle va croire que je dors pas, c'est tout."]},
  {l:"« Va te coucher, je m'en occupe. »",to:"page",f:"occupeTitouan",r:["Titouan|Vous allez rester debout toute la nuit ?","« Non. Mais je dors juste à côté. »","Il regarde la distance entre les deux portes. Il compte les pas, tu vois ses lèvres bouger.","Titouan|Sept. OK."]}]},

page:{n:"La spirale",h:"21 h 34",img:"page",c:30,r:1,amb:"nuit",t:[
 "La maison dort. Tu reprends le cahier pour écrire l'heure du coucher. Un, neuf, six, cinq.",
 "Tu relis Fabienne. Mercredi : « A bien mangé. A battu le candidat trois fois. » Un soleil.",
 "Ensuite, c'est ta page à toi, vendredi.",
 "Il n'y a pas de jeudi.",
 "Tu passes le doigt dans la spirale. Des petits bouts de papier sont restés accrochés aux anneaux.",
 [s=>s.ind.includes("poubelle"),"Trente petits ronds, dans la poubelle. Voilà d'où ils venaient."] ],
 ch:[{l:"Rassembler les morceaux",to:"page2",mini:"morceaux",f:"morceaux",r:["« le bl »",
 [s=>s.ind.includes("mots"),"Le petit blanc. Elle voulait demander à C. pour le petit blanc."],
 [s=>s.ind.includes("marque")&&!s.ind.includes("mots"),"Il y a un comprimé blanc, dans la case du soir. Tu l'as eu entre les doigts. Il avait une lune au dos."]]},
  {l:"Laisser les morceaux où ils sont",to:"page2",f:"laisseMorceaux",r:["Tu souffles sur les anneaux. Un bout plus grand que les autres tombe sur la table. L'écriture est ronde.","« le bl »","Le bl… Le blé ? Le bloc ? Le blanc ?"]}]},

page2:{n:"Tu dors ?",h:"21 h 38",img:"c2-couloir",c:31,r:1,amb:"nuit",t:[
 "Dans le couloir, une latte grince.",
 [F("clochette"),"Puis, au fond de la chambre, la clochette de Noël."],
 [F("cleGarage"),"Puis une clé tourne, tout doucement, du côté du garage."],
 [F("refuseCle"),"Puis une porte s'ouvre. Quelqu'un marche, avec une canne, en essayant de ne pas la poser."],
 "Didier|Tu dors ?"],
 ch:[{l:"« Pas encore. »",to:"nuit",sec:1},{l:"Refermer vite le cahier",to:"nuit",f:"cacheCahier",r:["Tu le refermes et tu poses la main dessus. Il a vu. Il ne fait pas semblant de ne pas avoir vu.","Didier|Te fatigue pas. Il manque une page. C'est pas moi."]}]},

nuit:{n:"Ce que Didier raconte",h:"21 h 41",img:"nuit",c:32,r:1,amb:"nuit",t:[
 "Il est dans l'encadrement de la porte, en pyjama. Il se tient au mur. Il parle lentement, comme quelqu'un qui porte un plateau trop plein.",
 [F("refuseCle"),"Didier|J'ai pas de cloche, j'ai pas de clé, alors je suis venu. Ça m'a pris dix minutes."],
 [F("clochette"),"Didier|J'ai sonné ta saleté de cloche. J'ai eu le temps d'arriver avant toi."],
 [F("cleGarage"),"Didier|J'ai essayé la clé. Juste pour voir si elle marchait. Elle marche."],
 "Didier|Faut que je te dise avant de me rendormir. Demain matin, ce sera parti, je me connais.",
 "Didier|Jeudi, Fabienne a regardé mes comprimés comme tu regardes un ticket de caisse. Elle a dit : je vais à la pharmacie, j'en ai pour dix minutes.",
 "Didier|Elle est pas revenue."],
 max:2,to:"croire",fin:"Il ferme les yeux. Tu crois qu'il s'est endormi debout. Il les rouvre.",
 ch:[{l:"« Vous en êtes sûr ? C'était bien jeudi ? »",f:"doute",tr:{didier:-1},r:["Didier|Y avait du poisson. Jeudi, c'est poisson.","Didier|Tu vois, t'es bien, toi. Mais tu poses déjà les mêmes questions que ma sœur."]},
  {l:"« Sylvie dit qu'elle a mal au dos. »",f:"dos",r:["Didier|Le dos.","Didier|Elle m'a porté de la baignoire au lit en octobre, Fabienne. Elle a un dos de déménageur."]},
  {l:"« Vous avez essayé de l'appeler ? »",f:"appelFab",r:["Didier|Mon portable, Sylvie l'a mis à réparer. En décembre.","Didier|Le fixe, il marche plus depuis cette semaine. C'est la ligne, paraît.",[F("telephone"),"Tu revois la prise, débranchée, posée bien proprement derrière le meuble."]]},
  {l:"Lui avancer une chaise",tr:{didier:1},f:"chaise",m:"Didier s'en souviendra.",r:["Il s'assoit d'un coup. La chaise recule contre le frigo. Vous attendez tous les deux de voir si quelqu'un se réveille.","Didier|Merci.","C'est la première fois qu'il le dit."]}]},

croire:{n:"La question",h:"21 h 49",img:"nuit",c:33,r:1,amb:"nuit",t:[
 "Didier|Ils sont tous très gentils avec moi. T'as remarqué ? Même le boucher.",
 "Didier|Moi, je sais quand un moteur a un truc. Avant que ça casse, ça fait un bruit. Eh ben là, y a un bruit. Et on me dit que c'est moi.",
 "Didier|Alors je demande une fois. Est-ce que tu me crois ?"],
 ch:[{l:"« Oui. »",to:"manteau",big:1,tr:{didier:1},f:"croitDidier",m:"Didier s'en souviendra.",r:["Il hoche la tête longtemps, comme s'il vérifiait la réponse.","Didier|Bon. Alors demain, tu regardes la boîte. Pas la feuille. La boîte."]},
  {l:"« Je ne sais pas encore. »",to:"manteau",big:1,f:"saitPas",m:"Didier s'en souviendra.",r:["Didier|C'est honnête.","Didier|C'est chiant, mais c'est honnête. Demain, regarde la boîte. Pas la feuille. La boîte."]},
  {l:"« Je crois que vous avez besoin de dormir. »",to:"manteau",big:1,tr:{didier:-1},f:"croitPas",m:"Didier s'en souviendra.",r:["Il te sourit très poliment. C'est le même sourire que pour le sanglier.","Didier|Ça doit être ça."]}]},

manteau:{n:"Le portemanteau",h:"21 h 58",img:"manteau",c:34,r:1,amb:"nuit",fin:1,t:[
 "Tu le raccompagnes. Il dort avant que tu aies remonté la couverture.",
 "Il a dit une dernière chose, en passant dans l'entrée. Il a pointé sa canne vers le portemanteau.",
 "Didier|Dix minutes. Elle avait même pas pris son manteau.",
 "Tu fais le compte. Océane a gardé sa parka dans sa chambre. Sylvie est partie avec son imperméable. Le blouson de Titouan est sur la rampe.",
 "Il reste un manteau vert, avec une écharpe à fleurs enfoncée dans la manche.",
 [s=>s.ind.includes("mots"),"Les chaussons, les lunettes, les mots fléchés. Et maintenant le manteau, en février."],
 "Tu mets la main dans la poche droite. Un mouchoir. Un bonbon à la menthe.",
 "Et un trousseau de clés, avec un porte-clés en forme de tournesol. Quatre clés. Une étiquette sur la plus grande, de la même écriture ronde que dans le cahier.",
 "« Maison ».",
 "Fabienne est rentrée chez elle hier. Sans ses clés."],ch:[]}
};
if(typeof module!='undefined')module.exports={STORY,INDICES,PERSOS};
