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

    select.addEventListener('change',  (evt)=>{
        const selectedOption = evt.target.options[evt.target.selectedIndex];
        console.log(selectedOption.text);
         loadArtists(selectedOption.value); 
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

      
        const h2 = document.querySelector('#main h2');
        h2.textContent = `Top ${genre} artists`;

       
        const paragraph = document.querySelector('#main > p');
        const donnéesGenres = listeGenres[genre];
        if(donnéesGenres){
          paragraph.textContent = donnéesGenres.description;
        }else{
          paragraph.textContent = "Aucune description";
        }
        
        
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

async function artistSelected(evt) {

    const lien = evt.target.closest('a');
    
    
    if (!lien) {
        return;
    }
    
    evt.preventDefault();
    const id = lien.id; 
    
    try {
        const response = await fetch(`/api/artists/${id}/albums`);
        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }
        const albums = await response.json();
        console.log("Albums reçus :", albums);

        const tbody = document.querySelector("#albums table tbody");
        const alb = document.querySelector("#albums");
        const h2 = document.querySelector("#albums h2");

        
        tbody.innerHTML = "";

        albums.forEach(album => {
            const tr = document.createElement('tr');
            const td1 = document.createElement('td');
            const td2 = document.createElement('td');
            const td3 = document.createElement('td');
            const td4 = document.createElement('td');

            
            const imgCover = document.createElement('img');
            imgCover.src = album.cover;
            imgCover.alt = album.title;
            imgCover.style.width = "50px"; 
            td1.appendChild(imgCover);

          
            td2.textContent = album.title;
            td3.textContent = album.year;   
            td4.textContent = album.label;  

            tr.appendChild(td1);
            tr.appendChild(td2);
            tr.appendChild(td3);
            tr.appendChild(td4);

            tbody.appendChild(tr);
        });
        h2.style.backgroundColor = "Blue";
        h2.style.color ='white';
        h2.style.marginTop = 0;
       alb.style.visibility = "visible";
       alb.style.opacity = "1";
    

    } catch (error) {
        console.error("Erreur lors du chargement des albums :", error);
    }
}

const eventLien = document.querySelector("#main ul");
if (eventLien) {
    eventLien.addEventListener('click', artistSelected);
}
/*
const alb2 = document.querySelector("#albums form button");
alb2.addEventListener('click',(evt)=>{
  const alb3 = document.querySelector("#albums");
  const tbody = document.querySelector("#albums table tbody");
  tbody.innerHTML = "";
  alb3.style.visibility = "hiddeen";
  alb3.style.opacity = 0;
})*/


const formOk = document.querySelector("#albums form");

if (formOk) {
    formOk.addEventListener('submit', (evt) => {
        evt.preventDefault(); 
        const alb = document.querySelector("#albums");
        alb.style.visibility = "hidden";
        alb.style.opacity = "0";
    });
}