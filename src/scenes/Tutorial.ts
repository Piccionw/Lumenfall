import { GameData } from "../GameData";

export default class Tutorial extends Phaser.Scene {
  private tastoa: Phaser.Input.Keyboard.Key;
  private capriola: Phaser.Input.Keyboard.Key;
  private salto: Phaser.Input.Keyboard.Key;
  private tastod: Phaser.Input.Keyboard.Key;
  private _mySprite: Phaser.Physics.Arcade.Sprite;
  private tastok: Phaser.Input.Keyboard.Key;
  private animando: boolean = false;
  private attaccando: boolean = false; // Flag per verificare se il personaggio sta attaccando
  private attaccoCompletato: boolean = true; // Flag per evitare attacchi ripetuti
  private cuore1: Phaser.GameObjects.Image;
  private cuore2: Phaser.GameObjects.Image;
  private cuore3: Phaser.GameObjects.Image;
  private cuore4: Phaser.GameObjects.Image;
  private cuore5: Phaser.GameObjects.Image;
  private vitaGiocatore: number = 5;
  private musica: Phaser.Sound.BaseSound;

  //Funzione visibilità cuori
  private aggiornaCuori(): void {
    // Mostra o nasconde i cuori in base alla vita
    this.cuore1.setVisible(this.vitaGiocatore >= 1);
    this.cuore2.setVisible(this.vitaGiocatore >= 2);
    this.cuore3.setVisible(this.vitaGiocatore >= 3);
    this.cuore4.setVisible(this.vitaGiocatore >= 4);
    this.cuore5.setVisible(this.vitaGiocatore >= 5);
  }


  constructor() {
    super({
      key: "Tutorial",
    });
  }


  init() {

  }


  create() {
    console.log("Tutorial");
    this.sound.stopAll();
    this.musica = this.sound.add("tut", { loop: true, volume: 0.3 });
    this.musica.play();

    const altezzascena = this.cameras.main.height;
    const larghezzascena = this.cameras.main.width;
    // Creazione del personaggio
    this._mySprite = this.physics.add.sprite(altezzascena/ 4, larghezzascena -100, "player");
    this._mySprite.setCollideWorldBounds(true); // Limiti del mondo
    this._mySprite.setGravityY(400); // Gravità verticale (opzionale, sovrascrive quella globale)
    this._mySprite.on("animationcomplete", (animation: Phaser.Animations.Animation) => {
      if (animation.key === "capriola") {
        // Torna all'animazione idle
        this._mySprite.anims.play("idle");
        this.animando = false; // Resetta il flag di animazione
      }
    });
    this._mySprite.setSize(40,50).setOffset(35,30); //hitbox
    this._mySprite.setPosition(0,altezzascena-100);
    this._mySprite.setScale(1.5);
    this.vitaGiocatore=5;
    //cuore
    this.cuore1 = this.add.image(50, 50, "cuore1");
    this.cuore1.setScrollFactor(0); // Mantiene il cuore fisso rispetto alla telecamera
    this.cuore1.setScale(2);
    this.cuore2 = this.add.image(100, 50, "cuore1");
    this.cuore2.setScrollFactor(0); // Mantiene il cuore fisso rispetto alla telecamera
    this.cuore2.setScale(2);
    this.cuore3 = this.add.image(150, 50, "cuore1");
    this.cuore3.setScrollFactor(0); // Mantiene il cuore fisso rispetto alla telecamera
    this.cuore3.setScale(2);
    this.cuore4 = this.add.image(200, 50, "cuore1");
    this.cuore4.setScrollFactor(0); // Mantiene il cuore fisso rispetto alla telecamera
    this.cuore4.setScale(2);
    this.cuore5 = this.add.image(250, 50, "cuore1");
    this.cuore5.setScrollFactor(0); // Mantiene il cuore fisso rispetto alla telecamera
    this.cuore5.setScale(2);

    // Creazione delle animazioni
    let running: Phaser.Types.Animations.Animation = {
      key: "player-running",
      frames: this.anims.generateFrameNumbers("player", { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }),
      frameRate: 10,
      yoyo: false,
      repeat: -1,
    };
    let idle: Phaser.Types.Animations.Animation = {
      key: "idle",
      frames: this.anims.generateFrameNumbers("player", { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }),
      frameRate: 10,
      yoyo: false,
      repeat: -1,
    };
    let attacco: Phaser.Types.Animations.Animation = {
      key: "attacco",
      frames: this.anims.generateFrameNumbers("attacco", { frames: [0, 1, 2, 3, 4, 5] }),
      frameRate: 8,
      yoyo: false,
      repeat: 0,
    };
    let capriola: Phaser.Types.Animations.Animation = {
      key: "capriola",
      frames: this.anims.generateFrameNumbers("capriola", { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] }),
      frameRate: 20,
      yoyo: false,
      repeat: 0,
    };
    let salto: Phaser.Types.Animations.Animation = {
      key: "salto",
      frames: this.anims.generateFrameNumbers("salto", { frames: [0, 1, 2] }),
      frameRate: 1,
      yoyo: false,
      repeat: 0,
    };

    this.anims.create(running);
    this.anims.create(idle);
    this.anims.create(attacco);
    this.anims.create(capriola);
    this.anims.create(salto);

     // Configura i tasti
     this.tastoa = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
     this.tastod = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
     this.tastok = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.K);
     this.capriola = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.L);
     this.salto = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    // Riproduzione effetti sonori 
    this.sound.add("spada").play({ loop: false, volume: 0.0 });

    // Impostazioni della fotocamera e sfondo
    this.cameras.main.setBackgroundColor("FFFFFF");
    this.cameras.main.startFollow(this._mySprite, false, 0.2, 0.2);

    //Scritte
    const width = this.scale.width; 
    const height = this.scale.height; 
    let infoVita = this.add.text(this.cuore5.x + 50, this.cuore5.y - 10, "I cuori rappresentano la tua vita", {
      font: "32px Lucida Console", 
      color: "000000"
    });
    infoVita.setScrollFactor(0);
    let infomovimento = this.add.text(this.cuore5.x + 50, this.cuore5.y + 25, "Premi A/D per muoverti\nPremi k per attaccare\nPremi A+L/D+L per rotolare\nPremi SPAZIO per saltare ", {
      font: "24px Lucida Console", 
      color: "000000"
    });
    infomovimento.setScrollFactor(0);
    let dove = this.add.text(this.cuore5.x + 50, this.cuore5.y + 150, "Continua in questa direzione per iniziare l'avventura\n ---> ", {
      font: "24px Lucida Console", 
      color: "000000"
    });
    dove.setScrollFactor(0);
  }

  update(time: number, delta: number): void {
    //Limite scena e variabili utili
    const Limite = this.cameras.main.width;
    const altezzascena= this.cameras.main.height;

    // Completa l'animazione dell'attacco
    if (this._mySprite.anims.getProgress() === 1 && this.attaccando) {
      this.attaccando = false;
      this.attaccoCompletato = true;
      if (this.tastoa.isDown || this.tastod.isDown) {
          this.animando = true;
          this._mySprite.anims.play("player-running", true);
      } else {
          this.animando = false;
          this._mySprite.anims.play("idle", true);
        }
    }

    // Movimento del personaggio
    if (!this.tastoa.isDown && !this.tastod.isDown && !this.tastok.isDown) {
      if (!this.attaccando) {
          this._mySprite.anims.play("idle", true);
          this.animando = false;
      }
    }

  if (this.tastoa.isDown && !this.attaccando) {
      this._mySprite.x -= 4;
      if (!this.animando && !this.attaccando) {
          this._mySprite.anims.play("player-running");
          this.animando = true;
          this._mySprite.flipX = true;
      }
  }

  if (this.tastod.isDown && !this.attaccando) {
      this._mySprite.x += 4;
      if (!this.animando && !this.attaccando) {
          this._mySprite.anims.play("player-running");
          this.animando = true;
          this._mySprite.flipX = false;
      }
  }

  if (this.capriola.isDown && this.tastoa.isDown) {
      this._mySprite.x -= 10;
      this._mySprite.anims.play("capriola", true);
      this.animando = true;
  }

  if (this.capriola.isDown && this.tastod.isDown) {
      this._mySprite.x += 10;
      this._mySprite.anims.play("capriola", true);
      this.animando = true;
  }

  if (this.salto.isDown && this._mySprite.body.blocked.down) {
      this._mySprite.setVelocityY(-290);
      this._mySprite.anims.play("salto", true);
      this.animando = true;
  }

  if (this.tastok.isDown && this.attaccoCompletato) {
      this.attaccoCompletato = false;
      this._mySprite.anims.play("attacco", true);
      this.attaccando = true;
      this.sound.add("spada").play({ loop: false, volume: 0.5 });
  }
      
  if(this._mySprite.x >= Limite-100){
      this.scene.start("GamePlay"); 
  }

}

}
