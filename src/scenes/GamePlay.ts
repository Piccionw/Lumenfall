import { GameData } from "../GameData";

export default class GamePlay extends Phaser.Scene {
  private tastoa: Phaser.Input.Keyboard.Key;
  private capriola: Phaser.Input.Keyboard.Key;
  private salto: Phaser.Input.Keyboard.Key;
  private tastod: Phaser.Input.Keyboard.Key;
  private _mySprite: Phaser.Physics.Arcade.Sprite;
  private tastok: Phaser.Input.Keyboard.Key;
  private animando: boolean = false;
  private animandoslime: boolean = false;
  private animandoumanoide: boolean = false;
  private attaccando: boolean = false;
  private attaccoCompletato: boolean = true;
  private ambiente: Phaser.Sound.BaseSound;
  private menù: Phaser.Sound.BaseSound;
  private suonocorsa: Phaser.Sound.BaseSound;
  private suonocorsaflag: boolean = false;
  private ombraspada: Phaser.Physics.Arcade.Sprite;
  private ombraspadattacco: boolean = false;
  private umanoide: Phaser.Physics.Arcade.Sprite;
  private umanoideattacco: boolean = false;
  private vitaombraspada: number = 2;
  private vitaumanoide: number = 2;
  private ombraspadainvulnerabile: boolean = false;
  private umanoideinvulnerabile: boolean = false;
  private cuore1: Phaser.GameObjects.Image;
  private cuore2: Phaser.GameObjects.Image;
  private cuore3: Phaser.GameObjects.Image;
  private cuore4: Phaser.GameObjects.Image;
  private cuore5: Phaser.GameObjects.Image;
  private hitboxspada: Phaser.Geom.Rectangle;
  private vitaGiocatore: number = 5;
  private invulnerabile: boolean = false;
  //mappa
  private mappa: Phaser.GameObjects.Image;
  private piattaforma: Phaser.Physics.Arcade.StaticGroup;

  //Funzione visibilità cuori
  private aggiornaCuori(): void {
    this.cuore1.setVisible(this.vitaGiocatore >= 1);
    this.cuore2.setVisible(this.vitaGiocatore >= 2);
    this.cuore3.setVisible(this.vitaGiocatore >= 3);
    this.cuore4.setVisible(this.vitaGiocatore >= 4);
    this.cuore5.setVisible(this.vitaGiocatore >= 5);
  }

  //Funzione Gestione Danno
  private gestisciDanno(): void {
    if (this.invulnerabile || this.vitaGiocatore <= 0) {
      return;
    }

    this.vitaGiocatore--;
    this.aggiornaCuori();
    this.invulnerabile = true;
    this._mySprite.setTint(0xff0000);

    this.time.delayedCall(1000, () => {
      this.invulnerabile = false;
      this._mySprite.clearTint();
    });

    if (this.vitaGiocatore <= 0) {
      if (this.suonocorsaflag) {
        this.sound.stopByKey("corsa");
        this.suonocorsaflag = false;
      }
      this.ambiente.stop();
      this.scene.start("GameOver");
    }
  }

  constructor() {
    super({ key: "GamePlay" });
  }
  
  init() { }

  create() {
    this.sound.stopAll();
    console.log("GamePlay");
    const altezzascena = this.cameras.main.height;
    const larghezzascena = this.cameras.main.width;
    
    // Creazione del personaggio
    this._mySprite = this.physics.add.sprite(altezzascena / 4, larghezzascena - 100, "player");
    this._mySprite.setCollideWorldBounds(true);
    this._mySprite.setGravityY(500);

    // Gestione eventi di fine animazione
    this._mySprite.on("animationcomplete", (animation: Phaser.Animations.Animation) => {
      if (animation.key === "capriola") {
        this._mySprite.anims.play("idle", true);
        this.animando = false; 
      }
      
      if (animation.key === "attacco") {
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

      // FIX: reset animando quando il salto finisce
      if (animation.key === "salto") {
        this.animando = false;
        this._mySprite.anims.play("idle", true);
      }
    });

    this._mySprite.setSize(40, 50).setOffset(35, 30);
    this.hitboxspada = new Phaser.Geom.Rectangle(0, 0, 0, 0);
    this.vitaGiocatore = 5;
    this.invulnerabile = false;
    this._mySprite.setPosition(larghezzascena, altezzascena - 100);

    // Ombraspada
    this.ombraspada = this.physics.add.sprite(altezzascena, larghezzascena, "ombraspada");
    this.ombraspada.setPosition(larghezzascena - 370, altezzascena - 80);
    this.ombraspada.setCollideWorldBounds(true); 
    this.ombraspada.setGravityY(700); 
    this.ombraspada.setSize(43, 68).setOffset(120, 45);
    this.vitaombraspada = 2;

    // Umanoide
    this.umanoide = this.physics.add.sprite(altezzascena + 90, 300, "umanoide");
    this.umanoide.setPosition(200, altezzascena - 60);
    this.umanoide.setCollideWorldBounds(true); 
    this.umanoide.setGravityY(700); 
    this.umanoide.setSize(38, 38).setOffset(10, 0); 
    this.vitaumanoide = 2;

    // Cuori UI
    this.cuore1 = this.add.image(50, 50, "cuore1").setScrollFactor(0).setScale(2);
    this.cuore2 = this.add.image(100, 50, "cuore1").setScrollFactor(0).setScale(2);
    this.cuore3 = this.add.image(150, 50, "cuore1").setScrollFactor(0).setScale(2);
    this.cuore4 = this.add.image(200, 50, "cuore1").setScrollFactor(0).setScale(2);
    this.cuore5 = this.add.image(250, 50, "cuore1").setScrollFactor(0).setScale(2);

    // Animazioni
    this.anims.create({
      key: "player-running",
      frames: this.anims.generateFrameNumbers("player", { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }),
      frameRate: 10,
      repeat: -1,
    });
    
    this.anims.create({
      key: "idle",
      frames: this.anims.generateFrameNumbers("player", { frames: [0] }),
      frameRate: 10,
      repeat: -1,
    });
    
    this.anims.create({
      key: "attacco",
      frames: this.anims.generateFrameNumbers("attacco", { frames: [0, 1, 2, 3, 4, 5] }),
      frameRate: 12,
      repeat: 0,
    });
    this.anims.create({
      key: "capriola",
      frames: this.anims.generateFrameNumbers("capriola", { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] }),
      frameRate: 20,
      repeat: 0,
    });
    this.anims.create({
      key: "salto",
      frames: this.anims.generateFrameNumbers("salto", { frames: [0, 1, 2] }),
      frameRate: 5,
      repeat: 0,
    });
    this.anims.create({
      key: "ombraspada",
      frames: this.anims.generateFrameNumbers("ombraspada", { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] }),
      frameRate: 10,
      yoyo: true,
      repeat: -1,
    });
    this.anims.create({
      key: "ombraspadawalk",
      frames: this.anims.generateFrameNumbers("ombraspadawalk", { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] }),
      frameRate: 10,
      yoyo: true,
      repeat: -1,
    });
    this.anims.create({
      key: "ombraspadattacco",
      frames: this.anims.generateFrameNumbers("ombraspadattacco", { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }),
      frameRate: 10,
      yoyo: true,
      repeat: -1,
    });
    this.anims.create({
      key: "umanoide",
      frames: this.anims.generateFrameNumbers("umanoide", { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }),
      frameRate: 10,
      repeat: -1,
    });
    this.anims.create({
      key: "umanoidecorsa",
      frames: this.anims.generateFrameNumbers("umanoidecorsa", { frames: [0, 1, 2, 3, 4, 5, 6, 7] }),
      frameRate: 10,
      repeat: -1,
    });
    this.anims.create({
      key: "umanoideattacco",
      frames: this.anims.generateFrameNumbers("umanoideattacco", { frames: [0, 1, 2, 3, 4, 5] }),
      frameRate: 10,
      repeat: -1,
    });

    // Tastiera
    this.tastoa = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    this.tastod = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    this.tastok = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.K);
    this.capriola = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.L);
    this.salto = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    this.cameras.main.setBackgroundColor("FFFFFF");

    this._mySprite.setScale(1.5);
    this.ombraspada.setScale(1);
    this.umanoide.setScale(1.5);

    this.ambiente = this.sound.add("ambiente", { loop: true, volume: 0.3 });
    this.ambiente.play();

    this.sound.add("spada").play({ loop: false, volume: 0.0 });
    this.sound.add("corsa").play({ loop: false, volume: 0.0 });

    // Collisioni generali
    this.physics.add.overlap(this._mySprite, this.ombraspada, () => {
      this._mySprite.setVelocity(0, 0);
      this.ombraspada.anims.play("ombraspadattacco", true);
      this.ombraspadattacco = true;
      this.gestisciDanno();
    });
    this.physics.add.overlap(this._mySprite, this.umanoide, () => {
      this._mySprite.setVelocity(0, 0);
      this.umanoide.anims.play("umanoideattacco", true);
      this.umanoideattacco = true;
      this.gestisciDanno();
    });

    this.mappa = this.add.image(0, 0, "prova").setOrigin(0, 0).setDisplaySize(larghezzascena, altezzascena).setScrollFactor(0).setDepth(-1);

    const piattaformaY = altezzascena - 23;
    this.piattaforma = this.physics.add.staticGroup();
    this.piattaforma.create(larghezzascena, piattaformaY, null).setOrigin(0, 0).setSize(larghezzascena * 2, 20).setVisible(false);

    this.physics.add.collider(this._mySprite, this.piattaforma);
    this.physics.add.collider(this.ombraspada, this.piattaforma);
    this.physics.add.collider(this.umanoide, this.piattaforma);
  }

  update(time: number, delta: number): void {
    const altezzascena = this.cameras.main.height;

    // FIX: reset di sicurezza — se il personaggio tocca terra e non sta attaccando
    // né facendo una capriola, sblocca sempre animando per evitare che rimanga incastrato
    if (
      this._mySprite.body.blocked.down &&
      !this.attaccando &&
      this._mySprite.anims.currentAnim?.key !== "capriola"
    ) {
      this.animando = false;
    }

    // AI Ombraspada
    if (this.ombraspada && this.ombraspada.body) {
      const campovisivo = 500;
      const distanzaX = this._mySprite.x - this.ombraspada.x;
      const distanzaY = this._mySprite.y - this.ombraspada.y;
      const distanzaTotale = Phaser.Math.Distance.Between(this._mySprite.x, this._mySprite.y, this.ombraspada.x, this.ombraspada.y);
      this.ombraspada.y = altezzascena - 80;
      
      if (campovisivo > distanzaTotale) {
        const velocitàOmbraspada = 50;
        if (distanzaTotale > 10) {
          const direzioneX = distanzaX / distanzaTotale;
          const direzioneY = distanzaY / distanzaTotale;
          this.ombraspada.setVelocity(direzioneX * velocitàOmbraspada, direzioneY * velocitàOmbraspada);
          if (!this.animandoslime) {
            this.ombraspada.anims.play("ombraspadawalk", true);
            this.animandoslime = true;
          }
        }
      } else {
        this.ombraspada.setVelocity(0, 0);
        if (!this.ombraspada.anims.isPlaying || this.ombraspada.anims.currentAnim.key !== "ombraspada") {
          this.ombraspada.anims.play("ombraspada", true);
        }
        this.animandoslime = false;
      }
      this.ombraspada.flipX = this.ombraspada.body.velocity.x < 0;

      if (Phaser.Geom.Intersects.RectangleToRectangle(this._mySprite.getBounds(), this.ombraspada.getBounds())) {
        this.ombraspadattacco = true;
        if (!this.ombraspada.anims.isPlaying || this.ombraspada.anims.currentAnim.key !== "ombraspadattacco") {
          this.ombraspada.anims.play("ombraspadattacco", true);
        }
      } else {
        this.ombraspadattacco = false;
        if (campovisivo > distanzaTotale) {
          this.ombraspada.anims.play("ombraspadawalk", true);
          this.animandoslime = true;
        } else {
          this.ombraspada.anims.stop();
          this.ombraspada.anims.play("ombraspada", true);
          this.animandoslime = false;
        }
      }
    }

    // AI Umanoide
    if (this.umanoide && this.umanoide.body) {
      const campovisivo = 500;
      const distanzaX = this._mySprite.x - this.umanoide.x;
      const distanzaY = this._mySprite.y - this.umanoide.y;
      const distanzaTotale = Phaser.Math.Distance.Between(this._mySprite.x, this._mySprite.y, this.umanoide.x, this.umanoide.y);
      this.umanoide.y = altezzascena - 60;
      
      if (campovisivo > distanzaTotale) {
        const velocitàUmanoide = 50;
        if (distanzaTotale > 10) {
          const direzioneX = distanzaX / distanzaTotale;
          const direzioneY = distanzaY / distanzaTotale;
          this.umanoide.setVelocity(direzioneX * velocitàUmanoide, direzioneY * velocitàUmanoide);
          if (!this.animandoumanoide && !this.umanoideattacco) {
            this.umanoide.anims.play("umanoidecorsa", true);
            this.animandoumanoide = true;
          }
        }
      } else {
        this.umanoide.setVelocity(0, 0);
        if (!this.umanoide.anims.isPlaying || this.umanoide.anims.currentAnim.key !== "umanoide") {
          this.umanoide.anims.stop();
          this.umanoide.anims.play("umanoide", true);
        }
        this.animandoumanoide = false;
      }
      this.umanoide.flipX = this.umanoide.body.velocity.x < 0;

      if (Phaser.Geom.Intersects.RectangleToRectangle(this._mySprite.getBounds(), this.umanoide.getBounds())) {
        this.umanoideattacco = true;
        if (!this.umanoide.anims.isPlaying || this.umanoide.anims.currentAnim.key !== "umanoideattacco") {
          this.umanoide.anims.play("umanoideattacco", true);
        }
      } else {
        this.umanoideattacco = false;
        if (campovisivo > distanzaTotale) {
          this.umanoide.anims.play("umanoidecorsa", true);
          this.animandoumanoide = true;
        } else {
          this.umanoide.anims.stop();
          this.umanoide.anims.play("umanoide", true);
          this.animandoumanoide = false;
        }
      }
    }

    // Registrazione danni ai nemici
    if (this.attaccando && this.ombraspada && Phaser.Geom.Rectangle.Overlaps(this.hitboxspada, this.ombraspada.getBounds()) && !this.ombraspadainvulnerabile) {
      this.vitaombraspada--;
      this.ombraspadainvulnerabile = true;
      this.time.delayedCall(200, () => { this.ombraspadainvulnerabile = false; });
      if (this.vitaombraspada <= 0) {
        this.ombraspada.destroy();
        this.ombraspada = null;
      }
    }
    if (this.attaccando && this.umanoide && Phaser.Geom.Rectangle.Overlaps(this.hitboxspada, this.umanoide.getBounds()) && !this.umanoideinvulnerabile) {
      this.vitaumanoide--;
      this.umanoideinvulnerabile = true;
      this.time.delayedCall(200, () => { this.umanoideinvulnerabile = false; });
      if (this.vitaumanoide <= 0) {
        this.umanoide.destroy();
        this.umanoide = null;
      }
    }

    // --- GESTIONE MOVIMENTI ---
    if (this.tastok.isDown && this.attaccoCompletato && !this.animando) {
      // Attacco (Priorità assoluta)
      this.attaccoCompletato = false;
      this._mySprite.setVelocityX(0);
      this._mySprite.anims.play("attacco", true);
      this.attaccando = true;
      this.animando = true;
      this.sound.add("spada").play({ loop: false, volume: 0.5 });

      if (this._mySprite.flipX) {
        this.hitboxspada.setTo(this._mySprite.x - 20, this._mySprite.y - 5, 25, 10);
      } else {
        this.hitboxspada.setTo(this._mySprite.x + 20, this._mySprite.y - 5, 25, 10);
      }
    } 
    else if (!this.attaccando) {
      let inMovimento = false;

      // Input di spostamento a Sinistra (A)
      if (this.tastoa.isDown) {
        inMovimento = true;
        if (this.capriola.isDown) {
          this._mySprite.setVelocityX(-400);
          if (this._mySprite.anims.currentAnim?.key !== "capriola") {
            this._mySprite.anims.play("capriola", true);
            this.animando = true;
          }
        } else {
          this._mySprite.setVelocityX(-220);
          this._mySprite.flipX = true;
          if (this._mySprite.anims.currentAnim?.key !== "player-running") {
            this._mySprite.anims.play("player-running", true);
            this.animando = true;
          }
          if (!this.suonocorsaflag) {
            this.sound.play("corsa", { loop: true, volume: 0.6 });
            this.suonocorsaflag = true;
          }
        }
      }
      // Input di spostamento a Destra (D)
      else if (this.tastod.isDown) {
        inMovimento = true;
        if (this.capriola.isDown) {
          this._mySprite.setVelocityX(400);
          if (this._mySprite.anims.currentAnim?.key !== "capriola") {
            this._mySprite.anims.play("capriola", true);
            this.animando = true;
          }
        } else {
          this._mySprite.setVelocityX(220);
          this._mySprite.flipX = false;
          if (this._mySprite.anims.currentAnim?.key !== "player-running") {
            this._mySprite.anims.play("player-running", true);
            this.animando = true;
          }
          if (!this.suonocorsaflag) {
            this.sound.play("corsa", { loop: true, volume: 0.6 });
            this.suonocorsaflag = true;
          }
        }
      }

      // Input di Salto
      if (this.salto.isDown && this._mySprite.body.blocked.down) {
        this._mySprite.setVelocityY(-320);
        this._mySprite.anims.play("salto", true);
        this.animando = true;
        inMovimento = true;
      }

      // Se non si premono direzioni, azzera la velocità orizzontale
      if (!this.tastoa.isDown && !this.tastod.isDown) {
        this._mySprite.setVelocityX(0);
      }

      // Gestione stato idle
      if (!inMovimento) {
        if (this._mySprite.body.blocked.down) {
          this._mySprite.anims.play("idle", true);
        } else {
          if (this._mySprite.anims.currentAnim?.key === "player-running") {
            this._mySprite.anims.play("idle", true);
          }
        }
        this.animando = false;

        if (this.suonocorsaflag) {
          this.sound.stopByKey("corsa");
          this.suonocorsaflag = false;
        }
      }
    }

    // Cambio area di gioco
    if (this._mySprite.x <= 100) {
      this.scene.start("Livello2");
    }
  }
}