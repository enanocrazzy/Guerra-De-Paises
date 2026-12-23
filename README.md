# GUERRA DE PAÍSES

**Versión:** 0.1.0  
**Bundle ID previsto:** `com.enanocrazzy.guerradepaises`

Juego de carreras en vivo pensado para integrarse posteriormente con TikTok LIVE. Los espectadores podrán representar países, apoyar con likes y activar impulsos mediante regalos.

## Prototipo incluido

- Carrera visual con carriles, banderas y clasificación.
- Temporizador de 10 minutos.
- Alta manual de países para probar el juego.
- Simulación de likes e impulsos de regalo.
- La carrera termina únicamente cuando el contador llega a cero.
- El país que haya avanzado más al terminar será el ganador.
- Diseño adaptable a pantallas móviles.

## Cómo probarlo

Abre `index.html` en un navegador. Escribe un país, agrégalo y usa los controles de prueba para simular likes y regalos.

## Integración TikTok LIVE

Esta versión todavía **no recibe eventos reales de TikTok LIVE**. Los botones son simuladores. La siguiente etapa será conectar un servicio externo que lea comentarios, likes y regalos y envíe esos eventos al juego. GitHub alojará el código y el flujo de compilación; GitHub Pages no funciona como servidor WebSocket permanente.

La conexión dependerá de un conector compatible con TikTok LIVE y puede requerir mantenimiento si TikTok cambia sus sistemas.

## Aplicación iOS

El identificador previsto es `com.enanocrazzy.guerradepaises`. Este repositorio contiene primero el prototipo web; todavía no es una IPA firmada ni instalable. La compilación y firma para iPhone se prepararán en una etapa posterior.

## Próximas etapas

1. Pulir animaciones, efectos y experiencia de carrera.
2. Implementar el conector LIVE y validar eventos reales.
3. Añadir configuración y reconexión segura.
4. Preparar el proyecto iOS y su proceso de compilación IPA.
