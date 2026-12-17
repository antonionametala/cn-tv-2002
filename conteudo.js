// ============================================================================
//  CONTEÚDO DO CANAL — só vídeos e playlists públicos do YouTube, tocados pelo
//  player oficial. Para trocar algo, edite as listas abaixo:
//    { v: "ID_DO_VIDEO" }        um vídeo   (youtube.com/watch?v=ID_DO_VIDEO)
//    { list: "ID_DA_PLAYLIST" }  uma playlist inteira (youtube.com/playlist?list=...)
//  Vídeo que sair do ar ou não permitir incorporação é pulado sozinho.
// ============================================================================
window.CONTEUDO = {
  // Só desenhos e versões que passavam em 2002 (episódios clássicos originais).
  // Nada de reboots (Meninas Superpoderosas 2016, Looney Tunes Cartoons, Tom & Jerry Show, Os Rubbles etc.).
  // Só versões DUBLADAS em português.
  pequenino: [
    { list: "PLhmtgjnlGEKHmH2HVVR7akltE2R5A2-X8", n: "Baby Looney Tunes" }              // Baby Looney Tunes (2002)
  ],
  boomerang: [
    { v: "HJ_cEKJHJEU", n: "Tom e Jerry" },                                             // Tom e Jerry clássico
    { v: "sHO6KMtBJkg", n: "Tom e Jerry" }, { v: "v74vhVyU51I", n: "Tom e Jerry" },     // WB Kids Brasil: curtas clássicos dublados
    { v: "Hd0v0tVyNb8", n: "Tom e Jerry" }, { v: "KDyBptr4v94", n: "Tom e Jerry" },
    { v: "IWQsSYwMN_Q", n: "Os Flintstones" }, { v: "T2Xgiuz5BzA", n: "Os Flintstones" }, // Os Flintstones (1960)
    { v: "8jzDrV52pAI", n: "Os Flintstones" }, { v: "GXU67IEKuqA", n: "Os Flintstones" }
  ],
  acme: [
    { v: "rO7YhuWNr4k", n: "Pernalonga" }, { v: "ljplx8kdrFk", n: "Looney Tunes" },     // Looney Tunes clássico, dublagem antiga
    { v: "em3ipRaORxE", n: "Looney Tunes" }, { v: "1JUo0sxVGNQ", n: "Looney Tunes" },
    { v: "YH7LxrKir0c", n: "Pernalonga" }, { v: "ltW0rfAw1QA", n: "Patolino" },
    { v: "hvs_bVpVWcA", n: "Looney Tunes" }, { v: "btslOSo8MqE", n: "Pernalonga" }
  ],
  cartoons: [
    { v: "d99lVZXc56U", n: "O Laboratório de Dexter" }, { v: "-59ZNDmBjNA", n: "O Laboratório de Dexter" },
    { v: "rAxePCJrblM", n: "O Laboratório de Dexter" },
    { v: "inMCrHPk4zk", n: "Coragem, o Cão Covarde" }, { v: "Dkf6fRQkshA", n: "Coragem, o Cão Covarde" },
    { v: "QvnJgfCUqsM", n: "Coragem, o Cão Covarde" }, { v: "6nPDdMtUYqM", n: "Coragem, o Cão Covarde" },
    { v: "zsegDRp72-Y", n: "Johnny Bravo" },                                            // 18 curtas dublados
    { v: "tNi9mLlJRyY", n: "A Vaca e o Frango" }, { v: "ciOD6e1fblo", n: "A Vaca e o Frango" },
    { v: "2o-xoDOoh68", n: "A Vaca e o Frango" }, { v: "1fYxAMivyH0", n: "A Vaca e o Frango" },
    { v: "g2A3-rndTIo", n: "Du, Dudu e Edu" }, { v: "UzyozH8xODE", n: "Du, Dudu e Edu" },
    { v: "IQ2TPcu9ens", n: "Du, Dudu e Edu" }
  ],
  acao: [
    { v: "LhG4U9alPwk", n: "Batman: A Série Animada" },                                 // Batman: A Série Animada (1992)
    { v: "0n-_kw1uMTY", n: "Os Cavaleiros do Zodíaco" }                                 // Cavaleiros do Zodíaco (1986)
  ],
  filmes: [
    { v: "n3cOECGeRM8", n: "A Viagem de Dexter" },                                      // A Viagem de Dexter (1999), dublado
    { v: "mKhEEFyCMik", n: "Os Contos de Natal do Pernalonga" },                        // 1979
    { v: "vbJJqsRvc3c", n: "Pernalonga e Papa-Léguas: O Filme" },                       // 1979
    { v: "8ryl2cD8KLk", n: "Cavaleiros do Zodíaco: Saga do Santuário" }
  ],
  toonami: [
    { v: "0n-_kw1uMTY", n: "Os Cavaleiros do Zodíaco" }, { v: "LhG4U9alPwk", n: "Batman: A Série Animada" }
  ],
  // Intervalos: só coletâneas de comerciais de PRODUTOS dos anos 2000 (sem chamadas de outros desenhos).
  // As vinhetas "Agora", "A seguir" e "Já volta" são desenhadas pelo próprio site, a partir da grade.
  comerciais: [
    { v: "juDMTJB1PdI" }, { v: "Dl4vFSdaUg0" }
  ],
  // Vinhetas reais da época "Powerhouse" (1999–2003): só as de identidade do canal, tocadas em trechos curtos.
  // Ficam de fora as eras posteriores (City, Toonix) e as chamadas "vem aí" de outros desenhos.
  vinhetas: [
    { v: "QF0keU2_SoM" }, { v: "_ObI2L6pJg4" }
  ]
};

// Grade diária, na hora local do aparelho (começo de cada bloco).
window.GRADE = [
  { h: "06:00", nome: "Mundo Pequenino",           conteudo: "pequenino" },
  { h: "08:00", nome: "Clube Boomerang",           conteudo: "boomerang" },
  { h: "10:00", nome: "Hora Acme",                 conteudo: "acme" },
  { h: "11:00", nome: "Cartoon Cartoons",          conteudo: "cartoons" },
  { h: "14:00", nome: "Clube Boomerang",           conteudo: "boomerang" },
  { h: "16:00", nome: "Ação na Tarde",             conteudo: "acao" },
  { h: "18:00", nome: "Cartoon Cartoons: Horário Nobre", conteudo: "cartoons" },
  { h: "21:00", nome: "Teatro Cartoon",            conteudo: "filmes" },
  { h: "00:00", nome: "Toonami",                   conteudo: "toonami" },
  { h: "01:00", nome: "Madrugada Clássica",        conteudo: "boomerang" }
];
