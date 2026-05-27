import { GameData } from "../GameData";

export default class GameOver extends Phaser.Scene {
private gameover: Phaser.Sound.BaseSound;


  constructor() {
    super({
      key: "GameOver",
    });
  }


  create() {
    console.log("GameOver");
    //Musica
    this.sound.stopAll(); // Ferma tutti i suoni residui
    this.gameover = this.sound.add("gameover", {loop: true, volume: 0.3});
    this.gameover.play();
    //Sfondo
    const background = this.add.image(0,0, "gameover")
    background.setOrigin(0,0);
    const width = this.scale.width; 
    const height = this.scale.height; 
    background.setDisplaySize(width, height);
    this.add.text(width/2, height -50, "Premi Spazio per riprovare", { font: "28px Lucida Console", color: "#606060" });
    
    //Cambio scena
    const startKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    startKey.on("down", () => {
      this.gameover.stop();
      this.scene.start("Tutorial"); 
    });
  }
}
