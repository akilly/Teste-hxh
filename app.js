document.addEventListener("DOMContentLoaded", () => {
  const btnFoge = document.getElementById("btnSecond"); // Killua
  const btnFix = document.getElementById("aceito");    // Gon

  // Botão que foge
  const moveButton = (e) => {
    // Previne o comportamento padrão do toque para não acionar o clique
    if (e.type === "touchstart") {
      e.preventDefault();
    }

    const rectFoge = btnFoge.getBoundingClientRect();
    const rectFix = btnFix.getBoundingClientRect();

    // Pega as coordenadas do mouse ou do primeiro toque na tela
    const triggerX = e.clientX ?? e.touches[0].clientX;
    const triggerY = e.clientY ?? e.touches[0].clientY;

    let baseRaio = 250; // raio normal
    let maxRaio = 400;  // raio máximo se perto da borda

    // Ajusta raio dependendo da proximidade das bordas
    let raioX = baseRaio;
    let raioY = baseRaio;
    const edgeMargin = 100; // Margem de segurança das bordas

    if (triggerX < edgeMargin || triggerX > window.innerWidth - edgeMargin) raioX = maxRaio;
    if (triggerY < edgeMargin || triggerY > window.innerHeight - edgeMargin) raioY = maxRaio;

    let newX, newY;
    let overlap = true;
    let attempts = 0;

    // Tenta encontrar uma nova posição que não sobreponha o outro botão
    while (overlap && attempts < 100) {
      attempts++;
      const offsetX = (Math.random() - 0.5) * 2 * raioX;
      const offsetY = (Math.random() - 0.5) * 2 * raioY;

      newX = triggerX + offsetX;
      newY = triggerY + offsetY;

      // Garante que o botão não saia da tela
      const maxX = window.innerWidth - rectFoge.width;
      const maxY = window.innerHeight - rectFoge.height;
      newX = Math.max(0, Math.min(newX, maxX));
      newY = Math.max(0, Math.min(newY, maxY));

      // Verifica se a nova posição sobrepõe o botão "Simmmm"
      overlap = !(
        newX + rectFoge.width < rectFix.left ||
        newX > rectFix.right ||
        newY + rectFoge.height < rectFix.top ||
        newY > rectFix.bottom
      );
    }

    // Aplica a nova posição ao botão
    btnFoge.style.position = "fixed";
    btnFoge.style.left = `${newX}px`;
    btnFoge.style.top = `${newY}px`;
  };

  // Adiciona os gatilhos para mouse (desktop) e toque (mobile)
  btnFoge.addEventListener("mouseenter", moveButton);
  btnFoge.addEventListener("touchstart", moveButton);

  // Click no botão que foge
  btnFoge.addEventListener("click", () => {
    alert("Essa opção não existe, você não tem escolha kk");
  });

  // Click no botão fixo
  btnFix.addEventListener("click", () => {
    window.open("aceito.html", "_self"); 
  });
});
