# Behavior Annotation System (BAS)

[English](../README.md) · [MIT License](../LICENSE)

## Descripción

BAS permite anotar intervalos de conducta en vídeos locales desde el navegador, sin enviar datos a un servidor.

## Uso

Abra `bas.html`, seleccione idioma y vídeo. Añada una conducta con nombre y tecla única de un carácter. Durante la reproducción, use la tecla o el botón para iniciar y finalizar un intervalo. Detener, buscar otra posición o llegar al final cierra los intervalos abiertos. Edite nombre, tecla y color con `|` y arrastre las filas para reordenarlas. Pulse la pista vacía para desplazarse o seleccione un intervalo coloreado para eliminarlo.

## Guardado

El JSON completo contiene conductas e intervalos; la plantilla contiene definiciones; el JSON de la línea temporal contiene intervalos. Cargue el vídeo original antes de restaurar el estado o la línea temporal. Las plantillas conservan los intervalos y las definiciones necesarias. Guarde antes de cambiar de vídeo. El CSV exporta intervalos finalizados en segundos con tres decimales y BOM UTF-8. Un apóstrofo protege los campos interpretables como fórmulas. Los códecs dependen del navegador.

[JSON / CSV reference & testing](../README.md#data-formats)
