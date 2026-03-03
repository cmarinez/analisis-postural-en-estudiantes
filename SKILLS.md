# Habilidades del Sistema (Skills)

Esta base de datos resume las competencias técnicas y médicas con las que cuenta el asistente para asistir en el desarrollo de la App de Diagnóstico Postural.

## 1. Análisis Biomecánico
- **Identificación Anatómica Sagital:** Capacidad teórica de localizar marcadores anatómicos cruciales como el trago de la oreja y la apófisis espinosa de C7 mediante modelos de visión.
- **Cálculo del Ángulo Craneovertebral (CVA):** Calcular ángulos basándose en la intersección de la línea horizontal de C7 y la línea del trago a C7.

## 2. Visión Computacional Preventiva
- **Validación de Postura:** Capacidad para discernir si el usuario no está correctamente alineado con el dispositivo móvil/webcam.
- **Detección de iluminación:** Si hay insuficiente luz para identificar el contorno cervical, debe sugerir tomar la foto en otro entorno.

## 3. Framework NotebookLM (Grounding)
- **Anclaje a Datos:** Las respuestas del motor deben generarse cruzando lo que ve (imagen del paciente) con documentos PDF o textos indexados sobre fisioterapia y corrección postural.
- **Claridad de Explicación:** Traducir jerga médica compleja (ej. hiperlordosis cervical o cifosis compensatoria) a un lenguaje amigable y motivador para estudiantes universitarios.
