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
    private attaccando: boolean = false; // Flag per verificare se il personaggio sta attaccando
    private attaccoCompletato: boolean = true; // Flag per evitare attacchi ripetuti
    private ambiente: Phaser.Sound.BaseSound;
    private menù: Phaser.Sound.BaseSound;
    private suonocorsa:Phaser.Sound.BaseSound;
    private suonocorsaflag: boolean = false;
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
    //Numero nemici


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
    console.log("Livello4");
    this.sound.stopAll();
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
            frames: this.anims.generateFrameNumbers("idle", { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }),
            frameRate: 10,
            yoyo: false,
            repeat: -1,
          };
          let morte: Phaser.Types.Animations.Animation={
            key: "morte",
            frames: this.anims.generateFrameNumbers("morte", {frames: [0,1,2,3,4,5,6,7,8,9]}),
            frameRate:10,
            yoyo: false,
            repeat:0,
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
    this.skip=this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.U);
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

    // Riproduci la musica di sottofondo
    this.ambiente = this.sound.add("ambiente", { loop: true, volume: 0.3 });
    this.ambiente.play();

    // Riproduzione effetti sonori 
    this.sound.add("spada").play({ loop: false, volume: 0.0 });
    this.sound.add("corsa").play({ loop: false, volume: 0.0 });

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
      if(this.skip.isDown){
        
      }
  

  }


}