const formulaireConnexion = document.querySelector(".form-login");
const messageConnexion = document.querySelector(".login-message");


//Listener créé sur le bouton "submit"
formulaireConnexion.addEventListener("submit", async (event) => {
    event.preventDefault();
    messageConnexion.textContent = "";
    //FormData récupère les valeurs de form    
    const donneesFormulaire = new FormData(formulaireConnexion);
    const identifiants = {
        email: donneesFormulaire.get("email"),
        password: donneesFormulaire.get("password")
    };
    // Le try/catch permet d'afficher un message si l'API est inaccessible.
    try {
        //Envoie les identifiants renseignés à l'API
        const reponse = await fetch("http://localhost:5678/api/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(identifiants)
        });

        if (reponse.status === 404) {
            messageConnexion.textContent = "Utilisateur inexistant";
            return;
        }
        if (reponse.status === 401) {
            messageConnexion.textContent = "Adresse e-mail ou mot de passe incorrect";
            return;
        }
        if (!reponse.ok) {
            messageConnexion.textContent = "La connexion est momentanément indisponible.";
            return;
        }

        const resultat = await reponse.json();

        if (!resultat.token) {
            messageConnexion.textContent = "La réponse du serveur est invalide.";
            return;
        }

        //Stocke le token et renvoie à la page index si connexion ok
        localStorage.setItem("token", resultat.token);
        window.location.href = "./index.html";

        //Gère les erreurs si le serveur ne répond pas
    } catch (erreur) {
        console.error("Erreur lors de la connexion :", erreur);
        messageConnexion.textContent =
            "La connexion est momentanément indisponible. Veuillez réessayer ultérieurement.";
    }
});


