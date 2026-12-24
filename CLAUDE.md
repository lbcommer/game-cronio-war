# Guerra del Cronio

Juego de estrategia 2D para navegador (ordenador y móvil), sin dependencias ni archivos de sonido. Las reglas del juego y los controles están en `README.md`.

## Comandos

```sh
python3 build.py         # une src/ en index.html
node tests/partidas.js   # 12 partidas automáticas sin gráficos, cerca de 1 minuto
```

- `index.html` es generado, pero se versiona porque es lo que se publica. No lo edites a mano: cambia `src/`, ejecuta `build.py` e inclúyelo en el mismo commit.
- Las etiquetas `<meta>`, los iconos y el manifiesto se añaden en `build.py`, no en `src/page.html`.
- `tests/partidas.js` no comprueba nada por sí mismo: imprime el resultado y la duración de cada partida, y hay que leerlos. El piloto automático usa `Math.random`, así que varían entre ejecuciones aunque la semilla sea la misma. Sirve para detectar errores del motor, partidas `sin terminar` y desequilibrios. De referencia: en fácil y normal suele ganar; en difícil pierde a menudo por `control`.
- La interfaz, los gráficos y el audio no tienen pruebas: compruébalos en el navegador, en escritorio y en móvil vertical y horizontal.

## Arquitectura

`build.py` concatena los scripts en este orden dentro de un único bloque `<script>{ … }`. No hay módulos: todos comparten ámbito, así que un nombre repetido en dos archivos rompe el juego entero.

1. `src/sim.js`: simulación e IA de los dos bandos. Debe funcionar en Node: nada de DOM, canvas ni audio.
2. `src/gfx.js`: sprites, terreno, efectos, cámara (`cam`) y minimapa.
3. `src/audio.js`: música y efectos sintetizados con Web Audio.
4. `src/ui.js`: controles, HUD, guía, guardado y bucle principal (`frame`).

`src/page.html` contiene el HTML y el CSS; `/*JS*/` marca dónde entra el código.

### Simulación

- Todo el estado de la partida está en `S`, y el mapa en `MAP`. `step()` avanza un paso fijo de `DT` (1/30 s).
- Bando `0` es el humano y `1` el alienígena. En las entidades de `S.e`, `k` es `'u'` (vehículo) o `'b'` (edificio) y `ty` es la clave en `UT` o `BT`.
- El equilibrio está en las tablas `UT` (unidades), `BT` (edificios), `IA` (niveles), `DIFF` (dificultad) y `REL` (meteoritos).
- Las posiciones van en casillas (mapa de `W`×`H`); los gráficos multiplican por `T`.
- `infl` es el territorio por casilla: negativo es contaminación alienígena y positivo es humano. `itf` es la interferencia.
- Dentro de la simulación usa `R()`, el azar con semilla que se guarda en `S.rng`, no `Math.random`.
- Se construye dentro de la red (`redR`): cerca de edificios propios terminados, más lejos desde una base y aún más con antenas (`antR`, según el nivel de IA). Los vehículos no cuentan.
- `S.ia` es el nivel entrenado e `iaLv()` el que está en marcha, limitado por los datacenters en pie (`iaMax`). `iaNd()` dice cuántos hacen falta para el siguiente paso.
- La táctica depende del nivel de IA de cada bando (`tac(s)`): `march` y `pace` mantienen junto al grupo y `form` reparte los puestos de defensa. Desde el nivel 3, `assault` lleva las fases del ataque (`ph`) y `guard`, la reserva y la salida al paso. Escriben en la orden del escuadrón (`S.sq`, `S.asq`) lo que `plan` dibuja en `ui.js`.
- Las oleadas van en `S.asq[1]`: `k` es su tipo (`''` asalto, `'sab'` contra una antena, `'caza'` contra un datacenter) e `id`, el edificio que elige `prey`.
- La simulación avisa al resto con `ev(nombre, x, y, dato)`. `ui.js` recibe los eventos en `onEv` y los reparte a `VFX` (efectos), `sfx` (sonido) y los avisos en pantalla.

### Guardado

`S` se serializa entero a JSON en `localStorage` (`gc-save2`), así que solo puede contener datos planos. Un campo nuevo no existirá en las partidas ya guardadas: dale un valor por defecto al leerlo, como hace `unpack` con `S.rel`. Si el cambio es incompatible, sube `S.v` y la comprobación de `resume`.

### Interfaz

- `PH` detecta móvil y `LS` móvil horizontal. Sus medidas (799 px de ancho, 560 px de alto) se repiten en los `@media` de `page.html`: cámbialas en los dos sitios.
- Respeta `prefers-reduced-motion`: `CALM` en el código y su `@media` en el CSS.
- La portada es una partida real que juega `pilot()` con `G.demo` activo. Lo que solo tenga sentido al jugar debe comprobarlo.

## Convenciones

- Todo en español: textos del juego, comentarios, documentación y mensajes de commit.
- Código compacto: nombres cortos, varias sentencias por línea y pocos comentarios. Mantén ese estilo y no reformatees lo que no cambies.
- Los commits describen el cambio que nota el jugador, en una frase.
- Cada cambio que note el jugador sube la versión: añade una entrada arriba en `CHANGELOG.md` (`## X.Y.Z (AAAA-MM-DD)`). `build.py` toma de ahí el número que se ve en la portada. Z para arreglos, Y para novedades, X si las partidas guardadas dejan de servir.
- Si cambian los controles o las funciones, actualiza `README.md`.
