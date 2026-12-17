# Memory Card — Jogo da Memória do Rick e Morty

<img src="img/logo.png" alt="Logo do Jogo da Memória Rick e Morty" height="250" width="500">

[![Jogar Demo](https://img.shields.io/badge/Demo%20Online-Jogar%20Agora-00b5cc?style=for-the-badge&logo=githubpages&logoColor=white)](https://lpss10.github.io/jogo_da_memoria_do_Rick_e_Morty/)

> **[Clique aqui para jogar a demonstração online](https://lpss10.github.io/jogo_da_memoria_do_Rick_e_Morty/)**

---

## Demonstração do Jogo

![Demonstração do Jogo da Memória Rick e Morty Tela de inicio](img/demo.png)
![Demonstração do Jogo da Memória Rick e Morty fase 1](img/demo1.png)
![Demonstração do Jogo da Memória Rick e Morty Tela de Game Over](img/demo2.png)


---

## Sobre o Projeto

Jogo da memória interativo temático de **Rick e Morty**, desenvolvido com **HTML5**, **CSS3** e **JavaScript** puro. O jogador informa seu nome, escolhe a dificuldade e avança pelas fases temáticas dentro do tempo limite até alcançar a vitória ou o *Game Over*.

## Fases do Jogo

O projeto conta com **4 fases** progressivas (sendo 3 etapas configuradas com contagem de pares em `game.js` e telas dedicadas):

- **Fase 1 (`game.html`)** — Primeira etapa do jogo com trilha sonora e HUD completo.
- **Fase 2 (`game1.html`)** — Segunda etapa temática com fundo próprio.
- **Fase 3 (`game2.html`)** — Terceira etapa temática com novo cenário.
- **Fase 4 (`game3.html`)** — Etapa final antes da tela de vitória (`vitoria.html`).

## Funcionalidades

- **Tela inicial (`index.html`):** cadastro do nome do jogador (com validação para liberar o botão *Play*) e escolha da dificuldade:
  - **Fácil:** 90s
  - **Normal:** 60s
  - **Difícil:** 35s
- **Cronômetro regressivo:** contagem do tempo por fase, redirecionando para `gameover.html` se o tempo acabar.
- **Controle de áudio (`theme.mp3`):** música de fundo em loop com opção de ligar/mudo persistida no `localStorage`.
- **Feedback de fim de partida:** modal de conclusão de fase, tela de vitória (`vitoria.html`) com resumo do jogador e dificuldade, e tela de *Game Over* (`gameover.html`).

## Tecnologias Utilizadas

- **HTML5:** estrutura das telas (`index.html`, fases, vitória e *game over*).
- **CSS3:** estilização temática, animações de cartas em 3D, layout responsivo e telas de resultado.
- **JavaScript (ES6+):** embaralhamento, validação de pares, temporizador, persistência em `localStorage` e controle de áudio.
- **Áudio:** trilha sonora em MP3 (`theme.mp3`).

## Créditos e Inspiração

Este projeto foi desenvolvido com inspiração no jogo da memória criado pelo canal **Manual do Dev**:

- **Canal no YouTube:** [Manual do Dev](https://www.youtube.com/@ManualdoDev)
- **Repositório de referência:** [manualdodev/memory-game](https://github.com/manualdodev/memory-game)

> *Nota: Este repositório contém adaptações temáticas de Rick e Morty, níveis, cronômetro, áudio e telas adicionais desenvolvidos para o projeto.*