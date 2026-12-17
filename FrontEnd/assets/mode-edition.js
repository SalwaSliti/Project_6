const lienConnexion = document.querySelector('#lien-connexion');
const token = window.localStorage.getItem("token");

if (token) {
  lienConnexion.textContent = "logout";
  modeEdition();  
  document.querySelector('.btn-filter').hidden = true;
  ajouterLienModifier();
}

lienConnexion.addEventListener("click", (event) => {
    if (token) {
        event.preventDefault();
        window.localStorage.removeItem("token");
        window.location.href = "./index.html";
    }
});

function modeEdition() {
  //Bandeau noir
  const bandeauEdition = document.createElement("div");
  bandeauEdition.classList.add("bandeau-edition");

  const imageBandeau = document.createElement("img");
  imageBandeau.src = "./assets/icons/edition.png";
  imageBandeau.alt = "";

  const texteBandeau = document.createElement("p");
  texteBandeau.textContent = "Mode édition";

  bandeauEdition.append(imageBandeau, texteBandeau);
  document.body.prepend(bandeauEdition);
};

function ajouterLienModifier() {
  //Icône "modifier"
  const portfolio = document.querySelector("#portfolio");
  const titreProjets = portfolio.querySelector("h2");

  const titrePortfolio = document.createElement("div");
  titrePortfolio.classList.add("titre-portfolio");

  titreProjets.replaceWith(titrePortfolio);
  titrePortfolio.append(titreProjets);

  const iconeModifier = document.createElement("i");
  iconeModifier.classList.add("fa-regular", "fa-pen-to-square");

  const lienModifier = document.createElement("a");
  lienModifier.href = "./assets/modale.html";
  lienModifier.textContent = "modifier"
  lienModifier.classList.add("lien-modifier");

  
  
  titrePortfolio.append(lienModifier);
  lienModifier.prepend(iconeModifier);

  
};


