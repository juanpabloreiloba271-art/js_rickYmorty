const mensaje = document.querySelector("#mensaje")
const contenedor = document.querySelector("#contenedor-personajes")

export function getFavoritos() {
    return JSON.parse(localStorage.getItem("favoritos")) || [];
    
}
function esFavorito(id) { 
    return getFavoritos().includes(id);
    
}
function toggleFavorito(id) {
    let favs = getFavoritos();
    if (favs.includes(id)) {
        favs = favs.filter(f => f !== id);
    } else {
        favs.push(id);
    }
    localStorage.setItem("favoritos", JSON.stringify(favs));
}
//jfuncion para mostrar un mensaje 

export const mostrarMensaje = (texto) => {
    mensaje.textContent = texto
}

//Funcion para mostrar a los personajes 

export const mostrarPersonajes = (personajes) => {
    contenedor.innerHTML = ""

    personajes.forEach(personaje => {
        const tarjeta = document.createElement("article")
        tarjeta.classList.add("tarjeta")
        const imagen = document.createElement("img")
        imagen.src = personaje.image
        imagen.alt = personaje.name

        const informacion = document.createElement("div")
        informacion.classList.add("tarjeta-info")

        const nombre = document.createElement("h3")
        nombre.textContent = personaje.name

        const estado = document.createElement("p")
        estado.textContent = `Estado: ${personaje.status}`

        const especie = document.createElement("p")
        especie.textContent = `Especie: ${personaje.species}`

        const btnFav = document.createElement("button");
        btnFav.textContent = esFavorito(personaje.id) ?"⭐":"☆";
        btnFav.addEventListener("click", () => {
            toggleFavorito(personaje.id);
            btnFav.textContent = esFavorito(personaje.id) ? "⭐":"☆";
        })
        informacion.appendChild(nombre)
        informacion.appendChild(estado)
        informacion.appendChild(especie)
        informacion.appendChild(btnFav)

        tarjeta.appendChild(imagen)
        tarjeta.appendChild(informacion)

        contenedor.appendChild(tarjeta)
        
    });
}