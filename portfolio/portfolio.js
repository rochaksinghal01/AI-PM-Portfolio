const screenshotDialog = document.querySelector("dialog");
const dialogImage = screenshotDialog.querySelector("img");
let activeScreenshot;

for (const project of document.querySelectorAll(".project")) {
  const screenshot = project.querySelector(".screenshot");
  const image = screenshot.querySelector("img");
  const gallery = project.querySelector(".gallery");

  gallery?.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-src]");
    if (!button) return;
    gallery.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    screenshot.href = button.dataset.src;
    image.src = button.dataset.src;
    image.alt = button.dataset.alt;
  });

  screenshot.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    activeScreenshot = screenshot;
    dialogImage.src = screenshot.href;
    dialogImage.alt = image.alt;
    screenshotDialog.showModal();
  });
}

screenshotDialog.addEventListener("close", () => activeScreenshot?.focus());

function openLinkedCase() {
  const caseStudy = [...document.querySelectorAll("details.case")]
    .find((item) => "#" + item.id === window.location.hash);
  if (caseStudy) caseStudy.open = true;
}
window.addEventListener("hashchange", openLinkedCase);
openLinkedCase();
