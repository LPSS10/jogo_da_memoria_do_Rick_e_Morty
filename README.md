<h1>Memory Game - Rick e Morty</h1>

<img src="images/logo.png" alt="Logo do Memory Game Rick e Morty" height="250" width="500">

## Sobre o Projeto

Um jogo da memória interativo inspirado no universo de **Rick e Morty**, desenvolvido com HTML5, CSS3 e JavaScript puro. O objetivo é encontrar todos os pares de cartas antes que o tempo acabe, avançando pelas diferentes fases até a tela de vitória.

---

## Fases do Jogo

O projeto é dividido em páginas de fases com planos de fundo personalizados (`bg.jpg`, `bg1.jpg`, `bg2.jpg` e `bg3.jpg`) e progressão automática:

- **Fase 1 (`pages/game.html`)** — 6 pares de cartas (12 cartas)
- **Fase 2 (`pages/game1.html`)** — 8 pares de cartas (16 cartas)
- **Fase 3 (`pages/game2.html`)** — 10 pares de cartas (20 cartas)
- **Fase 4 (`pages/game3.html`)** — Desafio final antes da tela de vitória (`pages/vitoria.html`)

*(Também conta com a tela de **Game Over** em `pages/gameover.html` caso o cronômetro chegue a zero antes da conclusão da fase.)*

---

## Funcionalidades

- **Tela de Login e Dificuldade (`index.html`):**
  - Validação do nome do jogador (o botão *Play* só é habilitado após digitar o nome).
  - Seleção de 3 níveis de dificuldade que definem o tempo limite:
    - **Fácil:** 90 segundos
    - **Normal:** 60 segundos (padrão)
    - **Difícil:** 35 segundos
  - Persistência de nome, dificuldade e tempo usando `localStorage`.
- **Mecânica do Jogo da Memória (`js/game.js`):**
  - Embaralhamento aleatório das cartas a cada partida/reinício.
  - Animação 3D de virar cartas (`rotateY`) e efeito visual para pares já encontrados.
  - Bloqueio temporário do tabuleiro para evitar cliques extras durante a verificação dos pares.
  - Cronômetro regressivo em tempo real com redirecionamento automático para *Game Over*.
  - Botão **Reiniciar** para recomeçar a fase atual a qualquer momento.
  - Modal de conclusão de fase com o tempo gasto e botão para avançar.
- **Trilha Sonora e Controle de Som:**
  - Música de fundo em loop (`audio/theme.mp3`) com volume ajustado.
  - Desbloqueio automático de áudio na primeira interação do usuário (compatível com políticas de autoplay dos navegadores).
  - Botão **Som: Ligado / Mudo** (implementado em `game.html`), salvando a preferência no `localStorage`.
- **Telas Finais:**
  - **Vitória (`pages/vitoria.html`):** Exibe o nome do jogador, a dificuldade vencida e opções para jogar novamente ou voltar ao início.
  - **Game Over (`pages/gameover.html`):** Mostra em qual fase o tempo acabou e oferece o botão para retornar ao menu inicial.

---

## Tecnologias Utilizadas

- **HTML5** — Estrutura semântica das páginas e modais.
- **CSS3** — Estilização responsiva (Grid Layout, Flexbox, media queries e transformações 3D para o efeito das cartas).
- **JavaScript (ES6+)** — Lógica do jogo, temporizador, manipulação do DOM, `localStorage` e controle de áudio (`Audio API`).
- **Google Fonts** — Fonte retrô *Press Start 2P*.

---

## Estrutura de Pastas

```text
jogo-da-memoria-rick-e-morty/
├── audio/
│   └── theme.mp3
├── css/
│   ├── reset.css
│   ├── login.css
│   ├── game.css
│   ├── game1.css
│   ├── game2.css
│   ├── game3.css
│   └── vitoria.css
├── images/
│   ├── logo.png
│   ├── cerebro.jpg
│   ├── brain.png
│   ├── back.png
│   ├── bg.jpg / bg1.jpg / bg2.jpg / bg3.jpg
│   └── (personagens).png
├── js/
│   ├── login.js
│   └── game.js
├── pages/
│   ├── game.html
│   ├── game1.html
│   ├── game2.html
│   ├── game3.html
│   ├── gameover.html
│   └── vitoria.html
├── index.html
└── README.md
```

---

## Créditos e Inspiração

Este projeto foi desenvolvido com base e inspiração no jogo da memória criado pelo canal **Manual do Dev**:

- **Canal no YouTube:** [Manual do Dev](https://www.youtube.com/@ManualdoDev)
- **Repositório de referência:** [manualdodev/memory-game](https://github.com/manualdodev/memory-game)

> *Nota: Este repositório é uma adaptação temática de Rick e Morty, expandindo a ideia original com múltiplas fases, seleção de dificuldade, trilha sonora e telas de vitória e game over.*