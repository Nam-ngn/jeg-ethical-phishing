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