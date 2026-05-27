export let GameData: gameData = {
  globals: {
    gameWidth: 1280,
    gameHeight: 800,
    bgColor: "#ffffff",
    debug: false
  },

  preloader: {
    bgColor: "ffffff",
    image: "phaser",
    imageX: 1280 / 2,
    imageY: 800 / 2,
    loadingText: "Caricamento...",
    loadingTextFont: "roboto",
    loadingTextComplete: "LumenFall\nClicca per iniziare",
    loadingTextY: 700,
    loadingBarColor: 0xff0000,
    loadingBarY: 630,
  },

  tilemaps:[
    {
      key: "map2",
      path:"assets/map/map2.json",
    }
  ],

  spritesheets: [

    { name: "player", path: "assets/images/player.png", width: 120, height: 80, frames: 10 },
    { name: "idle", path: "assets/images/idle.png", width: 120, height: 80, frames: 10 },
    { name: "attacco", path: "assets/images/attacco.png", width: 120, height: 80, frames: 4 },
    { name: "capriola", path: "assets/images/capriola.png", width: 120, height: 80, frames: 12 },
    { name: "phaser", path: "assets/images/phaser.png", width: 928, height: 793, frames: 1 },
    { name: "salto", path: "assets/images/salto.png", width: 120, height: 80, frames: 3 },
    { name: "umanoide", path: "assets/images/umanoide.png", width: 48, height: 48, frames: 10},
    { name: "umanoideattacco", path: "assets/images/umanoideattacco.png", width: 48, height: 48, frames: 6},
    { name: "umanoidecorsa", path: "assets/images/umanoidecorsa.png", width: 48, height: 48, frames: 8},
    { name: "ombraspada", path: "assets/images/ombraspada.png", width: 272, height: 112, frames: 14},
    { name: "ombraspadawalk", path: "assets/images/ombraspadawalk.png", width: 272, height: 112, frames: 14},
    { name: "ombraspada", path: "assets/images/ombraspada.png", width: 272, height: 112, frames: 11},
    { name: "scheletro", path: "assets/images/scheletro.png", width: 99, height: 40, frames: 8},
    { name: "scheletroattacco", path: "assets/images/scheletroattacco.png", width: 99, height: 40, frames: 13},
    { name: "scheletrocorsa", path: "assets/images/scheletrocorsa.png", width: 99, height: 40, frames: 8},
    { name: "inganno", path: "assets/images/inganno.png", width: 80, height: 64, frames: 16},
    { name: "ingannoattacco", path: "assets/images/ingannoattacco.png", width: 80, height: 64, frames: 16},
    { name: "ingannomorte", path: "assets/images/ingannomorte.png", width: 80, height: 64, frames: 16},
    { name: "ingannowalk", path: "assets/images/ingannowalk.png", width: 80, height: 64, frames: 16},
    { name: "cuore1", path: "assets/images/cuore1.png", width: 32, height: 32, frames: 1 },
    { name: "cuore2", path: "assets/images/cuore2.png", width: 32, height: 32, frames: 1 },
    { name: "cuore3", path: "assets/images/cuore3.png", width: 32, height: 32, frames: 1 },
    {
      name: "classical_temple_tiles",
      path: "assets/map/classical_temple_tiles.png",
      width:232,
      height: 32,
      frames: 7,
      spacing: 2,
      margin: 1,
    },

  ],
  images: [

    { name: "phaser", path: "assets/images/phaser.png" },

  ],
  atlas: [],
  sounds: [
    {name: "ambiente", paths: ["assets/sounds/ambiente.ogg"] },
    {name: "menù", paths: ["assets/sounds/menù.ogg"]},
    {name: "gameover", paths: ["assets/sounds/gameover.ogg"]},
    {name: "tut", paths: ["assets/sounds/tut.ogg"]},
    {name: "bossfight", paths: ["assets/sounds/bossfight.ogg"]},
    {name: "livello2", paths: ["assets/sounds/livello2.ogg"]},
    {name: "fine", paths: ["assets/sounds/fine.ogg"]},
  ],

  videos: [

    // { name: "video", path: "/assets/video/video.mp4" },

  ],
  audios: [
    {
    name: "corsa",
    jsonpath: "assets/sounds/corsa.json",
    paths: ["assets/sounds/corsa.ogg", "assets/sounds/corsa.ogg"],
    instances: {instances: 10},
    },
    {
      name: "spada",
      jsonpath: "assets/sounds/spada.json",
      paths: ["assets/sounds/spada.ogg", "assets/sounds/spada.ogg"],
      instances: {instances:10},
    }
  ],

  scripts: [],
  fonts: [{ key: 'Nosifer' }, { key: 'Roboto' }, { key: 'Press+Start+2P' }, { key: 'Rubik+Doodle+Shadow' }, { key: 'Rubik+Glitch' }],
  bitmapfonts: [],
};
