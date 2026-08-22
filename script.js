// ==============================
// JAVASCRIPT DO PORTFÓLIO
// Responsável pelo menu mobile, tema e validação do formulário.
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navList = document.getElementById("navList");
const themeToggle = document.getElementById("themeToggle");

// Abre/fecha o menu em telas pequenas.
menuToggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Fecha o menu depois que o usuário escolhe uma seção.
document.querySelectorAll(".nav-list a").forEach((link) => {
    link.addEventListener("click", () => {
        navList.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Alterna entre tema claro e escuro.
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const darkMode = document.body.classList.contains("dark");
    themeToggle.textContent = darkMode ? "☀" : "☾";
    themeToggle.setAttribute(
        "aria-label",
        darkMode ? "Ativar tema claro" : "Ativar tema escuro"
    );
});

// Validação do formulário de contato e simulação do envio.
const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

function setError(id, message) {
    document.getElementById(id + "Error").textContent = message;
}

function clearErrors() {
    setError("nome", "");
    setError("email", "");
    setError("mensagem", "");
    successMessage.textContent = "";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    let valid = true;

    if (nome === "") {
        setError("nome", "Informe seu nome.");
        valid = false;
    }

    // Expressão regular simples para verificar o formato básico do e-mail.
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        setError("email", "Informe seu e-mail.");
        valid = false;
    } else if (!emailRegex.test(email)) {
        setError("email", "Digite um e-mail válido.");
        valid = false;
    }

    if (mensagem === "") {
        setError("mensagem", "Digite uma mensagem.");
        valid = false;
    }

    if (!valid) {
        return;
    }

    // Não existe servidor neste trabalho; por isso o envio é apenas simulado.
    form.reset();
    successMessage.textContent = "Mensagem enviada com sucesso!";
});
