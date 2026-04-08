let firing = false;

export const backendEvents = {
  emitDown() {
    if (typeof window === "undefined" || firing) return;
    firing = true;
    window.dispatchEvent(new CustomEvent("backend:down"));
    requestAnimationFrame(() => (firing = false));
  },
  onDown(cb: () => void) {
    const h = () => cb();
    if (typeof window !== "undefined")
      window.addEventListener("backend:down", h);
    return () => window.removeEventListener("backend:down", h);
  },
};
