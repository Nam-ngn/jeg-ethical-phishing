async function sendData() {
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzGZDCjTNwXOkzJKx5VHOCUtLwtLQ1mGJpY2gcZAjKJj0_23tnAO4N7axdFlX6WnOy6uw/exec";

    const email = document.getElementById("email").value.trim();
    const status = document.getElementById("status");

    console.log("Email saisi :", email);

    const single = document.querySelector('.single');

    if (!email) {
        if (single) single.classList.add('error');
        return false;
    }

    if (single) single.classList.remove('error');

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
        if (status) status.textContent = "Erreur réseau";
        console.error(e);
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