//importiamo la libreria phaser
import "phaser";
//importiamo le nostre scene
import Boot from "./scenes/Boot";
import Hud from "./scenes/Hud";
import Preloader from "./scenes/Preloader";
import GamePlay from "./scenes/GamePlay";
import GameOver from "./scenes/GameOver";
import Intro from "./scenes/Intro";
import Tutorial from "./scenes/Tutorial";
import Livello2 from "./scenes/Livello2";
import Livello3 from "./scenes/Livello3";
import Livello4 from "./scenes/Livello4";
import Miniboss from "./scenes/Miniboss";
import Bossfight from "./scenes/Bossfight";
import Fine from "./scenes/Fine";
//importiamo GameData che contiene i valori globali del gioco
import { GameData } from "./GameData";

//il listener per l'evento load della pagina
//questo evento viene lanciato quando la pagina è stata caricata
//e tutti gli elementi della pagina sono disponibili
window.addEventListener("load", () => {


  //creiamo un oggetto di configurazione per il gioco
  //questo oggetto viene passato al costruttore di Phaser.Game
  // e contiene i parametri di configurazione del gioco
  // come il tipo di rendering, le dimensioni del canvas, le scene, ecc.
  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.WEBGL,
    backgroundColor: GameData.globals.bgColor,
    parent: "my-game",
    scale: {
      mode: Phaser.Scale.FIT,
      width: GameData.globals.gameWidth,
      height: GameData.globals.gameHeight,
    },

    scene: [
      Boot,
      Hud,
      Preloader,
      Intro,
      GamePlay,
      GameOver,
      Tutorial,
      Livello2,
      Livello3,
      Miniboss,
      Livello4,
      Bossfight,
      Fine
    ],
    physics: {
      default: "arcade",
      arcade: {
        debug: false, // Hitbox
        debugShowBody: true,
        debugShowVelocity: true,
        debugBodyColor: 0xff0000, 
        debugVelocityColor: 0x00ff00, 
      }
    },

    input: {
      activePointers: 2,
      keyboard: true,
    },
    render: {
      pixelArt: false,
      antialias: true,
    },
  };

  //inizializziamo il gioco passando la configurazione
  const game = new Phaser.Game(config);

});
