import { GameData } from "../GameData";

export default class GamePlay extends Phaser.Scene {
  private skip: Phaser.Input.Keyboard.Key;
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
  private musica: Phaser.Sound.BaseSound;
  private menù: Phaser.Sound.BaseSound;
  private suonocorsa:Phaser.Sound.BaseSound;
  private suonocorsaflag: boolean = false;
  private ombraspada: Phaser.Physics.Arcade.Sprite;
  private ombraspadattacco: boolean= false;
  private animandoslime2: boolean = false;
  private ombraspada2: Phaser.Physics.Arcade.Sprite;
  private ombraspadattacco2: boolean= false;
  private umanoide: Phaser.Physics.Arcade.Sprite;
  private umanoideattacco: boolean= false;
  private scheletro: Phaser.Physics.Arcade.Sprite;
  private scheletroattacco: boolean=false;
  private animandoscheletro: boolean=false;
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
  //Conta nemici
  private sconfitti: number=4;
  private vitaombraspada: number=4;
  private vitaombraspada2: number=4;
  private vitascheletro: number=3;
  private vitaumanoide: number=4;
  private ombraspadainvulnerabile: boolean=false;
  private ombraspadainvulnerabile2: boolean=false;
  private umanoideinvulnerabile: boolean=false;
  private scheletroinvulnerabile:boolean=false;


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
      this.musica.stop();
      this.scene.start("GameOver"); 
    }
}

  constructor() {
    super({
      key: "Livello3",
    });
  }


  init() {

  }


  create() {
    this.sound.stopAll();
    console.log("Secondo Livello");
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
    this._mySprite.setPosition(0,altezzascena-100);

    //Ombraspada
    this.ombraspada = this.physics.add.sprite(altezzascena, larghezzascena, "ombraspada");
    this.ombraspada.setPosition(larghezzascena-370, altezzascena-80)
    this.ombraspada.setCollideWorldBounds(true); // Limiti del mondo
    this.ombraspada.setGravityY(700); // Gravità verticale (opzionale, sovrascrive quella globale)
    this.ombraspada.setSize(43,68).setOffset(120, 45);
    this.vitaombraspada=4;

    //Ombraspada2
    this.ombraspada2 = this.physics.add.sprite(altezzascena, larghezzascena, "ombraspada");
    this.ombraspada2.setPosition(larghezzascena-400, altezzascena-80)
    this.ombraspada2.setCollideWorldBounds(true); // Limiti del mondo
    this.ombraspada2.setGravityY(700); // Gravità verticale (opzionale, sovrascrive quella globale)
    this.ombraspada2.setSize(43,68).setOffset(120, 45);
    this.vitaombraspada2=4;

    //Umanoide
    this.umanoide = this.physics.add.sprite(altezzascena+90, larghezzascena+100, "umanoide");
    this.umanoide.setPosition(larghezzascena, altezzascena-60)
    this.umanoide.setCollideWorldBounds(true); // Limiti del mondo
    this.umanoide.setGravityY(700); // Gravità verticale (opzionale, sovrascrive quella globale)
    this.umanoide.setSize(38,38).setOffset(10,0); //hitbox
    this.vitaumanoide=4;

    //Scheletro
    this.scheletro = this.physics.add.sprite(altezzascena, larghezzascena, "scheletro");
    this.scheletro.setPosition(larghezzascena-450, altezzascena-80)
    this.scheletro.setCollideWorldBounds(true); // Limiti del mondo
    this.scheletro.setGravityY(700); // Gravità verticale (opzionale, sovrascrive quella globale)
    this.scheletro.setSize(12,38).setOffset(12, 0);
    this.vitascheletro=3;

    //cuori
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
      frames: this.anims.generateFrameNumbers("idle", { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }),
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
    let scheletro: Phaser.Types.Animations.Animation = {
      key: "scheletro",
      frames: this.anims.generateFrameNumbers("scheletro", { frames: [0, 1, 2, 3, 4, 5,6,7,8] }),
      frameRate: 10,
      yoyo: false,
      repeat: -1,
    };
    let scheletrocorsa: Phaser.Types.Animations.Animation = {
      key: "scheletrocorsa",
      frames: this.anims.generateFrameNumbers("scheletrocorsa", { frames: [0, 1, 2, 3, 4, 5,6,7,8] }),
      frameRate: 10,
      yoyo: false,
      repeat: -1,
    };
    let scheletroattacco: Phaser.Types.Animations.Animation = {
      key: "scheletroattacco",
      frames: this.anims.generateFrameNumbers("scheletroattacco", { frames: [0, 1, 2, 3, 4, 5,6,7,8,9,10,11,12] }),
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
    this.anims.create(scheletro);
    this.anims.create(scheletroattacco);
    this.anims.create(scheletrocorsa);
    

    // Configura i tasti
    this.skip = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.U);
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
    this.scheletro.setScale(1.5);

    // Riproduci la musica di sottofondo
    this.musica = this.sound.add("livello3", { loop: true, volume: 0.3 });
    this.musica.play();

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
    this.physics.add.overlap(this._mySprite,this.ombraspada2, () => {
      console.log("Ombraspada2 toccato");
      this._mySprite.setVelocity(0,0);
      this.ombraspada2.anims.play("ombraspadattacco",true);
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
    this.physics.add.overlap(this._mySprite,this.scheletro, () => {
      this._mySprite.setVelocity(0,0);
      this.scheletro.anims.play("scheletroattacco",true);
      this.scheletroattacco=true;
      this.gestisciDanno();
    });
    //mappa e rettangolo che fa da pavimento
    this.mappa=this.add.image(0,0,"livello2");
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
    this.physics.add.collider(this.ombraspada2, this.piattaforma);
    this.physics.add.collider(this.umanoide, this.piattaforma);
    this.physics.add.collider(this.scheletro, this.piattaforma);

    //Aggiornamento sconfitti
    this.sconfitti=4;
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
      const velocitàOmbraspada = 65;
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
          if (!this.ombraspada.anims.isPlaying || this.ombraspada.anims.currentAnim.key !== "ombraspadawalk") {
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

  //Controllo se ombraspada2 esiste
  if (this.ombraspada2 && this.ombraspada2.body) {
    const campovisivo= 475;
    //Inseguimento
    const distanzaX = this._mySprite.x - this.ombraspada2.x;
    const distanzaY = this._mySprite.y - this.ombraspada2.y;
    const distanzaTotale = Phaser.Math.Distance.Between(this._mySprite.x, this._mySprite.y, this.ombraspada2.x, this.ombraspada2.y);
    this.ombraspada2.y= altezzascena-80;
    if(campovisivo>distanzaTotale){
    const velocitàOmbraspada2 = 75;
    if (distanzaTotale > 10) {
        const direzioneX = distanzaX / distanzaTotale;
        const direzioneY = distanzaY / distanzaTotale;
        this.ombraspada2.setVelocity(direzioneX * velocitàOmbraspada2, direzioneY * velocitàOmbraspada2);
        if (!this.animandoslime2) {
            this.ombraspada2.anims.play("ombraspadawalk", true);
            this.animandoslime2 = true;
        }
      }
    } else {
        this.ombraspada2.setVelocity(0, 0);
        if (!this.ombraspada2.anims.isPlaying || this.ombraspada2.anims.currentAnim.key !== "ombraspadawalk") {
            this.ombraspada2.anims.play("ombraspada",true);
        }
        this.animandoslime2=false;
    }
    //Orientamento
    this.ombraspada2.flipX = this.ombraspada2.body.velocity.x < 0;
    // Gestione della collisione con il player
    if (Phaser.Geom.Intersects.RectangleToRectangle(this._mySprite.getBounds(), this.ombraspada2.getBounds())) {
      this.ombraspadattacco2 = true;
    // Ripeti l'animazione di attacco in loop
    if (!this.ombraspada2.anims.isPlaying || this.ombraspada2.anims.currentAnim.key !== "ombraspadattacco") {
        this.ombraspada2.anims.play("ombraspadattacco", true);
    }
  } else {
    this.ombraspadattacco2 = false;
    // Torna a idle o corsa
    if (campovisivo > distanzaTotale) {
        this.ombraspada2.anims.play("ombraspadawalk", true);
        this.animandoslime2 = true;
    } else {
        this.ombraspada2.anims.stop();
        this.ombraspada2.anims.play("ombraspada", true);
        this.animandoslime2 = false;
      }
   }
}
  // Controllo umanoide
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

    //controllo se scheletro esiste
    if (this.scheletro && this.scheletro.body) {
      const campovisivo = 650;
      const distanzaX = this._mySprite.x - this.scheletro.x;
      const distanzaY = this._mySprite.y - this.scheletro.y;
      const distanzaTotale = Phaser.Math.Distance.Between(this._mySprite.x, this._mySprite.y, this.scheletro.x, this.scheletro.y);
      this.scheletro.y = altezzascena - 60;
      if (campovisivo > distanzaTotale) {
          const velocitàScheletro = 65;
          if (distanzaTotale > 10) {
              const direzioneX = distanzaX / distanzaTotale;
              const direzioneY = distanzaY / distanzaTotale;
              this.scheletro.setVelocity(direzioneX * velocitàScheletro, direzioneY * velocitàScheletro);
              if (!this.animandoscheletro && !this.scheletroattacco) {
                  this.scheletro.anims.play("scheletrocorsa", true);
                  this.animandoscheletro = true;
              }
          }
        } else {
          this.scheletro.setVelocity(0, 0);
          if (!this.scheletro.anims.isPlaying || this.scheletro.anims.currentAnim.key !== "scheletro") {
              this.scheletro.anims.stop();
              this.scheletro.anims.play("scheletro", true);
          }
          this.animandoscheletro = false;
      }
      // Orientamento
      this.scheletro.flipX = this.scheletro.body.velocity.x < 0;
      // Gestione della collisione con il player
      if (Phaser.Geom.Intersects.RectangleToRectangle(this._mySprite.getBounds(), this.scheletro.getBounds())) {
          this.scheletroattacco = true;  
          // Ripeti l'animazione di attacco in loop
          if (!this.scheletro.anims.isPlaying || this.scheletro.anims.currentAnim.key !== "scheletroattacco") {
              this.scheletro.anims.play("scheletroattacco", true);
          }
      } else {
          this.scheletroattacco = false;
          // Torna a idle o corsa
          if (campovisivo > distanzaTotale) {
              this.scheletro.anims.play("scheletrocorsa", true);
              this.animandoscheletro = true;
          } else {
              this.scheletro.anims.stop();
              this.scheletro.anims.play("scheletro", true);
              this.animandoscheletro = false;
            }
        }
    }

    //controllo colpo
    if (
      this.attaccando && this.ombraspada && Phaser.Geom.Rectangle.Overlaps(this.hitboxspada, this.ombraspada.getBounds()) && !this.ombraspadainvulnerabile) {
        console.log("Slime colpito");
        this.vitaombraspada--;
        this.ombraspadainvulnerabile = true;
        console.log(`Colpo registrato`);
        this.time.delayedCall(700, () => {
            this.ombraspadainvulnerabile = false;
        });
        if (this.vitaombraspada <= 0) {
          this.sconfitti--;
            this.ombraspada.destroy(); 
            this.ombraspada = null;
        }
    }
    if (
      this.attaccando && this.ombraspada2 && Phaser.Geom.Rectangle.Overlaps(this.hitboxspada, this.ombraspada2.getBounds()) && !this.ombraspadainvulnerabile2) {
        console.log("Slime2 colpito");
        this.vitaombraspada2--;
        this.ombraspadainvulnerabile2 = true;
        console.log(`Colpo registrato`);
        this.time.delayedCall(700, () => {
            this.ombraspadainvulnerabile2 = false;
        });
        if (this.vitaombraspada2 <= 0) {
          this.sconfitti--;
            this.ombraspada2.destroy(); 
            this.ombraspada2 = null;
        }
    }
    if (
      this.attaccando && this.umanoide && Phaser.Geom.Rectangle.Overlaps(this.hitboxspada, this.umanoide.getBounds()) && !this.umanoideinvulnerabile) {
        console.log("Umanoide colpito");
        this.vitaumanoide--;
        this.umanoideinvulnerabile = true;
        console.log(`Colpo registrato`);
        this.time.delayedCall(700, () => {
            this.umanoideinvulnerabile = false;
        });
        if (this.vitaumanoide <= 0) {
          this.sconfitti--;
            this.umanoide.destroy(); 
            this.umanoide = null;
        }
    }
    if (
      this.attaccando && this.scheletro && Phaser.Geom.Rectangle.Overlaps(this.hitboxspada, this.scheletro.getBounds()) && !this.scheletroinvulnerabile) {
        console.log("Scheletro colpito");
        this.vitascheletro--;
        this.scheletroinvulnerabile = true;
        console.log(`Colpo registrato`);
        this.time.delayedCall(700, () => {
            this.scheletroinvulnerabile = false;
        });
        if (this.vitascheletro <= 0) {
          this.sconfitti--;
            this.scheletro.destroy(); 
            this.scheletro = null;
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
            if (!this.animando) {
                this._mySprite.anims.play("idle");
            }
        }
        this.animando = false;
        if (this.suonocorsaflag) {
            this.sound.stopByKey("corsa");
            this.suonocorsaflag = false;
        }
    }

    if (this.tastoa.isDown) {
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

    if (this.tastod.isDown) {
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

    if (this.capriola.isDown && this.tastoa.isDown) {
        this._mySprite.x -= 10;
        this._mySprite.anims.play("capriola", true);
        this.animando = true;
        this.sound.add("corsa").play({ loop: false, volume: 0.3 });
    }

    if (this.capriola.isDown && this.tastod.isDown) {
        this._mySprite.x += 10;
        this._mySprite.anims.play("capriola", true);
        this.animando = true;
        this.sound.add("corsa").play({ loop: false, volume: 0.1 });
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

        // Hitbox attacco
        if (this._mySprite.flipX) { 
            this.hitboxspada.setTo(this._mySprite.x - 10, this._mySprite.y - 5, 25, 10); 
        } else {  
            this.hitboxspada.setTo(this._mySprite.x + 10, this._mySprite.y - 5, 25, 10);
        }
    }
    if(this._mySprite.x >= Limite-50 && this.sconfitti==0){
        this.scene.start("Bossfight"); 
    }
    if(this.skip.isDown){
      this.scene.start("Bossfight");
    }
  }
}