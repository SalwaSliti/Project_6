import { echapperHTML } from "./utils.js";
const modal = document.querySelector('#modal');

modal.querySelector(".js-close-modal").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
});

export function afficherGalerieModale(works) {
    document.querySelector('.modal-gallery').innerHTML = works
        .map(({ id, imageUrl, title }) => `
            <figure data-id="${id}">
                <img src="${echapperHTML(imageUrl)}" alt="${echapperHTML(title)}">
                <i class="fa-solid fa-trash-can"></i>
            </figure>
        `)
        .join("");
}