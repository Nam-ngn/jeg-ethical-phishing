async function sendData() {
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzGZDCjTNwXOkzJKx5VHOCUtLwtLQ1mGJpY2gcZAjKJj0_23tnAO4N7axdFlX6WnOy6uw/exec";

    const email = document.getElementById("email").value.trim();
    const status = document.getElementById("status");

    console.log("Email saisi :", email);

    if (!email) {
        if (status) status.textContent = "Champ requis";
        return;
    }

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