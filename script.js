document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os botões de alternância da página
    const botoesToggle = document.querySelectorAll('.toggle-button');

    botoesToggle.forEach(botao => {
        botao.addEventListener('click', () => {
            // Obtém o ID do elemento alvo através do atributo data-target
            const targetId = botao.getAttribute('data-target');
            const elementoAlvo = document.getElementById(targetId);

            if (elementoAlvo) {
                // Alterna a exibição entre bloco (visível) e nenhum (invisível)
                if (elementoAlvo.style.display === "none" || elementoAlvo.style.display === "") {
                    elementoAlvo.style.display = "block";
                } else {
                    elementoAlvo.style.display = "none";
                }
            }
        });
    });
});