'use strict';


/* eslint-env browser, es6 */

// Pas besoin d'évenement window.onload puisqu'on utilise l'attribut defer
// lorsque l'on charge notre script
const apiUrl = '/api/genres';
const apiUrl1 = '/api/genres/artists';
const apiUrl2 = 'api/albums';


function createGenre(donnee){
    const select = document.querySelector('select');
    select.innerHTML = ''

    donnee.forEach(element => {
        const option  = document.createElement('option');
          option.value  = element.id;
        option.textContent = element.name;
        select.add(option);
    });

    select.addEventListener('change',(evt)=>{
        const selectedOption = evt.target.options[evt.target.selectedIndex];
        console.log(selectedOption.text);
        await loadArtists(electedOption.text);
    })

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
        listeGenres[data.name] = element 
    })
    createGenre(data);
  })
  .catch(error => {
    console.error('Erreur lors de la recupération des données :', error);
  });
}

loadGenres();

async function loadArtists(genre){
    try {
    const artistes = await fetch(`api/genres/${genre}/artists`);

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