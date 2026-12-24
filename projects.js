const projects = {
  victorian: {
    title: "Vintage Victorian",
    category: "01 / Illustration & history",
    description: "A historical fashion study exploring Victorian-inspired silhouettes, lace, layered garments and the transformation of found materials.",
    images: [
      [6, "Final look"], [7, "Concept essence"], [1, "Visual research"],
      [2, "Materials used"], [3, "Technique study"], [4, "Design development"], [5, "Final design sketch"]
    ]
  },
  menswear: {
    title: "Monastic Echoes",
    category: "02 / Menswear",
    description: "A menswear concept drawing on Tibetan monasteries, sacred symbols and ceremonial dress, developed through mood, trend and silhouette studies.",
    images: [
      [5, "Monastic Echoes"], [1, "Mood board"], [2, "Trend board"], [3, "Concept board"],
      [4, "Client board"], [6, "Rituals & Mantras"], [7, "Windows of Wisdom"],
      [8, "Protection"], [9, "Spirituality"], [10, "Discipline"]
    ]
  },
  siren: {
    title: "Synthetic Siren",
    category: "03 / Experimental couture",
    description: "An experimental couture project inspired by oceanic forms and discarded materials, tracing the process from concept and material exploration to finished looks.",
    images: [
      [10, "Second look"], [9, "First look"], [4, "Concept"], [11, "Mood board"],
      [8, "Materials used"], [7, "Material study"], [5, "Experimentation & techniques"],
      [6, "Surface experimentation"], [12, "Sketches & design evolution"],
      [3, "Avant-garde"], [13, "Technical sheet"], [1, "Ready to wear"], [2, "Sketch studies"]
    ]
  },
  moonstitched: {
    title: "Moonstitched",
    category: "04 / Avant-garde",
    description: "An avant-garde look inspired by Van Gogh’s swirling brushwork and sunflowers, combining reclaimed denim, lace and stitched textile fragments.",
    images: [
      [3, "Final look on model"], [4, "Final look"], [5, "Final illustration"],
      [2, "Concept & research"], [6, "Making process"], [9, "Techniques used"],
      [10, "Layering & construction"], [1, "Avant-garde"], [7, "Ready to wear"], [8, "Ready to wear studies"]
    ]
  }
};

const keys = Object.keys(projects);
const key = new URLSearchParams(location.search).get("project");
const project = Object.hasOwn(projects, key) ? projects[key] : null;
const gallery = document.getElementById("gallery");
const dialog = document.getElementById("lightbox");
let activeImage = 0;
let opener = null;

function imagePath(number) {
  return `assets/${key}/${String(number).padStart(2, "0")}.webp`;
}

function showImage(index) {
  activeImage = (index + project.images.length) % project.images.length;
  const [number, caption] = project.images[activeImage];
  const image = document.getElementById("lightbox-image");
  image.src = imagePath(number);
  image.alt = `${project.title} — ${caption}`;
  document.getElementById("lightbox-count").textContent = `${activeImage + 1} / ${project.images.length}`;
  document.getElementById("lightbox-caption").textContent = caption;
}

if (project) {
  document.title = `${project.title} — Rupsha Mukherjee`;
  document.getElementById("project-title").textContent = project.title;
  document.getElementById("project-category").textContent = project.category;
  document.getElementById("project-description").textContent = project.description;

  project.images.forEach(([number, caption], index) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item";
    const button = document.createElement("button");
    button.className = "gallery-button";
    button.type = "button";
    button.setAttribute("aria-label", `Enlarge ${caption}`);
    const image = document.createElement("img");
    image.src = imagePath(number);
    image.alt = `${project.title} — ${caption}`;
    image.loading = index === 0 ? "eager" : "lazy";
    image.decoding = "async";
    const captionElement = document.createElement("figcaption");
    captionElement.className = "gallery-caption";
    captionElement.textContent = `${String(index + 1).padStart(2, "0")} / ${caption}`;
    button.append(image);
    figure.append(button, captionElement);
    gallery.append(figure);
    button.addEventListener("click", () => {
      opener = button;
      showImage(index);
      dialog.showModal();
    });
  });

  const nextKey = keys[(keys.indexOf(key) + 1) % keys.length];
  const nextLink = document.createElement("a");
  nextLink.href = `project.html?project=${nextKey}`;
  const label = document.createElement("span");
  label.className = "eyebrow";
  label.textContent = "Next project";
  const title = document.createElement("strong");
  title.textContent = `${projects[nextKey].title} ↗`;
  nextLink.append(label, title);
  document.getElementById("next-project").append(nextLink);
} else {
  document.getElementById("project-title").textContent = "Project not found";
  document.getElementById("project-description").textContent = "Use All projects to return to the portfolio.";
  document.getElementById("next-project").hidden = true;
}

document.getElementById("close-viewer").addEventListener("click", () => dialog.close());
document.getElementById("prev-image").addEventListener("click", () => showImage(activeImage - 1));
document.getElementById("next-image").addEventListener("click", () => showImage(activeImage + 1));
dialog.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showImage(activeImage + (event.key === "ArrowLeft" ? -1 : 1));
  }
});
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  if (opener) opener.focus();
});
