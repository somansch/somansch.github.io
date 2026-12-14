// A click on an integration's picture shows it large. Without this script the
// link simply opens the picture.
const dialog = document.querySelector("#picture");
const image = dialog.querySelector("img");
const title = dialog.querySelector(".picture-title");

document.querySelector(".catalog").addEventListener("click", (event) => {
  const link = event.target.closest("a.shot");
  // A new tab or window stays the browser's business.
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.button) return;
  event.preventDefault();
  title.textContent = link.dataset.name;
  image.alt = link.querySelector("img").alt;
  image.width = link.dataset.width;
  image.height = link.dataset.height;
  // The small picture fills the place until the large one is there.
  image.style.backgroundImage = `url("${link.querySelector("img").currentSrc}")`;
  image.src = link.href;
  dialog.showModal();
});

// The close button, and any click that is not on the picture or its title.
dialog.addEventListener("click", (event) => {
  if (event.target.closest("button") || !event.target.closest("img, .picture-title")) dialog.close();
});
dialog.addEventListener("close", () => {
  image.removeAttribute("src");
  image.style.backgroundImage = "";
});
