---
title: Far partire oggi un vecchio gioco per PC
excerpt: Il disco è del 1994 e il tuo portatile non ha idea di cosa farsene. Da dove cominciare, senza essere un tecnico.
topic: Guide
---

I tuoi vecchi giochi per PC sono più vicini di quanto pensi. Gran parte di quello che girava sotto DOS può girare su un computer moderno, e non serve saperne molto. Serve l'aiutante giusto per ogni gioco.

## Prova prima la via facile

Controlla se qualcuno ha già fatto il lavoro. Negozi come GOG vendono molti classici già pronti per le versioni attuali di Windows. Al prezzo di un caffè puoi saltare tutto quello che segue.

## Avventure punta e clicca: ScummVM

Se il gioco è un'avventura di LucasArts, Sierra e simili, parti da [ScummVM](https://www.scummvm.org). È gratuito e gira quasi ovunque, telefoni compresi. Gli indichi la cartella con i file originali, lui riconosce il gioco e tu giochi.

## Tutto il resto del DOS: DOSBox

[DOSBox](https://www.dosbox.com) è un programma gratuito che si comporta come un vecchio PC. Metti il gioco in una cartella, per esempio `C:\oldgames`, apri DOSBox e scrivi:

```
mount c c:\oldgames
c:
dir
```

L'ultimo comando mostra che cosa c'è dentro. Cerca un file che finisce in `.exe` o `.com`, scrivine il nome e premi Invio.

## Due problemi che probabilmente incontrerai

- **Va troppo veloce o troppo lento.** Premi Ctrl e F12 per accelerare, Ctrl e F11 per rallentare.
- **Non si sente niente.** Avvia il programma di configurazione del gioco, spesso chiamato `setup` o `install`, e scegli Sound Blaster.

Sei bloccato? [Scrivici](../../contact/). È probabile che uno di noi ci sia già passato.
