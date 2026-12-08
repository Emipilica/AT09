
document.addEventListener("DOMContentLoaded", () => {

    // Mostrar e ocultar senha
    document.querySelectorAll("[data-toggle-password]").forEach(botao => {
        const campo = document.getElementById(botao.dataset.togglePassword);

        if (!campo) return;

        botao.addEventListener("click", () => {
            const mostrar = campo.type === "password";
            campo.type = mostrar ? "text" : "password";

            botao.setAttribute(
                "aria-label",
                mostrar ? "Ocultar senha" : "Exibir senha"
            );

            botao.setAttribute("aria-pressed", String(mostrar));
        });
    });

    // Controle do Caps Lock
    const camposSenha = document.querySelectorAll("[data-caps]");

    camposSenha.forEach(campo => {
        const aviso = document.getElementById(campo.dataset.caps);

        if (!aviso) return;

        // Começa sempre oculto
        aviso.hidden = true;

        // Verifica o estado do Caps Lock
        document.addEventListener("keyup", evento => {

            if (document.activeElement !== campo) return;

            const ativado = evento.getModifierState("CapsLock");

            aviso.hidden = !ativado;
        }, true);

        // Esconde quando sair do campo
        campo.addEventListener("blur", () => {
            aviso.hidden = true;
        });
    });

    // Menu mobile
    const botaoMenu = document.querySelector("[data-menu-toggle]");
    const menu = document.getElementById("menu-principal");

    if (botaoMenu && menu) {
        botaoMenu.addEventListener("click", () => {
            const aberto = menu.classList.toggle("aberto");

            botaoMenu.setAttribute(
                "aria-expanded",
                String(aberto)
            );
        });
    }

});
