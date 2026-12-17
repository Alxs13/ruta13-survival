# RUTA 13 2D — control laboratory

Standalone, intentionally isolated test harness for the future Codex-based 2D client. It does not replace the deployed 3D game. `controls.js` exposes input vectors, held actions and context-target helpers independently of rendering. Fixed/floating joystick, 8-direction D-pad, normalized diagonals, touch pointer capture, keyboard and standard gamepad mapping. `lab.js` is only a small original 2D control sandbox using procedural 128px sprites, not final art or the campaign. No Soul Knight assets used. Codex source is still unavailable; integrate this adapter after recovering the original project.

Browser/device tests pending. Ten pure logic assertions passed in the authoring environment.
