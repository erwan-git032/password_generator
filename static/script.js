document.getElementById('generate').addEventListener('click', async () => {
    const length = document.getElementById('length').value;
    const use_upper = document.getElementById('upper').checked;
    const use_digits = document.getElementById('digits').checked;
    const use_punct = document.getElementById('punct').checked;

    const response = await fetch('/generate', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({length, use_upper, use_digits, use_punct})
    });

    const data = await response.json();
    document.getElementById('password').value = data.password;

})

document.getElementById('copy').addEventListener('click', () => {
    const passwordField = document.getElementById('password');
    passwordField.select();       
    passwordField.setSelectionRange(0, 99999); 
    navigator.clipboard.writeText(passwordField.value)  
        .then(() => alert("Mot de passe copié !"))
        .catch(() => alert("Impossible de copier"));
});
