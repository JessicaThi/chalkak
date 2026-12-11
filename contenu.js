/*
 * Contenu des leçons. Rédigé pour cette version à partager : aucun texte du manuel KIIP,
 * aucune question d'annales TOPIK. À faire relire par une personne coréenne avant une diffusion large.
 * Dans un choix, la première réponse de `o` est la bonne (l'ordre est mélangé à l'écran).
 */
const LECONS = [
  {
    id: 'ppeon',
    scene: 'avion',
    photo: 'vol',
    titre: 'J’ai failli…',
    sous: 'Raconter ce qui a presque mal tourné',
    cible: { fr: 'J’ai failli rater l’avion.', ko: ['비행기를', '놓칠', '뻔했어요'], pieges: ['놓친', '비행기가'] },
    etapes: [
      {
        type: 'lecon', forme: '-(으)ㄹ 뻔했다', sens: 'J’ai failli…',
        texte: 'Pour une chose qui a presque eu lieu, mais qui n’est pas arrivée.',
        ex: ['길이 미끄러워서 **넘어질 뻔했어요**.', 'Le sol glissait, j’ai failli tomber.'],
        regles: [['Après une voyelle, ajoute ㄹ', '놓치다 (rater) → 놓칠 뻔했어요'], ['Après une consonne, ajoute 을', '늦다 (être en retard) → 늦을 뻔했어요']],
      },
      {
        type: 'choix', q: 'Que s’est-il passé ?', ko: '알람을 못 들어서 늦을 뻔했어요.', aide: '알람을 못 듣다 : ne pas entendre le réveil',
        o: ['J’étais à l’heure, de justesse', 'J’étais en retard', 'Je ne suis pas venu'],
        y: 'Avec 뻔했어요, la chose n’est finalement pas arrivée : j’ai failli être en retard, mais j’étais à l’heure.',
      },
      {
        type: 'choix', q: 'Comment dit-on « j’ai failli oublier » ?', aide: '잊다 : oublier', optKo: true,
        o: ['잊을 뻔했어요', '잊는 뻔했어요', '잊었을 뻔했어요'],
        y: '잊 finit par une consonne, donc 을. Le passé est déjà dans 뻔했어요, pas besoin de l’ajouter au verbe.',
      },
      {
        type: 'choix', q: 'Un ami te dit ça en arrivant au restaurant. Il est en danger ?', ko: '배고파서 죽을 뻔했어!', aide: '배고프다 : avoir faim · 죽다 : mourir',
        o: ['Non, il avait juste très faim', 'Oui, il faut appeler à l’aide', 'Non, il n’avait pas faim'],
        y: 'Comme en français, on exagère : « j’ai failli mourir de faim ! »',
      },
      { type: 'phrase', scene: 'tel', fr: 'J’ai failli perdre mon téléphone.', ko: ['휴대폰을', '잃어버릴', '뻔했어요'], pieges: ['잃어버린'], aide: '잃어버리다 : perdre', y: '잃어버리 finit par une voyelle : on ajoute ㄹ, ce qui donne 잃어버릴.' },
    ],
    fin: '놓치다 finit par une voyelle : 놓칠. Et c’est l’avion qu’on rate, donc 를.',
  },
  {
    id: 'baram',
    scene: 'bus',
    photo: 'bus',
    titre: 'Du coup, j’étais en retard',
    sous: 'Expliquer un petit malheur',
    cible: { fr: 'J’ai raté le bus, du coup j’étais en retard.', ko: ['버스를', '놓치는', '바람에', '늦었어요'], pieges: ['놓친', '버스가'] },
    etapes: [
      {
        type: 'lecon', forme: '-는 바람에', sens: '…, du coup… (zut !)',
        texte: 'Pour expliquer pourquoi quelque chose d’embêtant est arrivé.',
        ex: ['늦잠을 **자는 바람에** 수업에 늦었어요.', 'J’ai trop dormi, du coup j’étais en retard en cours.'],
        regles: [['Enlève 다, puis ajoute 는 바람에', '놓치다 (rater) → 놓치는 바람에'], ['Même si c’était hier, on garde 는', '자다 (dormir) → 자는 바람에']],
      },
      {
        type: 'choix', q: 'Que veut dire cette phrase ?', ko: '비가 오는 바람에 경기가 취소됐어요.', aide: '경기 : match · 취소되다 : être annulé',
        o: ['Il a plu, du coup le match a été annulé', 'Il pleuvait, mais le match a eu lieu', 'S’il pleut, le match sera annulé'],
        y: 'La pluie est la cause, le match annulé est la conséquence embêtante.',
      },
      {
        type: 'choix', q: 'Tu as perdu ton portefeuille hier. Comment commences-tu ta phrase ?', aide: '잃어버리다 : perdre', optKo: true,
        o: ['지갑을 잃어버리는 바람에', '지갑을 잃어버렸는 바람에', '지갑을 잃어버린 바람에'],
        y: 'On garde toujours 는, même pour hier. C’est la fin de la phrase qui se met au passé.',
      },
      {
        type: 'choix', q: 'Dans quelle situation 바람에 ne va pas ?',
        o: ['J’ai gagné un voyage, du coup je pars en vacances', 'Ma voiture est tombée en panne, du coup j’ai marché', 'J’ai oublié mes clés, du coup j’ai attendu dehors'],
        y: 'C’est une bonne nouvelle ! 바람에 sert pour ce qui tombe mal.',
      },
      { type: 'phrase', scene: 'eteint', fr: 'Mon téléphone s’est éteint, du coup je n’ai pas pu appeler.', ko: ['휴대폰이', '꺼지는', '바람에', '전화를', '못 했어요'], pieges: ['꺼진'], aide: '꺼지다 : s’éteindre · 전화를 하다 : appeler', y: '꺼지다 → 꺼지는 바람에, puis la conséquence au passé.' },
    ],
    fin: 'On garde 는 même si c’est passé : 놓치는 바람에. Le passé arrive à la fin, avec 늦었어요.',
  },
  {
    id: 'toe',
    scene: 'porte',
    photo: 'porte',
    titre: 'La syllabe qui s’en va',
    sous: 'Deviner des mots grâce à 퇴',
    cible: { fr: 'Je ne me sentais pas bien, alors j’ai quitté le travail plus tôt.', ko: ['몸이', '안 좋아서', '조퇴했어요'], pieges: ['퇴원했어요', '출근했어요'] },
    etapes: [
      {
        type: 'choix', q: 'Tu connais sans doute ces deux mots. Que veut dire 퇴 ?', mots: [['퇴근', 'rentrer du travail'], ['퇴원', 'sortir de l’hôpital']],
        o: ['Quitter un endroit', 'Rentrer à la maison', 'Être fatigué'],
        y: '퇴, c’est l’idée de partir : on quitte le travail, on quitte l’hôpital. Avec ça, tu vas deviner la suite.',
      },
      {
        type: 'choix', q: 'Au foot, l’arbitre sort un carton rouge : 퇴장 ! Que se passe-t-il ?', blocs: [['퇴', 'quitter'], ['장', 'lieu']],
        o: ['Le joueur doit quitter le terrain', 'Le joueur entre sur le terrain', 'Le match est terminé'],
        y: '퇴 (quitter) + 장 (lieu) : quitter les lieux. On le dit aussi quand on sort d’une salle.',
      },
      {
        type: 'choix', q: 'À l’hôtel, tu lis « 퇴실 11:00 ». Que dois-tu faire à 11 h ?', blocs: [['퇴', 'quitter'], ['실', 'pièce']],
        o: ['Libérer la chambre', 'Prendre le petit-déjeuner', 'Laisser entrer le ménage'],
        y: '퇴 (quitter) + 실 (pièce) : c’est l’heure du check-out.',
      },
      {
        type: 'choix', q: 'Un intrus s’est glissé ici. Lequel n’a rien à voir avec « partir » ?', optKo: true,
        o: ['퇴비', '조퇴', '은퇴'],
        y: '퇴비, c’est le compost ! Ce 퇴 est un autre caractère chinois (堆, « entasser »). 조퇴 : partir plus tôt. 은퇴 : prendre sa retraite.',
      },
      {
        type: 'choix', q: 'Complète la phrase.', ko: '열이 나서 2시에 회사에서 ____했어요.', aide: '열이 나다 : avoir de la fièvre', optKo: true,
        o: ['조퇴', '퇴원', '퇴장'],
        y: '조 (tôt) + 퇴 (quitter) : partir avant l’heure. 퇴원, c’est pour l’hôpital, et 퇴장 pour une salle ou un terrain.',
      },
    ],
    fin: '몸이 안 좋다 : ne pas se sentir bien. 조퇴하다 : partir plus tôt que prévu.',
  },
];
