const modal = document.querySelector("#modal");

modal.querySelector(".js-close-modal").addEventListener("click", () => modal.close());

modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});
