document.addEventListener("DOMContentLoaded", () => {
  const loading = document.querySelector("#loading");
  const instructions = document.querySelector("#instructions");
  const status = document.querySelector("#tracking-status");
  const statusText = document.querySelector("#status-text");
  const errorMessage = document.querySelector("#error-message");
  const scene = document.querySelector("a-scene");
  const target = document.querySelector("#card-target");

  // A cena foi carregada: escondemos a tela inicial.
  scene.addEventListener("loaded", () => {
    setTimeout(() => loading.classList.add("hidden"), 500);
  });

  // O MindAR encontrou o cartão.
  target.addEventListener("targetFound", () => {
    status.classList.remove("lost");
    status.classList.add("found");
    statusText.textContent = "Cartão detectado • tracking ativo";
    instructions.style.opacity = "0";
  });

  // O MindAR perdeu temporariamente o cartão.
  target.addEventListener("targetLost", () => {
    status.classList.remove("found");
    status.classList.add("lost");
    statusText.textContent = "Cartão não detectado";
    instructions.style.opacity = "1";
  });

  // Caso o navegador bloqueie câmera ou a cena não consiga iniciar.
  window.addEventListener("error", (event) => {
    const msg = String(event.message || "");
    if (/camera|permission|mindar|webgl/i.test(msg)) {
      errorMessage.hidden = false;
    }
  });

  // Pequeno efeito de entrada nos cartões para reforçar o uso de Position/Rotation/Scale.
  document.querySelectorAll(".info-card").forEach((card, index) => {
    card.setAttribute("animation__scale", {
      property: "scale",
      from: "0.92 0.92 0.92",
      to: "1 1 1",
      dur: 650 + index * 100,
      easing: "easeOutElastic"
    });
  });
});
