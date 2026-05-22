'use strict';

const { createElement } = require("react");

/* eslint-env browser, es6 */

// Pas besoin d'évenement window.onload puisqu'on utilise l'attribut defer
// lorsque l'on charge notre script
const apiUrl = 'http://localhost:3000/api/genres';
const apiUrl1 = '/api/genres/artists';
const apiUrl2 = 'api/albums';


function createGenre(donnee){
    const select = document.querySelector('select');
    select.innerHTML = '';

    donnee.forEach(element => {
        const option  = document.createElement('option');
        option.value  = element.id;
        option.textContent = element.name;
        select.add(option);
    });

    select.addEventListener('change',async (evt)=>{
        const selectedOption = evt.target.options[evt.target.selectedIndex];
        console.log(selectedOption.text);
        await loadArtists(electedOption.text);
    });

}

let listeGenres = {};
async function loadGenres(){
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const genres = response.json();
    console.log("liste des genres : "+ genres);
    genres.forEach(genre =>{
      listeGenres[genre.id]= genre;
    });
    createGenre(genres);
    if(genres.length  > 0){
       await loadArtists(genres[0].id);
    }
  } catch (error) {
    console.log("Erreur de lors de la recuperation des genres"+ error);
  }
}

loadGenres();

async function loadArtists(genre){
    try {
    const artistes = await fetch(`http://localhost:3000/api/genres/${genre}/artists`);

    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }
    const result = await response.json();
    console.log("Resultat :"+ result);

    const h2 = document.getElementById("main");
    h2.textContent = `Top ${genre} artiste`;

    const paragraph = document.querySelector('p')
    const donnéesGenres = listeGenres[genre]
    if(donnéesGenres){
      paragraph.textContent = donnéesGenres.description
    }else{
      paragraph.textContent = "Aucune description";
    }
    
    //remplissage des ul
    const ul = donnéesGenres.querySelector('#main ul');
     ul.innerHTML = "";
     artistes.forEach(artiste =>{
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = "#";
      a.textContent = artiste.name;
      const h3 = document.createElement('h3');
      h3.appendChild(a)

      const img = document.createElement('img');
      img.setAttribute("src",artiste.apiUrl);
      img.setAttribute("alt",artiste.name);

      li.appendChild(h3);
      li.appendChild(img);
      ul.appendChild(li);
     });

  } catch (error) {
    console.error("Erreur lors du chargement des artistes :", error);
  }
}

//loadArtist("rock");

//le main qui fonctionne 
'use strict';

/* eslint-env browser, es6 */

console.log("chargement de main.js");
const apiUrl = 'http://localhost:3000/api/genres';

function createGenre(donnee){
    const select = document.querySelector('select');
    select.innerHTML = '';

    donnee.forEach(element => {
        const option  = document.createElement('option');
        option.value  = element.id;
        option.textContent = element.name;
        select.add(option);
    });

    select.addEventListener('change', async (evt)=>{
        const selectedOption = evt.target.options[evt.target.selectedIndex];
        console.log(selectedOption.text);
        await loadArtists(selectedOption.value); 
    });
}

let listeGenres = {};
function loadGenres(){
fetch(apiUrl)
  .then(response => {
    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }
    return response.json();
  })
  .then(data => {
    console.log('Donnees reçues :', data);

    data.forEach(element =>{
        listeGenres[element.id] = element; 
    });
    
    createGenre(data);
    if (data.length > 0) {
        loadArtists(data[0].id);
    }
  })
  .catch(error => {
    console.error('Erreur lors de la recupération des données :', error);
  });
}

//window.addEventListener('DOMContentLoaded', () => {
   // console.log("Le DOM est prêt, lancement de loadGenres");
    loadGenres();
//});


async function loadArtists(genre){
    try {
        const response = await fetch(`/api/genres/${genre}/artists`);

        if (!response.ok) {
          throw new Error(`Erreur HTTP : ${response.status}`);
        }
        const artistes = await response.json();
        console.log("Resultat :", artistes);

        // CORRECTION 1 : On cible précisément le h2 de la section principale
        const h2 = document.querySelector('#main h2');
        h2.textContent = `Top ${genre} artists`;

        // CORRECTION 2 : On cible le paragraphe de description (celui qui n'est PAS dans le nav)
        const paragraph = document.querySelector('#main > p');
        const donnéesGenres = listeGenres[genre];
        if(donnéesGenres){
          paragraph.textContent = donnéesGenres.description;
        }else{
          paragraph.textContent = "Aucune description";
        }
        
        // CORRECTION 3 : On cible précisément le ul du bloc principal
        const ul = document.querySelector('#main ul');
        ul.innerHTML = "";
        
        artistes.forEach(artiste =>{
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = "#";
            a.id = artiste.id;
            
            const h3 = document.createElement('h3');
            h3.textContent = artiste.name;
            a.appendChild(h3);

            const img = document.createElement('img');
            img.setAttribute("src", artiste.photo);
            img.setAttribute("alt", artiste.name);

            li.appendChild(a);
            li.appendChild(img);
            ul.appendChild(li);
        });

  } catch (error) {
    console.error("Erreur lors du chargement des artistes :", error);
  }
}