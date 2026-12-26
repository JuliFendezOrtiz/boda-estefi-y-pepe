(() => {
  const config = window.WEDDING_CONFIG || {};
  const isReady = (value) => typeof value === "string" && /^https?:\/\//i.test(value);

  document.querySelectorAll(".rsvp-link").forEach((link) => {
    if (isReady(config.formUrl)) {
      link.href = config.formUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.href = "#configurar-enlaces";
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const notice = document.querySelector("#configurar-enlaces");
        notice.hidden = false;
        window.setTimeout(() => { notice.hidden = true; }, 4500);
      });
    }
  });

  document.querySelectorAll(".maps-link").forEach((link) => {
    if (isReady(config.mapsUrl)) {
      link.href = config.mapsUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.href = "#configurar-enlaces";
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const notice = document.querySelector("#configurar-enlaces");
        notice.hidden = false;
        window.setTimeout(() => { notice.hidden = true; }, 4500);
      });
    }
  });

  const params = new URLSearchParams(window.location.search);
  const names = params.get("para");
  if (names) {
    const cleanNames = names.split(",").map((name) => name.trim()).filter(Boolean).join(" y ");
    if (cleanNames) {
      document.title = `Invitación para ${cleanNames} · Estefi & Pepe`;
      const note = document.querySelector(".hero-note");
      note.textContent = `${cleanNames}, nos encantaría compartir este día con vosotros.`;
    }
  }
})();