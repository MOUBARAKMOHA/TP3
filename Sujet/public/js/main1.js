'use strict';
/* eslint-env browser, es6 */

// Pas besoin de window.onload grâce à l'attribut defer
// On met toujours le mot clé async devant la définition d'une fonction qui utilise await
// (await) = attendre que l'opération asynchrone soit terminée avant de passer à la ligne suivante

console.log('Bonjour a toutes et a tous je suis Yassine SODERE');

// ─── Chargement des artistes ───────────────────────────────────────────────

async function loadArtists(genre) {
    try {
        // Mise à jour du titre
        const titre = document.querySelector('#main h2');
        if (titre) {
            titre.textContent = `Top ${genre.name} artists`;
        }
        // mise a jour de la description 

        const desc = document.querySelector('#main p');
        if (desc){
            desc.textContent = genre.description;
        }
        //const desc = document.querySelector('#main p');

        genres.forEach(genre =>{
            genreDict[genre.name] = genre;
        });

        const genredonnee = genreDict[genreSelectionne];
        description.textContent = genredonnee.description;

        const response = await fetch(`http://localhost:3000/api/artists?genre=${genre.id}`);

        // Vérification de la réponse HTTP
        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }

        const artists = await response.json();
        console.log('Artistes reçus :', artists.name);

        // TODO : afficher les artistes dans la page

    } catch (error) {
        // ERREUR CORRIGÉE : .catch() remplacé par catch(error) du try/catch
        console.error(`Erreur lors du chargement des artistes : ${error}`);
    }

    // recuperatio des des artiste par genre
    const artistrecu = await fetch(`http://127.0.0.1:3000/genres/${genre.id}/artists`);

    if (!artistrecu.ok){
        throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const msartists =  await artistrecu.json();
    console.log('Artistes reçus :', artists.name);


}


async function loadGenres() {
    try{
        const response = await fetch('http://localhost:3000/api/genres');


        if (!response.ok) {
            throw new Error('Erreur HTTP : ' + response.status);
        }

        const genres = await response.json();
        console.log(`Genres reçus : ${genres}`);

        const select = document.querySelector('body select');

        genres.forEach(genre => {
            const option = document.createElement('option');
            option.textContent = genre.name; 
            option.value = genre.id;         
            select.add(option);
        });

        // ecouter pour voir sil y a un changement
        select.addEventListener('change', (evt) => {
            console.log('Le genre a changé :', evt.target.value);

            const genreSelectionne = genres.find(g => g.id == evt.target.value);

            loadArtists(genreSelectionne);
        });

        // on met les premiers artistes en position
        if (genres.length > 0) {
            loadArtists(genres[0]);
        }

    } catch (error) {
        console.error('Erreur lors du chargement des genres :', error);
    }
}

// Appel de la fonction principale
loadGenres();