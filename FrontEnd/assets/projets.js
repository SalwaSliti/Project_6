let projets = window.localStorage.getItem("works");
if (projets === null){
    
const reponse = await fetch("http://localhost:5678/api/works");
projets = await reponse.json();
console.log("Statut API :", reponse.status, reponse.ok);

}
console.log("Données reçues :", projets);
