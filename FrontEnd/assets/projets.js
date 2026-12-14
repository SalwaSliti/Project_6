let works = window.localStorage.getItem("works");
if (works === null){
    
const reponse = await fetch("http://localhost:5678/api/works");
works = await reponse.json();
console.log("Statut API :", reponse.status, reponse.ok);
const valeurWorks = JSON.stringify(works);
window.localStorage.setItem("works", valeurWorks);
}else {
    works = JSON.parse(works);
}
console.log("Données reçues :", works);

//Fonction de génération des projets
function genererProjets(works) {
    for(let i = 0; i < works.length; i++) {
            const projet = works[i];

//Projets

const projetElement = document.createElement("figure");
    projetElement.dataset.id = projet.id;

const imageElement = document.createElement("img");
imageElement.src = projet.imageUrl;
imageElement.alt ="";

const titleElement = document.createElement("figcaption");
titleElement.innerText = projet.title;

//Création balises HTML
const sectionGallery = document.querySelector(".gallery");

sectionGallery.appendChild(projetElement);
projetElement.appendChild(imageElement);
projetElement.appendChild(titleElement);
    }
}

genererProjets(works);
