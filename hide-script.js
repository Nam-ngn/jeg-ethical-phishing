 // Afficher ou masquer le mot de passe
function showPassword(checkbox) {
    const showPasswordCheckbox = document.getElementById('option1');
    const passwordInput = document.getElementById('password');

    showPasswordCheckbox.addEventListener('change', function() {
        if (this.checked) {
            passwordInput.type = 'text';
        } else {
            passwordInput.type = 'password';
        }
    });
}

// Barre de chargement à l'arrivée sur la page
document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loaderBar');
    if (loader) {
        loader.classList.add('running');
        // Arrête après 2 cycles (~3.2s)
        setTimeout(() => loader.classList.remove('running'), 800);
    }
});

document.addEventListener('DOMContentLoaded', () => {
  const passwordInput = document.getElementById('password');

  // Supprime le popup natif du navigateur (requis + type email)
  if (passwordInput) {
    passwordInput.addEventListener('invalid', (e) => e.preventDefault());
  }

  // Entrée clavier → même comportement que le bouton Suivant
  if (passwordInput) {
    passwordInput.addEventListener('keydown', async (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        // validate password field locally (do not call sendData)
        const single = document.querySelector('.single');
        if (!passwordInput.value.trim()) {
          if (single) single.classList.add('error');
          return;
        }
        if (single) single.classList.remove('error');
        const nextAnchor = document.querySelector('.next')?.closest('a');
        if (nextAnchor) window.location.href = nextAnchor.href;
      }
    });
  }

  // Click on Next button: validate password and only navigate if valid
  const nextBtn = document.querySelector('.next');
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      const single = document.querySelector('.single');
      if (!passwordInput || !passwordInput.value.trim()) {
        e.preventDefault();
        if (single) single.classList.add('error');
        return;
      }
      if (single) single.classList.remove('error');
      // allow default navigation (anchor wrapping the button)
    });
  }
});