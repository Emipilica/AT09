// Interações globais: exibir/ocultar senha, aviso de Caps Lock e menu mobile.
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-toggle-password]").forEach(botao => {
        const campo = document.getElementById(botao.dataset.togglePassword);
        if (!campo) return;

        botao.addEventListener("click", () => {
            const mostrar = campo.type === "password";
            campo.type = mostrar ? "text" : "password";
            botao.setAttribute("aria-label", mostrar ? "Ocultar senha" : "Exibir senha");
            botao.setAttribute("aria-pressed", String(mostrar));
        });
    });

    const verificarCapsLock = evento => {
    const ativado = evento.getModifierState("CapsLock");

    aviso.hidden = !ativado;
    aviso.style.display = ativado ? "block" : "none";
};

campo.addEventListener("keydown", verificarCapsLock);
campo.addEventListener("keyup", verificarCapsLock);

campo.addEventListener("blur", () => {
    aviso.hidden = true;
    aviso.style.display = "none";
});

    const botaoMenu = document.querySelector("[data-menu-toggle]");
    const menu = document.getElementById("menu-principal");
    if (botaoMenu && menu) {
        botaoMenu.addEventListener("click", () => {
            const aberto = menu.classList.toggle("aberto");
            botaoMenu.setAttribute("aria-expanded", String(aberto));
        });
    }
});
