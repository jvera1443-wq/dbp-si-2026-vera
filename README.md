# Desarrollo Basado en Plataformas – Prácticas 2026

**Asignatura:** Desarrollo Basado en Plataformas
**Paralelo:** A
**Docente:** Ing. Tatiana Zambrano, Ph.D
**Universidad:** Universidad Técnica de Manabí – Facultad de Ciencias Informáticas

## Integrante

| Nombres completos | Usuario de GitHub |
|---|---|
| Vera Lopez Jordan Jarely | [@jvera1443-wq](https://github.com/jvera1443-wq) |

## Proyectos

| Carpeta | Descripción |
|---|---|
| `vera/clase10-mi-primer-backend` | Primer servidor con Node.js y Express que responde a una petición GET con un mensaje en JSON. |
| `vera/clase11-api-productos` | API REST de productos con operaciones CRUD (GET, POST, PUT, DELETE) y una página web que la consume con `fetch`. |

## Cómo ejecutar los proyectos (Node.js)

Requisito: tener instalado [Node.js](https://nodejs.org) (verificar con `node -v`).

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/dbp-si-2026-vera.git
cd dbp-si-2026-vera

# 2. Entrar al proyecto que se desea ejecutar
cd vera/clase11-api-productos

# 3. Instalar dependencias
npm install

# 4. Iniciar el servidor
node server.js
```

El servidor queda disponible en <http://localhost:3000>. En `clase11-api-productos` la página web está en la raíz y la API en `/productos`.

> La carpeta `node_modules/` no se sube al repositorio (ver `.gitignore`); por eso es necesario ejecutar `npm install` después de clonar.