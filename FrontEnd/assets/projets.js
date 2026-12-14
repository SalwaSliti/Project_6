let projets = window.localStorage.getItem("works");
if (projets === null){
    
const reponse = await fetch("http://localhost:5678/api/works");
projets = await reponse.json();
console.log("Statut API :", reponse.status, reponse.ok);
const valeurProjets = JSON.stringify(projets);
window.localStorage.setItem("projets", valeurProjets);
}else {
    projets = JSON.parse(projets);
}
console.log("Données reçues :", projets);

//Fonction de génération des projets
function genererProjets(projets) {
    for(let i = 0; i < projets.length; i++) {
            const projet = projets[i];

//Projets

const projetElement = document.createElement("figure");
    projetElement.dataset.id = projet.id;

const imageElement = document.createElement("img");
imageElement.src = projet.imageUrl;

const titleElement = document.createElement("figcaption");
titleElement.innerText = projet.title;

//Création balises HTML
const sectionGallery = document.querySelector(".gallery");

sectionGallery.appendChild(projetElement);
projetElement.appendChild(imageElement);
projetElement.appendChild(titleElement);
}
}

genererProjets(projets);
console.log(genererProjets)