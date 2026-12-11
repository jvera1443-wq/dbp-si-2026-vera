# api-productos — Práctica 11

API REST de productos con Node.js y Express (CRUD) consumida desde una página web con `fetch`.
Los datos se guardan en un arreglo (sin base de datos).

**Autor:** Jordan Jarely Vera Lopez — Desarrollo Basado en Plataformas, UTM

## Cómo ejecutar

```bash
npm install
node server.js
```

Abrir `http://localhost:3000`.

## Endpoints

| Método | Ruta | Descripción | Código exitoso |
|---|---|---|---|
| GET | `/productos` | Lista todos los productos | 200 |
| GET | `/productos/:id` | Obtiene un producto (404 si no existe) | 200 |
| GET | `/buscar?nombre=mouse` | Busca productos por nombre | 200 |
| POST | `/productos` | Crea un producto (400 si faltan datos o el precio es inválido) | 201 |
| PUT | `/productos/:id` | Actualiza un producto | 200 |
| DELETE | `/productos/:id` | Elimina un producto | 200 |

## Actividad de refuerzo (retos implementados)

1. **Nuevo campo `categoria`**: se puede enviar en POST y PUT.
2. **Validación**: POST y PUT responden 400 si el precio es negativo o no es un número.
3. **Búsqueda**: `GET /buscar?nombre=mouse` usando `req.query`.
4. **Eliminar desde la web**: cada producto de la lista tiene un botón Eliminar que llama a DELETE.
