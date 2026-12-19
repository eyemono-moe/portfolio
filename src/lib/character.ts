const model = document.querySelector<HTMLImageElement>(".model");
const art = document.querySelector<HTMLElement>(".art");
if (model && art) setupCharacter(model, art);

function setupCharacter(model: HTMLImageElement, art: HTMLElement) {
  let pixels: ImageData | undefined,
    hover = false,
    pinned = false,
    kind = "";
  function hit(e: MouseEvent) {
    if (!pixels) {
      if (!model.naturalWidth) return false;
      const c = document.createElement("canvas");
      c.width = 360;
      c.height = Math.round((360 * model.naturalHeight) / model.naturalWidth);
      const ctx = c.getContext("2d");
      if (!ctx) return true;
      ctx.drawImage(model, 0, 0, c.width, c.height);
      pixels = ctx.getImageData(0, 0, c.width, c.height);
    }
    const r = model.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) * pixels.width) / r.width),
      y = Math.floor(((e.clientY - r.top) * pixels.height) / r.height);
    return pixels.data[(y * pixels.width + x) * 4 + 3] > 50;
  }
  function paint() {
    art.classList.toggle("mesh", pinned || hover);
    model.setAttribute("aria-pressed", String(pinned || hover));
  }
  model.onpointermove = (e) => {
    if (e.pointerType !== "mouse") return;
    hover = hit(e);
    model.style.cursor = hover ? "pointer" : "default";
    paint();
  };
  model.onpointerleave = () => {
    hover = false;
    paint();
  };
  model.onpointerdown = (e) => {
    kind = e.pointerType;
  };
  model.onclick = (e) => {
    if (!e.detail || (kind !== "mouse" && hit(e))) {
      hover = false;
      pinned = !pinned;
      paint();
    }
  };
  model.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!e.repeat) model.click();
    }
    if (e.key === "Escape") {
      pinned = false;
      hover = false;
      paint();
    }
  };
}
