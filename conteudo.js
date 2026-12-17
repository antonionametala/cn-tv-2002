// ============================================================================
//  CONTEÚDO DO CANAL — só vídeos e playlists públicos do YouTube, tocados pelo
//  player oficial. Para trocar algo, edite as listas abaixo:
//    { v: "ID_DO_VIDEO" }        um vídeo   (youtube.com/watch?v=ID_DO_VIDEO)
//    { list: "ID_DA_PLAYLIST" }  uma playlist inteira (youtube.com/playlist?list=...)
//  Vídeo que sair do ar ou não permitir incorporação é pulado sozinho.
// ============================================================================
window.CONTEUDO = {
  // Só desenhos clássicos (anos 60 a 2000). Nada de versões novas.
  pequenino: [
    { list: "PLhmtgjnlGEKHmH2HVVR7akltE2R5A2-X8" }, // Baby Looney Tunes (2002)
    { v: "ceLzXf16j4Q" }
  ],
  boomerang: [
    { v: "HJ_cEKJHJEU" }, { v: "cUtsXrpS5uc" },                     // Tom e Jerry clássico
    { v: "IWQsSYwMN_Q" }, { v: "T2Xgiuz5BzA" }, { v: "8jzDrV52pAI" }, { v: "GXU67IEKuqA" }, // Os Flintstones
    { v: "4OcDrCLXgyE" }                                               // Os Rubbles
  ],
  acme: [
    { v: "rO7YhuWNr4k" }, { v: "ljplx8kdrFk" }, { v: "em3ipRaORxE" }, { v: "1JUo0sxVGNQ" },
    { v: "YH7LxrKir0c" }, { v: "dsHnuwVP5ms" }, { v: "ltW0rfAw1QA" }   // Looney Tunes, dublagem antiga
  ],
  cartoons: [
    { list: "PLkA_8SodsW3dBobIrQ8HGsZjf-gewy0qp" },                   // Meninas Superpoderosas (1998-2005)
    { v: "f0gNLcpfnB0" }, { v: "d99lVZXc56U" }, { v: "-59ZNDmBjNA" }, { v: "rAxePCJrblM" }, // Laboratório de Dexter
    { v: "inMCrHPk4zk" }, { v: "Dkf6fRQkshA" }                         // Coragem, o Cão Covarde
  ],
  acao: [
    { v: "LhG4U9alPwk" },                                              // Batman: A Série Animada
    { v: "0n-_kw1uMTY" }                                               // Cavaleiros do Zodíaco
  ],
  filmes: [
    { v: "9Mpx3p8L5Eo" },                                              // A Viagem de Dexter (1999)
    { v: "mKhEEFyCMik" },                                              // Contos de Natal do Pernalonga (1979)
    { v: "8ryl2cD8KLk" }                                               // Cavaleiros: Saga do Santuário
  ],
  toonami: [
    { v: "0n-_kw1uMTY" }, { v: "LhG4U9alPwk" }, { v: "eB8IMc8222w" }
  ],
  // Intervalos: coletâneas longas; o canal toca um trecho sorteado de cada uma.
  comerciais: [
    { v: "Al6WGcv6LTg" }, { v: "ASxmrLDjJiU" }, { v: "juDMTJB1PdI" },
    { v: "Dl4vFSdaUg0" }, { v: "cd5GcCVRCIs" }, { v: "H5NiCpkLBaE" }
  ],
  vinhetas: [
    { v: "QF0keU2_SoM" }, { v: "_ObI2L6pJg4" }, { v: "8uckK50j4Yo" },
    { v: "HI0rp3lBad8" }, { v: "GGxKdl4TcDc" }, { v: "cf7DrNuNejU" }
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
