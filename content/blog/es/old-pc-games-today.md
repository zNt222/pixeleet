---
title: Cómo hacer funcionar hoy un viejo juego de PC
excerpt: El disco es de 1994 y tu portátil no sabe qué hacer con él. Por dónde empezar, sin necesidad de ser técnico.
topic: Guías
---

Tus viejos juegos de PC están más cerca de lo que crees. Casi todo lo que funcionaba en DOS puede funcionar en un ordenador moderno, y no hace falta saber mucho. Hace falta el ayudante adecuado para cada juego.

## Prueba primero el camino fácil

Mira si alguien ya hizo el trabajo. Tiendas como GOG venden muchos clásicos preparados para las versiones actuales de Windows. Por el precio de un café puedes saltarte todo lo que sigue.

## Aventuras gráficas: ScummVM

Si tu juego es una aventura al estilo de LucasArts o Sierra, empieza por [ScummVM](https://www.scummvm.org). Es gratis y funciona en casi todo, móviles incluidos. Le indicas la carpeta con los archivos originales, reconoce el juego y a jugar.

## Todo lo demás de DOS: DOSBox

[DOSBox](https://www.dosbox.com) es un programa gratuito que se comporta como un PC antiguo. Pon el juego en una carpeta, por ejemplo `C:\oldgames`, abre DOSBox y escribe:

```
mount c c:\oldgames
c:
dir
```

La última orden muestra lo que hay dentro. Busca un archivo que termine en `.exe` o `.com`, escribe su nombre y pulsa Intro.

## Dos problemas que seguramente encontrarás

- **Va demasiado rápido o demasiado lento.** Pulsa Ctrl y F12 para acelerarlo, Ctrl y F11 para frenarlo.
- **No hay sonido.** Ejecuta el programa de configuración del juego, que suele llamarse `setup` o `install`, y elige Sound Blaster.

¿Te has atascado? [Escríbenos](../../contact/). Es muy probable que alguno de nosotros haya pasado por ahí.
