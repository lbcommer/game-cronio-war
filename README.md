# Guerra del Cronio

Juego de estrategia 2D en tiempo real, para un jugador, con gráficos vectoriales en alta resolución. Funciona solo con el navegador, en ordenador y en móvil.

**Jugar: https://lbcommer.github.io/game-cronio-war/**

Una colmena alienígena ha aterrizado y está devorando el planeta. Recoge cronio, levanta tu ejército y destruye todas las colmenas antes de que terminen su máquina del tiempo y te borren del pasado.

## Qué tiene

- Mapa aleatorio y un recurso, el cronio, por el que compiten los dos bandos.
- Meteoritos antiguos enterrados con sorpresas dentro, que los dos bandos corren a abrir.
- Contaminación que se extiende desde las colmenas e interferencia que distorsiona la imagen.
- Tres escuadrones de vehículos con IA propia, que reciben órdenes generales.
- Máquina del tiempo para los dos bandos, con rebobinado del mapa.
- Bomba de estasis, pulsos alienígenas y cuatro tipos de lluvia de meteoritos.
- Música y efectos generados con Web Audio, sin archivos de sonido.
- Tres dificultades, guardado automático en el navegador y puntuación.

## Controles

| Acción | Ordenador | Móvil |
| --- | --- | --- |
| Mover el mapa | Arrastrar o WASD | Arrastrar |
| Acercar | Rueda | Pellizcar |
| Mandar el escuadrón | Clic derecho | Mantener pulsado |
| Elegir escuadrón | 1, 2, 3 | Pestaña Ejército |
| Atacar, defender, iniciativa | Q, E, R | Pestaña Ejército |
| Bomba de estasis | F | Pestaña Ejército |
| Abrir un meteorito | Clic y «Enviar un vehículo» | Tocar y «Enviar un vehículo» |
| Pausa, sonido | Espacio, M | Botones superiores |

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
