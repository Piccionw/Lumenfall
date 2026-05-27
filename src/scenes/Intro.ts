import { GameData } from "../GameData";
import { GameObjects } from "phaser";
import GamePlay from "./GamePlay";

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
    this.load.audio("menù", "assets/sounds/menù.ogg");
    this.load.audio("gameover", "assets/sounds/gameover.ogg");
    this.load.audio("tut", "assets/sounds/tut.ogg");
    this.load.audio("bossfight", "assets/sounds/bossfight.ogg");
    this.load.audio("livello2", "assets/sounds/livello2.ogg");
    this.load.audio("livello3", "assets/sounds/livello3.ogg");
    this.load.audio("miniboss", "assets/sounds/miniboss.ogg");
    this.load.audio("chaos", "assets/sounds/chaos.ogg");
    this.load.audio("tpjevil", "assets/sounds/tpjevil.ogg");
    this.load.audio("fine", "assets/sounds/fine.ogg");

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
    this.load.spritesheet("umanoide", "assets/images/umanoide.png", {
      frameWidth: 48,
      frameHeight: 48,
    });
    this.load.spritesheet("umanoidecorsa", "assets/images/umanoidecorsa.png", {
      frameWidth: 48,
      frameHeight: 48,
    });
    this.load.spritesheet("umanoideattacco", "assets/images/umanoideattacco.png", {
      frameWidth: 48,
      frameHeight: 48,
    });
    this.load.spritesheet("ombraspada", "assets/images/ombraspada.png", {
      frameWidth: 272,
      frameHeight: 112,
    });
    this.load.spritesheet("ombraspadawalk", "assets/images/ombraspadawalk.png", {
      frameWidth: 272,
      frameHeight: 112,
    });
    this.load.spritesheet("ombraspadattacco", "assets/images/ombraspadattacco.png", {
      frameWidth: 272,
      frameHeight: 112,
    });
    this.load.spritesheet("scheletro", "assets/images/scheletro.png", {
      frameWidth: 99,
      frameHeight: 46,
    });
    this.load.spritesheet("scheletrocorsa", "assets/images/scheletrocorsa.png", {
      frameWidth: 99,
      frameHeight: 46,
    });
    this.load.spritesheet("scheletroattacco", "assets/images/scheletroattacco.png", {
      frameWidth: 99,
      frameHeight: 46,
    });
    this.load.spritesheet("inganno", "assets/images/inganno.png", {
      frameWidth: 80,
      frameHeight: 64,
    });
    this.load.spritesheet("ingannoattacco", "assets/images/ingannoattacco.png", {
      frameWidth: 80,
      frameHeight: 64,
    });
    this.load.spritesheet("ingannowalk", "assets/images/ingannowalk.png", {
      frameWidth: 80,
      frameHeight: 64,
    });
    this.load.spritesheet("ingannomorte", "assets/images/ingannomorte.png", {
      frameWidth: 80,
      frameHeight: 64,
    });

    this.load.image("cuore1", "assets/images/cuore1.png");
    this.load.image("prova", "assets/map/prova.jpg");
    this.load.image("livello2", "assets/map/livello2.jpeg");
    this.load.image("finale", "assets/map/finale.jpeg");
    this.load.image("fine", "assets/images/fine.jpeg");
    this.load.spritesheet("jevilidle", "assets/images/jevilidle.png", {
      frameWidth: 48,
      frameHeight: 50,
    });
    this.load.spritesheet("jevilteletrasporto", "assets/images/jevilteletrasporto.png", {
      frameWidth: 43,
      frameHeight: 41,
    });
    this.load.image("fioriattacco", "assets/images/fioriattacco.png");
            
    //Menù
    this.load.image("background", "assets/images/background.png");
    //Gameover
    this.load.image("gameover", "assets/images/gameover.png");
    
  }

  create() {
    //Musica
    
    this.sound.stopAll(); // Ferma tutti i suoni residui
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
      this.scene.start("Tutorial"); 
    });
  }

  update(time: number, delta: number): void {

    
  }
}