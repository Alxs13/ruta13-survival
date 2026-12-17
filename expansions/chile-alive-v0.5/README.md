# RUTA 13 — Chile Survival Expansion / 0.4.0

Paquete independiente de lógica de juego. No sustituye ni modifica el repositorio original de Codex, que estaba vacío al consultar GitHub. JavaScript ESM sin dependencias externas. No incluye motor gráfico, mapas navegables, interfaz visual, ni ejecutable del juego. El proyecto original debe publicarse para conectar estas APIs al motor real.

## Contenido operativo
- Cuatro macrozonas ficticias inspiradas en Chile, quince categorías de locales saqueables, 24 clases de objetos y cinco arquetipos de vehículos con estadísticas ficticias de balance.
- Nueve eventos ponderados, incluida Noche de sangre desde el día 3 durante la noche. Eventos con duración, elegibilidad regional y multiplicador de amenaza; el renderer debe representar los efectos, y el director de enemigos debe consumir el multiplicador.
- Reloj de juego: 48 minutos reales equivalen a 24 horas simuladas. Hambre 120 min, hidratación 90 min antes del factor regional, resistencia sprint 60 s y recuperación 15 s, dificultad normal. Sin pérdida de salud por el mero paso del tiempo mientras se mantienen hambre y sed.
- Inventario limitado por peso, comida, curación, puertas y contenedores con inventario persistente. No hay reaparición infinita de botín.
- Decisiones de NPC basadas en tipo, salud, hambre, distancia, visión y sonido. No incluye navegación, combate físico ni animación: deben conectarse a la base real.
- Consumo de combustible, desgaste y odómetro según distancia. Las cifras de vehículos son para el juego, no fichas técnicas reales; nombres de modelos son referencias de diseño, no licencias ni assets.
- Guardado JSON local, semilla reproducible. Cargar únicamente partidas locales confiables.
- audio.mjs: sintetizador procedural original de trap instrumental a 140 BPM, volumen e intensidad configurables. Requiere Web Audio API y un gesto del usuario; no ha sido probado en navegador en esta entrega. No usa grabaciones comerciales. Las radios reales requieren URLs oficiales, disponibilidad y revisión de condiciones de uso.

## Integración
```js
import {createGame,advance,registerBuilding,registerContainer,toggleDoor,loot,snapshot,restore} from './engine.mjs';
const world = createGame({seed:13,region:'norte',difficulty:'normal'});
registerBuilding(world,'almacen-01','almacen');
registerContainer(world,'almacen-01','estante-01',4);
toggleDoor(world,'almacen-01');
console.log(loot(world,'almacen-01','estante-01'));
advance(world,1/60); // delta real, en segundos; usar únicamente mientras el juego no esté pausado
const saved = snapshot(world);
const restored = restore(saved);
```
El motor de la base original debe controlar distancia de interacción, colisiones, accesibilidad, movimiento, controles, posición de objetos y enemigos. No llamar a registro por cada frame; registrar cada instancia única al cargar el mapa. El HUD debe leer player.health/hunger/thirst/stamina/fatigue. Al pausar, congelar advance. Para el audio, instanciar RutaAudio con un AudioContext y llamar a start desde un botón; llamar a dispose al salir.

## Siguiente integración: criterios de aceptación
1. Visual low-poly texturizado estilo PSP: personajes proporcionados, rig animado, ropa, manos, sombras, texturas 128–512 px, LOD y presupuesto gráfico adaptable. Mantener apariencia propia, no copiar assets de otros juegos.
2. Norte Grande, centro, sur y Patagonia con rutas y ciudades ficticias inspiradas en Antofagasta, Iquique, Valparaíso, Santiago, Concepción, Valdivia, Puerto Montt y Punta Arenas. Edificios con interiores transitables, puertas con colisión, estantes, cajas y persistencia. Incorporar almacenes, ferias, micros, colectivos, caletas, faenas, salitreras y señalética chilena. No representar ubicaciones reales como reconstrucciones precisas.
3. Director de eventos: Noche de sangre, corte de luz, sismos y réplicas, caravanas, camanchaca, temporal, nevada, polvo y señal de suministros. Conectar VFX, ambiente, objetivos, amenazas y recompensas; avisos anticipados y cooldown. No confundir los eventos disponibles en la lógica con eventos visualmente implementados.
4. NPC con locomoción, navmesh o grilla, percepción con oclusión, rutinas, diálogo, comercio, cooperación y facciones. Armas de juego con animaciones, audio y balance ficticio; inventario y crafting.
5. Vehículos con carrocerías, asientos, puertas, maletero, luces, colisiones, conducción y radio. Usar recursos propios o licenciados; no inventar permisos de marcas.
6. HUD compacto, controles táctiles reubicables, mando y teclado, sensibilidad, botones con estados claros; configuraciones de audio, calidad y accesibilidad. Priorizar una partida estable sobre funciones de fachada.
7. Pruebas en el motor de origen: abrir puerta, entrar, saquear, guardar, reabrir, conducir, agotar combustible, pausar, activar eventos, oír audio, controlar con teclado y táctil, medir FPS y memoria.

## Verificación
`npm test` (Node 22). Pruebas unitarias del núcleo, no prueba de integración con el juego ni de rendimiento gráfico.


## Chile Alive 0.2
Importar `alive.mjs` antes de crear partidas para registrar el catálogo adicional. `initAlive(state)` inicializa los campos nuevos. `setProfile(state, "Sak", {privileged: true})` solo desde autoridad local/servidor autenticada; jamás aceptar ese booleano del cliente. El acabado dorado es cosmético. `equipBackpack`, `depositCash`, `buy`, `equipWeapon`, `reload`, `fire` exponen transacciones del juego. Precios y daño son ficticios; no hay comercio real. `directorTick` debe recibir enemigos activos totales y ejecutarse en pasos de hasta cinco segundos; su presupuesto es una sugerencia, no crea entidades ni IA de navegación. `selectFauna` devuelve especies y conductas sugeridas; no crea fauna animada. Catálogo de 35 referencias de vehículos, agrupadas por arquetipo; no son modelos exactos ni assets oficiales.

`live.mjs`: `fetchQuakes()` consulta USGS (https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php), filtra por caja geográfica aproximada de Chile y últimas 24 horas. El límite rectangular incluye zonas vecinas y mar; un mapa final debe usar un polígono de Chile. `normalizeTraffic` recibe registros de un proveedor autorizado y requiere atribución, no hay feed de accidentes activo. `mergeLive` elimina expirados y duplicados; `projectMarker` proyecta una coordenada sobre un mapa rectangular georreferenciado. Datos reales solo ambientales, sin recompensas ni víctimas. Mostrar fuente, hora de última actualización y estado offline; evitar detalles de personas. Pruebas HTTP con datos simulados, conexión real no probada. No es un servicio de alertas de emergencia.

`models/`: 12 GLB originales procedurales de referencia, seis carrocerías genéricas, tres personajes y tres animales. Y arriba, materiales por color, geometría separada; sin rig, texturas UV, puertas articuladas ni fidelidad CAD de marcas. `generate_models.py` reproduce con Python, numpy y trimesh. `manifest.json` enumera mallas y triángulos verificados por reimportación. No incluye integración gráfica con el juego base.

Ejecutar `npm test`: 18 pruebas del núcleo.

## 0.3 — RUTA Health & Street
Módulo `health.mjs` añade 11 zonas anatómicas, seis clases de lesiones, 14 categorías de objetos médicos, cuatro bebidas alcohólicas (cerveza, vino, pisco y terremoto) y cuatro sustancias de ficción (Neblina, Pulso, Prisma y Sombra). Todas las magnitudes, duraciones y compatibilidades pertenecen al balance del videojuego; no constituyen información clínica, instrucciones de consumo ni equivalencias con sustancias reales. Los medicamentos sistémicos actúan sobre síntomas, no sobre una zona corporal arbitraria. Botillerías, bares, supermercados, farmacias y hospitales tienen tablas de botín adicionales. El comerciante ficticio asociado a un vehículo tiene stock finito y usa fichas de juego, no dinero real ni métodos de tráfico reales. El estado de salud se conserva en el guardado JSON existente.

### Integración con el juego original
```js
import {createGame,addItem,registerVehicle} from './engine.mjs';
import {initHealth,injure,treat,useSubstance,advanceMedical,healthStatus,driveMedical,fireMedical,registerContact,contactDecision,tradeContact} from './health.mjs';
const state = createGame();
initHealth(state); // también al cargar partidas antiguas
injure(state,'pierna_izq','fractura',65);
addItem(state,'ferula');
treat(state,'ferula','pierna_izq');
advanceMedical(state,1/60); // reemplazar advance, no llamar ambos
const status = healthStatus(state,{reducedMotion:true});
// aplicar status.moveMultiplier, aimMultiplier y canMove al controlador;
// blur, sway y reactionDelay a cámara/controles con opción de accesibilidad.
// driveMedical y fireMedical bloquean esas acciones cuando corresponda.
```
- Inicializar `initHealth` antes de utilizar curación; `consume` bloquea la curación genérica anterior para las partidas que usan este módulo. Para curar usar `treat` con zona seleccionada si es local, sin zona para efectos sistémicos. El mapa corporal debe mostrar lesiones y sangrado de cada zona; no se incluye una interfaz gráfica.
- Registrar los contactos mediante `registerContact(state,id,vehicleId)` después de registrar un vehículo. Usar `contactDecision` para elegir diálogo, espera en vehículo o retirada; el motor debe implementar desplazamiento, puertas y animaciones. `tradeContact` requiere proximidad y disponibilidad desde el estado de juego autorizado, con fichas ficticias otorgadas por misiones (no se incluye sistema de misiones). No confiar en valores de distancia enviados por clientes.
- Aplicar desenfoque, balanceo y retardo de reacción como efectos opcionales del renderer. El modo de movimiento reducido suprime desenfoque y balanceo, pero conserva penalizaciones de juego. No añadir luces estroboscópicas. Los efectos terminan con el tiempo de simulación; al pausar no ejecutar el tick. No se incluye VFX ni animación de intoxicación.
- `advanceMedical` procesa supervivencia y medicina en pasos de hasta cinco segundos. Los estados clínicos son simplificados y no hay simulación fisiológica real. Los modelos GLB de la versión anterior permanecen sin cambios. No se ha probado integración con Codex.

Verificación 0.3: `npm test`, 31 pruebas automatizadas (18 previas + 13 nuevas); consultar TEST-RESULTS.txt.

## 0.4 — Golden & Amethyst / Refugios
`setProfile(state,'Fer')` activa cosmética Amethyst, sin privilegios. Sak sigue requiriendo autoridad de administración para Gold. Al cambiar el perfil se actualiza el acabado del arma equipada; no cambia daño, munición ni velocidad. `identity.mjs` ofrece `customize(state,{hair:'long',outfit:'casual',height:1.65})` (valores de ejemplo, no datos de una persona real), `visualProfile` para colores, modelo y equipamiento, y `sparkleFrame(state,seconds,{reducedMotion:false,quality:'normal'})` para partículas suaves y acotadas. El renderer debe instanciar materiales y partículas, no recrearlas cada frame; desactivarlas en calidad baja y movimiento reducido. El nuevo `models/fer.glb` es una referencia procedural de personaje con cabello y mochila morada, no un retrato de Fer; no tiene rig ni blendshapes. Las opciones de apariencia son datos persistentes, el motor debe implementar geometría y materiales correspondientes. Los 13 GLB se verificaron por reimportación.

`settlement.mjs` añade 8 recetas, cinco tipos de estructuras, almacenamiento por peso, huertos con cosecha a 30 minutos de simulación real, captación de lluvia, cocina y tres misiones de entrega con reputación y recompensa en moneda ficticia. Llamar a `rainTick` con delta de simulación y clima real del juego. Las estructuras, plantas, agua y misiones se guardan en el JSON existente. Barricadas y camas tienen datos de posición y estado, no incluyen colisión, interacción de descanso ni daño físico; quedan para el motor gráfico. `validPlacement`, `near`, `nearNpc` y `station` deben provenir de autoridad del juego, nunca directamente del cliente. No es un sistema multijugador terminado. La preparación de agua y comida es una mecánica ficticia de juego, no un procedimiento real.

Ejemplo:
```js
import {createGame,addItem} from './engine.mjs';
import {setProfile} from './alive.mjs';
import {visualProfile,sparkleFrame} from './identity.mjs';
import {craft,placeStructure} from './settlement.mjs';
const s=createGame();
setProfile(s,'Fer');
console.log(visualProfile(s),sparkleFrame(s,0));
addItem(s,'tabla',4);addItem(s,'tornillos',8);
craft(s,'kit_caja');
placeStructure(s,'caja_1','kit_caja',{x:0,y:0,z:0,validPlacement:true});
```

Verificación acumulada: `npm test`, 41 pruebas aprobadas (31 anteriores + 10 nuevas). El juego original no está incluido; no hay validación de la apariencia, VFX, rendimiento FPS ni integración con Codex.

## 0.5 — Skill Tree & Chile Life
Se mantienen los 13 modelos GLB y los módulos anteriores. Se incorporan `progression.mjs` y `life.mjs`, con 12 habilidades de 10 rangos, nivel global hasta 60, XP, práctica mínima, puntos de habilidad, recompensas únicas y 50 acciones enumeradas por `FEATURES`. No se ha recreado la base de Codex ni se incluyen escenas, animaciones, UI o red multijugador.

```js
import {createGame,advance,snapshot,restore} from './engine.mjs';
import {progress,award,unlock,modifiers} from './progression.mjs';
import {act,FEATURES,tickLife,lifeModifiers} from './life.mjs';
const s=createGame();
// Ejemplo de contexto de confianza procedente del mundo de juego:
act(s,'discover',{id:'caleta'},{discovered:'caleta'});
// La simulación debe llamar una sola vez a advanceMedical o advance, y después a tickLife:
advance(s,1);tickLife(s,1,{cold:false,raining:false,indoors:false,threat:false});
console.log(FEATURES,progress(s),lifeModifiers(s));
```
- Cada acción devuelve booleano. La tabla `FEATURES` contiene el número, identificador, etiqueta y habilidad correspondiente. No concede experiencia por ajustes, transacciones reversibles ni acciones cosméticas. El contexto (proximidad, llave, estación, encuentro, trabajo completado, descubrimiento, zona de pesca) debe derivarse de la simulación autorizada. El adaptador de multijugador debe verificar identidad, limitar frecuencia, gestionar permisos y validar las partidas; no confiar en el cliente. El límite de niveles es 60 y el de rangos es 10; especializarse requiere elegir habilidades. No es un árbol visual terminado.
- El motor anterior aplica directamente los bonos de hambre, carrera y medicina; las acciones de vida aplican reparación, construcción, comercio, pesca, cocina y agricultura. Los modificadores de orientación y retroceso deben consumirse desde el mapa y el combate del renderer; sigilo requiere que NPC y audio consuman `lifeModifiers`. El menú de habilidades debe invocar `unlock` y mostrar `progress`.
- `tickLife` procesa carga, temperatura, higiene, estrés, descanso y mascotas. No representa un modelo médico o físico real. El desgaste de neumáticos y aceite afecta el consumo y puede bloquear el viaje cuando llegan a cero. Los estados de cerrojos, luces, mascotas, radio, contactos, navegación, refugios, energía y mensajes requieren adaptadores de representación. Los mensajes son un registro local, no comunicación de red. Los canales de radio son selecciones ficticias; `trap_original` puede conectarse al sintetizador existente. No hay estaciones en streaming en este módulo.
- La economía, ubicaciones, recompensas y marcas de autos son contenido ficticio; no utiliza datos bancarios ni realiza transacciones reales. Los trabajos deben ser verificados por el motor antes de pagar. Los modelos de mascotas, interfaces de GPS, mobiliario y mapas no están incluidos. La restauración conserva el estado local, no valida una partida remota no confiable.
- Pruebas: `npm test` (95 pruebas, incluyendo 50 casos individuales de acciones y 4 pruebas adicionales de progresión, catálogo, tiempo y validación). Consulte TEST-RESULTS.txt. No se ha ejecutado ni probado el videojuego 3D original.
