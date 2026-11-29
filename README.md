# Mision_5_Alvaro_Herrero_Bayon

Misión M5 · Pixel Perfect — Web Development I.

## Cómo probarlo
Abre en el buscador http://localhost:5173/. Es la landing page de 
Log Pose, una wiki de One Piece. Tiene una cabecera fija, un hero 
con buscador y un cartel de "Se busca", una sección de personajes 
destacados con su rol y su recompensa.

## Uso de IA
Usé Claude como ayuda a la hora de hacer que la parte visual del 
proyecto quedara bien y tambian en alguna parte para estructurar 
correctamente la pajina.
Ejemplo 1: "Tengo esta flexbox y quiero que quede bien esteticamnete
como podria hacerlo?".
Ejemplo 2: "Quiero añadir una font como puedo añadirla y usarla?"

## Autopsia
1. Una cosa me recomedo la IA que quitara pero no hice fue en el 
header donde tengo enlaces que no llevan a ninguna parte pero 
los tengo ahi para que cambie el cursor y veas que es algo clickable
2. Cambie el modo oscuro automatico que usaba antes por uno controlado
con un boton, para poder cambiar el tema a voluntad. Para ello use una
clase dark y guardo la elección de tema en localStorage. Si el usuario 
no ha elegido nada, se sigue usando el tema del sistema.