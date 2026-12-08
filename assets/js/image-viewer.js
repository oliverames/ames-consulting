let wiredViewer = false;
let wiredAssetProtection = false;

function buildViewerDialog() {
  const dialog = document.createElement("dialog");
  dialog.id = "image-viewer";
  dialog.setAttribute("aria-labelledby", "image-viewer-title");

  const article = document.createElement("article");
  article.className = "image-viewer-content";

  const header = document.createElement("header");

  const title = document.createElement("h2");
  title.id = "image-viewer-title";
  title.className = "visually-hidden";
  title.textContent = "Image viewer";

  const closeButton = document.createElement("button");
  closeButton.id = "image-viewer-close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Close image viewer");
  closeButton.innerHTML = '<span aria-hidden="true">×</span>';

  header.append(title, closeButton);

  const figure = document.createElement("figure");

  const previousButton = document.createElement("button");
  previousButton.id = "image-viewer-previous";
  previousButton.className = "image-viewer-nav image-viewer-nav--previous";
  previousButton.type = "button";
  previousButton.setAttribute("aria-label", "Previous image");
  previousButton.innerHTML = '<span aria-hidden="true">←</span>';

  const image = document.createElement("img");
  image.id = "image-viewer-image";
  image.className = "protected-asset";
  image.alt = "";
  image.setAttribute("draggable", "false");

  const caption = document.createElement("figcaption");
  caption.id = "image-viewer-caption";
  caption.setAttribute("role", "status");
  caption.setAttribute("aria-live", "polite");
  caption.setAttribute("aria-atomic", "true");

  const captionLabel = document.createElement("span");
  captionLabel.className = "image-viewer-caption__label";

  const captionCount = document.createElement("span");
  captionCount.className = "image-viewer-caption__count";

  caption.append(captionLabel, captionCount);

  const nextButton = document.createElement("button");
  nextButton.id = "image-viewer-next";
  nextButton.className = "image-viewer-nav image-viewer-nav--next";
  nextButton.type = "button";
  nextButton.setAttribute("aria-label", "Next image");
  nextButton.innerHTML = '<span aria-hidden="true">→</span>';

  figure.append(previousButton, image, nextButton, caption);
  article.append(header, figure);
  dialog.append(article);

  return dialog;
}

export function ensureViewerDialog() {
  if (document.getElementById("image-viewer")) {
    return;
  }
  document.body.append(buildViewerDialog());
}

export function decorateContentMedia(container) {
  if (!container) return;
  container.querySelectorAll("img").forEach((image) => {
    if (image.closest("#image-viewer")) return;
    if (image.dataset.noZoom != null) return;
    if (image.closest("a")) return;
    if (!image.alt?.trim() && !image.getAttribute("aria-label")?.trim()) return;

    image.classList.add("zoomable-image", "protected-asset");
    image.dataset.protectedAsset = "image";
    image.setAttribute("draggable", "false");
    image.style.webkitUserDrag = "none";

    if (!image.hasAttribute("loading")) {
      image.loading = "lazy";
    }

    if (!image.hasAttribute("decoding")) {
      image.decoding = "async";
    }

    if (!image.hasAttribute("referrerpolicy")) {
      image.referrerPolicy = "no-referrer";
    }

    if (!image.hasAttribute("tabindex")) {
      image.tabIndex = 0;
    }

    if (!image.hasAttribute("role")) {
      image.setAttribute("role", "button");
    }

    if (!image.hasAttribute("aria-label")) {
      const accessibleLabel = image.alt?.trim()
        ? `Open larger image: ${image.alt.trim()}`
        : "Open larger image";
      image.setAttribute("aria-label", accessibleLabel);
    }
  });
}

function isProtectedAssetTarget(target) {
  return Boolean(target.closest(".protected-asset, #image-viewer-image"));
}

export function wireImageViewer() {
  if (wiredViewer) return;

  const viewer = document.getElementById("image-viewer");
  const closeButton = document.getElementById("image-viewer-close");
  const viewerImage = document.getElementById("image-viewer-image");
  const viewerCaption = document.getElementById("image-viewer-caption");
  const previousButton = document.getElementById("image-viewer-previous");
  const nextButton = document.getElementById("image-viewer-next");
  const captionLabel = viewerCaption?.querySelector(".image-viewer-caption__label");
  const captionCount = viewerCaption?.querySelector(".image-viewer-caption__count");

  if (
    !(viewer instanceof HTMLDialogElement) ||
    !(viewerImage instanceof HTMLImageElement) ||
    !viewerCaption
  ) {
    return;
  }

  wiredViewer = true;
  let activeImages = [];
  let activeIndex = -1;

  const showImage = (index) => {
    if (!activeImages.length) return;
    activeIndex = (index + activeImages.length) % activeImages.length;
    const sourceImage = activeImages[activeIndex];
    viewerImage.src = sourceImage.src;
    viewerImage.alt = sourceImage.alt || "Image preview";
    const figureCaption = sourceImage.closest("figure")?.querySelector("figcaption")?.textContent?.trim();
    if (captionLabel) captionLabel.textContent = figureCaption || sourceImage.alt || sourceImage.getAttribute("title") || "";
    if (captionCount) captionCount.textContent = `${activeIndex + 1} of ${activeImages.length}`;
    const hasMultiple = activeImages.length > 1;
    if (previousButton instanceof HTMLButtonElement) previousButton.hidden = !hasMultiple;
    if (nextButton instanceof HTMLButtonElement) nextButton.hidden = !hasMultiple;
  };

  const openViewer = (sourceImage) => {
    const gallery = sourceImage.closest("[data-gallery], .media-grid, .photo-gallery") || sourceImage.closest("main, article");
    activeImages = [...gallery.querySelectorAll("img.zoomable-image")];
    activeIndex = activeImages.indexOf(sourceImage);
    showImage(activeIndex);
    document.documentElement.classList.add("has-open-dialog");
    viewer.showModal();
  };

  const closeViewer = () => {
    viewer.close();
    document.documentElement.classList.remove("has-open-dialog");
    viewerImage.removeAttribute("src");
    viewerImage.alt = "";
    if (captionLabel) captionLabel.textContent = "";
    if (captionCount) captionCount.textContent = "";
    activeImages = [];
    activeIndex = -1;
  };

  closeButton?.addEventListener("click", closeViewer);
  previousButton?.addEventListener("click", () => showImage(activeIndex - 1));
  nextButton?.addEventListener("click", () => showImage(activeIndex + 1));

  viewer.addEventListener("click", (event) => {
    const protectedControl = event.target.closest(
      "#image-viewer-image, #image-viewer-close, .image-viewer-nav, #image-viewer-caption",
    );
    if (!protectedControl) closeViewer();
  });

  viewer.addEventListener("cancel", () => {
    document.documentElement.classList.remove("has-open-dialog");
    viewerImage.removeAttribute("src");
    viewerImage.alt = "";
    if (captionLabel) captionLabel.textContent = "";
    if (captionCount) captionCount.textContent = "";
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const image = target.closest(".zoomable-image");
    if (!(image instanceof HTMLImageElement)) return;

    event.preventDefault();
    openViewer(image);
  });

  document.addEventListener("keydown", (event) => {
    if (viewer.open && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      showImage(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
      return;
    }
    const target = event.target;
    if (!(target instanceof HTMLImageElement)) return;
    if (!target.classList.contains("zoomable-image")) return;
    if (event.key !== "Enter" && event.key !== " ") return;

    event.preventDefault();
    openViewer(target);
  });
}

export function wireAssetProtection() {
  if (wiredAssetProtection) return;
  wiredAssetProtection = true;

  document.addEventListener("dragstart", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (isProtectedAssetTarget(target)) {
      event.preventDefault();
    }
  });
}

function autoInit() {
  ensureViewerDialog();

  document
    .querySelectorAll("main, article, [data-zoomable]")
    .forEach((container) => decorateContentMedia(container));

  wireImageViewer();
  wireAssetProtection();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", autoInit, { once: true });
} else {
  autoInit();
}
