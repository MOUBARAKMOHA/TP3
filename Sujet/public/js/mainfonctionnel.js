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

    // Ajout de async ici pour que le await à l'intérieur fonctionne
    select.addEventListener('change', async (evt)=>{
        const selectedOption = evt.target.options[evt.target.selectedIndex];
        console.log(selectedOption.text);
        // Correction de la petite faute de frappe : selectedOption au lieu de electedOption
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

    // Correction de la boucle pour créer ton dictionnaire de genres
    data.forEach(element =>{
        listeGenres[element.id] = element; // On utilise element.id (ex: "rock") comme clé
    });
    
    createGenre(data);
  })
  .catch(error => {
    console.error('Erreur lors de la recupération des données :', error);
  });
}

console.log("lancement de loadgenres");
loadGenres();
console.log("apres le lancement de loadgenres");


// La fonction loadArtists reste en dessous sans changement pour le moment...
console.log("lancement de loadgennres")
loadGenres();
console.log("apres le lancement de loadgennres")

async function loadArtists(genre){
    try {
    const artistes = await fetch(`http://localhost:3000/api/genres/${genre}/artists`);

    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }
    const result = await response.json();
    console.log("Resultat :", result);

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
      ul.appendChild(li)
     })

  } catch (error) {
    console.error("Erreur lors du chargement des artistes :", error);
  }
}

//loadArtist("rock");