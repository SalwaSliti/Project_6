const lienConnexion = document.querySelector("#lien-connexion");
const token = localStorage.getItem("token");

if (token) {
  activerModeConnecte();
}

function activerModeConnecte() {
  lienConnexion.textContent = "logout";
  lienConnexion.addEventListener("click", deconnecter);
  document.querySelector(".btn-filter").hidden = true;
  afficherBandeauEdition();
  ajouterLienModifier();
}

function deconnecter(event) {
  event.preventDefault();
  localStorage.removeItem("token");
  window.location.href = "./index.html";
}

function afficherBandeauEdition() {
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<div class="bandeau-edition">
      <i class="fa-regular fa-pen-to-square"></i>
      <p>Mode édition</p>
    </div>`
  );
}

function ajouterLienModifier() {
  const titreProjets = document.querySelector("#portfolio h2");

  titreProjets.insertAdjacentHTML(
    "beforebegin",
    `<div class="titre-portfolio">
      <a href="#modal" class="lien-modifier">
        <i class="fa-regular fa-pen-to-square"></i>modifier
      </a>
    </div>`
  );

  // Place le titre existant dans le nouveau conteneur, avant le lien
  titreProjets.previousElementSibling.prepend(titreProjets);

  const lienModifier = document.querySelector(".lien-modifier");
  const modal = document.querySelector("#modal");

  lienModifier.addEventListener("click", (event) => {
    event.preventDefault();
    modal.showModal();
  });
}