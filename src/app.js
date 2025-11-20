// Simple catalog app - reads products.json and renders cards
fetch('products.json')
  .then(res=>res.json())
  .then(data=>{
    const sec = document.getElementById('catalog');
    const div = document.createElement('div');
    div.className='catalog';
    data.products.forEach(p=>{
      const c = document.createElement('div');
      c.className='card';
      c.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <p><strong>Precio:</strong> $${p.price}</p>
        <a class="btn" href="#">Ver</a>
      `;
      div.appendChild(c);
    });
    sec.appendChild(div);
  }).catch(e=>{
    console.error('Error cargando productos',e);
    document.getElementById('catalog').textContent='No se pudieron cargar los productos.';
  });
