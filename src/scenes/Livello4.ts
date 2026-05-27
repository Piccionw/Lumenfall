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
  private attaccando: boolean = false; // Flag per verificare se il personaggio sta attaccando
  private attaccoCompletato: boolean = true; // Flag per evitare attacchi ripetuti
  private ambiente: Phaser.Sound.BaseSound;
  private menù: Phaser.Sound.BaseSound;
  private suonocorsa:Phaser.Sound.BaseSound;
  private suonocorsaflag: boolean = false;
  private ombraspada: Phaser.Physics.Arcade.Sprite;
  private ombraspadattacco: boolean= false;
  private umanoide: Phaser.Physics.Arcade.Sprite;
  private umanoideattacco: boolean= false;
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
  private invulnerabile: boolean =false;
  //mappa
  private mappa: Phaser.GameObjects.Image;
  private piattaforma: Phaser.Physics.Arcade.StaticGroup;

  //Funzione visibilità cuori
  private aggiornaCuori(): void {
    // Mostra o nasconde i cuori in base alla vita
    this.cuore1.setVisible(this.vitaGiocatore >= 1);
    this.cuore2.setVisible(this.vitaGiocatore >= 2);
    this.cuore3.setVisible(this.vitaGiocatore >= 3);
    this.cuore4.setVisible(this.vitaGiocatore >= 4);
    this.cuore5.setVisible(this.vitaGiocatore >= 5);
  }

  //Funzione Gestione Danno
  private gestisciDanno(): void {
    if (this.invulnerabile || this.vitaGiocatore <= 0) {
        return; // Se invulnerabile o senza vita, non subire danni
    }

    this.vitaGiocatore--; // Riduci la vita
    // Aggiorna i cuori
    this.aggiornaCuori();
    // Attiva invulnerabilità temporanea
    this.invulnerabile = true;
    this._mySprite.setTint(0xff0000); // Cambia colore per danno
    // Disattiva invulnerabilità 
    this.time.delayedCall(1000, () => {
        this.invulnerabile = false;
        this._mySprite.clearTint(); // Rimuovi il colore
    });
    // Controllo se il giocatore è morto
    if (this.vitaGiocatore <= 0){ 
      if (this.suonocorsaflag) {
        this.sound.stopByKey("corsa"); 
        this.suonocorsaflag = false;
      }
      this.ambiente.stop();
      this.scene.start("GameOver"); 
    }
}

  constructor() {
    super({
      key: "Livello4",
    });
  }
  init() {

  }
  
  create() {
    this.sound.stopAll();
    console.log("Quarto Livello");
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
    this.hitboxspada=new Phaser.Geom.Rectangle(0,0,0,0);
    this.vitaGiocatore=5;
    this.invulnerabile=false;
    this._mySprite.setPosition(larghezzascena,altezzascena-100);

    //Ombraspada
    this.ombraspada = this.physics.add.sprite(altezzascena, larghezzascena, "ombraspada");
    this.ombraspada.setPosition(larghezzascena-370, altezzascena-80)
    this.ombraspada.setCollideWorldBounds(true); // Limiti del mondo
    this.ombraspada.setGravityY(700); // Gravità verticale (opzionale, sovrascrive quella globale)
    this.ombraspada.setSize(43,68).setOffset(120, 45);
    this.vitaombraspada = 2;

    //Umanoide
    this.umanoide = this.physics.add.sprite(altezzascena+90, 300, "umanoide");
    this.umanoide.setPosition(200, altezzascena-60)
    this.umanoide.setCollideWorldBounds(true); // Limiti del mondo
    this.umanoide.setGravityY(700); // Gravità verticale (opzionale, sovrascrive quella globale)
    this.umanoide.setSize(38,38).setOffset(10,0); //hitbox
    this.vitaumanoide = 2;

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
    let ombraspada: Phaser.Types.Animations.Animation = {
      key: "ombraspada",
      frames: this.anims.generateFrameNumbers("ombraspada", { frames: [0, 1, 2, 3, 4, 5, 6, 7,8,9,10,11,12,13] }),
      frameRate: 10,
      yoyo: true,
      repeat: -1,
    };
    let ombraspadawalk: Phaser.Types.Animations.Animation = {
      key: "ombraspadawalk",
      frames: this.anims.generateFrameNumbers("ombraspadawalk", { frames: [0, 1, 2, 3, 4, 5, 6, 7,8,9,10,11,12,13] }),
      frameRate: 10,
      yoyo: true,
      repeat: -1,
    };
    let ombraspadattacco: Phaser.Types.Animations.Animation = {
      key: "ombraspadattacco",
      frames: this.anims.generateFrameNumbers("ombraspadattacco", { frames: [0, 1, 2, 3, 4, 5, 6, 7,8,9,10] }),
      frameRate: 10,
      yoyo: true,
      repeat: -1,
    };
    let umanoide: Phaser.Types.Animations.Animation = {
      key: "umanoide",
      frames: this.anims.generateFrameNumbers("umanoide", { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }),
      frameRate: 10,
      yoyo: false,
      repeat: -1,
    };
    let umanoidecorsa: Phaser.Types.Animations.Animation = {
      key: "umanoidecorsa",
      frames: this.anims.generateFrameNumbers("umanoidecorsa", { frames: [0, 1, 2, 3, 4, 5, 6, 7] }),
      frameRate: 10,
      yoyo: false,
      repeat: -1,
    };
    let umanoideattacco: Phaser.Types.Animations.Animation = {
      key: "umanoideattacco",
      frames: this.anims.generateFrameNumbers("umanoideattacco", { frames: [0, 1, 2, 3, 4, 5] }),
      frameRate: 10,
      yoyo: false,
      repeat: -1,
    };

    this.anims.create(running);
    this.anims.create(idle);
    this.anims.create(attacco);
    this.anims.create(capriola);
    this.anims.create(salto);
    this.anims.create(ombraspada);
    this.anims.create(ombraspadawalk);
    this.anims.create(ombraspadattacco);
    this.anims.create(umanoide);
    this.anims.create(umanoidecorsa);
    this.anims.create(umanoideattacco);

    // Configura i tasti
    this.tastoa = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    this.tastod = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    this.tastok = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.K);
    this.capriola = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.L);
    this.salto = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    // Impostazioni della fotocamera e sfondo
    this.cameras.main.setBackgroundColor("FFFFFF");
    //this.cameras.main.startFollow(this._mySprite, false, 0.2, 0.2);

    // Scala il personaggio
    this._mySprite.setScale(1.5);
    this.ombraspada.setScale(1);
    this.umanoide.setScale(1.5);

    // Riproduci la musica di sottofondo
    this.ambiente = this.sound.add("ambiente", { loop: true, volume: 0.3 });
    this.ambiente.play();

    // Riproduzione effetti sonori 
    this.sound.add("spada").play({ loop: false, volume: 0.0 });
    this.sound.add("corsa").play({ loop: false, volume: 0.0 });
    
    //Collider e gestione danno
    this.physics.add.overlap(this._mySprite,this.ombraspada, () => {
      console.log("Ombraspada toccato");
      this._mySprite.setVelocity(0,0);
      this.ombraspada.anims.play("ombraspadattacco",true);
      this.ombraspadattacco=true;
      this.gestisciDanno();
    });
    this.physics.add.overlap(this._mySprite,this.umanoide, () => {
      console.log("Umanoide toccato");
      this._mySprite.setVelocity(0,0);
      this.umanoide.anims.play("umanoideattacco",true);
      this.umanoideattacco=true;
      this.gestisciDanno();
    });

    //mappa e rettangolo che fa da pavimento
    this.mappa=this.add.image(0,0,"prova");
    this.mappa.setOrigin(0,0);
    this.mappa.setDisplaySize(larghezzascena,altezzascena);
    this.mappa.setScrollFactor(0);
    this.mappa.setDepth(-1);

    const piattaformaY = altezzascena-23;
    this.piattaforma= this.physics.add.staticGroup();
    this.piattaforma.create(larghezzascena, piattaformaY, null)
    .setOrigin(0,0)
    .setSize(larghezzascena*2, 20)
    .setVisible(false);

    //Collider tra sprite e "mappa"
    this.physics.add.collider(this._mySprite, this.piattaforma);
    this.physics.add.collider(this.ombraspada, this.piattaforma);
    this.physics.add.collider(this.umanoide, this.piattaforma);
  }

update(time: number, delta: number): void {
    //Limite scena e variabili utili
    const Limite = this.cameras.main.width;
    const altezzascena= this.cameras.main.height;

    //Controllo se ombraspada esiste
    if (this.ombraspada && this.ombraspada.body) {
      const campovisivo= 500;
      //Inseguimento
      const distanzaX = this._mySprite.x - this.ombraspada.x;
      const distanzaY = this._mySprite.y - this.ombraspada.y;
      const distanzaTotale = Phaser.Math.Distance.Between(this._mySprite.x, this._mySprite.y, this.ombraspada.x, this.ombraspada.y);
      this.ombraspada.y= altezzascena-80;
      if(campovisivo>distanzaTotale){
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
              this.ombraspada.anims.play("ombraspada",true);
          }
          this.animandoslime=false;
      }
      //Orientamento
      this.ombraspada.flipX = this.ombraspada.body.velocity.x < 0;
      // Gestione della collisione con il player
      if (Phaser.Geom.Intersects.RectangleToRectangle(this._mySprite.getBounds(), this.ombraspada.getBounds())) {
        this.ombraspadattacco = true;
      // Ripeti l'animazione di attacco in loop
      if (!this.ombraspada.anims.isPlaying || this.ombraspada.anims.currentAnim.key !== "ombraspadattacco") {
          this.ombraspada.anims.play("ombraspadattacco", true);
      }
    } else {
      this.ombraspadattacco = false;
      // Torna a idle o corsa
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

  //controllo se umanoide esiste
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
    // Orientamento
    this.umanoide.flipX = this.umanoide.body.velocity.x < 0;
    // Gestione della collisione con il player
    if (Phaser.Geom.Intersects.RectangleToRectangle(this._mySprite.getBounds(), this.umanoide.getBounds())) {
        this.umanoideattacco = true;

        // Ripeti l'animazione di attacco in loop
        if (!this.umanoide.anims.isPlaying || this.umanoide.anims.currentAnim.key !== "umanoideattacco") {
            this.umanoide.anims.play("umanoideattacco", true);
            console.log("Umanoide attacca in loop!");
        }
    } else {
        this.umanoideattacco = false;
        // Torna a idle o corsa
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

    //controllo colpo
    if (this.attaccando && this.ombraspada && Phaser.Geom.Rectangle.Overlaps(this.hitboxspada, this.ombraspada.getBounds()) && !this.ombraspadainvulnerabile) {
        console.log("Ombraspada colpito");
        this.vitaombraspada--;
        this.ombraspadainvulnerabile = true;
        this.time.delayedCall(200, () => {
            this.ombraspadainvulnerabile = false;
        });
        if (this.vitaombraspada <= 0) {
            this.ombraspada.destroy();
            this.ombraspada = null;
        }
    }
    if (this.attaccando && this.umanoide && Phaser.Geom.Rectangle.Overlaps(this.hitboxspada, this.umanoide.getBounds()) && !this.umanoideinvulnerabile) {
      console.log("umanoide colpito");
      this.vitaumanoide--;
      this.umanoideinvulnerabile = true;
      this.time.delayedCall(200, () => {
          this.umanoideinvulnerabile = false;
      });
      if (this.vitaumanoide <= 0) {
          this.umanoide.destroy();
          this.umanoide = null;
      }
  }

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
        if (this.suonocorsaflag) {
            this.sound.stopByKey("corsa");
            this.suonocorsaflag = false;
        }
    }

    if (this.tastoa.isDown && !this.attaccando) {
        this._mySprite.x -= 4;
        if (!this.animando && !this.attaccando) {
            this._mySprite.anims.play("player-running");
            this.animando = true;
            this._mySprite.flipX = true;
        }

        // Riproduci il suono di corsa
        if (!this.suonocorsaflag) {
            this.sound.play("corsa", { loop: true, volume: 0.6 });
            this.suonocorsaflag = true;
        }
    }

    if (this.tastod.isDown && !this.attaccando) {
        this._mySprite.x += 4;
        if (!this.animando && !this.attaccando) {
            this._mySprite.anims.play("player-running");
            this.animando = true;
            this._mySprite.flipX = false;
        }

        if (!this.suonocorsaflag) {
            this.sound.play("corsa", { loop: true, volume: 0.6 });
            this.suonocorsaflag = true;
        }
    }

    if (this.capriola.isDown && this.tastoa.isDown && !this.attaccando) {
        this._mySprite.x -= 10;
        if (!this.animando || this._mySprite.anims.currentAnim?.key !== "capriola") {
            this._mySprite.anims.play("capriola", true);
            this.animando = true;
            this.sound.add("corsa").play({ loop: false, volume: 0.3 });
        }
    }

    if (this.capriola.isDown && this.tastod.isDown && !this.attaccando) {
        this._mySprite.x += 10;
        if (!this.animando || this._mySprite.anims.currentAnim?.key !== "capriola") {
            this._mySprite.anims.play("capriola", true);
            this.animando = true;
            this.sound.add("corsa").play({ loop: false, volume: 0.1 });
        }
    }

    if (this.salto.isDown && this._mySprite.body.blocked.down && !this.attaccando) {
        this._mySprite.setVelocityY(-290);
        if (!this.animando || this._mySprite.anims.currentAnim?.key !== "salto") {
            this._mySprite.anims.play("salto", true);
            this.animando = true;
        }
    }

    if (this.tastok.isDown && this.attaccoCompletato && !this.animando) {
        this.attaccoCompletato = false;
        this._mySprite.anims.play("attacco", true);
        this.attaccando = true;
        this.animando = true;
        this.sound.add("spada").play({ loop: false, volume: 0.5 });

        // Hitbox attacco
        if (this._mySprite.flipX) {
            this.hitboxspada.setTo(this._mySprite.x - 20, this._mySprite.y - 5, 25, 10);
        } else {
            this.hitboxspada.setTo(this._mySprite.x + 20, this._mySprite.y - 5, 25, 10);
        }
    }
   if (this._mySprite.x <= 100){
        this.scene.start("Bossfight"); 
    }
  }

}
