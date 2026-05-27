import { GameData } from "../GameData";

export default class Fine extends Phaser.Scene {
    private musica: Phaser.Sound.BaseSound;


  constructor() {
    super({
      key: "Fine",
    });
  }


  init() {

  }


  create() {
    console.log("Fine");
    this.sound.stopAll();
    this.musica = this.sound.add("fine", { loop: true, volume: 0.3 });
    this.musica.play();

    //Sfondo
    const background = this.add.image(0,0, "fine")
    background.setOrigin(0,0);
    const width = this.scale.width; 
    const height = this.scale.height; 
    background.setDisplaySize(width, height);
    this.add.text(width/4, height -70, "Fine della demo, premi spazio se vuoi rigiocare!", { font: "30px Lucida Console", color: "#ffffff" });
        //Cambio scena
        const startKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        startKey.on("down", () => {
          this.musica.stop();
          this.scene.start("Tutorial"); 
        });
  }

  update(time: number, delta: number): void {

  }


}