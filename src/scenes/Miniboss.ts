import { GameData } from "../GameData";

export default class Miniboss extends Phaser.Scene {
  private musica: Phaser.Sound.BaseSound;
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
  //Boss defeated
  private defeated: number=1;
  //Miniboss
  private jevil: Phaser.Physics.Arcade.Sprite;
  private animandojevil: boolean=false;
  private vitajevil: number=0;
  private jevilinvulnerabile: boolean= false;
  private jevilattacco: boolean= false;
  private fioreAttacco: Phaser.Physics.Arcade.Sprite;
  private tempoPerSparo: number = 2500; // Tempo in millisecondi per lanciare un fiore
  private ultimoSparo: number = 0; // Per monitorare quando Jevil può sparare un altro fiore
  private ingannoBarraBackground: Phaser.GameObjects.Graphics;
  private barravita: Phaser.GameObjects.Graphics;
  private vitamassima: number=5;
  private timeoutInvulnerabile: Phaser.Time.TimerEvent;
  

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

  //Teletrasporto Jevil
  private teletrasportaJevil(): void {
    if (this.jevilinvulnerabile) return;
    this.jevilinvulnerabile = true;

    if (this.timeoutInvulnerabile) {
      this.timeoutInvulnerabile.destroy();
    }

    this.jevil.anims.play("jevilteletrasporto", true);

    this.jevil.once('animationcomplete', (anim: Phaser.Animations.Animation) => {
      if (anim.key === "jevilteletrasporto") {
        const latoNuovo = this.jevil.x > this.cameras.main.width / 2
          ? 50
          : this.cameras.main.width - 50;

        this.vitajevil--;
        this.aggiornabarra();
        this.jevil.setX(latoNuovo);
        this.sound.play("chaos",{loop:false, volume:0.3});
        this.jevil.setTint(0xff0000);

        this.time.delayedCall(500, () => {
          this.jevil.clearTint();
          this.jevilinvulnerabile = false;
        });

        if (this.vitajevil <= 0) {
          this.jevil.setVisible(false);
          this.jevil.disableBody(true, true);
          this.defeated = 0;
          console.log("Jevil sconfitto!");
        }
      }
    });

    this.timeoutInvulnerabile = this.time.delayedCall(1000, () => {
      this.jevilinvulnerabile = false;
    });
  }

  private sparareFiore(): void {
    if(this.vitajevil==0){
      return;
    } else{
    // Solo se è passato abbastanza tempo dall'ultimo sparo
    const tempoAttuale = this.time.now;
    if (tempoAttuale - this.ultimoSparo < this.tempoPerSparo) return; // Evita che Jevil spari troppo velocemente
    this.ultimoSparo = tempoAttuale;

    // Crea il fiore
    this.fioreAttacco = this.physics.add.sprite(this.jevil.x, this.jevil.y, "fioriattacco"); 
    this.fioreAttacco.setSize(15, 15);  
    this.fioreAttacco.setCollideWorldBounds(true);
    this.fioreAttacco.setDepth(1); 
    
    const direzione = this._mySprite.x < this.jevil.x ? -1 : 1; // Se il giocatore è a sinistra, direzione è negativa (sinistra), altrimenti positiva (destra)
    
    // Imposta la velocità in base alla direzione
    this.fioreAttacco.setVelocityX(direzione * 200);
    this.sound.play("tpjevil",{loop:false, volume:0.3});
    
    // Aggiungi il collider per gestire il danno
    this.physics.add.collider(this.fioreAttacco, this._mySprite, () => {
      console.log("Fiore distrutto per collisione");
        this.gestisciDanno(); 
        this._mySprite.setVelocityX(0);
        this._mySprite.body.stop(); 
        this.fioreAttacco.destroy();
    });

    const currentFiore= this.fioreAttacco;
    this.time.delayedCall(3000, () => {
        if (currentFiore) {  // Verifica se il fiore esiste ancora prima di distruggerlo
          console.log("Fiore distrutto in 3 secondi");
            currentFiore.destroy();
        }
    });
  }
}
private aggiornabarra(){
  const vitarimasta=this.vitajevil/this.vitamassima;
  const nuovaLarghezza= 200*vitarimasta;

  this.barravita.clear();
  this.barravita.fillStyle(0xff0000,1);
  this.barravita.fillRect(0,0,nuovaLarghezza,20);
  }



  constructor() {
    super({
      key: "Miniboss",
    });
  }


  init() {

  }


  create() {
    console.log("Miniboss");
    //Riproduzione musica
    this.sound.stopAll();
    this.musica = this.sound.add("miniboss",{loop: true, volume: 0.3});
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
    this.hitboxspada=new Phaser.Geom.Rectangle(0,0,0,0);
    this.vitaGiocatore=5;
    this.invulnerabile=false;
    this._mySprite.setPosition(0,altezzascena-150);

    //Jevil
    this.jevil=this.physics.add.sprite(larghezzascena, altezzascena-150, "jevilidle");
    this.jevil.setCollideWorldBounds(true);
    this.jevil.setGravityY(400);
    this.jevil.setPosition(larghezzascena-250, altezzascena-90);
    this.jevil.setSize(35,45).setOffset(10,6);
    this.vitajevil=5;
        //Barra Vita
        this.ingannoBarraBackground = this.add.graphics();
        this.ingannoBarraBackground.fillStyle(0x000000, 1); 
        this.ingannoBarraBackground.fillRect(0, 0, 200, 20);
        this.ingannoBarraBackground.setPosition(this.cameras.main.width / 2 - 100, 350);
        this.barravita=this.add.graphics();
        this.barravita.fillStyle(0xff0000,1); //Colore
        this.barravita.fillRect(0,0,200,20);//Larghezza
        this.barravita.setPosition(this.cameras.main.width /2 -100, 350);
        const testo= this.add.text(
        this.cameras.main.width/2-45,
        355,
        "Jevil",
        {
        font: "30px Arial",
        color: "ffffff",
        align: "center"    
      }
    );
    testo.setOrigin(0.5,0.5);
    testo.setColor("#ffffff");
    this.aggiornabarra();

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
        let jevil:Phaser.Types.Animations.Animation ={
          key: "jevilidle",
          frames: this.anims.generateFrameNames("jevilidle",{ frames: [0,1,2,3,4,5,6,7]} ),
          frameRate:10,
          yoyo: true,
          repeat: -1,
        };
        let jevilteletrasporto:Phaser.Types.Animations.Animation ={
          key: "jevilteletrasporto",
          frames: this.anims.generateFrameNames("jevilteletrasporto",{ frames: [0,1,2,3]} ),
          frameRate:5,
          yoyo: false,
          repeat: 0,
        };

    this.anims.create(running);
    this.anims.create(idle);
    this.anims.create(attacco);
    this.anims.create(capriola);
    this.anims.create(salto);
    this.anims.create(jevil);
    this.anims.create(jevilteletrasporto);

    // Configura i tasti
    this.skip = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.U);
    this.tastoa = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    this.tastod = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    this.tastok = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.K);
    this.capriola = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.L);
    this.salto = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    // Impostazioni della fotocamera e sfondo
    this.cameras.main.setBackgroundColor("FFFFFF");
    //Scala personaggi
    this._mySprite.setScale(1.5);
    this.jevil.setScale(2.0);

    // Riproduzione effetti sonori 
    this.sound.add("spada").play({ loop: false, volume: 0.0 });
    this.sound.add("corsa").play({ loop: false, volume: 0.0 });
    this.sound.add("chaos").play({ loop: false, volume: 0.0 });
    this.sound.add("tpjevil").play({loop:false, volume:0.0});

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
  this.physics.add.collider(this.jevil, this.piattaforma);

  //Collider 
  this.physics.add.overlap(this.jevil, this._mySprite,() => {
    if (!this.attaccando) return; 
    this.teletrasportaJevil(); 
  },
  null,
  this
  );
  
  
  //boss sconfitto
  this.defeated=1;
  }

  update(time: number, delta: number): void {
    //Limite scena e variabili utili
    const Limite = this.cameras.main.width;
    const altezzascena= this.cameras.main.height;

    //Jevil
    if(this.jevil && this.jevil.body){
      this.jevil.y=altezzascena-90;
      this.sparareFiore();
      if(this.jevil.body.velocity.x==0 && this.jevil.body.velocity.y==0){
        if(this.jevil.anims.getName()!=="jevilidle" || !this.jevil.anims.isPlaying){
          this.jevil.anims.play("jevilidle", true);
        }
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

  //Teletrasporto Jevil se attaccato
  if(
    this.attaccando &&
    this.jevil &&
    Phaser.Geom.Rectangle.Overlaps(this.hitboxspada, this.jevil.getBounds())
  ){
    this.teletrasportaJevil();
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

        // Hitbox attacco
        if (this._mySprite.flipX) { 
          this.hitboxspada.setTo(this._mySprite.x - 40, this._mySprite.y - 5, 25, 10); 
      } else {  
          this.hitboxspada.setTo(this._mySprite.x + 30, this._mySprite.y - 5, 25, 10);
      }
  }
  
  if(this._mySprite.x >= Limite-50 && this.defeated==0){
    this.scene.start("Livello4");  
  }
  if(this.skip.isDown){
    this.scene.start("Livello4");
  }
  }


}