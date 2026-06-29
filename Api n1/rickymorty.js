const API_BASE = "https://rickandmortyapi.com/api";

// Memoria local (Caché) para optimizar el consumo de datos
let cacheCharacters = null; 

const getCharacters = async () => {
    // Si ya existen los datos en memoria, los retornamos sin hacer fetch
    if (cacheCharacters !== null) {
        console.log("Datos cargados desde la memoria local (Optimizado).");
        return cacheCharacters;
    }

    // Petición a la API (solo ocurre la primera vez)
    console.log("Haciendo petición a la API...");
    const ENDPOINT = "/character/1,2,3,4,5,6,7,8,9,10"; 
    const result = await fetch(API_BASE + ENDPOINT);
    const data = await result.json();

    // Guardamos en la variable global
    cacheCharacters = data;
    return cacheCharacters;
};

// Función para mostrar la lista de los 10 personajes
const showCharacters = async () => {
    try {
        const characters = await getCharacters();
        const charactersElement = document.getElementById("characters");
        
        charactersElement.innerHTML = "";

        characters.forEach(character => {
            charactersElement.innerHTML += `
            <div class="col">
                <div class="card h-100">
                    <img src="${character.image}" class="card-img-top" alt="${character.name}">
                    <div class="card-body d-flex flex-column justify-content-between">
                        <div>
                            <h5 class="card-title">#${character.id} - ${character.name}</h5>
                            <p class="card-text"><strong>Especie:</strong> ${character.species}</p>
                        </div>
                        <button class="btn btn-primary btn-sm mt-2" onclick="showSingleCharacter(${character.id})">Ver Ficha</button>
                    </div>
                </div>
            </div>
            `;
        });
    } catch (error) {
        console.error("Error en showCharacters:", error);
    }
};

// Función para agrupar los personajes por especie
const showGroupedCharacters = async () => {
    try {
        const characters = await getCharacters();
        const groupedListElement = document.getElementById("grouped-list");

        // Agrupamos por especie usando Object.groupBy
        const group = Object.groupBy(characters, ({ species }) => species);

        let htmlContent = "<ol class='list-group list-group-numbered'>";
        
        for (const species in group) {
            htmlContent += `<li class='list-group-item fw-bold text-success'>${species}<ul>`;
            
            group[species].forEach(char => {
                htmlContent += `<li class='fw-normal text-dark'>${char.name} (ID: ${char.id})</li>`;
            });
            
            htmlContent += "</ul></li>";
        }
        
        htmlContent += "</ol>";
        groupedListElement.innerHTML = htmlContent;
    } catch (error) {
        console.error("Error en showGroupedCharacters:", error);
    }
};

// Función para crear la ficha individual del personaje seleccionado
const showSingleCharacter = async (id) => {
    try {
        const characters = await getCharacters();
        const singleCardElement = document.getElementById("single-card");

        const character = characters.find(char => char.id === id);

        if (character) {
            singleCardElement.innerHTML = `
            <div class="card border-primary">
                <img src="${character.image}" class="card-img-top" alt="${character.name}">
                <div class="card-body bg-light">
                    <h4 class="card-title text-primary">${character.name}</h4>
                    <p class="card-text"><strong>ID:</strong> ${character.id}</p>
                    <p class="card-text"><strong>Especie:</strong> ${character.species}</p>
                    <p class="card-text"><strong>Estado:</strong> ${character.status}</p>
                    <p class="card-text"><strong>Origen:</strong> ${character.origin.name}</p>
                </div>
            </div>
            `;
        }
    } catch (error) {
        console.error("Error en showSingleCharacter:", error);
    }
};