# Guía de pruebas y capturas (para el PDF)

Todas las URL inician con `http://localhost:3000`. Reinicia el servidor antes de empezar
para que los datos estén en su estado inicial.

## Parte 5 — Las 6 pruebas obligatorias (Thunder Client)

| N.º | Método | URL | Body (JSON) | Código esperado |
|---|---|---|---|---|
| 1 | GET | /productos | — | 200 |
| 2 | POST | /productos | `{"nombre":"Monitor","precio":180}` | 201 |
| 3 | POST | /productos | `{"nombre":"Monitor"}` | 400 |
| 4 | PUT | /productos/2 | `{"precio":20}` | 200 |
| 5 | DELETE | /productos/3 | — | 200 |
| 6 | GET | /productos/3 | — | 404 |

Al final, `GET /productos` debe mostrar el Mouse con precio 20, el Monitor y no el Teclado.

## Pruebas de la actividad de refuerzo

| Reto | Método | URL | Body (JSON) | Código esperado |
|---|---|---|---|---|
| 1 | POST | /productos | `{"nombre":"Audífonos","precio":30,"categoria":"Audio"}` | 201 |
| 1 | PUT | /productos/1 | `{"categoria":"Laptops"}` | 200 |
| 2 | POST | /productos | `{"nombre":"X","precio":-5}` | 400 |
| 2 | PUT | /productos/2 | `{"precio":"abc"}` | 400 |
| 3 | GET | /buscar?nombre=mouse | — | 200 |
| 4 | (web) | Pulsar "Eliminar" en un producto de la página | — | desaparece de la lista |

## Capturas de la página web

1. La página en `http://localhost:3000` mostrando la lista.
2. Registro de dos productos desde el formulario (aparecen sin recargar).
3. Antes y después de pulsar "Eliminar".

---

# Respuestas a las preguntas de reflexión

**¿Qué ocurre con los productos registrados cuando usted detiene el servidor? ¿Por qué?**
Se pierden. Los productos se guardan en un arreglo en la memoria RAM del proceso de Node.js;
al detener el servidor esa memoria se libera y, al volver a iniciarlo, el arreglo se crea de
nuevo con los 3 productos iniciales. Para conservarlos habría que usar una base de datos o un archivo.

**¿Por qué no es posible probar una ruta POST escribiendo la URL en el navegador?**
Porque al escribir una URL en la barra de direcciones el navegador siempre envía una petición
GET, y no permite agregar un cuerpo (body) JSON. Para enviar POST se necesita una herramienta
como Thunder Client o Postman, o código con `fetch` que indique `method: 'POST'` y el body.

**¿Qué ventaja tiene que una aplicación móvil y una web consuman la misma API?**
La lógica de negocio y los datos están en un solo lugar: se programa y mantiene una vez,
ambas aplicaciones muestran siempre la misma información, los cambios en la API benefician
a todos los clientes y se pueden crear nuevos clientes (otra app, otro sistema) sin
reescribir el back-end.
