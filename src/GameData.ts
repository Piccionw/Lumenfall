import Phaser from 'phaser';

interface Audio {
  name: string;
  jsonpath: string;
  paths: string[];
  instances: number;
}

interface gameData {
  globals: {
    gameWidth: number;
    gameHeight: number;
    bgColor: string;
    debug: boolean;

  };
  
  preloader: {
    bgColor: string;
    image: string;
    imageX: number;
    imageY: number;
    loadingText: string;
    loadingTextFont: string;
    loadingTextComplete: string;
    loadingTextY: number;
    loadingBarColor: number;
    loadingBarY: number;
  };
  spritesheets: Array<{
  name: string;
  path: string;
  width: number;
  height: number;
  frames?: number; // Rendi facoltativo
  spacing?: number; // Nuova proprietà (opzionale)
  margin?: number;  // Nuova proprietà (opzionale)
}>;

  images: Array<{ name: string; path: string }>;
  atlas: any[];
  sounds: Array<{ name: string; paths: string[] }>;
  videos: any[];
  audios: Audio[];
  scripts: any[];
  fonts: Array<{ key: string }>;
  bitmapfonts: any[];
}


// Dati di gioco
export let GameData: gameData = {
  
  globals: {
    gameWidth: 1731,
    gameHeight: 800,
    bgColor: "#ffffff",
    debug: false
  },
  
  preloader: {
    bgColor: "ffffff",
    image: "phaser", 
    imageX: 1731/2,
    imageY: 800/2,
    loadingText: "Caricamento...",
    loadingTextFont: "roboto",
    loadingTextComplete: "Tappa/clicca",
    loadingTextY: 700,
    loadingBarColor: 0xff0000,
    loadingBarY: 630
  },
  
  spritesheets: [
    { name: "player", path: "assets/images/player.png", width: 120, height: 80, frames: 10 },
    { name: "idle", path: "assets/images/idle.png", width: 120, height: 80, frames: 10 },
    { name: "attacco", path: "assets/images/attacco.png", width: 120, height: 80, frames: 4 },
    { name: "capriola", path: "assets/images/capriola.png", width: 120, height: 80, frames: 12 },
    { name: "phaser", path: "assets/images/phaser.png", width: 928, height: 793, frames: 1 },
    { name: "salto", path: "assets/images/salto.png", width: 120, height: 80, frames: 3 },
    { name: "slime", path: "assets/images/slimeidle.png", width: 16, height: 15, frames: 4 },
    { name: "cuore1", path: "assets/images/cuore1.png", width: 32, height: 32, frames: 1 },
    { name: "cuore2", path: "assets/images/cuore2.png", width: 32, height: 32, frames: 1 },
    { name: "cuore3", path: "assets/images/cuore3.png", width: 32, height: 32, frames: 1 },
    {
      name: "terreno",
      path: "assets/map/terreno.png",
      width: 512,
      height: 512,
      spacing: 2,
      margin: 1,
    },
  
   ],

   images: [
    {name: "phaser", path: "assets/images/phaser.png"},

   ],
  atlas: [],
  sounds: [
    { name: "ambiente", paths: ["assets/sounds/ambiente.ogg"] },
    {name: "menù", paths: ["assets/sounds/menù.mp3"]}
  ],
  videos: [],
  audios: [
    {
      name: "spada",
      jsonpath: "assets/sounds/spada.json",
      paths: ["assets/sounds/spada.ogg"],
      instances: 10
    },
    {
      name: "corsa",
      jsonpath: "assets/sounds/corsa.json",
      paths: ["assets/sounds/corsa.ogg"],
      instances: 10
    }
  ],
  scripts: [],
  fonts: [{ key: "Nosifer" }, { key: "Roboto" }, { key: "Press+Start+2P" }, { key: "Rubik+Doodle+Shadow" }, { key: "Rubik+Glitch" }],
  bitmapfonts: []
};

// Scena di pre-caricamento
class PreloaderScene extends Phaser.Scene {
  constructor() {
    super({ key: "PreloaderScene" });
  }

  preload(): void {
    // Carica l'immagine di pre-caricamento
    this.load.image(GameData.preloader.image, "assets/images/phaser.png");

    // Carica altre immagini
    GameData.images.forEach(image => {
      this.load.image(image.name, image.path);
    });

    // Carica i suoni
    GameData.sounds.forEach(sound => {
      this.load.audio(sound.name, sound.paths);
    });

    // Carica gli audio (se presenti)
    GameData.audios.forEach(audio => {
      this.load.audio(audio.name, audio.paths);
    });

    // (Opzionale) Carica i font o altre risorse, se necessario
  }

  create(): void {
    // Passa alla scena successiva (ad esempio, la scena principale)
    this.scene.start("MainScene");
  }
}

// Scena principale (dopo il caricamento)
class MainScene extends Phaser.Scene {
  constructor() {
    super({ key: "MainScene" });
  }

  create(): void {
    // Usa le immagini caricate per iniziare a creare il gioco
    this.add.image(0, 0, "phaser");
    console.log("eccomi")
  }
}

// Configurazione del gioco
const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: GameData.globals.gameWidth,
  height: GameData.globals.gameHeight,
  scene: [PreloaderScene, MainScene]
};

// Avvio del gioco
const game = new Phaser.Game(config);
