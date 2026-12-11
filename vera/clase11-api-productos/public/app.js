const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');
const mensaje = document.getElementById('mensaje');

// GET: obtiene y muestra los productos
async function cargarProductos() {
  const respuesta = await fetch('/productos');
  const productos = await respuesta.json();
  lista.innerHTML = '';
  productos.forEach(p => {
    const li = document.createElement('li');

    const texto = document.createElement('span');
    texto.textContent = `${p.id} - ${p.nombre} (${p.categoria}): $${p.precio}`;

    // Reto 4: botón Eliminar que invoca DELETE
    const boton = document.createElement('button');
    boton.textContent = 'Eliminar';
    boton.addEventListener('click', () => eliminarProducto(p.id));

    li.appendChild(texto);
    li.appendChild(boton);
    lista.appendChild(li);
  });
}

// DELETE: elimina un producto por su id
async function eliminarProducto(id) {
  await fetch(`/productos/${id}`, { method: 'DELETE' });
  cargarProductos();
}

// POST: envía el formulario a la API
formulario.addEventListener('submit', async (e) => {
  e.preventDefault();
  const respuesta = await fetch('/productos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre: document.getElementById('nombre').value,
      precio: document.getElementById('precio').value,
      categoria: document.getElementById('categoria').value
    })
  });

  // Muestra el error si la API responde 400
  if (!respuesta.ok) {
    const datos = await respuesta.json();
    mensaje.textContent = datos.error;
    return;
  }
  mensaje.textContent = '';
  formulario.reset();
  cargarProductos();
});

cargarProductos();
