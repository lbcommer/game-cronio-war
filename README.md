# Guerra del Cronio

Juego de estrategia 2D en tiempo real, para un jugador, con gráficos vectoriales en alta resolución. Funciona solo con el navegador, en ordenador y en móvil.

**Jugar: https://lbcommer.github.io/game-cronio-war/**

Una colmena alienígena ha aterrizado y está devorando el planeta. Recoge cronio, levanta tu ejército y destruye todas las colmenas antes de que despierten su mente colmena y tomen el control de tus máquinas.

## Qué tiene

- Mapa aleatorio y un recurso, el cronio, por el que compiten los dos bandos.
- Meteoritos antiguos enterrados con sorpresas dentro, que los dos bandos corren a abrir.
- Contaminación que se extiende desde las colmenas e interferencia que distorsiona la imagen.
- Oleadas con objetivo: asaltos, sabotajes contra tus antenas y cazas contra tus datacenters. El aviso dice cuál viene y el mapa marca a qué van.
- Un ejército de vehículos con IA propia: tocas el mapa y ellos deciden cómo llegar y a quién disparar. Su táctica mejora con el nivel de IA: marcha en grupo, formación, flancos a la vez, reserva, avanzadilla y retirada a tiempo. Los alienígenas también aprenden.
- Una red que crece con tus edificios: las antenas la llevan lejos para fundar nuevas bases, y más cuanto mejor es tu IA.
- Una IA con cuatro niveles, hasta la AGI, que mejora a la vez ataque, blindaje, extracción, fábricas, táctica, alcance de las antenas y recarga de la EMP. Vive en tus datacenters: para los niveles altos hacen falta dos y tres, y si caen, baja.
- Bomba EMP, pulsos alienígenas y cuatro tipos de lluvia de meteoritos.
- Música y efectos generados con Web Audio, sin archivos de sonido.
- Flechas en el borde que avisan de ataques, oleadas y meteoritos fuera de la vista.
- Tres dificultades, guardado automático en el navegador y puntuación.

## A pantalla completa en el móvil

Abre la página, entra en el menú de compartir del navegador y elige «Añadir a pantalla de inicio». Se abre como una app, sin las barras del navegador.

## Controles

| Acción | Ordenador | Móvil |
| --- | --- | --- |
| Mover el mapa | Arrastrar o WASD | Arrastrar |
| Acercar | Rueda | Pellizcar |
| Volver a la vista normal | Doble clic en el suelo | Doble toque en el suelo |
| Mandar el ejército | Clic en el mapa | Tocar el mapa |
| Auto (el ejército decide solo), replegar | Q, E | Botones |
| Bomba EMP | F | Botón |
| Mandar un vehículo a un meteorito | Clic en el meteorito, y otra vez para cancelar | Tocar el meteorito, y otra vez para cancelar |
| Subir de nivel un edificio | Clic en el edificio | Tocar el edificio |
| Construir, fabricar | 1 a 5, 6 a 9 | Pestañas |
| Entrenar la IA | T | Pestaña IA |
| Cancelar un pedido | Clic derecho en el vehículo | |
| Pausa, sonido | Espacio, M | Botones superiores |
| Volver al menú | Pausa → Menú principal | Pausa → Menú principal |

## Desarrollo

No hay dependencias. El código está en `src/` y se une en un único `index.html`:

```sh
python3 build.py
node tests/partidas.js   # partidas automáticas sin gráficos
```

- `src/sim.js`: simulación, combate e IA de los dos bandos
- `src/gfx.js`: sprites vectoriales, terreno, efectos e interferencia
- `src/audio.js`: música y sonidos
- `src/ui.js`: controles, menús y bucle principal
- `src/page.html`: estructura y estilos
- `CHANGELOG.md`: registro de versiones; la primera es la que aparece en la portada
