const createPokemonCard = (pokemon) => {
    const card = document.createElement("div");
    card.classList.add("pokemon-card")

    const infoDiv = document.createElement("div");
    infoDiv.classList.add("pokemon-info");

    const name = document.createElement("h2");
    name.classList.add("pokemon-name");
    name.textContent = pokemon.name;

    const typesDiv = document.createElement("div");
    typesDiv.classList.add("pokemon-types");

    pokemon.types.forEach((type) => {
        const typeSpan = document.createElement("span");
        typeSpan.classList.add("pokemon-type", type.type.name);
        typeSpan.textContent = type.type.name;
        typesDiv.appendChild(typeSpan);
    });

    infoDiv.appendChild(name);
    infoDiv.appendChild(typesDiv);

    const imageContainer = document.createElement("div");
    imageContainer.classList.add("pokemon-image-container");

    const image = document.createElement("img");
    image.classList.add("pokemon-image");
    image.src = pokemon.sprites.front_default;
    image.alt = pokemon.name;

    imageContainer.appendChild(image);

    card.appendChild(infoDiv);
    card.appendChild(imageContainer);

    return card;
};

/*
//-----------usando axios-----------------
document.addEventListener("DOMContentLoaded", () => {
    axios.get("https://pokeapi.co/api/v2/pokemon", {params: {limit:50}})
        .then((response) => {
            const pokemonGrid = document.getElementById("pokemon-grid");
            const { data } = response;
            data.results.forEach((pokemon) => {
                fetch(pokemon.url)
                    .then((response) => response.json())
                    .then((pokemonData) => {
                        const pokemonCard = createPokemonCard(pokemonData);
                        pokemonGrid.appendChild(pokemonCard)
                    }) 
            })
        })
        .catch((error) => {
            console.warn("error de fetch: ", error)
        })
})
*/

/*
//----------usando fetch----------------------
document.addEventListener("DOMContentLoaded", () => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=50")
        .then((response) => response.json())
        .then((data) => {
            const pokemonGrid = document.getElementById("pokemon-grid");
            data.results.forEach((pokemon) => {
                fetch(pokemon.url)
                    .then((response) => response.json())
                    .then((pokemonData) => {
                        const pokemonCard = createPokemonCard(pokemonData);
                        pokemonGrid.appendChild(pokemonCard)
                    }) 
            })
        })
        .catch((error) => {
            console.warn("error de fetch: ", error)
        })
})
*/

//------------usando async--------------
const loadPokemons = async () => {
    const pokemonGrid = document.getElementById("pokemon-grid");
    try {
        const response = await axios.get("https://pokeapi.co/api/v2/pokemon", {params: {limit:10}});
        const pokemons = response.data.results;

        pokemonGrid.innerHTML = '';

        for(const pokemon of pokemons) {
            const detailsResponse = await axios.get(pokemon.url);
            const pokemonCard = createPokemonCard(detailsResponse.data);
            pokemonGrid.appendChild(pokemonCard)
        }
        
    }catch (error) {
        console.warn("error fetch: ", error)
    }
}

document.addEventListener("DOMContentLoaded", loadPokemons)


const searchPokemon = async () => {
    const pokemonName = document.getElementById('pokemon-search').value.toLowerCase();
    if (pokemonName) {
        try {
            const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
            const pokemonGrid = document.getElementById("pokemon-grid");
            pokemonGrid.innerHTML = '';
            const pokemonCard = createPokemonCard(response.data);
            pokemonGrid.appendChild(pokemonCard);
        }catch (error) {
            console.warn('Error al buscar el pokemon: ', error);
        }
    }
};

document.getElementById('search-button').addEventListener('click', searchPokemon);
document.getElementById('pokemon-search').addEventListener('keypress', function (e) {
    if(e.key === 'Enter') {
        console.log("search")
        searchPokemon();
    }
})