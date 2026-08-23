fetch('proyectos.json')
  .then(response => response.json())
  .then(proyectos => {
    const contenedor = document.getElementById('contenedor-proyectos');
    proyectos.forEach(p => {
      const tarjeta = document.createElement('div');
      tarjeta.className = 'tarjeta';
      tarjeta.innerHTML = `
        <div>
          <span class="badge">${p.etiqueta}</span>
          <h2>${p.titulo}</h2>
          <p>${p.descripcion}</p>
        </div>
        <a href="${p.descarga}" target="_blank" rel="noopener" class="btn-descarga">? Acceder / Descargar</a>
      `;
      contenedor.appendChild(tarjeta);
    });
  })
  .catch(error => console.error('Error al cargar los proyectos:', error));