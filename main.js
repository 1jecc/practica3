const API_URL_ALL = 'https://restcountries.com/v3.1/all?fields=name,cca3';
const API_URL_CODE_BASE = 'https://restcountries.com/v3.1/alpha/';


async function cargarListaPaises() {
    const selector = document.getElementById('pais-selector');
    
    const response = await fetch(API_URL_ALL);
    
    if (!response.ok) {
        selector.innerHTML = '<option value="" disabled selected>Error al cargar lista</option>';
        document.getElementById('detalle-card').innerHTML = '<p style="color:red;">Fallo al conectar con la API.</p>';
        return;
    }
    
    const paises = await response.json();

    paises.sort((a, b) => a.name.common.localeCompare(b.name.common));
    selector.innerHTML = '<option value="" disabled selected>-- Elige un país --</option>';

    paises.forEach(pais => {
        const option = document.createElement('option');
        option.value = pais.cca3;
        option.textContent = pais.name.common;
        selector.appendChild(option);
    });
}


async function mostrarDetallePais(codigoCCA3) {
    const detalleCard = document.getElementById('detalle-card');
    
    if (!codigoCCA3) return;

    detalleCard.innerHTML = '<p>Cargando...</p>';

    const urlDetalle = API_URL_CODE_BASE + codigoCCA3;
    const response = await fetch(urlDetalle);

    if (!response.ok) {
        detalleCard.innerHTML = '<p style="color:red;">No se encontró detalle del país.</p>';
        return;
    }
    
    const datos = await response.json();
    const pais = datos[0];
    
    const poblacionFormato = pais.population.toLocaleString();
    
    detalleCard.innerHTML = `
        <h3>${pais.name.common}</h3>
        <img src="${pais.flags.svg}" alt="Bandera" class="bandera">
        <p><strong>Capital:</strong> ${pais.capital ? pais.capital[0] : 'N/A'}</p>
        <p><strong>Población:</strong> ${poblacionFormato}</p>
    `;
}