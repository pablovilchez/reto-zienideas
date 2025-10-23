** RETO ZIENIDEAS **

Entregado por: Pablo Vílchez Rodríguez

Login 42: pvilchez

FASE DE PLANTEAMIENTO:

Se solicita una aplicación para una editorial que, a partir de unas intrucciones, genere y verifique
la validez de un texto de cuento infantil.

- Elección de lenguaje:
Se nos dan opciones base de Python y JS, aunque con libertad de elección.
Selecciono formato web (JS).

- IA:
Considero usar Gemini, por su buen nivel y por familiaridad de uso. (SPOILER: mal)

- Evaluación inicial del reto:

Considero las variables a la hora de pedir una historia a la IA:
  - Edad de público objetivo (para nivel de comprensión)
  - Temática o ambientación
  - Personajes concretos que intervienen (nombre, rol, etc)
  - Valores que se desean enfatizar


FASE 1: ENTRADA DE DATOS

- Crear interfaz básica en la que se muestren los campos considerados.
- Componer petición usando los campos proporcionados por el usuario.
- TODO:
	- Añadir checkbox para solicitar imagen relativa al cuento.


FASE 2: VALIDACIÓN DE DATOS

- Al recibir la respuesta, se comprueba que se encuentran los elementos solicitados y condiciones.
- Si no encuentra los elementos, muestra mensaje de error.
- TODO:
	- Añadir más elementos de validación (número de personajes, composición "planteamiento, nudo, desenlace")


FASE 3: ITERACIÓN Y TRAZAS

- TODO:
	- En caso de no cumplir los requisitos solicitados, repetir la petición o pedir que la corrija con lo requerido.


FASE 4: PRESENTACIÓN FINAL

- TODO:
	- Exportación a PDF del documento y solicitud de imágen acorde al contenido de la historia.

