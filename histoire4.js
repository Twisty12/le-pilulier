// Chapitre 4 : « Trois fois rien ». Samedi, de 13 h à 19 h. Même format que histoire3.js.
// Chargé après histoire-plus.js et avant plus.js.
const INDICES4={
 requete:["Trois fois rien","La feuille est une demande au tribunal. Sylvie veut pouvoir signer à la place de Didier, sur tous ses comptes, pour dix ans. Et elle demande qu'on ne l'entende pas."],
 videoMidi:["La vidéo de samedi, 13 h 40","Didier répond à toutes les questions, juste après le repas. Titouan a filmé. C'est la seule vidéo qui ne soit pas du matin."],
 compoteSoir:["Le bol du soir","La compote au nom de Didier est réservée au soir. À table, il a demandé à l'avoir pour le dessert, et Sylvie a dit non."],
 pasChange:["La pharmacie n'a rien changé","Madame Aubry donne les mêmes boîtes à Didier depuis juin. Même marque, même forme. Elle n'a rien changé."],
 saisie:["La chambre froide","Le Relais est fermé depuis mercredi. Un homme est venu reprendre la chambre froide. Il manque 34 000 €, et la date limite est mardi."],
 pageFab:["La page du jeudi","Fabienne a réécrit sa page de mémoire. Le petit blanc n'avait plus de trait, et elle a prévenu quelqu'un de la famille avant de partir pour la pharmacie."],
 kevin:["Samedi, 14 h 50, sans une faute","Didier a trouvé une panne à l'oreille, devant témoin, chez Kévin. La fiche porte l'heure et une signature."],
 erreur:["Le message envoyé par erreur","Sylvie t'a écrit en croyant écrire à quelqu'un d'autre : « Lundi c'est fini, je vous paie mardi. »"],
 carte:["La carte de son père","Océane a retiré 1 800 € avec la carte de Didier, à l'automne. Sylvie a payé le trou, et elle a gardé les tickets."],
 cours:["Le cours surligné","Dans la chambre d'Océane, un chapitre sur les médicaments qui endorment. « Confusion au réveil, bouche sèche » est surligné en jaune."],
 onzeVideos:["Onze matins","Titouan a filmé son oncle onze fois. Toutes les vidéos ont été prises avant neuf heures et demie."],
 filmPli:["Le film froissé","Le film du bol de compote était lisse à midi. Ce soir il est froissé, comme si quelqu'un l'avait enlevé puis remis. À côté, une petite cuillère avec un reste de poudre blanche."]
};
// ce qui aide Océane à ne pas signer
const TIENT=s=>["previensO","oceaneDoute","oceaneArgent","oceaneLune","ditTable","gardeFeuille"].filter(k=>s.f[k]).length+((s.tr.oceane||0)>=2?1:0);
// ce qui aide Karine à te croire
const CROIT=s=>["karineSait","karineFab","rap1Franc","rap2Franc","rap3Franc","rap4Franc","nadiaVoit"].filter(k=>s.f[k]).length-["rap1Ment","rap2Ment","rap3Ment","rap4Ment","karineRien"].filter(k=>s.f[k]).length;
const APPELE=s=>!!(s.f.ditTable||s.f.mefiante||s.f.priseVoiture||s.soup>=6);
const STORY4={
/* ---------------- à table ---------------- */
table4:{n:"Trois fois rien",h:"13 h 02",img:"c3-enveloppe",c:0,r:1,amb:"table",sfx:"vaisselle",jeu:"envers",t:[
 "Plus personne ne mange. Le pot-au-feu fume tout seul, au milieu.",
 [F("placeTitouan"),"Titouan a encore le doigt sur la feuille. Il ne lira pas la suite. Sa mère a posé sa main à plat dessus, très doucement.","Sylvie|C'est du jargon, mon grand. Mange, ça refroidit."],
 [s=>!s.f.placeTitouan&&!s.f.placeMoi,"Didier tient l'enveloppe à bout de bras. Ses lunettes sont dans l'autre pièce. Il plisse les yeux, et il ne lit que le gros titre.","Sylvie|Tous les papiers disent « tribunal », maintenant. Même pour un chat. Donne, tu vas mettre de la sauce dessus.","Elle récupère la feuille, et elle la pose devant Océane."],
 [F("placeMoi"),"La feuille est sortie de l'enveloppe, maintenant. Elle est entre l'assiette d'Océane et la tienne.","Sylvie|C'est un formulaire. Il y a une case, une date, et voilà."],
 "Bilal, qui n'aime pas les silences, demande si quelqu'un a déjà vu un sanglier en vrai. Didier en a vu un. Dans un moteur.",
 "Ça repart. Le sel passe, le pain passe, on parle du prix du fioul. Sylvie sert tout le monde deux fois.",
 "La feuille, elle, ne bouge pas. Pour toi, elle est à l'envers. Tu as déjà lu des ordonnances dans des positions pires que ça."],
 ch:[{l:"« Didier, cette feuille parle de vous. »",to:"eclat",big:1,f:"ditTable",tr:{didier:1,sylvie:-2},so:1,m:"Tout le monde s'en souviendra.",r:["Tu l'as dit entre deux bouchées, sur le ton de quelqu'un qui demande la moutarde.","La louche de Sylvie reste en l'air. Une goutte tombe sur la nappe, puis une autre.","Didier|Parle de moi comment ?"]},
  {l:"« Océane, tu m'aides à chercher le dessert ? »",to:"cellier",big:1,f:"prendOceane",tr:{oceane:1},m:"Océane s'en souviendra.",r:["Océane|Le dessert ? On a pas fini le…","Tu la regardes. Elle regarde la feuille. Elle se lève, avec le stylo dans une main et la feuille dans l'autre, comme si elle avait oublié de les poser.","Sylvie|Les poires sont dans le cellier, au fond ! Et tu me laisses le papier sur la table, ma puce !","Océane est déjà dans le couloir."]},
  {l:"Reprendre la louche, et garder un œil sur la feuille",to:"service",big:1,f:"sertTable",tr:{sylvie:1},r:["« Laissez, Sylvie. Vous n'avez rien mangé. »","Elle a l'air sincèrement surprise. On ne doit pas lui dire ça souvent.","Sylvie|Vous êtes un amour. Attention, le fond est brûlant."]},
  {l:"Ne rien dire",to:"service",mu:1,f:"taitTable",r:["Tu manges. Tu regardes. Tu te dis que tu parleras après, quand il y aura moins de monde.","Titouan te regarde ne rien dire. Il connaît bien, ça.","Sylvie|Vous me passez la louche ? Non, tenez, servez donc. Moi j'ai les bras en coton."]}]},

eclat:{n:"Debout",h:"13 h 11",img:"c4-eclat",c:1,r:0,amb:"maison",sfx:"claque",t:[
 "Didier s'est levé. Il lui faut la table et le dossier, mais il se lève. Il prend la feuille de la main gauche.",
 "Bilal pose ses lunettes de lecture devant lui sans qu'on lui demande. Il était allé les chercher.",
 "Didier|« … hors d'état de pourvoir seul à ses intérêts. »",
 "Il lit ça comme une notice. Il relit la ligne. On entend la pluie sur l'auvent.",
 "Didier|C'est qui, celui qui est hors d'état ? C'est moi ?",
 "Sylvie|C'est une formule, Didier. Ils mettent ça pour tout le monde.",
 "Didier|Et là, « dispense d'audition ». Ça veut dire qu'ils me demandent pas.",
 "Sylvie est toute blanche. Elle tient la louche contre son tablier, et ça fait une tache.",
 "Sylvie|Je voulais t'éviter ça. Exactement ça. Tu vois dans quel état tu te mets ?",
 [F("didierArgent"),"Didier|Dans l'état d'un gars à qui il manque neuf mille euros.","Personne ne bouge. Océane regarde sa tante. Elle attend que ce soit faux."]],
 ch:[{l:"« Il n'est pas énervé. Il pose une question. »",to:"examen",tr:{didier:1,sylvie:-1},f:"defendTable",m:"Didier s'en souviendra.",r:["Sylvie|Vous, vous êtes là depuis hier soir.","Didier|Depuis hier soir, et ça a déjà lu la feuille avant moi. Ça sait lire, au moins.","Il se rassoit. Il garde le papier sous sa main, bien à plat.","Didier|Océane signe rien. Pas aujourd'hui. Et maintenant je voudrais du fromage."]},
  {l:"Demander à Sylvie pourquoi lundi",to:"examen",tr:{didier:1},so:1,f:"pourquoiLundi",r:["Sylvie|Parce que le médecin est là lundi. Parce qu'il n'y a pas de place avant juin. Parce que j'ai téléphoné quarante fois !","Sa voix a grimpé d'un coup. Elle la redescend marche par marche.","Sylvie|Vous croyez que ça m'amuse ?","Le pire, c'est que non. Ça se voit, que non."]},
  {l:"Faire sortir les garçons",to:"examen",tr:{titouan:1,bilal:1},f:"sortGarcons",r:["« Venez, vous deux. On va voir si les poubelles sont rentrées. »","Bilal|Elles sont rentrées. Je les ai…","Titouan lui donne un coup de coude. Vous restez trois minutes sous l'auvent, à regarder des poubelles.","Titouan|Il est pas « hors d'état ». Il m'a battu aux dames mercredi.","Quand vous revenez, la feuille n'est plus sur la table. Personne ne vous dit où elle est."]},
  {l:"Ne rien ajouter",to:"examen",mu:1,f:"eclatMuet",r:["Tu as allumé la mèche. Tu regardes brûler.","Océane pose le stylo dans la corbeille à pain, au milieu des quignons. Puis elle pousse la corbeille le plus loin possible.","Didier a vu. Il plie la feuille en deux, et il la rend à sa sœur sans un mot. Il a la main qui tremble, mais c'est la bonne."]}]},

cellier:{n:"Entre les confitures",h:"13 h 10",img:"c4-cellier",c:1,r:2,amb:"maison",t:[
 "Le cellier sent la lessive et la pomme. Il y a trente ans de confitures, avec les années écrites dessus.",
 "Océane|Vas-y, dis-le. C'est pas pour les poires.",
 [F("previensO"),"Océane|Tu m'avais dit de lire. J'ai lu la première ligne et j'ai plus réussi à lire la deuxième."],
 [NON("previensO"),"Océane|C'est pas la mutuelle, hein ?"],
 "Tu lui lis ce que tu as vu à l'envers. Tous les comptes. Dix ans. Et la petite phrase qui demande qu'on n'entende pas son père.",
 "Océane|Mais il répond quand on lui parle. Le matin, non. Mais à midi…",
 "Elle s'assoit sur la machine à laver. Le stylo n'a plus de capuchon.",
 "Océane|Elle m'a dit que si je signais pas, ce serait un inconnu. Un monsieur du tribunal qui viendrait compter les petites cuillères.",
 "De la cuisine, Sylvie vous appelle. Elle a une voix de maîtresse de maison."],
 ch:[{l:"« Garde-la. Dis-lui que tu signeras demain. »",to:"examen",big:1,f:"gardeFeuille",tr:{oceane:1},m:"Océane s'en souviendra.",r:["Elle plie la feuille en huit, et elle la glisse dans sa chaussette.","Océane|Je faisais ça avec mes bulletins.","Vous revenez avec un bocal de poires. Océane dit à sa tante qu'elle a taché le papier, et qu'elle le recopiera au propre.","Sylvie|Taché ? Comment ça, taché ?","Océane|Avec de la poire."]},
  {l:"« Montre-la à ton père. Maintenant. »",to:"eclat",big:1,f:"ditTable",tr:{didier:1,sylvie:-1},so:1,m:"Océane s'en souviendra.",r:["Océane|Devant tout le monde ?","Elle respire un grand coup, comme avant de plonger.","Vous n'avez pas pris les poires. Elle entre dans la cuisine, et elle pose la feuille dans l'assiette de son père.","Océane|Papa. C'est pas la mutuelle."]},
  {l:"« C'est ta famille. C'est à toi de voir. »",to:"examen",f:"laisseChoix",tr:{oceane:-1},m:"Océane s'en souviendra.",r:["Océane|Ouais.","Elle attendait autre chose. Toi aussi, peut-être.","Elle prend le premier bocal qui vient. Ce sont des cornichons. Elle remonte avec, et personne n'ose rien dire."]}]},

service:{n:"Encore un peu de bouillon",h:"13 h 10",img:"c4-service",c:1,r:1,amb:"table",mini:"servir",t:[
 "Tu tournes autour de la table. C'est un bon endroit, derrière les chaises. On voit toutes les mains.",
 "Océane a la feuille devant elle. Elle a enlevé le capuchon du stylo. Elle le remet. Elle l'enlève.",
 "Pendant ce temps, tout le monde te tend son assiette, et personne ne veut la même chose."],
 ch:[{l:"Ils sont tous servis",to:"examen",auto:1,tr:{sylvie:1},f:"bienServi",r:[
   [s=>TIENT(s)>=1,"Tu poses la dernière assiette devant Océane, pile sur la feuille. Un peu de bouillon déborde.","Océane|Oh non. Pardon, tata. Je l'ai tachée.","Elle n'a pas l'air désolée du tout. Elle plie la feuille, et elle la met dans sa poche.","Océane|Je la recopierai. Demain."],
   [s=>TIENT(s)<1,"Tu poses la dernière assiette. Quand tu relèves la tête, le capuchon est sur le stylo, et la feuille est à l'envers.","Sylvie|Merci, ma chérie. Tu vois, ça n'a pas fait mal.","Elle a signé pendant que tu cherchais un os à moelle."]]},
  {l:"Tout le monde échange ses assiettes",to:"examen",auto:1,f:"malServi",r:["Bilal a l'os de Didier, Didier a les poireaux de Titouan, et tout le monde parle en même temps.","Sylvie se lève pour réparer. Elle fait ça très vite, sans regarder, comme on range des cartes.",
   [s=>TIENT(s)>=1,"Dans le désordre, Océane a plié la feuille et elle l'a glissée sous sa cuisse.","Océane|Je la lis ce soir, tata. Au calme."],
   [s=>TIENT(s)<1,"Au passage, elle tapote la feuille, à l'endroit de la croix. Océane signe. Ça prend deux secondes.","Didier parle toujours de son sanglier."]]}]},

/* ---------------- l'interrogatoire ---------------- */
examen:{n:"Pour s'entraîner",h:"13 h 31",img:"c4-examen",c:2,r:1,amb:"maison",mini:"examen",t:[
 "Bilal est rentré chez lui avec une assiette pour sa mère. Il reste les miettes et la planche à fromage.",
 [F("ditTable"),"Personne n'a reparlé de la feuille. On la sent quand même, comme une fuite de gaz."],
 [NON("ditTable"),"La feuille a disparu de la table. Personne n'en parle, donc tout le monde y pense."],
 "Sylvie enlève son tablier. Elle met ses lunettes sur son nez. Tu ne l'avais jamais vue les mettre.",
 "Sylvie|Tiens, Didier. Si on s'entraînait un peu, pour lundi ? Le docteur va te poser des questions.",
 [s=>s.f.ditLundi||s.f.ditDeuxRdv||s.ind.includes("lundi"),"Didier|Ah, il est officiel, maintenant, le docteur."],
 "Elle a un petit carnet. Elle a tracé deux colonnes, à la règle.",
 "Sylvie|Titouan, tu filmes ? Ça lui fera un souvenir.",
 "Titouan lève son téléphone. Il cadre très large, comme s'il voulait qu'il y ait surtout la fenêtre.",
 "Didier te jette un coup d'œil. Il ne demande pas d'aide. Il vérifie juste que tu es là."],
 ch:[{l:"Il répond à tout, tout seul",to:"dessert",auto:1,i:"videoMidi",f:"videoClaire",tr:{didier:1},sa:1,m:"Didier s'en souviendra.",r:["Sylvie regarde son carnet. Il y a une croix dans la colonne de droite, et neuf dans celle de gauche.","Sylvie|Eh bien. Tu es en forme, dis donc.","Elle a l'air contente. Elle a aussi l'air de quelqu'un dont le train vient de changer de quai.","Sylvie|Titouan, tu peux effacer, ça prend de la place.","Titouan|Oui oui.","Il n'a pas effacé. Tu l'as vu mettre le téléphone dans sa poche sans rien toucher."]},
  {l:"Il s'embrouille à force d'être aidé",to:"dessert",auto:1,f:"videoFloue",tr:{didier:-1},sa:-1,m:"Didier s'en souviendra.",r:["Sylvie referme le carnet. Elle ne dit rien de méchant. C'est presque pire.","Sylvie|Vous voyez, il faut tout lui souffler.","Didier ne la regarde pas. C'est toi qu'il regarde.","Didier|Je l'avais, tu sais. Le jour, le président, le truc à l'envers. Je les avais tous. Tu m'as pas laissé le temps de les sortir.","Titouan range le téléphone. Il a tout filmé, et personne ne lui a demandé d'effacer."]}]},

dessert:{n:"Pas celle-là",h:"13 h 44",img:"c4-compote",c:3,r:1,amb:"maison",t:[
 "Tu débarrasses. Didier essuie les verres, à une main. Il coince le verre contre son ventre, et il tourne le torchon.",
 "Didier|Et ma compote ? J'ai été sage.",
 "Tu ouvres le frigo. Un petit bol en verre, un film bien lisse, bien tendu, et du ruban adhésif avec son prénom.",
 "Sylvie|Pas celle-là ! C'est celle du soir.",
 "Elle a traversé la cuisine en trois pas. Elle referme le frigo, et elle garde la main dessus.",
 "Sylvie|Le sucre, à midi, ça l'assomme. Il y a des poires.",
 "Elle s'en va téléphoner. Didier mange une demi-poire. Il attend que la porte se ferme."],
 max:2,to:"quatorze",fin:"Didier|Bon. Assieds-toi pas, elle revient toujours chercher ses lunettes.",
 ch:[{l:"« Vous avez toujours eu une compote à vous ? »",i:"compoteSoir",r:["Didier|Depuis l'hôpital. J'avalais mal, au début. Ça aidait à faire passer.","Didier|Maintenant j'avale très bien. Mais elle m'en fait toujours. Avec mon nom dessus, comme à la cantine.","Il regarde le frigo.","Didier|Elle est bonne. Un peu farineuse au fond."]},
  {l:"« Vous étiez au courant, pour cette feuille ? »",f:"parleFeuille",r:[[F("ditTable"),"Didier|Tu m'as vu apprendre la nouvelle en même temps que le fromage."],[NON("ditTable"),"Didier|Quelle feuille ? La mutuelle ?","Tu lui dis ce qu'il y avait dessus. Tu parles bas, le robinet ouvert.","Il essuie le même verre pendant très longtemps."],"Didier|Mon père, à la fin, c'est moi qui ai signé pour lui. Il avait plus sa tête. Il me l'a jamais reproché, et moi si.","Didier|Alors je sais ce que ça fait, de tenir le stylo. Elle doit pas dormir."],tr:{didier:1}},
  {l:"« Lundi à quatorze heures, vous y serez ? »",si:s=>s.ind.includes("pasquier")||s.f.saitBanque||s.f.ditDeuxRdv,f:"promisBanque",tr:{didier:1},m:"Didier s'en souviendra.",r:["Didier|Si je suis à l'endroit, oui.","Didier|Le matin, elle me montrera au docteur comme un canapé d'occasion. L'après-midi, faut que tu m'emmènes. Même si je dis que je veux pas. Même si je te prends pour le plombier.","« Promis. »","Didier|Répète.","« Même si vous me prenez pour le plombier. »"]},
  {l:"« Il ne manque que le médecin, sur cette feuille. »",ded:"manque",lib:1,tr:{didier:1},f:"ditManque",m:"Didier s'en souviendra.",r:["« Une signature de la famille, un certificat, et c'est envoyé. Le certificat, c'est lundi à dix heures. »","Didier pose le verre. Très doucement, comme un outil.","Didier|Alors faut que je sois bon à dix heures. J'ai jamais été bon à dix heures. Pas depuis février.","Didier|Ou alors faut qu'il vienne après manger, ce docteur."]}],
 pr:{qui:"didier",requete:{tr:{didier:1},r:["Tu lui récites les trois lignes.","Didier|Dix ans. J'aurai soixante et onze.","Il compte encore une fois sur ses doigts, pour être sûr.","Didier|Elle a pas pris un petit abonnement."]},compote:{r:["« Personne d'autre n'a le droit d'y toucher, à cette compote. »","Didier|Bilal a trempé son doigt, une fois. Elle lui a crié dessus, et après elle a pleuré. On a rien compris."]},releve:{f:"didierArgent",r:["Tu lui montres la photo du relevé.","Didier|Trois mille. Deux mille cinq. Trois mille cinq.","Il lit ça comme des kilomètres.","Didier|C'est pas qu'elle les ait pris. C'est qu'elle me regarde manger, tous les jours, et qu'elle me l'a pas dit."]},cles:{tr:{didier:1},r:["Didier|Garde-les. Quand elle reviendra, on les lui rendra ensemble.","Il a dit « quand »."]}}},

/* ---------------- l'après-midi : une seule sortie ---------------- */
quatorze:{n:"De quatorze à dix-huit",h:"14 h 03",img:"c4-nadia",variante:s=>s.f.nadiaVient?"c4-nadia":"c3-midi",c:4,r:1,amb:"maison",t:[
 [F("nadiaVient"),"~sonne","On sonne. Sylvie ouvre la porte, et elle reste devant.","Nadia|Bonjour, c'est la relève. Il paraît que je ne viens pas.","Sylvie|Ah, mais j'avais dit à l'agence…","Nadia|Et ma collègue m'a dit le contraire, alors me voilà. Il est où, le monsieur ?","Elle est déjà dans le couloir. Elle a un parapluie, un cabas rayé et une boîte de madeleines. Didier regarde surtout les madeleines.","Nadia te prend par le coude.","Nadia|Vous avez quatre heures, et vous avez une tête de deux nuits. Allez où vous voulez. Moi, je le quitte pas. Même pour les toilettes, je chante derrière la porte.",
  "~cles","Tu as les clés de ta voiture dans la main. Tu ne pourras pas tout faire."],
 [NON("nadiaVient"),"Quatorze heures. Personne ne sonne. Personne ne sonnera.",[F("nadiaAnnule"),"Tu as écrit toi-même à Nadia que tout était arrangé. Elle doit être en pantoufles."],[F("nadiaPlus"),"Tu n'as pas répondu à Nadia. Elle a compris ce qu'elle voulait."],
  "Sylvie fait les comptes dans le bureau. La maison digère.","Titouan sort un vieux jeu de dames. Didier, lui, regarde la fenêtre.","Didier|Il pleut presque plus. Ça fait huit mois que j'ai pas dépassé la boîte aux lettres.","Il est clair, il est habillé, il a ses chaussures. Tu as une heure ou deux, et un seul endroit où les passer."]],
 ch:[{l:"Aller voir la pharmacienne, au bout de la rue",to:"pharma4",big:1,si:F("nadiaVient")},
  {l:"Aller voir Le Relais, le restaurant de Sylvie",to:"relais4",big:1,sfx:"voiture",si:s=>s.f.nadiaVient&&["dettes","couverts","releve","brule"].some(k=>s.ind.includes(k))},
  {l:"Aller voir Fabienne",to:"fabienne4",big:1,sfx:"voiture",si:s=>s.f.nadiaVient&&(s.ind.includes("numero")||s.f.fabParle||s.f.karineFab)},
  {l:"« Prenez votre manteau, Didier. On sort. »",to:"balade4",big:1,si:NON("nadiaVient"),f:"sortieD",tr:{didier:1},m:"Didier s'en souviendra.",r:["Didier|Dehors ?","« Dehors. »","Il est debout avant toi. Sylvie sort du bureau avec un stylo derrière l'oreille.","Sylvie|Avec cette humidité ? Et s'il tombe ?","Didier|Si je tombe, je serai par terre dehors. Ça me changera."]},
  {l:"T'asseoir avec Titouan et le jeu de dames",to:"dames4",big:1,si:NON("nadiaVient"),r:["Titouan pousse le carton vers toi. Il manque un pion noir. Il y a un bouchon à la place.","Titouan|Vous savez jouer ? Tonton, il triche même pas. C'est énervant."]}]},

pharma4:{n:"Madame Aubry",h:"14 h 16",img:"c4-pharma",c:5,r:0,amb:"pluie",sfx:"clochette",mini:"comptoir",t:[
 "C'est une vieille pharmacie, avec des tiroirs en bois et une balance où plus personne ne monte.",
 "Mme Aubry|C'est vous qui êtes chez Didier. Fabienne m'avait dit qu'il y aurait quelqu'un.",
 "« Elle vous l'a dit quand ? »",
 "Elle enlève le crayon qu'elle a sur l'oreille. Elle le remet.",
 "Mme Aubry|Je vous arrête tout de suite. Je ne parle pas de mes patients. Ni à la famille, ni à l'agence, ni au facteur. Et le facteur insiste.",
 "Elle n'est pas fâchée. Elle attend. Tu as l'impression qu'il existe une bonne façon de demander, et qu'elle aimerait bien que tu la trouves."],
 ch:[{l:"Trouver la bonne question",to:"texto4",auto:1,i:"pasChange",f:["pilPharma","nuitPharma"],r:["Mme Aubry|Je vais vous dire une chose sur MOI. Sur mon travail. Moi, je n'ai rien changé dans ce que je donne à cette maison. Même marque, même forme, depuis juin.","Mme Aubry|Alors si quelqu'un a vu une différence, elle ne vient pas de mon comptoir.",
    [F("pilGardee"),"Tu sors le petit comprimé, enveloppé dans un mouchoir. Elle ne le touche pas. Elle met une autre paire de lunettes, et elle se penche.","Elle reste penchée longtemps.","Mme Aubry|Ça, ça ne sort pas d'ici. Laissez-le-moi. Je vérifie, et je ne vous dirai rien avant d'être sûre. Je me suis trompée une fois, en 98. Une fois."],
    [NON("pilGardee"),"« Et si je vous en apportais un ? »","Mme Aubry|Si vous m'en apportiez un, je regarderais. C'est mon métier, de regarder."],
    "Elle écrit un numéro sur un sachet en papier.","Mme Aubry|Je suis de garde cette nuit. Après vingt heures, ça sonne chez moi, au-dessus. N'attendez pas que ce soit grave."]},
  {l:"Repartir avec un numéro",to:"texto4",auto:1,f:"nuitPharma",r:["Mme Aubry|Je crois que vous cherchez un coupable, et moi je cherche des erreurs. On ne fait pas le même métier.","Un monsieur entre pour une toux. Elle s'occupe de la toux.","Au moment où tu ouvres la porte, elle te rappelle. Elle te tend un sachet en papier avec un numéro dessus.","Mme Aubry|Je suis de garde cette nuit. Après vingt heures. Je ne parle pas des patients, mais je décroche."]}]},

relais4:{n:"Fermé pour congés",h:"14 h 31",img:"c4-relais",c:5,r:1,amb:"vent",mini:"fouille",t:[
 "C'est à la sortie du bourg, entre un rond-point et un champ de betteraves. Tu te gares sur un parking pour quarante voitures. Il y a la tienne.",
 "Un samedi, à cette heure-là, ça devrait sentir le café et la frite.",
 "Un homme en bleu pousse quelque chose de très lourd dans une camionnette. Il te dit bonjour comme on dit pardon.",
 "Tu n'as pas toute la journée. Trois choses, et tu repars."],
 fouille:{max:()=>3,vide:["Du crépi. Il s'effrite.","Une flaque. Il y a le ciel dedans.","Rien. Un géranium qui a renoncé."],spots:[
  {k:"porte",l:"Les papiers sur la porte",x:37.5,y:50,r:6,f:"relaisFerme",t:"« Fermé pour congés, réouverture mardi. » C'est écrit à la main, avec une petite fleur. En dessous, un deuxième papier, imprimé celui-là, scotché par quelqu'un qui n'avait pas la clé : « Dernier avis avant enlèvement du matériel »."},
  {k:"ardoise",l:"L'ardoise du menu",x:27,y:63,r:6,f:"ardoiseVue",t:"« Merc. 24 : blanquette, tarte. » Personne n'a effacé. En bas, en tout petit, quelqu'un a noté « 0 », et l'a entouré."},
  {k:"boite",l:"La boîte aux lettres",x:49,y:51,r:5,f:"courrierRelais",t:"Elle déborde. Tu ne les ouvres pas, tu lis les expéditeurs. Une banque. Une autre banque. Un huissier. Et une carte postale de Pau, retournée, avec un dentiste et du soleil dessus."},
  {k:"vitre",l:"La vitrine",x:67,y:48,r:8,sv:"ouverture",t:"Les chaises sont sur les tables. Au mur, une photo encadrée : le jour de l'ouverture. Didier porte un four sur son dos, tout seul, et Sylvie rit et pleure en même temps. Tu la prends à travers la vitre."},
  {k:"homme",l:"L'homme en bleu",x:79.5,y:65,r:7,i:"saisie",t:"« Vous êtes de la famille ? » Tu dis que tu connais son frère. « Une chambre froide à trente-quatre mille euros, elle a dû payer deux mois. J'ai jusqu'à mardi pour tout reprendre. Elle m'a juré qu'elle aurait la somme lundi. » Il ferme la porte de la camionnette. « Le pire, c'est qu'on y mangeait bien. »"}],
  libre:[{l:"Les géraniums",x:54,y:68,r:5,t:"Morts. Quelqu'un continue de les arroser, la terre est noire."}]},
 ch:[{l:"Rentrer avant que Sylvie te cherche",to:"texto4",auto:1,f:"vuRelais",r:["Sur la route, tu calcules sans le vouloir. Neuf mille en octobre. Trente-quatre mille mardi.",[s=>s.ind.includes("saisie"),"Elle ne veut pas d'une grosse voiture ou d'un voyage. Elle veut garder vingt-deux tables et une vitrine. Tu aurais préféré la voiture."],[s=>!s.ind.includes("saisie"),"Tu n'as pas parlé à l'homme en bleu. Dans le rétroviseur, tu le vois arracher un papier de la porte, et le remettre droit."]]}]},

fabienne4:{n:"Mal au dos",h:"14 h 22",img:"c4-fabienne",c:5,r:2,amb:"maison",sfx:"serrure",mini:"pageJeudi",t:[
 "Un petit immeuble, deuxième étage. Il y a autant de plantes que de marches.",
 "Elle ouvre avant que tu frappes. Elle t'avait vu te garer.",
 [F("fabParle"),"Fabienne|C'est vous, la voix. Vous faites plus jeune au téléphone. Entrez, j'ai fait du café pour six."],
 [NON("fabParle"),"Fabienne|Si c'est elle qui vous envoie, j'ai mal au dos.","« C'est personne qui m'envoie. J'ai dormi dans votre chambre. »","Elle te regarde. Elle s'écarte de la porte."],
 "Elle a les yeux rouges, et un gilet rose boutonné de travers.",
 "Fabienne|Il mange ? Il fait ses exercices ? Il triche, vous savez. Il compte de deux en deux.",
 "Sur la table, il y a une page de cahier couverte de bleu, avec des ratures partout.",
 "Fabienne|Je l'ai réécrite. La page de jeudi. Mais je l'ai écrite comme ça me venait, en pleurant, et c'est tout dans le désordre. Moi, j'écris toujours dans l'ordre. Aidez-moi."],
 ch:[{l:"Elle signe la page",to:"apresFab",auto:1,i:"pageFab",f:"pageSignee",r:["Elle relit. Elle ajoute la date, l'heure, et son nom en entier. Fabienne Morel, aide à domicile, vingt-six ans de métier.","Fabienne|« J'ai prévenu quelqu'un de la famille. » J'ai pas écrit qui. J'ai mis vingt minutes à pas l'écrire.","Fabienne|Elle a dit qu'elle porterait plainte. J'ai une retraite dans quatre ans.","Elle te donne la page. Elle ne la lâche pas tout de suite."]}]},

apresFab:{n:"Les clés du tournesol",h:"14 h 55",img:"c4-fabienne",c:6,r:2,amb:"maison",t:[
 [s=>s.ind.includes("cles"),"Le trousseau est dans ta poche. Le tournesol dépasse. Elle l'a vu, et elle fait comme si elle regardait ses plantes."],
 [s=>!s.ind.includes("cles"),"Fabienne|J'ai laissé mes clés, là-bas. Vous les avez vues ? Avec un tournesol."],
 "Fabienne|Je peux vous donner une chose. Une seule, parce qu'après je vais recommencer à pleurer."],
 ch:[{l:"Lui rendre ses clés",si:s=>s.ind.includes("cles"),to:"texto4",f:"clesRendues",r:["Tu poses le trousseau sur la nappe. Elle le regarde longtemps.","Fabienne|Je vous avais dit de les garder.","Elle le prend. Elle détache la petite clé, celle de chez Didier, et elle la pose de ton côté.","Fabienne|Voilà. Comme ça, je n'y habite plus.","Tu pensais lui faire plaisir. Tu viens de l'aider à démissionner."]},
  {l:"« Gardez votre place. Revenez lundi. »",to:"texto4",big:1,f:"fabLundi",m:"Fabienne s'en souviendra.",r:["Fabienne|Lundi ? Avec le docteur, et elle, et tout le monde ?","« Avec Didier, surtout. »","Elle ouvre la boîte de biscuits. Elle la referme.","Fabienne|Appelez-moi dimanche soir. Je dis pas oui. Mais je vais repasser ma blouse, on sait jamais."]},
  {l:"« Comment vous calmiez Didier, le matin ? »",to:"texto4",sv:"liste",f:"methodeFab",tr:{didier:1},r:["Pour la première fois, elle sourit.","Fabienne|Je le calmais pas. Je me trompais exprès. Je disais : votre 204, là. Et lui : c'est une 504 ! Et voilà, il était revenu.","Elle fouille dans un tiroir. Elle te donne une feuille pliée en quatre, toute usée.","Fabienne|C'est la liste des mots qu'il a réappris. Le premier, c'est « tournevis ». Le deuxième, c'est « Océane »."]},
  {l:"« La personne que vous avez prévenue, c'était qui ? »",to:"texto4",tr:{},f:"demandeQui",r:["Elle se lève pour arroser une plante qui n'a pas soif.","Fabienne|Quelqu'un qui m'a dit merci. Quelqu'un qui m'a dit : ne vous inquiétez pas, je m'en occupe.","Fabienne|Ils disent tous ça, dans cette famille. Alors ne me demandez pas de choisir."]}]},

balade4:{n:"Plus loin que la boîte aux lettres",h:"14 h 12",img:"c4-balade",c:5,r:3,amb:"vent",mini:"marche",t:[
 "Il s'arrête devant la boîte aux lettres. Il la touche avec sa canne, comme une borne, et il la dépasse.",
 "Didier|Voilà. Record battu.",
 "L'air sent la terre et la fumée. Il dit bonjour à une haie. Il dit bonjour à la voiture du voisin, par son modèle.",
 "Mais il faut y aller à son pas. La canne à gauche, la jambe droite, qui traîne, puis l'autre. Si tu vas trop vite, il te suit par politesse, et il s'épuise."],
 ch:[{l:"Il marche sans s'arrêter",to:"garage4",auto:1,f:"bienMarche",sa:1,tr:{didier:1},r:["Au coin de la rue, il ne regarde même plus ses pieds.","Didier|On va où ?","« Où vous voulez. »","Didier|Alors à gauche. Y a quelqu'un qui me doit une clé de dix-sept."]},
  {l:"Il s'essouffle",to:"garage4",auto:1,f:"malMarche",sa:-1,r:["Il s'appuie contre un mur. Il fait semblant de regarder l'heure.","Didier|T'as raté ta vocation. Militaire, t'aurais été bien.","Vous repartez deux fois plus lentement. C'est là que ça va mieux. À gauche, il y a un garage, avec la porte ouverte.","Didier|Tiens. On va s'asseoir là. Il me doit une clé de dix-sept."]}]},

garage4:{n:"Chez Kévin",h:"14 h 38",img:"c4-garage",c:6,r:3,amb:"garage",sfx:"moteur",mini:"pannes",t:[
 "Kévin|Patron ?",
 "C'est un grand barbu en bleu. Il s'essuie les mains deux fois avant de lui serrer la gauche. Il a fait attention. Il s'est souvenu.",
 "Didier|Mon apprenti. Trois ans. La première semaine, il a vidangé une voiture qu'on nous avait pas confiée.",
 "Kévin|Votre sœur m'a dit que vous ne vouliez plus voir personne.",
 "Didier ne répond pas. Il a déjà la tête tournée vers une berline grise, le capot ouvert.",
 "Didier|Elle est malade, celle-là.",
 "Kévin|Ça fait deux jours que je cherche. L'ordinateur dit que tout va bien.",
 "Didier|L'ordinateur, il l'a pas écoutée. Démarre. Et toi, viens là. Ferme les yeux."],
 ch:[{l:"Trouver la panne à l'oreille",to:"texto4",auto:1,i:"kevin",sv:"apprenti",f:"kevinOk",tr:{didier:1},r:["Kévin démonte la bougie. Il la regarde, il regarde Didier, il regarde la bougie.","Kévin|Fendue. On la voit même pas. Deux jours !","Didier|Je t'avais dit d'écouter avant d'ouvrir.","Kévin remplit une fiche, comme pour n'importe quel client. Panne trouvée par M. Lacaze, à l'oreille. Samedi, 14 h 50. Il signe, et il met le tampon.","Kévin|Vous me la contresignez, patron ?","Didier signe, de la main gauche. C'est lent, c'est de travers, et on lit tout."]},
  {l:"Se tromper de cylindre avec lui",to:"texto4",auto:1,i:"kevin",f:"kevinBof",tr:{didier:1},r:["Kévin démonte la mauvaise bougie. Elle est toute neuve.","Didier|C'est pas elle. C'est sa voisine. Il faut m'écouter MOI, pas les écouter eux.","Il avait raison. La voisine est fendue de haut en bas.","Kévin remplit la fiche. Panne trouvée par M. Lacaze, à l'oreille. Samedi, 14 h 50. Signé, tamponné.","Didier dit que tu as une oreille de facteur."]}]},

dames4:{n:"Vingt-trois pions et un bouchon",h:"14 h 20",img:"c4-dames",c:5,r:4,amb:"tele",mini:"dames",t:[
 "Didier s'installe dans son fauteuil, Titouan par terre, et toi entre les deux.",
 "Didier|Je vais lui poser des problèmes. Toi, tu l'aides. Mais tu lui dis pas la réponse, tu la montres.",
 "Titouan|C'est la même chose.",
 "Didier|C'est pas du tout la même chose."],
 ch:[{l:"Rejouer la dernière avec lui",to:"texto4",auto:1,sv:"bouchon",f:"damesOk",tr:{titouan:1,didier:1},m:"Titouan s'en souviendra.",r:["Titouan rafle trois pions d'un coup. Il lève les bras. Puis il regarde vers le bureau, et il les baisse.","Titouan|Quand il est comme ça, maman me dit d'arrêter de filmer.","Didier est parti chercher ses lunettes. Il ne reste que vous deux et les pions.","Titouan|Le matin, elle me dit de filmer. L'après-midi, elle me dit d'aller faire mes devoirs.","Il range les pions par couleur. Le bouchon, il le met avec les noirs, bien au milieu."]}]},

/* ---------------- le milieu de l'après-midi ---------------- */
texto4:{n:"Pas pour toi",h:"16 h 05",img:"c3-jardin",c:7,r:1,amb:"vent",mini:"sms",t:[
 [F("nadiaVient"),"Quand tu rentres, Nadia a fait un gâteau, une lessive et trois mots croisés. Didier a du sucre dans la moustache.","Nadia|Il m'a expliqué le carburateur pendant deux heures. Il ne s'est pas répété une seule fois. Vous pourrez le dire à qui vous voulez, je signerai."],
 [F("sortieD"),"Vous êtes rentrés par le petit chemin. Didier s'est endormi avec son manteau sur les genoux, et il sourit."],
 "Tu passes au fond du jardin, avant qu'il fasse trop sombre. Deux barres. Le téléphone vibre tout de suite."],
 ent:s=>{if(s.f.nadiaVient)s.f.nadiaVoit=1},
 sms:[
  {de:"Sylvie Lacaze",m:["Ne passez pas samedi. Il y a quelqu'un dans la maison.","Lundi c'est fini, je vous paie mardi. En entier. Laissez-moi jusque-là."],rep:[
   {tag:"Répondre",l:"Je crois que ce message n'était pas pour moi.",f:["ditErreur","aErreur"],so:1,s:["Ah !! Non pardon","C'est pour le fournisseur de légumes. Je suis fatiguée, je tape n'importe quoi","Effacez, ça n'a pas d'intérêt"]},
   {tag:"Mentir",l:"Bien reçu, merci.",f:["mentErreur","aErreur"],me:1,so:-1,s:["Merci. Bonne soirée à vous et à vos équipes"]},
   {tag:"Ignorer",f:["tuErreur","aErreur"]}]},
  {de:"Océane",m:[s=>s.f.nadiaVient||s.f.sortieD?"t'es où ? tata me demande de redescendre, elle veut me parler seule à seule":"t'es au fond du jardin ? tata veut me parler seule à seule","ça sent la grande discussion"],rep:[
   {tag:"Répondre",l:"Ne signe rien sans moi. J'arrive.",f:"smsSigneRien",tr:{oceane:1},s:["ok. dépêche toi. enfin, normalement"]},
   {tag:"Répondre",l:"Écoute ce qu'elle a à dire, et raconte-moi.",f:"smsEcoute",s:["t'es bizarre quand t'es calme","mais ok"]},
   {tag:"Ignorer",f:"smsOceaneSeule",tr:{oceane:-1},s:["bon"]}]}],
 ch:[{l:"Garder le message, au cas où",auto:1,i:"erreur",to:"rapport4",r:["Tu relis celui de Sylvie. « Lundi c'est fini. » Tu te demandes ce qui est fini, au juste.","Tu fais une capture d'écran. Tu ne sais pas encore à qui tu la montreras."]}]},

rapport4:{n:"Le point de seize heures",h:"16 h 12",img:"c3-jardin",c:8,r:1,amb:"vent",mini:"rapport",num:3,t:[
 "Karine voudra son message. Tu as les doigts froids, et beaucoup de choses à mettre dans peu de lignes.",
 "Sylvie est en copie. Tout ce que tu écris, elle le lira avant ce soir."],
 rapport:[
  {q:"Le papier du tribunal",o:[{l:"Une demande d'habilitation, présentée à sa fille comme un papier de mutuelle.",k:"v",f:"rap4Papier",so:1},{l:"Un papier de famille, rien de spécial.",k:"m",f:"rap4PapierMent"}]},
  {q:"Didier, cet après-midi",o:[{l:"Aucune confusion depuis midi. Il répond à toutes les questions, seul.",k:"v",f:"rap4Clair",si:s=>!s.f.videoFloue},{l:"Il répond juste quand on lui laisse le temps. Je l'ai trop aidé.",k:"v",f:"rap4Clair",si:F("videoFloue")},{l:"Fatigué, un peu perdu.",k:"m",f:"rap4Perdu",so:-1}]},
  {q:"La sortie",si:s=>s.f.sortieD,o:[{l:"Une heure dehors, à pied, avec sa canne. Il a réparé une voiture à l'oreille.",k:"v",f:"rap4Sortie"},{l:"Il est resté à la maison.",k:"m",f:"rap4SortieMent"}]},
  {q:"Où tu étais",si:F("nadiaVient"),o:[{l:"Dehors de 14 h à 16 h, avec Nadia sur place.",k:"v",f:"rap4Nadia"},{l:"Dans la maison, toute la journée.",k:"m",f:"rap4NadiaMent"}]}],
 ch:[{l:"Tout écrire",auto:1,to:"appelK",f:"rap4Franc",r:["Envoyé. Tu imagines Sylvie, la main sur son téléphone, en train de lire « présentée à sa fille comme ». Tu aurais pu mettre une phrase plus ronde. Tu ne l'as pas fait."]},
  {l:"Laisser des trous",auto:1,to:"appelK",f:"rap4Trous",r:["Envoyé. Karine sait lire les trous. Sylvie aussi."]},
  {l:"Arranger la journée",auto:1,to:"appelK",f:"rap4Ment",m:"Le rapport s'en souviendra.",r:["Envoyé. Dans cette version, tout le monde a passé un bon samedi. Il pleut sur ton écran, et ça fait des arcs-en-ciel."]}]},

appelK:{n:"Quelqu'un d'autre",h:"16 h 19",img:"c3-jardin",c:9,r:1,amb:"vent",sfx:"sms",t:[
 "Tu n'as pas le temps de ranger le téléphone. Karine mange une clémentine. Tu entends la peau.",
 [APPELE,"Karine|Bon. Ta madame Lacaze m'a appelée. Quarante minutes. Sur mon samedi.","Karine|Elle dit que tu montes la famille contre elle. Que tu fouilles. Qu'il lui faut quelqu'un d'autre, et demain.",[F("ditTable"),"Karine|Elle dit que tu as lu un papier privé à voix haute, au milieu du pot-au-feu. C'est vrai, le pot-au-feu ?"]],
 [s=>!APPELE(s),"Karine|Ta madame Lacaze m'a écrit. Elle dit que tu es formidable. Elle l'a écrit deux fois.","Karine|Moi, quand on me dit deux fois que tout va bien, je téléphone."],
 [F("nadiaVoit"),"Karine|Et Nadia m'a laissé un message de six minutes. Il parle surtout de carburateurs."],
 "Karine|J'ai tes rapports sous les yeux. Je te laisse deux minutes, et après je décide."],
 ch:[{l:"« Je te dis tout, avec les heures. »",to:"ecoute4",si:s=>CROIT(s)>=1,big:1,f:"karineTient",tr:{karine:1},m:"Karine s'en souviendra.",r:["Tu lui donnes le matin, le midi, le papier, la compote. Elle ne mâche plus.","Karine|D'accord. Ce que tu me dis là, c'est la même chose que ce que tu m'as écrit. Tu sais le nombre de gens pour qui c'est pas le cas ?","Karine|Tu restes. Jusqu'à lundi midi. Si elle rappelle, je serai dans un tunnel."]},
  {l:"« Je te dis tout, avec les heures. »",to:"ecoute4",si:s=>CROIT(s)<1,big:1,f:"remplaceDim",tr:{karine:-1},m:"Karine s'en souviendra.",r:["Tu parles vite. Elle t'arrête au bout de trois phrases.","Karine|Attends. Je lis tes messages, là. C'est pas ça que tu m'as écrit. C'est même pas dans le même quartier.","Karine|Je dis pas que tu mens. Je dis que j'ai rien pour te défendre.","Karine|Demain, dix-huit heures, quelqu'un prend ta place. Je suis désolée. Ça te laisse la nuit et la journée."]},
  {l:"« Elle a raison, j'ai peut-être exagéré. »",to:"ecoute4",f:["karineCalme"],so:-2,me:1,r:["Karine|Ah.","Un quartier de clémentine. Un autre.","Karine|Bon, ben voilà. Tu t'excuses, tu fais la vaisselle, et lundi c'est fini.","Tu gardes ta place. Mais maintenant, si tu appelles au secours, il faudra d'abord expliquer pourquoi tu as dit ça."]},
  {l:"« Elle a écrit qu'elle paierait quelqu'un mardi. »",ded:"mardi",lib:1,f:"karineMardi",tr:{karine:1},r:["Tu lui lis la capture d'écran.","Karine|Lundi c'est fini, mardi elle paie. Avec quel argent ? Il a gagné au loto entre les deux, son frère ?","Elle réfléchit à voix haute. Elle fait toujours ça.","Karine|Garde ce message. Envoie-le-moi. Et n'en parle pas dans la maison."]}]},

/* ---------------- Océane ---------------- */
ecoute4:{n:"Seule à seule",h:"16 h 48",img:"c4-ecoute",c:10,r:1,amb:"maison",mini:"ecoute",t:[
 "La maison est sombre, on n'a pas encore allumé. La porte de la cuisine n'est pas bien fermée.",
 "Sylvie est assise tout près d'Océane. Elle lui tient le poignet. De loin, on dirait qu'elle la console."],
 ent:s=>{if(!s.f.oceaneSigne&&TIENT(s)+(s.f.smsSigneRien?1:0)<2)s.f.oceaneSigne=1},
 ecoute:{l:s=>["Sylvie|Tu te souviens, en novembre ? Tu étais dans ma voiture. Tu ne pouvais plus respirer.","Océane|Arrête, tata.","Sylvie|Mille huit cents euros, ma puce. Avec la carte de ton père. J'ai remboursé, et je n'ai rien dit. J'ai même gardé les tickets, pour que personne ne tombe dessus.",...(s.f.oceaneSigne?["Océane|J'ai signé, non ? C'est bon.","Sylvie|Oui. Et c'est la meilleure chose que tu aies faite. Je la mets dans le salon, et lundi, c'est derrière nous."]:["Océane|Je t'ai dit que je signerais pas.","Sylvie|Je ne te force pas. Je te demande juste ce que je dis à ton père, moi, s'il me pose la question."])],
  signe:["L'horloge du four fait tic, puis plus rien, puis tic.","Océane tire sur sa manche. Sylvie ne lâche pas le poignet.","Une chaise recule. Sylvie se lève. Elle va allumer le couloir."],i:"carte",min:3},
 ch:[{l:"Disparaître avant la lumière",to:"chambreO",auto:1,f:"ecoute4Ok",r:["~craque","Tu es dans l'escalier quand le couloir s'allume. Tu entends Sylvie se moucher. Tu entends ensuite qu'elle chante.","Océane passe devant toi sans te voir. Elle monte, elle prend un manteau, elle redescend. La porte de derrière claque. Elle est partie marcher."]},
  {l:"Se faire surprendre dans le noir",to:"chambreO",auto:1,so:2,tr:{sylvie:-1},f:"ecoute4Vu",m:"Sylvie s'en souviendra.",sfx:"porte",r:["La lumière du couloir te tombe dessus.","Sylvie|Vous cherchiez l'interrupteur ?","« Oui. »","Sylvie|Il est là.","Elle l'éteint, puis elle le rallume, pour te montrer. Derrière elle, Océane attrape un manteau et sort par la porte du jardin. Elle est partie marcher."]}]},

chambreO:{n:"La chambre du fond",h:"17 h 02",img:"c4-chambreO",c:11,r:1,amb:"maison",sfx:"craque",mini:"fouille",t:[
 "La porte de sa chambre est restée ouverte. Tu n'as aucune raison d'entrer.",
 "Tu te dis que c'est pour Didier. Tu te l'étais déjà dit pour le bureau.",
 [s=>s.f.surpris||s.f.fouilleSurpris,"La dernière fois, elle t'avait vu sortir d'une pièce. Elle avait fait semblant de rien."],
 "Trois endroits. Elle marche vite, quand elle est en colère. Elle rentrera vite."],
 fouille:{max:()=>3,vide:["Du papier peint à fleurs. C'est la seule chambre de la maison qui n'est pas orange.","Le parquet. Une chaussette, puis une autre, pas la même.","Rien. Tu as le cœur qui bat pour rien."],spots:[
  {k:"cours",l:"Les feuilles sur le bureau",x:12,y:71,r:6,i:"cours",t:"Des cours de l'école d'infirmière. Le chapitre du dessus parle des médicaments qui endorment. Une phrase est surlignée en jaune : « chez la personne âgée, confusion au réveil, bouche sèche ». C'est, mot pour mot, le cahier de Fabienne."},
  {k:"sac",l:"Le gros sac",x:55,y:87,r:7,f:"sacVu",t:"Des pulls d'été, des bottes, un sèche-cheveux, un cadre emballé dans une serviette. On ne prend pas ça pour un week-end. Elle a rendu sa chambre d'étudiante."},
  {k:"boite",l:"La boîte sous le lit",x:41,y:85,r:5,f:"boiteO",i:s=>s.f.defendD?null:"carte",t:s=>s.f.defendD?"Une boîte à chaussures. Dedans, la boîte à café, et vingt-deux comprimés roses. Elle les garde pour lui, comme promis. Et dessous, une enveloppe avec des tickets de retrait.":"Une boîte à chaussures. Des tickets de retrait, à l'automne, avec la carte de Didier. Trois cents, puis deux cents, puis cinq cents. Au total, mille huit cents euros."},
  {k:"tiroir",l:"La table de nuit",x:68,y:66,r:6,f:"lettreEcole",i:s=>s.ind.includes("ecoleFinie")?null:"ecoleFinie",t:"Une lettre de l'école, datée du 20 novembre. « Nous prenons acte de votre départ. » Elle est pliée si petit qu'elle a dû vouloir l'avaler. À côté, des bouchons d'oreilles."},
  {k:"mur",l:"Les photos au mur",x:14,y:38,r:9,sv:"brevet",t:"Des copines, un chien, un billet de concert. Et un brevet de natation, vingt-cinq mètres. Au dos, l'écriture ronde : « Bravo ma sirène. Tata. »"},
  {k:"armoire",l:"L'armoire",x:90,y:46,r:9,f:"armoireVue",t:"Presque vide. Sur une étagère, la chemise à carreaux de son père, pliée, avec un reste de parfum de garage. Elle l'a prise le jour de l'hôpital, sans doute."}],
  libre:[{l:"L'ordinateur",x:19,y:58,r:6,t:"Il demande un mot de passe. Tu essaies « 504 ». Ce n'est pas ça, et tu as un peu honte."}]},
 ch:[{l:"Te retourner",to:"oceane4",auto:1,f:"fouilleO",r:["Une latte grince. Ce n'est pas toi."]}]},

oceane4:{n:"Qu'est-ce que tu fais là ?",h:"17 h 18",img:"c4-oceane",c:12,r:1,amb:"maison",t:[
 "Elle a encore son écharpe. Elle s'est assise sur son lit comme si on lui avait coupé les fils.",
 "Océane|Tu cherchais quoi ? Des preuves ? Contre moi ?",
 [s=>s.ind.includes("cours"),"Elle a vu les feuilles, elles ne sont plus dans le même ordre.","Océane|J'ai surligné ça en février. Parce que ça lui ressemblait. J'ai rien dit à personne, et après j'ai eu peur qu'on me demande pourquoi je savais."],
 [s=>s.ind.includes("carte"),"Océane|Et les tickets, c'est mon loyer. Après l'école, j'avais plus de bourse. J'ai pas demandé à papa. J'ai juste pris sa carte."],
 [F("oceaneSigne"),"Océane|De toute façon c'est trop tard. J'ai signé. Ça te va ?"],
 [NON("oceaneSigne"),"Océane|J'ai pas signé. Elle m'a pas lâchée pendant une demi-heure, et j'ai pas signé. Alors tu peux arrêter de me regarder comme ça."],
 "Elle renifle. Dehors, un volet tape."],
 max:2,to:"titou4",
 fin:[[s=>s.f.oceaneSigne&&!s.f.reprend,"Océane|L'enveloppe est sur le buffet du salon. Sous les pommes. Je te dis ça comme ça."],[NON("oceaneSigne"),"Océane|Va-t'en, maintenant. Pas longtemps. Mais va-t'en."]],
 ch:[{l:"« Pardon. Je n'aurais pas dû entrer. »",tr:{oceane:1},f:"excuseO",m:"Océane s'en souviendra.",r:["Elle s'attendait à une excuse avec un « mais » dedans. Elle attend le « mais ».","Il n'y en a pas.","Océane|Ouais. T'aurais pas dû.","Elle décale son oreiller. Ce n'est pas une invitation, mais il y a une place."]},
  {l:"« C'est toi, pour les comprimés ? »",tr:{oceane:-2},f:"accuseO",m:"Océane s'en souviendra.",r:["Il y a un silence où tu entends ta phrase revenir.","Océane|Je lui coupe sa viande. Je lui ai appris à refaire ses lacets.","Océane|Tu me demandes si j'empoisonne mon père.","« Je te demande parce que je dois demander à tout le monde. »","Océane|Alors demande à tout le monde."]},
  {l:"« Elle te tient avec ça. Et toi, tu la laisses te tenir. »",ded:"chantage",lib:1,tr:{oceane:1},f:["reprend","parleCarte"],m:"Océane s'en souviendra.",r:["« L'école, la carte. À chaque fois que tu dis non, elle t'en ressort un. »","Océane ouvre la bouche. Elle la referme. Elle compte, on dirait.","Océane|À Noël. Quand j'ai voulu ramener papa à la mer. Elle m'a dit : tu as bien assez fait.","Océane|Et tout à l'heure. Et ce matin.","Elle a l'air de quelqu'un qui trouve enfin d'où vient le courant d'air."]},
  {l:"« La pharmacienne n'a rien changé. Alors d'où elle sort, la lune ? »",ded:"change",lib:1,tr:{oceane:1},f:["oceaneLune","oceaneSait"],m:"Océane s'en souviendra.",r:["Océane|C'est les génér…","Elle ne finit pas le mot. Elle va chercher son téléphone, la photo de janvier. Un trait.","Océane|S'il vient pas de la pharmacie, il vient d'où ?","Elle a repris une voix d'école. Une voix qui a appris des choses, et qui les retrouve.","Océane|Ce soir, je veux les voir. Avant toi."]},
  {l:"« Reprends ta feuille, alors. »",si:F("oceaneSigne"),f:"reprend",tr:{oceane:1},r:["Océane|On peut ?","« Elle n'est pas partie. Lundi, elle sera partie. »","Océane|Elle l'a mise dans le salon. Elle l'a coincée sous les pommes, comme si c'était un prospectus."]},
  {l:"« Dis à ton père, pour la carte. Avant qu'elle le fasse. »",si:s=>s.ind.includes("carte"),f:"diraCarte",m:"Océane s'en souviendra.",r:["Océane|Il va me regarder comme les gens qui lui ramenaient une voiture emboutie.","« Il les réparait. »","Elle rit, le nez bouché.","Océane|Demain. Pas ce soir. Ce soir je peux plus."]},
  {l:"T'asseoir à côté d'elle, sans rien dire",mu:1,tr:{oceane:1},f:"assisO",r:["Le lit grince. Vous regardez la pluie sur la fenêtre, chacun son carreau.","Océane|Tu sais ce que j'ai pensé, en signant pas ? Enfin, en le tenant, ce stylo ? J'ai pensé : si c'est tata qui gère, je pourrai repartir.","Océane|C'est moche, hein.","Tu ne dis pas que c'est moche. Tu ne dis pas le contraire non plus."]}],
 pr:{qui:"oceane",cours:{r:["Tu poses la page surlignée entre vous.","Océane|Tu veux que je te récite la suite ? « Penser à vérifier ce que la personne prend vraiment. »","Océane|J'ai vérifié. En janvier. J'ai sorti toutes les boîtes. En février, j'ai pas revérifié. Je m'en suis voulu de pas y avoir pensé."]},photoJanvier:{f:"oceaneLune",r:["Tu lui montres sa propre photo. Le trait.","Océane|Je l'ai regardée cent fois, cette photo. Je regardais papa. J'ai pas regardé la soucoupe."]},requete:{f:"reprend",tr:{oceane:1},r:["« Dix ans, tous ses comptes. Et on ne lui demande pas son avis. »","Océane|Elle m'a dit que c'était pour payer le kiné.","Elle répète « dix ans ». Elle en a dix-neuf. Ça fait la moitié."]},pageFab:{f:"oceaneLune",tr:{oceane:1},r:["Elle lit la page de Fabienne. Elle la lit deux fois, avec le doigt sous les lignes.","Océane|« J'ai prévenu quelqu'un de la famille. » C'est pas moi. Je te jure que c'est pas moi. J'étais à Rouen, jeudi.","Elle réfléchit.","Océane|J'aurais préféré que ce soit moi. J'aurais fait quelque chose."]},vernon:{r:["« La boîte de Vernon, le 3 février. »","Océane|Elle dort pas, je te l'ai dit.","Elle a répondu trop vite. Elle s'en rend compte. Elle ne dit plus rien pendant une minute entière."]}}},

feuille4:{n:"Sous les pommes",h:"17 h 34",img:"c4-buffet",c:13,r:2,amb:"tele",t:[
 "~eau","Didier regarde un jeu, le son très fort. À l'étage, Sylvie fait couler un bain. Tu l'entends chanter par-dessus l'eau.",
 "L'enveloppe est là. Le saladier de fruits est posé dessus, bien au centre. Trois pommes, et des clémentines autour. Elle a sûrement compté.",
 [F("reprend"),"Océane est dans l'encadrement de la porte. Elle regarde le couloir, et elle te fait signe : personne."],
 [NON("reprend"),"Il n'y a que toi, ton cœur et la télé."]],
 ch:[{l:"La remplacer par une autre feuille",to:"titou4",big:1,mini:"leurre",f:"feuilleVolee",m:"Tu as la feuille signée.",r:[[NON("leurreVu"),"L'enveloppe est exactement où elle était. Dedans, il y a la notice d'un aspirateur, pliée en trois.","La vraie est contre ton ventre, sous ton pull. Elle craque quand tu respires."],[F("leurreVu"),"Tu as la feuille. Mais une clémentine roule, tombe, et traverse le tapis jusqu'aux pieds de Didier.","Didier la regarde. Il te regarde. Il la pèle.","Didier|J'ai rien vu. Il manque juste une clémentine."]]},
  {l:"La prendre en photo, et la remettre",to:"titou4",f:"feuillePhoto",sfx:"photo",r:["Une photo, bien à plat, avec la signature, la date et l'écriture ronde au crayon : « signer ici ma puce ».","Tu remets l'enveloppe, le saladier, la clémentine qui penchait.","Lundi, cette feuille partira quand même. Mais tu pourras montrer comment elle a été signée."]},
  {l:"Faire signe à Océane de venir",si:F("reprend"),to:"dechire",big:1,f:"feuilleDechiree",r:["Elle traverse le salon sur la pointe des pieds. Son père ne tourne pas la tête, mais il monte le son.","Elle soulève le saladier. Elle prend l'enveloppe. Vous êtes déjà dans l'escalier."]},
  {l:"Ne pas y toucher",to:"titou4",f:"feuilleLaissee",r:["C'est une feuille qui ne t'appartient pas, dans une maison qui ne t'appartient pas.","Tu redresses une clémentine. C'est tout ce que tu fais. Tu espères que c'était de la sagesse, et pas de la fatigue."]}]},

dechire:{n:"En huit morceaux",h:"17 h 40",img:"c4-dechire",c:14,r:2,amb:"maison",sfx:"froisse",t:[
 "Elle ne l'ouvre même pas complètement. Elle la déchire en deux. Puis en quatre. Le papier est épais, elle y met les dents.",
 "Océane|Voilà.",
 "Elle pleure, et elle a l'air d'aller beaucoup mieux.",
 "Océane|Elle va me détester.",
 "Océane|Elle m'a appris à nager, tu sais. Elle me tenait sous le ventre, et un jour elle m'a pas dit qu'elle avait enlevé la main."],
 ch:[{l:"« Garde les morceaux. »",to:"titou4",f:"morceauxO",r:["Océane|Pour quoi faire ?","« Pour quand elle dira que cette feuille n'a jamais existé. »","Elle les met dans une chaussette, et la chaussette dans l'autre chaussette. Dans cette famille, on cache tout dans des chaussettes."]},
  {l:"« Jette-les. Loin d'ici. »",to:"titou4",f:"morceauxJetes",tr:{oceane:1},r:["Elle ouvre la fenêtre. Le vent les prend, un par un.","Il y en a un qui se colle au pare-brise du break vert. Vous le regardez tous les deux. Puis la pluie le ramollit, et il glisse."]}]},

/* ---------------- Titouan ---------------- */
titou4:{n:"Onze vidéos",h:"17 h 52",img:"c4-titouan",c:15,r:1,amb:"maison",jeu:"onze",t:[
 "Il est assis dans l'escalier, plié en deux. Il t'attendait. Il fait semblant de chercher un jeu sur son téléphone.",
 [CH("titouan",1),"Titouan|Je peux vous montrer un truc ? Mais vous dites rien pendant."],
 [MOINS("titouan",1),"Titouan|Vous allez encore demander si ça va.","« Non. »","Titouan|Bon. Alors regardez. Mais vous dites rien pendant."],
 "Il te tend l'appareil. Il y a une grille de petites images floues. Son oncle, son oncle, son oncle.",
 "Titouan|C'est maman qui m'a demandé. Pour le docteur. Elle a dit : tu filmes quand ça va pas.",
 "Titouan|J'ai regardé les heures. Regardez, vous. Moi j'ai peut-être mal compris."],
 max:2,to:"soir4",fin:["Titouan|Faut que j'y aille. Maman veut que je mette la table.","Il descend deux marches. Il remonte.","Titouan|Si je les supprime, c'est moi qui ai un problème ?"],
 ch:[{l:"« Tu n'as rien fait de mal. »",tr:{titouan:1},f:"rassureT",m:"Titouan s'en souviendra.",r:["Titouan|Vous savez pas.","« Tu as filmé ce qu'on t'a demandé. Et ensuite, tu as regardé les heures. Personne ne te l'avait demandé, ça. »","Il gratte la marche avec son ongle.","Titouan|C'est bizarre d'être fier et d'avoir envie de vomir."]},
  {l:"« Garde celle de midi. Surtout celle-là. »",si:F("videoClaire"),tr:{titouan:1},f:"gardeVideo",m:"Titouan s'en souviendra.",r:["Titouan|Maman m'a dit de l'effacer.","« Et tu ne l'as pas fait. »","Il rougit jusqu'au bonnet.","Titouan|Elle est déjà copiée. Sur la clé de Bilal. Avec des films de zombies, personne ira voir."]},
  {l:"« Elle s'est bien vendue, la vidéo d'aujourd'hui. »",si:F("videoFloue"),f:"videoRatee",r:["Titouan|Celle où vous lui soufflez tout ? Elle a dit qu'elle était parfaite.","Il ne dit pas ça pour te faire du mal. C'est pour ça que ça marche."]},
  {l:"« Celui qui a rouvert la boîte, vendredi. C'était qui ? »",si:s=>s.ind.includes("boiteT"),f:"insisteT",tr:{titouan:-1},r:["Il reprend son téléphone. L'écran s'éteint, et sa figure avec.","Titouan|J'ai dit « quelqu'un ».","Titouan|Si je dis « quelqu'un », tout le monde peut encore dormir dans cette maison."]},
  {l:"« Océane a fait des études d'infirmière. Elle saurait comment faire. »",ded:"fausse",lib:1,f:"soupconneO",tr:{titouan:-1},r:["Il te regarde comme si tu venais de dire que la Terre était un biscuit.","Titouan|Océane ? Elle sait même pas avaler un Doliprane sans compote.","Il s'arrête sur le mot. Il fronce les sourcils, il cherche pourquoi ce mot-là le gêne, et il ne trouve pas."]},
  {l:"« Onze matins. Et le docteur vient un matin. »",ded:"onze",lib:1,f:"ditOnze",tr:{titouan:1},m:"Titouan s'en souviendra.",r:["Titouan|Elle a demandé dix heures. J'étais là.","Il remet son bonnet droit. Il a l'air d'avoir quatre-vingts ans.","Titouan|C'est peut-être la seule heure qu'il restait.","« Peut-être. »","Titouan|Vous le pensez pas.","« Non. Et toi non plus. »"]}],
 pr:{qui:"titouan",troisLunes:{r:["« Dans les cases du soir, il y a des lunes. »","Titouan|Je sais.","Il a mis sa main devant sa bouche, mais c'était déjà sorti."]},videoMidi:{tr:{titouan:1},r:["Titouan|Celle-là, c'est ma préférée. Il explique au faux docteur comment on change un joint.","Il la relance, sans le son. Didier parle avec sa main gauche, et on comprend tout."]},cles:{r:["Titouan|Vous les avez toujours pas rendues ?","« Pas encore. »","Titouan|Alors elle revient peut-être."]}}},

/* ---------------- le soir ---------------- */
soir4:{n:"La lumière du frigo",h:"18 h 31",img:"c4-soir",c:16,r:1,amb:"maison",t:[
 "La nuit est tombée d'un coup, comme hier. Tu descends préparer le plateau.",
 "Océane sort de la cuisine au moment où tu entres. Elle s'essuie les mains dans un torchon. Elle sursaute.",
 "Océane|Je… J'avais soif.",
 "Il n'y a pas de verre dans l'évier. Derrière elle, la porte du frigo n'est pas bien fermée. Ça fait un trait de lumière sur le carrelage.",
 "Titouan avait commencé à mettre la table. Une assiette, une cuillère, et plus personne. Dans le bureau, Sylvie range des tiroirs et parle toute seule."],
 ch:[{l:"« Tu faisais quoi, dans le frigo ? »",to:"frigo4",tr:{oceane:-1},f:"demandeFrigo",m:"Océane s'en souviendra.",r:["Océane|Je cherchais du jus.","Elle te donne le torchon. Il est humide, il sent la pomme.",[F("oceaneSait"),"Océane|Je voulais voir les comprimés avant toi. Le placard est fermé. Alors j'ai regardé le reste."],"Elle s'en va. Dans l'escalier, elle s'arrête, comme si elle avait oublié de te dire quelque chose. Puis elle continue."]},
  {l:"« C'est rien. Moi aussi, j'ai soif. »",to:"frigo4",tr:{oceane:1},f:"laisseFrigo",r:["Elle a l'air soulagée. Un peu trop.","Océane|Tu lui diras bonne nuit de ma part, s'il s'endort avant ?","« Il est six heures et demie. »","Océane|Je sais. Mais il s'endort toujours avant."]},
  {l:"Ne rien dire, et regarder ses mains",to:"frigo4",mu:1,f:"mainsO",r:["Elle les cache dans le torchon. Puis elle les ressort, et elle te les montre, des deux côtés, comme une petite fille avant de passer à table.","Océane|Voilà. Elles sont propres. Ça te va ?"]}]},

frigo4:{n:"Le bol à son nom",h:"18 h 34",img:"c4-frigo",c:17,r:1,amb:"maison",mini:"fouille",t:[
 "Tu ouvres le frigo pour le refermer. C'est ce que tu te dis.",
 [s=>s.ind.includes("compoteSoir"),"La compote du soir. Celle qu'il n'a pas eu le droit de manger à midi."],
 "~assiette","À treize heures quarante-quatre, tu as eu ce bol sous les yeux pendant cinq secondes. Il y a quelque chose qui n'est plus pareil."],
 fouille:{max:()=>3,vide:["De la lumière jaune et du froid.","Une étagère de frigo. Elle est propre, chez Sylvie tout est propre.","Rien. Le moteur se met à ronronner."],spots:[
  {k:"film",l:"Le film sur le bol",x:40,y:28,r:6,i:"filmPli",t:"Le film. À midi, il était lisse comme une vitre. Ce soir il est tout froissé, avec un coin qui rebique. Quelqu'un l'a enlevé, et l'a remis en se dépêchant."},
  {k:"cuillere",l:"La petite cuillère",x:57.5,y:45,r:5,i:"filmPli",t:"Une petite cuillère, posée là, toute seule. Il reste une trace blanche au creux. On dirait du sucre glace. Sylvie ne met pas de sucre dans la compote, elle le dit assez."},
  {k:"nom",l:"L'étiquette",x:42,y:44,r:4,f:"etiquetteVue",t:"DIDIER, en bleu. Le ruban est le même. C'est donc bien le même bol."},
  {k:"cocotte",l:"La cocotte",x:57,y:67,r:9,f:"cocotteVue",t:"Le reste du pot-au-feu. Les légumes sont rangés par couleur."},
  {k:"bac",l:"Le bac à légumes",x:51,y:90,r:8,f:"bacVu",t:"Des poireaux, une salade. Au fond, un trognon de pomme tout frais. Quelqu'un a mangé en cachette, ou quelqu'un a refait de la compote."}]},
 ch:[{l:"Refermer la porte",to:"fin4",auto:1,f:"vuFrigo",r:[[s=>s.ind.includes("filmPli"),"Cinq personnes sont passées dans cette cuisine depuis midi. Tu les comptes. Tu te comptes aussi."],[s=>!s.ind.includes("filmPli"),"Tu refermes. Il y avait quelque chose, tu le jurerais. Ça te reste sur le bout des yeux."]]}]},

fin4:{n:"Je reste, ce soir",h:"18 h 47",img:"c4-canape",c:18,r:1,amb:"nuit",fin:1,t:[
 "~sac","Dans l'entrée, Sylvie a un petit sac de voyage dans une main, et un oreiller sous le bras.",
 "Sylvie|J'ai réfléchi. Je dors ici cette nuit. Sur le canapé, je ne prends pas de place.",
 [F("ditTable"),"Sylvie|Après ce midi, je préfère être là. S'il se réveille. S'il y a encore une scène."],
 [NON("ditTable"),"Sylvie|Les routes sont trempées, et puis, avec vos deux nuits, vous dormez debout."],
 [F("remplaceDim"),"Sylvie|Karine m'a dit, pour demain. Dix-huit heures. Je suis désolée, vous savez. Vraiment."],
 [F("karineTient"),"Elle ne dit rien de Karine. Elle dit seulement qu'il y a des gens qui ne rappellent pas."],
 [F("feuilleVolee"),"En passant devant le buffet, elle a remis le saladier droit. Elle n'a pas ouvert l'enveloppe. Pas encore."],
 [F("feuilleDechiree"),"Elle regarde le buffet. Le saladier, les pommes. Rien dessous. Elle ne crie pas. Elle recompte les pommes."],
 [s=>s.f.feuillePhoto||s.f.feuilleLaissee,"En passant devant le buffet, elle tapote l'enveloppe, deux petits coups, comme on tapote un chien."],
 [s=>!s.f.oceaneSigne,"L'enveloppe dépasse de son sac. Il y a toujours une croix au crayon, et toujours pas de signature."],
 "Elle pousse le manteau de Fabienne au bout du portemanteau, pour faire de la place au sien.",
 "Du salon, Didier demande si c'est l'heure des pilules ou l'heure de la soupe.",
 "@c4-frigo",
 "Sylvie|Vous lui donnez ses comprimés, c'est votre travail. Moi, je lui porterai sa compote.",
 "Elle sourit. Elle a déjà la petite cuillère à la main."],ch:[]}
};
// la feuille signée mène au buffet ; sinon on passe directement à l'escalier
STORY4.oceane4.versSi=s=>s.f.oceaneSigne?"feuille4":"titou4";

/* ---------------- liens, souvenirs, pistes ---------------- */
Object.assign(self.DEDUC,{
 manque:{de:[["requete"],["lundi","dixHeures","pasquier"]],n:"Il ne manque que le médecin",t:"Une demande au tribunal, la signature de la famille, et un certificat médical. Le certificat, c'est lundi matin.",ou:"À dire à Didier, en débarrassant la table."},
 mardi:{de:[["erreur"],["requete","lundi","dettes","saisie"]],n:"Lundi le papier, mardi l'argent",t:"Sylvie a promis de payer mardi. Elle ne peut payer que si, lundi, elle a le droit de signer à la place de Didier.",ou:"À dire à Karine, au téléphone."},
 chantage:{de:[["carte"],["ecoleFinie","stage"]],n:"Elle la tient par deux secrets",t:"L'école quittée, l'argent retiré. Sylvie ne menace jamais Océane. Elle lui rappelle juste ce qu'elle a la gentillesse de taire.",ou:"À dire à Océane, dans sa chambre."},
 fausse:{de:[["cours"],["carte","filmPli"]],n:"Océane saurait comment faire",t:"Elle a étudié ces médicaments, elle a eu besoin d'argent, et elle ment depuis novembre. Ça tient. Ça tient presque trop bien.",ou:"À dire à Titouan, dans l'escalier."},
 change:{de:[["pasChange","pageFab"],["marque","troisLunes","photoJanvier"]],n:"La lune ne vient pas de la pharmacie",t:"Le petit blanc avait un trait en janvier. Depuis février, il a une lune, et la pharmacienne n'a rien changé. Quelqu'un l'a remplacé dans la maison.",ou:"À dire à Océane, dans sa chambre."},
 onze:{de:[["onzeVideos"],["matin","dixHeures","lundi"]],n:"On ne filme que le pire",t:"Onze vidéos, toutes du matin. Le médecin va voir un homme qui n'existe que jusqu'à dix heures.",ou:"À dire à Titouan, dans l'escalier."}
});
Object.assign(self.SOUV,{
 ouverture:["L'ouverture du Relais","photo","Juin 2009. Didier porte un four sur le dos, tout seul. Sylvie rit et pleure en même temps. Derrière eux, vingt-deux tables neuves."],
 apprenti:["La première semaine de Kévin","photo","Un grand maigre de seize ans, couvert d'huile de la tête aux pieds. À côté, Didier rit tellement qu'il est flou."],
 bouchon:["Le vingt-quatrième pion","photo","Un bouchon de liège peint au feutre noir. Océane avait avalé l'autre, en 2006. On l'a cherché trois jours."],
 brevet:["Vingt-cinq mètres","photo","Un brevet de natation au nom d'Océane Lacaze, huit ans. Au dos, l'écriture ronde de Sylvie : « Bravo ma sirène. »"],
 liste:["La liste des mots","photo","Les mots que Didier a réappris après l'hôpital, notés par Fabienne. Tournevis. Océane. Pain. Merci. Le dernier est « embêtant »."]
});
{const A={eclat:"Dis-le devant tout le monde.",cellier:"Emmène Océane à l'écart.",service:"Continue de servir.",pharma4:"Il faut que quelqu'un prenne la relève.",relais4:"Il faut la relève, et avoir entendu parler du restaurant.",fabienne4:"Il faut la relève, et savoir où trouver Fabienne.",apresFab:"Va voir Fabienne.",balade4:"Personne ne vient à 14 h ? Sors avec Didier.",garage4:"Sors avec Didier.",dames4:"Reste jouer avec Titouan.",feuille4:"Quelqu'un doit avoir signé.",dechire:"Océane doit vouloir reprendre sa feuille."};for(const k in A)STORY4[k].aide=A[k]}
