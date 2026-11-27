// Infusão: seu código começa aqui.
// Leia o README.md para ver as missões.
const html = document.querySelector('html')

const imagemFundo = document.querySelector(".app__image")

const todosBotoes = document.querySelectorAll(".app__card-button")

const titulo = document.querySelector(".app__title")
const temperatura = document.getElementById("temperatura")
const duracao = document.getElementById("duracao")

const card = document.querySelector(".app__card")
const barraProgresso = document.getElementById('progresso');

const timer = document.getElementById("timer")
const botaoComecar = document.querySelector("#start-pause")
const startPauseTexto = document.querySelector('#start-pause span');
const botaoRecomecar = document.getElementById("recomecar")
const imagemComecar = document.querySelector(".app__card-primary-button-icon")

const contadorXicaras = document.getElementById("contador")

const alternarMusica = document.getElementById('alternar-musica')

const musica = new Audio('./sons/musica-ambiente.mp3')
const audioPlay = new Audio('./sons/play.wav')
const audioPause = new Audio('./sons/pause.mp3')
const audioPronto = new Audio('./sons/pronto.mp3')
musica.loop = true;

const TITULO_PRONTO = 'Seu chá está pronto,<br><strong class="app__title-strong">aproveite enquanto está quente.</strong>';

const chas = {
    verde:{
        nome: 'Chá Verde',
        titulo: 'Uma pausa para você,<br><strong class="app__title-strong">comece pelo chá verde.</strong>',
        temperatura: '80 °C',
        segundos: 180
    },
    ervas:{
        nome: 'Chá de Ervas',
        titulo: `Hora de desacelerar,<br><strong class="app__title-strong">ervas para relaxar.</strong>` ,
        temperatura: '100 °C',
        segundos: 420
    },
    preto: {
        nome: 'Chá Preto',
        titulo: `Energia para a tarde,<br><strong class="app__title-strong">um chá preto encorpado.</strong>`,
        temperatura: '95 °C',
        segundos: 300
    }   
}

let intervaloId = null;
let tempoRestante = chas.verde.segundos;
let contextoAtual = 'verde'
let qtdXicaras = lerXicaras();


function alterarContexto(contexto){
    const botaoSelecionado = chas[contexto]
    contextoAtual = contexto;

    pausar();
    atualizarBotao('Preparar', 'play');
    card.classList.remove('app__card--pronto')

    html.setAttribute('data-contexto', contexto)
    imagemFundo.setAttribute("src", `./imagens/${contexto}.svg`)
    imagemFundo.setAttribute("alt", `Imagem do ${botaoSelecionado.nome}`)
    todosBotoes.forEach(botao => botao.classList.remove('active'))

    tempoRestante = botaoSelecionado.segundos;

    titulo.innerHTML = botaoSelecionado.titulo;
    temperatura.textContent = botaoSelecionado.temperatura;
    duracao.textContent = `${(botaoSelecionado.segundos /60)} min`;

    mostrarTempo();
}

todosBotoes.forEach(botao => botao.addEventListener('click', () => {
    alterarContexto(botao.dataset.contexto)
    botao.classList.add('active')
}))

function contagemRegressiva(){
    tempoRestante -= 1;
    mostrarTempo()

    if (tempoRestante <= 0){
        finalizar() 
    }
}

function iniciarOuPausar() {
    if(intervaloId){
        pausar();
        audioPause.play()
        atualizarBotao('Continuar', 'play');
        mostrarTempo()
        return  ;
    }
    
    if (tempoRestante <= 0){
        tempoRestante = chas[contextoAtual].segundos
        titulo.innerHTML = chas[contextoAtual].titulo
    }
    card.classList.remove('app__card--pronto')
    intervaloId = setInterval(contagemRegressiva, 1000)
    atualizarBotao('Pausar', 'pause')
    audioPlay.play()
    
}

function finalizar(){
    pausar();
    card.classList.add('app__card--pronto')
    atualizarBotao('Preparar', 'play')
    qtdXicaras += 1
    contadorXicaras.textContent = qtdXicaras
    titulo.innerHTML = TITULO_PRONTO;
    audioPronto.play()
    mostrarTempo()
    document.title = 'Chá pronto! · Infusão'

    guardarXicaras()
}

function pausar(){
    clearInterval(intervaloId)
    intervaloId = null;
}

function reiniciar(){
    pausar();
    atualizarBotao('Preparar', 'play')
    tempoRestante = chas[contextoAtual].segundos
    titulo.innerHTML = chas[contextoAtual].titulo
    card.classList.remove('app__card--pronto')
    mostrarTempo()
}

function atualizarBotao(texto, imagem){
    startPauseTexto.textContent = texto;
    imagemComecar.setAttribute('src', `./imagens/${imagem}.svg`)
}

function mostrarTempo(){
    const tempo = new Date(tempoRestante * 1000)
    const tempoFormatado = tempo.toLocaleTimeString('pt-Br', {minute: '2-digit', second: '2-digit'})

    timer.innerHTML = `<p>${tempoFormatado}</p>`

    const total = chas[contextoAtual].segundos
    const porcentagem = ((total - tempoRestante) / total) * 100;
    barraProgresso.style.width = `${porcentagem}%`

    document.title = intervaloId ? `${tempoFormatado} · Infusão` : 'Infusão'

}

alternarMusica.addEventListener('change', () => {
    if (alternarMusica.checked) {
        musica.play();
    } else {
        musica.pause();
    }
});

botaoComecar.addEventListener('click', iniciarOuPausar)
botaoRecomecar.addEventListener('click', reiniciar)

function lerXicaras(){
    try{
        return Number(localStorage.getItem('infusao:xicaras')) || 0;
    } catch{
        return 0;
    }
}

function guardarXicaras(){
    try{
        localStorage.setItem('infusao:xicaras', qtdXicaras)
    } catch {

    }
}

document.addEventListener('keydown', (evento) => {
    if (evento.code === 'Space' && evento.target === document.body){
        evento.preventDefault();
        iniciarOuPausar()
    }   
})

contadorXicaras.textContent = qtdXicaras
mostrarTempo()

