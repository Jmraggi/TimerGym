# TimerGym

Temporizador de entrenamiento gratuito, mobile-first, en HTML, CSS y JavaScript sin dependencias. AMRAP, EMOM, Tabata, For Time e intervalos personalizados. Rutinas e historial locales. Audio y voz opcionales, PWA offline después de la primera carga.

## Publicación
Settings → Pages → Deploy from a branch → main → / (root) → Save. URL: https://jmraggi.github.io/TimerGym/

En iPhone: Safari → Compartir → Añadir a pantalla de inicio. Mantener la app visible: iOS puede suspender audio y ejecución al bloquear la pantalla.

## Desarrollo
Servir la carpeta por HTTP (por ejemplo `python -m http.server 8000`). Sin compilación ni dependencias. Los datos se guardan localmente en el navegador. Las duraciones se configuran con campos independientes de minutos y segundos (0–59). Internamente y en las rutinas guardadas se conservan en segundos, por lo que las rutinas anteriores siguen siendo compatibles. La preparación no cuenta en el historial.

## Sonido
En Ajustes → Probar sonido se reproduce un tono y se activan las alertas si estaban desactivadas. Se usa audio multimedia WAV con Web Audio como alternativa y activación mediante interacción. Revisar volumen multimedia, modo silencio y salida Bluetooth si no se oye. La reproducción con pantalla bloqueada no está garantizada en iOS.
