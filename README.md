# RUTA 13 — Chile Alive / World Foundation 01

Reinicio autorizado por el propietario. Rama legacy-v2-before-open-world conserva toda la versión anterior, incluido survival.js, campaign.js y controles. La base original privada de Codex no está en el historial disponible. Se reutiliza controls2d/controls.js sin dependencia del renderer; el resto se sustituye por una base modular de coordenadas globales. El mapa es una representación ficticia condensada, no cartografía oficial. Las regiones se simplifican a bandas; Aysén y Magallanes tienen un cruce marítimo explícito. Antártica e islas remotas no tienen todavía terreno explorable separado. El territorio no contiene edificios ni NPC hasta que se reciban assets. La vista de colores es diagnóstico, no arte final ni una partida completa.

1458×96 tiles de 64 unidades; chunks 16×16, caché 48. 66 localidades de referencia. No se crean 100 edificios clonados. Navegación continua, colisiones de terreno, GPS de destino (distancia recta, no pathfinding), guardado local versionado, controles portados. El backend online no existe todavía. Los saves antiguos no se sobreescriben ni migran automáticamente.

## Módulos
- RUTA PIXEL: Render, atlas, capas, animación — parcial
- RUTA WORLD: 16 regiones, chunks, rutas, coordenadas, interiores — parcial
- RUTA LIFE: Hambre, sed, energía, fatiga, higiene, enfermedades — parcial
- RUTA MEDICAL: 11 zonas y tratamientos ficticios — pendiente
- RUTA DRIVE: Vehículos, pasajeros, maleteros, conducción — pendiente
- RUTA MECHANIC: Componentes, reparación, combustible — pendiente
- RUTA DIRECTOR: Calma, tensión, horda, recuperación — pendiente
- RUTA AI: NPC, rutinas, navegación, fauna — pendiente
- RUTA RPG: 18 ramas de 10 rangos — pendiente
- RUTA HOME: Propiedades, muebles, construcción, energía y agua — pendiente
- RUTA ECONOMY: CLP, comercio, trabajos, banco, stock — pendiente
- RUTA SOCIAL: Relaciones, reputación, facciones, mascotas — pendiente
- RUTA MOBILE: Celular con aplicaciones funcionales — pendiente
- RUTA LIVE: Fuentes autorizadas, diferenciación real/simulado — pendiente
- RUTA AUDIO: Música original, radio, sonidos — pendiente
- RUTA ONLINE: Servidor autoritativo, salas, reconexión, nube — pendiente
- RUTA STUDIO: Editor por capas y Sak/Fer — pendiente
- RUTA OPTIMIZER: Chunks, caché LRU, culling, FPS — parcial
- RUTA GUARDIAN: Autenticación, roles y validación — pendiente
- RUTA SAVE: Slots, autosave, migración, mundo persistente — parcial
- RUTA INPUT: Joystick fijo/flotante/cruceta, teclado y mando — parcial
- RUTA INVENTORY: Peso, stacks, durabilidad, contenedores — pendiente
- RUTA COMBAT: Arsenal, proyectiles, autoapuntado, daño — pendiente
- RUTA QUEST: Campaña de seis capítulos, misiones y eventos — pendiente
- RUTA CLIMATE: Clima regional, estaciones, ciclo día/noche — pendiente

## Verificación
2926 comprobaciones puras de dominio (incluye cada fila de la ruta troncal, continuidad, caché, determinismo, localidades, ferry, supervivencia y validación de guardado). No son pruebas de navegador ni de rendimiento. Ver docs/art-contract.md y docs/requirements.json. Render publica demo/ como sitio estático; no permite todavía multijugador real.
