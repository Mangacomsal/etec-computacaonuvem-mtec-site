
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const resultado = document.getElementById("resultado");

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!nome || !email || !mensagem) {
        resultado.textContent = "Preencha todos os campos.";
        resultado.style.color = "red";
        return;
    }

    if (!emailValido) {
        resultado.textContent = "Digite um e-mail válido.";
        resultado.style.color = "red";
        return;
    }

    resultado.textContent = "Mensagem validada com sucesso!";
    resultado.style.color = "green";

    formulario.reset();
});
