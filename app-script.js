async function sendData() {
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzGZDCjTNwXOkzJKx5VHOCUtLwtLQ1mGJpY2gcZAjKJj0_23tnAO4N7axdFlX6WnOy6uw/exec";

    const email = document.getElementById("email").value.trim();
    const status = document.getElementById("status");
    const single = document.querySelector('.single');

    console.log("Email saisi :", email);

    if (!email) {
        if (single) single.classList.add('error');
        return false;
    }
    if (single) single.classList.remove('error');

    // Désactiver boutons + lancer la barre
    const btns = document.querySelectorAll('.next, .create');
    btns.forEach(b => { b.disabled = true; b.style.opacity = '0.6'; });
    const loader = document.getElementById('loaderBar');
    if (loader) loader.classList.add('running');

    const formData = new URLSearchParams();
    formData.append("email", email);

    try {
        const res = await fetch(SCRIPT_URL, {
            method: "POST",
            body: formData
        });
        const text = await res.text();
        if (status) status.textContent = (text === "OK") ? "Envoyé !" : ("Erreur: " + text);
        console.log("Réponse Apps Script :", text);
    } catch (e) {
        // En cas d'erreur réseau : réactiver les boutons + stopper la barre
        if (status) status.textContent = "Erreur réseau";
        btns.forEach(b => { b.disabled = false; b.style.opacity = ''; });
        if (loader) loader.classList.remove('running');
        console.error(e);
        return false;
    }
}

document.addEventListener('DOMContentLoaded', () => {
  const emailInput = document.getElementById('email');

  // Supprime le popup natif du navigateur (requis + type email)
  if (emailInput) {
    emailInput.addEventListener('invalid', (e) => e.preventDefault());
  }

  // Entrée clavier → même comportement que le bouton Suivant
  if (emailInput) {
    emailInput.addEventListener('keydown', async (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const ok = await sendData();
        if (ok !== false) window.location.href = 'account.html';
      }
    });
  }
});

