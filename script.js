

function typeEffect() {
  const element = document.getElementById("typed");
  element.textContent = text.substring(0, index);

  if (index < text.length) {
    index++;
    setTimeout(typeEffect, 80);
  }
}

typeEffect();