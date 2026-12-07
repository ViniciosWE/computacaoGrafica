class Template extends JS_CG_2D_API {
  acaoAoIniciar() {
    this.plataformas = [
      new Retangulo2D(0, 500, 500, 100),
      new Retangulo2D(200, 400, 150, 25),
      new Retangulo2D(450, 300, 150, 25),
      new Retangulo2D(700, 400, 150, 25),
      new Retangulo2D(950, 300, 150, 25),
      new Retangulo2D(1200, 400, 150, 25),
      new Retangulo2D(1450, 300, 150, 25),
      new Retangulo2D(1700, 400, 150, 25),
      new Retangulo2D(1950, 300, 150, 25),
      new Retangulo2D(2200, 400, 150, 25),
      new Retangulo2D(2450, 300, 150, 25),
      new Retangulo2D(2700, 400, 150, 25),
      new Retangulo2D(2950, 300, 150, 25),
      new Retangulo2D(3200, 400, 150, 25),
      new Retangulo2D(3450, 300, 150, 25),
      new Retangulo2D(3700, 400, 150, 25),
      new Retangulo2D(3950, 300, 180, 25),
    ];

    this.suavidadeX = 0.1;
    this.suavidadeY = 0.005;
    this.velocidadeHorizontal = 150;
    this.tempoLimite = 60;
    this.tempoRestante = this.tempoLimite;
    this.teclas = {};

    this.anim_indo = this.carregarFrames("sonic_i", 12);
    this.anim_voltando = this.carregarFrames("sonic_v", 12);
    this.anim_esperando = this.carregarFrames("sonic_p", 28);
    this.anim_cima_baixo = this.carregarFrames("sonic_c_b", 2);
    this.anim_anel = this.carregarFrames("sonic_anel", 16);

    EfeitosSonoros.carregarSom("anel", "sons/som_anel.mp3");
    EfeitosSonoros.volumeSom("anel", 0.1);

    this.reiniciarJogo();

    this.cameraX =
      this.jogador.getX() - this.larguraTela() / 2 + this.jogador.w / 2;

    this.cameraY =
      this.jogador.getY() - this.alturaTela() / 2 + this.jogador.h / 2;
  }

  reiniciarJogo() {
    this.jogador = new Personagem(100, 300, 40, 60, this.plataformas);
    this.jogador.setForcaPulo(-12);

    this.sonic = new Sprite(100, 300, 48, 60);
    this.sonic.setAnimacao(this.anim_esperando);

    this.pontos = 0;
    this.tempoRestante = this.tempoLimite;
    this.gameOver = false;
    this.ganhou = false;
    this.teclas = {};

    this.criarAneis();
  }

  criarAneis() {
    this.listaAneis = [];

    for (const plat of this.plataformas) {
      const quantidade = Math.floor(Math.random() * 3) + 2;

      for (let i = 0; i < quantidade; i++) {
        const margem = 15;
        const limiteX = Math.max(margem, plat.largura - 35);
        const x = plat.x + margem + Math.random() * limiteX;
        const y = plat.y - 35;

        const anel = new Sprite(x, y, 28, 28);
        anel.setAnimacao(this.anim_anel);

        this.listaAneis.push(anel);
      }
    }
  }

  teclaPressionada(e) {
    this.teclas[e.key] = true;
  }

  teclaLiberada(e) {
    this.teclas[e.key] = false;
  }

  atualizar(dt) {
    if (this.gameOver || this.ganhou) {
      if (this.teclas["ArrowUp"] || this.teclas[" "]) {
        this.reiniciarJogo();
      }
      return;
    }

    this.tempoRestante -= dt;

    if (this.tempoRestante <= 0) {
      this.tempoRestante = 0;
      this.gameOver = true;
      return;
    }

    const passo = this.velocidadeHorizontal * dt;

    if (this.teclas["ArrowLeft"]) {
      this.jogador.x -= passo;
    }

    if (this.teclas["ArrowRight"]) {
      this.jogador.x += passo;
    }

    if (this.teclas["ArrowUp"] || this.teclas[" "]) {
      this.jogador.pular();
    }

    this.jogador.atualizar();

    this.sonic.px = this.jogador.getX() - 4;
    this.sonic.py = this.jogador.getY();

    if (!this.jogador.noChao) {
      this.sonic.setAnimacao(this.anim_cima_baixo);
    } else if (this.teclas["ArrowRight"]) {
      this.sonic.setAnimacao(this.anim_indo);
    } else if (this.teclas["ArrowLeft"]) {
      this.sonic.setAnimacao(this.anim_voltando);
    } else {
      this.sonic.setAnimacao(this.anim_esperando);
    }

    this.sonic.setVelocidade(0, 0);
    this.sonic.atualizar();

    for (let i = this.listaAneis.length - 1; i >= 0; i--) {
      const anel = this.listaAneis[i];

      anel.atualizar();

      if (this.sonic.colisao(anel)) {
        EfeitosSonoros.tocarSom("anel", false, true);
        this.pontos += 100;
        this.listaAneis.splice(i, 1);
      }
    }

    if (this.jogador.getY() > 800) {
      this.gameOver = true;
      return;
    }

    if (this.jogador.getX() > 4130) {
      this.ganhou = true;
      return;
    }

    const alvoX =
      this.jogador.getX() - this.larguraTela() / 2 + this.jogador.w / 2;

    const alvoY =
      this.jogador.getY() - this.alturaTela() / 2 + this.jogador.h / 2;

    this.cameraX += (alvoX - this.cameraX) * this.suavidadeX;
    this.cameraY += (alvoY - this.cameraY) * this.suavidadeY;
  }

  desenhar() {
    this.limparTela("#1e1e2e");

    this.empilhar();
    this.transladar(-this.cameraX, -this.cameraY);

    this.preenchimento("green");

    for (const plat of this.plataformas) {
      this.retangulo(plat, Estilo.PREENCHIDO);
    }

    for (const anel of this.listaAneis) {
      this.desenharSprite(anel);
    }

    this.desenharSprite(this.sonic);

    this.desempilhar();

    this.preenchimento("white");
    this.texto("Pontos: " + this.pontos, 20, 35, 24, "left", "bold");

    this.texto(
      "Anéis restantes: " + this.listaAneis.length,
      20,
      65,
      18,
      "left",
    );

    const minutos = Math.floor(this.tempoRestante / 60);
    const segundos = Math.floor(this.tempoRestante % 60);
    const tempoFormatado =
      String(minutos).padStart(2, "0") +
      ":" +
      String(segundos).padStart(2, "0");

    this.preenchimento(this.tempoRestante <= 30 ? "red" : "white");
    this.texto("Tempo: " + tempoFormatado, 20, 95, 22, "left", "bold");

    if (this.gameOver) {
      if (this.tempoRestante <= 0) {
        this.desenharTelaFinal("TEMPO ESGOTADO!", "Pontuação: " + this.pontos);
      } else {
        this.desenharTelaFinal("CAIU!", "Pontuação: " + this.pontos);
      }
    }

    if (this.ganhou) {
      this.desenharTelaFinal("VOCÊ GANHOU!", "Pontuação final: " + this.pontos);
    }
  }

  desenharTelaFinal(titulo, mensagem) {
    this.preenchimento("rgba(0, 0, 0, 0.75)");
    this.retangulo(
      0,
      0,
      this.larguraTela(),
      this.alturaTela(),
      Estilo.PREENCHIDO,
    );

    this.preenchimento("white");

    this.texto(
      titulo,
      this.larguraTela() / 2,
      this.alturaTela() / 2 - 40,
      30,
      "center",
      "bold",
    );

    this.texto(
      mensagem,
      this.larguraTela() / 2,
      this.alturaTela() / 2,
      20,
      "center",
    );

    this.texto(
      "Pressione ESPAÇO ou SETA PARA CIMA para reiniciar",
      this.larguraTela() / 2,
      this.alturaTela() / 2 + 40,
      15,
      "center",
    );
  }
}

window.addEventListener("load", () => {
  new Template("Sonic - Caça aos Anéis", "gameCanvas", 800, 600);
});
