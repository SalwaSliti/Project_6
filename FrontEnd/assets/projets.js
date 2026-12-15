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

//Fonction de génération des projets sur la page du site
function genererProjets(projets) {
   for(let i = 0; i < projets.length; i++) {
    const projet = projets[i];

    //Projets
    const projetElement = document.createElement("figure");
    projetElement.dataset.id = projet.id;

    const imageElement = document.createElement("img");
    imageElement.src = projet.imageUrl;
    imageElement.alt ="";

    const titleElement = document.createElement("figcaption");
    titleElement.innerText = projet.title;

    //Création balises HTML
    sectionGallery.appendChild(projetElement);
    projetElement.appendChild(imageElement);
    projetElement.appendChild(titleElement);
   }
}

const sectionGallery = document.querySelector(".gallery");
genererProjets(works);

//Boutons filtre
//fonction qui filtre les catégories
function filtrerProjets(categorie) {
    let projetsFiltres;

    if (categorie === null) {
        projetsFiltres = works;
    } else {
        projetsFiltres = works.filter(
        (projet) => projet.category.name === categorie
        );
    }
    sectionGallery.innerHTML = "";
    genererProjets(projetsFiltres);
}

//Récupération des boutons
const filtrerTout = document.querySelector(".afficherTout");
const filtrerObjets = document.querySelector(".afficherObjets");
const filtrerAppart = document.querySelector(".afficherAppart");
const filtrerHotels = document.querySelector(".afficherHotels");

//Ajout des listeners
filtrerTout.addEventListener("click", () => filtrerProjets(null));
filtrerObjets.addEventListener("click", () => filtrerProjets("Objets"));
filtrerAppart.addEventListener("click", () => filtrerProjets("Appartements"));
filtrerHotels.addEventListener("click", () => filtrerProjets("Hotels & restaurants"));