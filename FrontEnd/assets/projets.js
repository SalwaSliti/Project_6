const reponse = await fetch("http://localhost:5678/api/works");
const works = await reponse.json();
console.log("Statut API :", reponse.status, reponse.ok);

console.log("Données reçues :", works);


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

//Boutons filtre

//Fonction qui transforme les caractères qui ont un sens spécial en HTML (>,< ou ") en texte
//l'ordre compte : remplacer & en premier
function echapperHTML(texte) {
    return texte
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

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