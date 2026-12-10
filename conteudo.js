// ============================================================================
//  CONTEÚDO DO CANAL — só vídeos e playlists públicos do YouTube, tocados pelo
//  player oficial. Para trocar algo, edite as listas abaixo:
//    { v: "ID_DO_VIDEO" }        um vídeo   (youtube.com/watch?v=ID_DO_VIDEO)
//    { list: "ID_DA_PLAYLIST" }  uma playlist inteira (youtube.com/playlist?list=...)
//  Vídeo que sair do ar ou não permitir incorporação é pulado sozinho.
// ============================================================================
window.CONTEUDO = {
  pequenino: [
    { list: "PLhmtgjnlGEKHmH2HVVR7akltE2R5A2-X8" },
    { v: "EYnhOkPrV9g" }, { v: "ceLzXf16j4Q" }
  ],
  boomerang: [
    { list: "PL3xmbRfwl4FGi-ld7iY3Y9dHSPqquPy5L" }, // Tom & Jerry em Português (WB Kids Brasil)
    { list: "PL3xmbRfwl4FE50eqHhVyoiYtQf0i9sOLg" }, // Scooby-Doo! em Português (WB Kids Brasil)
    { v: "yCN7JEfDFtM" }, { v: "0S0L-iqUM-4" }, { v: "DzUngmgzVRY" },
    { v: "K5OaMRiMcQk" }, { v: "FWHnmiP_W-8" }, { v: "AFPi4nwogPI" }, { v: "SvFxkrnVm4I" }
  ],
  acme: [
    { list: "PL3xmbRfwl4FF-f5-02tPObfGdp47J5lRP" }, // Looney Tunes em Português (WB Kids Brasil)
    { v: "oJdHD8OrEq4" }, { v: "2xbr05UaQdE" }, { v: "wEYRU2F-qdM" }, { v: "4AH1EsFGqBM" },
    { v: "6okP_TA32VM" }, { v: "aL-s-LexxL8" }, { v: "7HY2z4-0VmU" }, { v: "inHVdgw4Nc4" }
  ],
  cartoons: [
    { v: "RIG273kj1PE" }, { v: "KlTD1Ss2QU0" }, { v: "f3iSZQLtnQ4" }, { v: "AKskM646w_8" },
    { v: "NxsSUevp82w" }, { v: "ybuhigbjdks" }, { v: "gGGkOpz-04w" }, { v: "Gm9YT8iStyU" },
    { v: "tpF5fRKhLNE" }, { v: "VyrSz3wuuyk" }
  ],
  acao: [
    { v: "LhG4U9alPwk" }, { v: "TgJ0lHZKcB0" }, { v: "vPNs1Z1WVxo" }, { v: "uh4jisanQmM" }
  ],
  filmes: [
    { v: "cUtsXrpS5uc" }, { v: "blSn7Pdl7Uk" }, { v: "K3NrtIdbt3A" }, { v: "yWoKnKQoaN4" }, { v: "v74vhVyU51I" }
  ],
  toonami: [
    { v: "LhG4U9alPwk" }, { v: "vPNs1Z1WVxo" }, { v: "TgJ0lHZKcB0" }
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

// Grade diária, horário de Brasília (começo de cada bloco).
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
