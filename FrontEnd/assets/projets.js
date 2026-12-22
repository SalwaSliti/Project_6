const reponse = await fetch("http://localhost:5678/api/works");
const works = await reponse.json();
console.log("Statut API :", reponse.status, reponse.ok);

console.log("Données reçues :", works);

const sectionGallery = document.querySelector(".gallery");

//Neutralise les caractères qui seraient interprétés comme du HTML
function echapperHTML(texte) {
    return texte
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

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

genererProjets(works);

//Création boutons : une entrée par id de catégorie
const conteneurBoutons = document.querySelector(".btn-filter");
const categories = new Map(
    works.map((projet) => [projet.category.id, projet.category.name])
);

conteneurBoutons.innerHTML = `
    <button>Tous</button>
    ${[...categories]
        .map(([id, nom]) => `<button data-category-id="${id}">${echapperHTML(nom)}</button>`)
        .join("")}
`;

//fonction qui filtre les catégories
function filtrerProjets(categorie) {
    const projetsFiltres = categorie === null
        ? works
        : works.filter((projet) => projet.category.id === categorie);

    genererProjets(projetsFiltres);
}

//Ajout des listeners
conteneurBoutons.querySelectorAll("button").forEach((bouton) => {
    bouton.addEventListener("click", () => {
        const id = bouton.dataset.categoryId;
        filtrerProjets(id === undefined ? null : Number(id));
    });
});