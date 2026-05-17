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
  private attaccando: boolean = false; // Flag per verificare se il personaggio sta attaccando
  private attaccoCompletato: boolean = true; // Flag per evitare attacchi ripetuti
  private ambiente: Phaser.Sound.BaseSound;
  private menù: Phaser.Sound.BaseSound;
  private suonocorsa:Phaser.Sound.BaseSound;
  private suonocorsaflag: boolean = false;
  private slime: Phaser.Physics.Arcade.Sprite;
  private cuore1: Phaser.GameObjects.Image;
  private cuore2: Phaser.GameObjects.Image;
  private cuore3: Phaser.GameObjects.Image;
  //mappa
  private map: Phaser.Tilemaps.Tilemap;
	private tileset: Phaser.Tilemaps.Tileset; 
  private layer: Phaser.Tilemaps.TilemapLayer;
  private layer2: Phaser.Tilemaps.TilemapLayer;
  private tileset1: Phaser.Tilemaps.Tileset;
  private tileset2: Phaser.Tilemaps.Tileset;
  private tileset3: Phaser.Tilemaps.Tileset;

  constructor() {
    super({
      key: "GamePlay",
    });
  }
  init() {

  }
  
  create() {
    console.log("GamePlay");
    // Creazione del personaggio
    this._mySprite = this.physics.add.sprite(this.cameras.main.width / 2, this.cameras.main.height / 2, "player");
    this._mySprite.setCollideWorldBounds(true); // Limiti del mondo
    this._mySprite.setGravityY(400); // Gravità verticale (opzionale, sovrascrive quella globale)
    this._mySprite.on("animationcomplete", (animation: Phaser.Animations.Animation) => {
      if (animation.key === "capriola") {
        // Torna all'animazione idle
        this._mySprite.anims.play("idle");
        this.animando = false; // Resetta il flag di animazione
      }
    this._mySprite.setSize(50,50).setOffset(10,10); //hitbox
    });
    
    this.slime = this.physics.add.sprite(this.cameras.main.width / 2, this.cameras.main.height / 2, "slime");
    this.slime.setCollideWorldBounds(true); // Limiti del mondo
    this.slime.setGravityY(700); // Gravità verticale (opzionale, sovrascrive quella globale)
    this.slime.setSize(10,10).setOffset(10,10); //hitbox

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
    let slime: Phaser.Types.Animations.Animation = {
      key: "slime",
      frames: this.anims.generateFrameNumbers("slime", { frames: [0, 1, 2, 3] }),
      frameRate: 3,
      yoyo: true,
      repeat: -1,
    };

    this.anims.create(running);
    this.anims.create(idle);
    this.anims.create(attacco);
    this.anims.create(capriola);
    this.anims.create(salto);
    this.anims.create(slime);

    // Configura i tasti
    this.tastoa = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    this.tastod = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    this.tastok = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.K);
    this.capriola = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.L);
    this.salto = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    // Impostazioni della fotocamera e sfondo
    this.cameras.main.setBackgroundColor("FFFFFF");
    this.cameras.main.startFollow(this._mySprite, false, 0.2, 0.2);

    // Scala il personaggio
    this._mySprite.setScale(1.5);
    this.slime.setScale(3.0);

    // Riproduci la musica di sottofondo
    this.ambiente = this.sound.add("ambiente", { loop: true, volume: 0.3 });
    this.ambiente.play();

    // Riproduzione effetti sonori 
    this.sound.add("spada").play({ loop: false, volume: 0.0 });
    this.sound.add("corsa").play({ loop: false, volume: 0.0 });
    
    //Collider 
    this.physics.add.collider(this._mySprite, this.slime, () => {
      //slime toccato
      console.log("slime toccato");
    });
    //mappa
    
  }

  update(time: number, delta: number): void {
        // Se nessun tasto è premuto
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
        }
      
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
    
        const distanzaX = this._mySprite.x - this.slime.x;
        const distanzaY = this._mySprite.y - this.slime.y;
        const distanzaTotale = Phaser.Math.Distance.Between(this._mySprite.x, this._mySprite.y, this.slime.x, this.slime.y);
        const velocitàSlime = 50;
        if (distanzaTotale > 10) { // Solo se non è già vicino al personaggio
          const direzioneX = distanzaX / distanzaTotale;
          const direzioneY = distanzaY / distanzaTotale;
          this.slime.setVelocity(direzioneX * velocitàSlime, direzioneY * velocitàSlime);
      
        if (!this.animandoslime) {
          this.slime.anims.play("slime", true);
          this.animandoslime = true;
        }
        } else {
          this.slime.setVelocity(0, 0);
    
        if (this.animandoslime) {
          this.slime.anims.stop();
          this.animandoslime = false;
        }
      }
      this.slime.flipX = this.slime.body.velocity.x < 0;
    
      }

  }
