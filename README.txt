# Smash Multijugador — prototipo

## Qué incluye
- Salas con código para compartir.
- Hasta 16 jugadores por sala.
- Modo todos contra todos, por equipos y Supervivientes (cooperativo infinito contra zombis; diseño/selección añadidos, IA y oleadas aún pendientes).
- Selección de personaje.
- Controles táctiles y teclado.
- Sincronización básica de movimiento mediante Socket.IO.

## Ejecutarlo en un ordenador
1. Instala Node.js (versión LTS).
2. Descomprime la carpeta.
3. Abre una terminal dentro de esta carpeta.
4. Ejecuta: `npm install`
5. Ejecuta: `npm start`
6. Abre `http://localhost:3000` en el navegador.

Para probar desde móviles conectados a la misma Wi-Fi, abre `http://IP-LOCAL-DEL-ORDENADOR:3000`.

## Para jugar con suscriptores por Internet
Hay que publicar este proyecto en un servicio de alojamiento que permita ejecutar Node.js y WebSockets. Después se comparte la URL pública. El servidor de este prototipo no está publicado todavía; crear una sala en localhost no la hace accesible desde Internet.

## Estado del proyecto
Esto es una primera base técnica: salas y sincronización básica. Todavía faltan la física de combate completa, daño/vidas, equipos funcionales, IA y oleadas de zombis del modo Supervivientes, seguridad anti-trampas, reconexión y pruebas de carga con 16 jugadores. No es aún un juego online terminado.

## Nota sobre personajes
Los personajes de Nintendo y Among Us son propiedad de sus respectivos titulares. Para publicar y monetizar el juego, usa personajes originales o consigue las licencias necesarias.
