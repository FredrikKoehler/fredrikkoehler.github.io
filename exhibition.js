"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const exhibitionName = document.getElementById("exhibitionName");
  const exhibitionYear = document.getElementById("exhibitionYear");
  const exhibitionGallery = document.querySelector(".exhibition-image-gallery");

  fetch("resources/exhibitions.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to load exhibitions (" + response.status + ")");
      }
      return response.json();
    })
    .then((data) => {
      const urlParams = new URLSearchParams(window.location.search);
      const exhibitionId = parseInt(urlParams.get("exhibition"), 10);
      const selectedExhibition = data.find(
        (exhibit) => exhibit.id === exhibitionId
      );

      if (!selectedExhibition) {
        showExhibitionNotFound();
        return;
      }

      exhibitionName.textContent = selectedExhibition.exhibition_name;
      exhibitionYear.textContent = selectedExhibition.exhibition_year;

      // Loop through each exhibition object in the JSON data
      selectedExhibition.images.forEach((image) => {
        const li = document.createElement("li");
        const link = document.createElement("a"); // Create an anchor element
        const img = document.createElement("img");
        const overlay = document.createElement("div");
        const title_image = document.createElement("p");
        const year = document.createElement("p");
        const size = document.createElement("p");

        img.src = image.path;
        img.alt = image.title;

        title_image.textContent = image.title;
        year.textContent = image.year;
        size.textContent = image.size;

        overlay.classList.add("overlay");

        overlay.appendChild(title_image);
        //overlay.appendChild(year);
        //overlay.appendChild(size);

        // overlay.appendChild(description);

        //link.href = `${img.src}`; // Should for now link to the image path
        const exhibitionID = selectedExhibition.id;
        link.href = `image.html?exhibition=${exhibitionID}&image=${encodeURIComponent(image.title)}`;
        link.appendChild(img); // Place the image inside the link
        link.appendChild(overlay); // Place the overlay inside the link

        li.appendChild(link); // Place the link within the list item

        exhibitionGallery.appendChild(li);
      });
    })
    .catch((error) => {
      console.error("Error fetching gallery data:", error);
      showExhibitionNotFound();
    });
});

function showExhibitionNotFound() {
  const exhibitionName = document.getElementById("exhibitionName");
  const exhibitionYear = document.getElementById("exhibitionYear");
  const exhibitionGallery = document.querySelector(".exhibition-image-gallery");
  const section = document.getElementById("exhibitions");

  if (exhibitionName) {
    exhibitionName.textContent = "Not found";
  }
  if (exhibitionYear) {
    exhibitionYear.textContent = "";
    exhibitionYear.hidden = true;
  }
  if (exhibitionGallery) {
    exhibitionGallery.replaceChildren();
  }
  if (!section || section.querySelector("[data-not-found]")) {
    return;
  }

  const message = document.createElement("p");
  message.dataset.notFound = "true";
  const link = document.createElement("a");
  link.href = "index.html";
  link.textContent = "Back to the start page";
  message.append(link);

  const container = section.querySelector(".container");
  (container || section).prepend(message);
}
