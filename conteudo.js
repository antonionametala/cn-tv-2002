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
  // "(EN)" = episódio original da época, em inglês, do canal oficial (não achei dublagem clássica oficial).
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
    { list: "PLToQtMHGzmM2qokG8kDzz2YM-0N077nt7", n: "O Laboratório de Dexter" },        // oficial Cartoon Cartoons (EN)
    { v: "inMCrHPk4zk", n: "Coragem, o Cão Covarde" }, { v: "Dkf6fRQkshA", n: "Coragem, o Cão Covarde" },
    { list: "PLToQtMHGzmM0TTzBSVOfxrU-pgAZm6nlK", n: "Coragem, o Cão Covarde" },         // oficial (EN)
    { v: "dqcE-T_GSG4", n: "As Meninas Superpoderosas" },                               // clássico 1998-2004, canal oficial (EN)
    { v: "iw-jY7_tCQE", n: "As Meninas Superpoderosas" }, { v: "c0KlvkCKpE4", n: "As Meninas Superpoderosas" },
    { list: "PLToQtMHGzmM30GdiILncEt4pET9bJUg26", n: "A Vaca e o Frango" },              // oficial (EN)
    { list: "PLToQtMHGzmM0nk2wafaUSSqI38lgzaO-A", n: "Du, Dudu e Edu" }                  // oficial (EN)
  ],
  acao: [
    { v: "LhG4U9alPwk", n: "Batman: A Série Animada" },                                 // Batman: A Série Animada (1992)
    { v: "0n-_kw1uMTY", n: "Os Cavaleiros do Zodíaco" },                                // Cavaleiros do Zodíaco (1986)
    { v: "nj9rsXMvzr0", n: "Jonny Quest" }                                              // Jonny Quest (1964), oficial (EN)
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
