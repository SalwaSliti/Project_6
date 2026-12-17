const lienConnexion = document.querySelector('#lien-connexion');
const token = window.localStorage.getItem("token");

if (token) {
  lienConnexion.textContent = "logout";
  modeEdition();
} else {
  lienConnexion.textContent = "login";
}

lienConnexion.addEventListener("click", (event) => {
    if (token) {
        event.preventDefault();
        window.localStorage.removeItem("token");
        window.location.href = "./index.html";
    }
});

function modeEdition() {
  const bandeauEdition = document.createElement("div");
  bandeauEdition.classList.add("bandeau-edition");

  const imageBandeau = document.createElement("img");
  imageBandeau.src = "./assets/icons/edition.png";
  imageBandeau.alt = ""; // L’image est décorative

  const texteBandeau = document.createElement("p");
  texteBandeau.textContent = "Mode édition";

  bandeauEdition.append(imageBandeau, texteBandeau);
  document.body.prepend(bandeauEdition);
}