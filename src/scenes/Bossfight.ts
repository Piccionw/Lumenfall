import { GameData } from "../GameData";

export default class GamePlay extends Phaser.Scene {
  private tastoa: Phaser.Input.Keyboard.Key;
  private capriola: Phaser.Input.Keyboard.Key;
  private salto: Phaser.Input.Keyboard.Key;
  private tastod: Phaser.Input.Keyboard.Key;
  private _mySprite: Phaser.Physics.Arcade.Sprite;
  private tastok: Phaser.Input.Keyboard.Key;
  private animando: boolean = false;
  private attaccando: boolean = false; // Flag per verificare se il personaggio sta attaccando
  private attaccoCompletato: boolean = true; // Flag per evitare attacchi ripetuti
  private musica: Phaser.Sound.BaseSound;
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
  private inganno: Phaser.Physics.Arcade.Sprite;
  private ingannoattacco:boolean=false;
  private animandoInganno:boolean=false;
  private vitainganno: number=0;
  private ingannoinvulnerabile:boolean=false;
  private barraVitaBackground: Phaser.GameObjects.Graphics;
  private barraVita: Phaser.GameObjects.Graphics;
  private vitamassima: number = 20;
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
        this.musica.stop();
        this.scene.start("GameOver"); 
      }
  }

  private aggiornaBarraVita(): void {
    const vitaRimasta = this.vitainganno / this.vitamassima;
    const nuovaLarghezza = 200 * vitaRimasta;
    this.barraVita.clear();
    this.barraVita.fillStyle(0xff0000, 1);
    this.barraVita.fillRect(0, 0, nuovaLarghezza, 20);
  }

  constructor() {
    super({
      key: "Bossfight",
    });
  }


  init() {

  }


  create() {
    this.sound.stopAll();
    console.log("Livello Boss");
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
    this._mySprite.setPosition(0,altezzascena-150);

    //Inganno
    this.inganno=this.physics.add.sprite(larghezzascena, altezzascena-150, "inganno");
    this.inganno.setCollideWorldBounds(true);
    this.inganno.setGravityY(400);
    this.inganno.setPosition(larghezzascena-250, altezzascena-100);
    this.inganno.setSize(38,45).setOffset(12,12);
    this.vitainganno=20;

    //Barra Vita
    this.barraVitaBackground = this.add.graphics();
    this.barraVitaBackground.fillStyle(0x000000, 1);
    this.barraVitaBackground.fillRect(0, 0, 200, 20);
    this.barraVitaBackground.setPosition(this.cameras.main.width / 2 - 100, 350);
    this.barraVita = this.add.graphics();
    this.barraVita.fillStyle(0xff0000, 1);
    this.barraVita.fillRect(0, 0, 200, 20);
    this.barraVita.setPosition(this.cameras.main.width / 2 - 100, 350);
    const testoInganno = this.add.text(
      this.cameras.main.width / 2 - 45,
      355,
      "Inganno",
      {
        font: "30px Arial",
        color: "ffffff",
        align: "center"
      }
    );
    testoInganno.setOrigin(0.5, 0.5);
    testoInganno.setColor("#ffffff");
    this.aggiornaBarraVita();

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
        let inganno:Phaser.Types.Animations.Animation ={
          key: "inganno",
          frames: this.anims.generateFrameNames("inganno",{ frames: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]} ),
          frameRate:10,
          yoyo: false,
          repeat: -1,
        };
        let ingannoattacco :Phaser.Types.Animations.Animation ={
          key: "ingannoattacco",
          frames: this.anims.generateFrameNames("ingannoattacco",{ frames: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]} ),
          frameRate:10,
          yoyo: false,
          repeat: -1,
        };
        let ingannowalk:Phaser.Types.Animations.Animation ={
          key: "ingannowalk",
          frames: this.anims.generateFrameNames("ingannowalk",{ frames: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]} ),
          frameRate:10,
          yoyo: false,
          repeat: -1,
        };
        let ingannomorte:Phaser.Types.Animations.Animation ={
          key: "ingannomorte",
          frames: this.anims.generateFrameNames("ingannomorte",{ frames: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]} ),
          frameRate:10,
          yoyo: false,
          repeat: 0,
        };
        
    this.anims.create(running);
    this.anims.create(idle);
    this.anims.create(attacco);
    this.anims.create(capriola);
    this.anims.create(salto);
    this.anims.create(inganno);
    this.anims.create(ingannoattacco);
    this.anims.create(ingannowalk);
    this.anims.create(ingannomorte);

    // Configura i tasti
    this.tastoa = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    this.tastod = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    this.tastok = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.K);
    this.capriola = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.L);
    this.salto = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    // Impostazioni della fotocamera e sfondo
    this.cameras.main.setBackgroundColor("FFFFFF");

    // Scala il personaggio
    this._mySprite.setScale(1.5);
    this.inganno.setScale(2);

    // Riproduci la musica di sottofondo
    this.musica = this.sound.add("bossfight", { loop: true, volume: 0.3 });
    this.musica.play();

    // Riproduzione effetti sonori 
    this.sound.add("spada").play({ loop: false, volume: 0.0 });
    this.sound.add("corsa").play({ loop: false, volume: 0.0 });
    //mappa e rettangolo che fa da pavimento
    this.mappa=this.add.image(0,0,"finale");
    this.mappa.setOrigin(0,0);
    this.mappa.setDisplaySize(larghezzascena,altezzascena);
    this.mappa.setScrollFactor(0);
    this.mappa.setDepth(-1);
    const piattaformaY = altezzascena-25;
    this.piattaforma= this.physics.add.staticGroup();
    this.piattaforma.create(larghezzascena, piattaformaY, null)
    .setOrigin(0,0)
     .setSize(larghezzascena*2, 20)
    .setVisible(false);

    //Collider tra sprite e "mappa"
    this.physics.add.collider(this._mySprite, this.piattaforma);
    this.physics.add.collider(this.inganno, this.piattaforma);

    //Collider Inganno
    this.physics.add.overlap(this._mySprite,this.inganno, () => {
      console.log("Inganno toccato");
      this._mySprite.setVelocity(0,0);
      this.inganno.anims.play("ingannoattacco",true);
      this.ingannoattacco=true;
      this.gestisciDanno();
    });
    

  }

update(time: number, delta: number): void {
      //Limite scena e variabili utili
      const Limite = this.cameras.main.width;
      const altezzascena= this.cameras.main.height;

      //Inganno
      if (this.inganno && this.inganno.body) {
        const campovisivo= 500;
        this.inganno.y=altezzascena-80;
        //Inseguimento
        const distanzaX = this._mySprite.x - this.inganno.x;
        const distanzaY = this._mySprite.y - this.inganno.y;
        const distanzaTotale = Phaser.Math.Distance.Between(this._mySprite.x, this._mySprite.y, this.inganno.x, this.inganno.y);
        if(campovisivo>distanzaTotale){
        const velocitàInganno = 50;
        if (distanzaTotale > 10) {
            const direzioneX = distanzaX / distanzaTotale;
            const direzioneY = distanzaY / distanzaTotale;
            this.inganno.setVelocity(direzioneX * velocitàInganno, direzioneY * velocitàInganno);
            if (!this.animandoInganno) {
                this.inganno.anims.play("ingannowalk", true);
                this.animandoInganno = true;
            }
          }
        } else {
            this.inganno.setVelocity(0, 0);
            if (!this.inganno.anims.isPlaying || this.inganno.anims.currentAnim.key !== "ingannowalk") {
                this.inganno.anims.play("inganno",true);
            }
            this.animandoInganno=false;
        }
        //Orientamento
        this.inganno.flipX = this.inganno.body.velocity.x < 0;
        // Gestione della collisione con il player
        if (Phaser.Geom.Intersects.RectangleToRectangle(this._mySprite.getBounds(), this.inganno.getBounds())) {
          this.ingannoattacco = true;
        // Ripeti l'animazione di attacco in loop
        if (!this.inganno.anims.isPlaying || this.inganno.anims.currentAnim.key !== "ingannoattacco") {
            this.inganno.anims.play("ingannoattacco", true);
        }
      } else {
        this.ingannoattacco = false;
        // Torna a idle o corsa
        if (campovisivo > distanzaTotale) {
            this.inganno.anims.play("ingannowalk", true);
            this.animandoInganno = true;
        } else {
            this.inganno.anims.stop();
            this.inganno.anims.play("inganno", true);
            this.animandoInganno = false;
          }
       }
    }
    else{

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
    //Controllo colpo
    if (
      this.attaccando &&
      this.inganno &&
      Phaser.Geom.Rectangle.Overlaps(this.hitboxspada, this.inganno.getBounds()) &&
      !this.ingannoinvulnerabile
  ) {
      this.vitainganno--; // Decrementa la vita
      this.ingannoinvulnerabile = true; // Rendi il boss temporaneamente invulnerabile
      this.aggiornaBarraVita(); // Aggiorna la barra vita
      console.log(`Colpo registrato`);
      
      this.time.delayedCall(200, () => {
          this.ingannoinvulnerabile = false; // Rimuovi l'invulnerabilità
      });
  
      if (this.vitainganno <= 0) {
          console.log("Inganno sconfitto!");
          this.inganno.anims.play("ingannomorte",true);
            this.inganno.destroy(); // Distruggi l'oggetto inganno
            this.inganno = null; // Rimuovi il riferimento
            console.log("Animazione di morte completata, boss eliminato.");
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

      // Definizione della hitbox
      const direzione = this._mySprite.flipX ? -1 : 1;
      const offsetX = direzione * 40; // Distanza dal personaggio
      this.hitboxspada.setTo(
          this._mySprite.x + offsetX,
          this._mySprite.y,
          30, // Larghezza della hitbox
          40  // Altezza della hitbox
      );
    }
    if(this._mySprite.x >= Limite-100){
      this.scene.start("Fine");  
    }
  }
}
