const voltarAoTopoBtn = document.getElementById('voltarAoTopo');

window.onscroll = function() {
    if (window.scrollY > 300) { // Exibir o botão quando rolar mais de 300px
        voltarAoTopoBtn.style.display = 'block';
    } else {
        voltarAoTopoBtn.style.display = 'none';
    }
};

voltarAoTopoBtn.onclick = function() {
   scrollParaTopoComAnimacao(); //chamar função personalizada
};

function scrollParaTopoComAnimacao() {
    const duracao = 1000; //Duração em milisegundos 
    const inicio = window.scrollY;
    const inicioTempo = performance.now();

    function animarScroll(tempoAtual) {
        const tempoDecorrido = tempoAtual - inicioTempo;
        const progresso = Math.min(tempoDecorrido / duracao, 1);

        //Função para suavizar o movimento
        const easing = progresso < 0.5
        ? 2 * progresso * progresso
        : -1 + (4 - 2 * progresso) * progresso;

        window.scrollTo(0, inicio * (1 - easing)); //atualizar a posição

        if (progresso < 1) {
            requestAnimationFrame(animarScroll);
        }
    }

    requestAnimationFrame(animarScroll);
}









