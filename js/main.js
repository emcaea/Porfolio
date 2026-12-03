// JS scripts placed here
const dialog = document.querySelector("#art-dialog");

if (dialog) {
  const largeArt = dialog.querySelector(".large-art");
  const title = dialog.querySelector("#art-title");
  const description = dialog.querySelector("#art-description");
  const projectLink = dialog.querySelector("#project-link");

  document.querySelectorAll(".artwork").forEach((button) => {
    button.setAttribute("aria-label", "View " + button.dataset.title);
    button.addEventListener("click", () => {
      largeArt.replaceChildren(button.firstElementChild.cloneNode(true));
      title.textContent = button.dataset.title;
      description.textContent = button.dataset.description;

      const url = button.dataset.url;
      projectLink.hidden = !url;
      if (url) projectLink.href = url;
      else projectLink.removeAttribute("href");

      dialog.showModal();
    });
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
