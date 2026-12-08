const musica = document.getElementById("musica");
const botao = document.getElementById("toggleMusic");
const enterButton = document.getElementById("enter-btn");

musica.volume = 0.1;


/* ENTRAR */

enterButton.addEventListener("click", () => {

    document.body.classList.add("entered");

    musica.play();

    if (botao) {
        botao.innerHTML = "Ⅱ";
    }

});


/* PLAY / PAUSE */

botao.addEventListener("click", () => {

    if (musica.paused) {

        musica.play();

        botao.innerHTML = "Ⅱ";

    } else {

        musica.pause();

        botao.innerHTML = "♪";

    }

});

document.addEventListener("DOMContentLoaded", () => {
    gsap.set(".img-esquerda", { yPercent: -50 });

    gsap.from(".img-esquerda", {
        x: -150,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    });

    gsap.to(".img-esquerda", {
        y: -20,
        duration: 2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 1.2
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".texto-track");
    const conteudo = track.querySelector(".texto-conteudo");

    // duplica o texto para o loop não ter pulo
    track.appendChild(conteudo.cloneNode(true));

    // rola metade da altura (= um texto inteiro) e reinicia
    const rolagem = gsap.to(track, {
        yPercent: -50,
        duration: 40,           // maior = mais lento
        ease: "none",           // velocidade constante
        repeat: -1
    });

    // opcional: pausa quando o mouse está em cima
    const janela = document.querySelector(".texto-img");
    janela.addEventListener("mouseenter", () => rolagem.pause());
    janela.addEventListener("mouseleave", () => rolagem.play());
});