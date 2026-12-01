"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const urlParams = new URLSearchParams(window.location.search);
  const imageTitle = urlParams.get("image");
  const exhibitionId = parseInt(urlParams.get("exhibition"), 10);

  if (!imageTitle || Number.isNaN(exhibitionId)) {
    showImageNotFound();
    return;
  }

  fetch("resources/exhibitions.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to load exhibitions (" + response.status + ")");
      }
      return response.json();
    })
    .then((data) => {
      const selectedExhibition = data.find(
        (exhibit) => exhibit.id === exhibitionId
      );
      const selectedImage =
        selectedExhibition &&
        selectedExhibition.images.find((image) => image.title === imageTitle);

      if (!selectedImage) {
        showImageNotFound();
        return;
      }

      document.getElementById("imageTitle").textContent = selectedImage.title;
      document.getElementById("imageYear").textContent = selectedImage.year;
      document.getElementById("imageSize").textContent = selectedImage.size;

      const imageElement = document.getElementById("displayedImage");
      imageElement.hidden = false;
      imageElement.src = selectedImage.path;
      imageElement.alt = selectedImage.title;

      const backLink = document.createElement("a");
      backLink.textContent = "Back to Exhibition";
      backLink.href = "exhibition.html?exhibition=" + selectedExhibition.id;
      document.getElementById("backLinkContainer").appendChild(backLink);
    })
    .catch((error) => {
      console.error("Error fetching image data:", error);
      showImageNotFound();
    });
});

function showImageNotFound() {
  const title = document.getElementById("imageTitle");
  const year = document.getElementById("imageYear");
  const size = document.getElementById("imageSize");
  const image = document.getElementById("displayedImage");
  const backLinkContainer = document.getElementById("backLinkContainer");

  if (title) {
    title.textContent = "Not found";
  }
  if (year) {
    year.hidden = true;
  }
  if (size) {
    size.hidden = true;
  }
  if (image) {
    image.removeAttribute("src");
    image.alt = "";
    image.hidden = true;
  }
  if (backLinkContainer && !backLinkContainer.querySelector("a")) {
    const link = document.createElement("a");
    link.href = "index.html";
    link.textContent = "Back to the start page";
    backLinkContainer.appendChild(link);
  }
}
