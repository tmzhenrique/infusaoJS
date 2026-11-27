# 🍵 Infusão: timer de chá

Timer de chá feito com **JavaScript puro**, criado para praticar manipulação do DOM depois do curso *JavaScript: manipulando elementos no DOM*, da Alura.

Escolha o chá, clique em **Preparar** e o app avisa quando a infusão estiver pronta. Cada chá tem o tempo e a temperatura da água certos.

![Preview do Infusão](./preview.png)

## ✨ Funcionalidades

- **3 tipos de chá** (verde, preto e ervas), cada um com tempo, temperatura, ilustração e cores próprios
- **Timer** com preparar, pausar, continuar e recomeçar
- **Barra de progresso** da infusão
- **Aviso de chá pronto** com som e animação no card, sem `alert`
- **Contador de xícaras** que continua salvo depois de recarregar a página (`localStorage`)
- **Tempo restante no título da aba**, para acompanhar de outra aba
- **Atalho de teclado:** a barra de espaço inicia e pausa o timer
- **Música ambiente** opcional
- Layout **responsivo**

## 🧠 O que pratiquei

- Seleção de elementos com `querySelector`, `querySelectorAll` e `getElementById`
- Eventos `click`, `change` e `keydown`, usando `evento.target` e `preventDefault()`
- Troca de tema com `data-*` e `setAttribute`, e estados com `classList`
- Diferença entre `innerHTML` e `textContent`, e estilo dinâmico com `element.style`
- `setInterval` / `clearInterval` e a API `Audio`
- Dados guardados em um **objeto** no lugar de `switch`, com `dataset` para registrar todos os botões em um único `forEach`
- Persistência com `localStorage`, com `try/catch` para quando o navegador bloquear o acesso
- Correção de um bug do projeto original: trocar de modo com o timer rodando agora para e reinicia o timer corretamente

## 🛠️ Tecnologias

HTML5 · CSS3 · JavaScript (ES6+)

## ▶️ Como rodar

1. Clone o repositório
2. Abra a pasta no VS Code
3. Abra o `index.html` com a extensão **Live Server**

## 📌 Créditos

Projeto de estudo inspirado no **Fokus**, da [Alura](https://www.alura.com.br). O HTML, o CSS e as ilustrações vieram prontos como base do desafio; toda a lógica em JavaScript foi escrita por mim. Os sons são do projeto Fokus e foram usados apenas para fins educacionais.