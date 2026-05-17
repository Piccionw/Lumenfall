import { GameData } from "../GameData";
import { GameObjects } from "phaser";

export default class Intro extends Phaser.Scene {
  private menù: Phaser.Sound.BaseSound;

  constructor() {
    super({
      key: "Intro",
    });
  }

  preload() {
    // Caricamento dei file audio
    this.load.audio("ambiente", "assets/sounds/ambiente.ogg");
    this.load.audio("spada", "assets/sounds/spada.ogg");
    this.load.audio("corsa", "assets/sounds/corsa.ogg");
    this.load.audio("menù", "assets/sounds/menù.mp3");
    
    // Caricamento delle immagini
    this.load.spritesheet("player", "assets/images/player.png", {
      frameWidth: 120,
      frameHeight: 80,
    });
    this.load.spritesheet("idle", "assets/images/idle.png", {
      frameWidth: 120,
      frameHeight: 80,
    });
    this.load.spritesheet("attacco", "assets/images/attacco.png", {
      frameWidth: 120,
      frameHeight: 80,
    });
    this.load.spritesheet("capriola", "assets/images/capriola.png", {
      frameWidth: 120,
      frameHeight: 80,
    });
    this.load.spritesheet("salto", "assets/images/salto.png", {
      frameWidth: 120,
      frameHeight: 80,
    });
    this.load.spritesheet("slime", "assets/images/slime.png", {
      frameWidth: 16,
      frameHeight: 16,
    });
    this.load.image("cuore1", "assets/images/cuore1.png");
    this.load.tilemapTiledJSON("nappo", "assets/map/nappo.json")
    this.load.image("background", "assets/images/background.png");
    
  }

  create() {
    //Musica
    this.menù = this.sound.add("menù", { loop: true, volume: 0.3 });
    this.menù.play();
    //Sfondo
    const background = this.add.image(0,0, "background")
    background.setOrigin(0,0);
    const width = this.scale.width; 
    const height = this.scale.height; 
    background.setDisplaySize(width, height);
    this.add.text(width/2, height -50, "Premi SPAZIO per iniziare l'avventura!", { font: "28px Lucida Console", color: "#606060" });

    //Cambio scena
    const startKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    startKey.on("down", () => {
      this.menù.stop();
      this.scene.start("GamePlay"); 
    });
  }

  update(time: number, delta: number): void {

    
  }
}