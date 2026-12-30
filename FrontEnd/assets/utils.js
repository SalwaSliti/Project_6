//Fonction qui transforme les caractères qui ont un sens spécial en HTML (>,< ou ") en texte
//l'ordre compte : remplacer & en premier
export function echapperHTML(texte) {
    return texte
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}