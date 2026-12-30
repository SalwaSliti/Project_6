import { afficherGalerieModale } from "./modale.js";
import { echapperHTML } from "./utils.js";
const reponse = await fetch("http://localhost:5678/api/works");
const works = await reponse.json();


//Fonction de génération des projets sur la page du site
function genererProjets(projets) {
    sectionGallery.innerHTML = projets
        .map((projet) => `
            <figure data-id="${projet.id}">
                <img src="${echapperHTML(projet.imageUrl)}" alt="">
                <figcaption>${echapperHTML(projet.title)}</figcaption>
            </figure>
        `)
        .join("");
}

const sectionGallery = document.querySelector(".gallery");
genererProjets(works);
afficherGalerieModale(works);

//Boutons filtre
//Création boutons
const conteneurBoutons = document.querySelector(".btn-filter");
const categories = [
    ...new Map(works.map((projet) => [projet.category.id, projet.category])).values()
];

conteneurBoutons.innerHTML = `
<button>Tous</button>
${categories
        .map((categorie) => `<button data-category-id="${categorie.id}">${echapperHTML(categorie.name)}</button>`)
        .join("")}
`;

//fonction qui filtre les catégories
function filtrerProjets(categorie) {
    let projetsFiltres;

    if (categorie === null) {
        projetsFiltres = works;
    } else {
        projetsFiltres = works.filter((projet) => projet.category.id === categorie);
    }
    sectionGallery.innerHTML = "";
    genererProjets(projetsFiltres);
}

//Ajout des listeners
conteneurBoutons.querySelectorAll("button").forEach((bouton) => {
    bouton.addEventListener("click", () => {
        const id = bouton.dataset.categoryId;
        filtrerProjets(id === undefined ? null : Number(id));
    });
});