class Template extends JS_CG_2D_API {
  acaoAoIniciar() {
    this.tela = "menu";
    this.faseSelecionada = 1;
    this.faseAtual = 1;
    this.vidas = 3;
    this.fasesConcluidas = [];
    this.velocidadeHorizontal = 300;
    this.teclas = {};
    this.anim_correndo_d = this.carregarFrames("correndo_d", 5);
    this.anim_correndo_e = this.carregarFrames("correndo_e", 5);
    this.anim_parado_d = this.carregarFrames("parado_d", 5);
    this.anim_parado_e = this.carregarFrames("parado_e", 5);
    this.anim_pular_d = this.carregarFrames("pular_d", 5);
    this.anim_pular_e = this.carregarFrames("pular_e", 5);
    this.configurarFase(1);
  }

  configurarFase(numero) {
    this.faseAtual = numero;
    this.plataformas = [];

    // Paredes e teto
    this.plataformas.push(
      new Retangulo2D(0, 0, 70, 500),
      new Retangulo2D(1130, 0, 70, 500),
      new Retangulo2D(70, 0, 1060, 300),
    );

    this.plataformaDesaparece = null;

    // FASE 1
    if (numero === 1) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 900, 300),
        new Retangulo2D(900, 500, 50, 300),
        new Retangulo2D(950, 500, 250, 300),
      );

      this.plataformaDesaparece = this.plataformas[4];
    }

    // FASE 2
    else if (numero === 2) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 300, 300),
        new Retangulo2D(390, 500, 300, 300),
        new Retangulo2D(780, 500, 420, 300),

        new Retangulo2D(300, 455, 90, 20),
        new Retangulo2D(690, 455, 90, 20),
      );
    }

    // FASE 3
    else if (numero === 3) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 250, 300),
        new Retangulo2D(350, 500, 250, 300),
        new Retangulo2D(700, 500, 200, 300),
        new Retangulo2D(1000, 500, 200, 300),

        new Retangulo2D(250, 440, 100, 20),
        new Retangulo2D(600, 400, 100, 20),
        new Retangulo2D(900, 440, 100, 20),
      );
    }

    // FASE 4
    else if (numero === 4) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 180, 300),
        new Retangulo2D(300, 500, 150, 300),
        new Retangulo2D(570, 500, 150, 300),
        new Retangulo2D(840, 500, 150, 300),
        new Retangulo2D(1080, 500, 120, 300),

        new Retangulo2D(180, 450, 120, 20),
        new Retangulo2D(450, 420, 120, 20),
        new Retangulo2D(720, 450, 120, 20),
        new Retangulo2D(990, 420, 90, 20),
      );
    }

    // FASE 5
    else if (numero === 5) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 1200, 300),

        new Retangulo2D(250, 460, 100, 40),
        new Retangulo2D(450, 430, 120, 70),
        new Retangulo2D(680, 460, 100, 40),
        new Retangulo2D(880, 420, 120, 80),
      );
    }

    // FASE 6
    else if (numero === 6) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 180, 300),
        new Retangulo2D(300, 500, 180, 300),
        new Retangulo2D(600, 500, 180, 300),
        new Retangulo2D(900, 500, 300, 300),

        new Retangulo2D(180, 440, 120, 20),
        new Retangulo2D(480, 400, 120, 20),
        new Retangulo2D(780, 440, 120, 20),
      );
    }

    // FASE 7
    else if (numero === 7) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 220, 300),
        new Retangulo2D(400, 500, 180, 300),
        new Retangulo2D(760, 500, 180, 300),
        new Retangulo2D(1080, 500, 120, 300),

        new Retangulo2D(220, 450, 100, 20),
        new Retangulo2D(320, 410, 80, 20),
        new Retangulo2D(580, 450, 100, 20),
        new Retangulo2D(680, 410, 80, 20),
        new Retangulo2D(940, 450, 140, 20),
      );
    }

    // FASE 8
    else if (numero === 8) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 150, 300),
        new Retangulo2D(400, 500, 120, 300),
        new Retangulo2D(800, 500, 120, 300),
        new Retangulo2D(1100, 500, 100, 300),

        new Retangulo2D(150, 440, 120, 20),
        new Retangulo2D(270, 390, 130, 20),
        new Retangulo2D(520, 440, 120, 20),
        new Retangulo2D(640, 390, 160, 20),
        new Retangulo2D(920, 440, 100, 20),
        new Retangulo2D(1020, 400, 80, 20),
      );
    }

    // FASE 9
    else if (numero === 9) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 150, 300),
        new Retangulo2D(320, 500, 120, 300),
        new Retangulo2D(590, 500, 120, 300),
        new Retangulo2D(860, 500, 120, 300),
        new Retangulo2D(1100, 500, 100, 300),

        new Retangulo2D(150, 440, 100, 20),
        new Retangulo2D(250, 400, 70, 20),
        new Retangulo2D(440, 440, 80, 20),
        new Retangulo2D(520, 390, 70, 20),
        new Retangulo2D(710, 440, 80, 20),
        new Retangulo2D(790, 390, 70, 20),
        new Retangulo2D(980, 440, 120, 20),
      );
    }

    // FASE 10
    else if (numero === 10) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 130, 300),
        new Retangulo2D(350, 500, 100, 300),
        new Retangulo2D(650, 500, 100, 300),
        new Retangulo2D(950, 500, 100, 300),
        new Retangulo2D(1100, 500, 100, 300),

        new Retangulo2D(130, 450, 100, 20),
        new Retangulo2D(230, 400, 120, 20),
        new Retangulo2D(450, 450, 100, 20),
        new Retangulo2D(550, 400, 100, 20),
        new Retangulo2D(750, 450, 100, 20),
        new Retangulo2D(850, 400, 100, 20),
        new Retangulo2D(1050, 450, 50, 20),
      );
    }

    // Porta de saída
    this.porta = new Retangulo2D(1010, 420, 60, 80);

    this.reiniciarJogo();
  }

  reiniciarJogo() {
    this.jogador = new Personagem(100, 440, 40, 60, this.plataformas);
    this.jogador.setForcaPulo(-12);
    this.perso = new Sprite(100, 440, 48, 60);
    this.direcao = "d";
    this.perso.setAnimacao(this.anim_parado_d);
    this.teclas = {};
    this.ganhou = false;
    this.perdeu = false;
  }

  iniciarFase(numero) {
    this.tela = "jogo";
    this.configurarFase(numero);
  }

  teclaPressionada(e) {
    this.teclas[e.key] = true;

    if (this.tela === "menu") {
      if (e.key === "ArrowUp") {
        this.faseSelecionada--;

        if (this.faseSelecionada < 1) {
          this.faseSelecionada = 10;
        }
      } else if (e.key === "ArrowDown") {
        this.faseSelecionada++;

        if (this.faseSelecionada > 10) {
          this.faseSelecionada = 1;
        }
      } else if (e.key === "Enter") {
        this.iniciarFase(this.faseSelecionada);
      }
    }
  }

  teclaLiberada(e) {
    this.teclas[e.key] = false;
  }
  atualizar(dt) {}

  desenhar() {
    if (this.tela === "menu") {
      this.desenharMenu();
    } else if (this.tela === "jogo") {
      this.desenharFase();
    }
  }

  desenharMenu() {
    this.limparTela("#6D1102");
    this.preenchimento("#D34F2B");
    this.texto("LEVEL DEVIL", 400, 120, 65, "bold");
    this.texto("ESCOLHA UMA FASE", 490, 180, 25, "normal");
    this.preenchimento("#FEAA32");
    this.retangulo(460, 190, 300, 430, Estilo.PREENCHIDO);
    for (let i = 1; i <= 10; i++) {
      let concluida = this.fasesConcluidas.includes(i);
      if (this.faseSelecionada === i) {
        this.preenchimento("#6D1102");
      } else if (concluida) {
        this.preenchimento("#2ECC71");
      } else {
        this.preenchimento("#FBF865");
      }
      this.texto("FASE " + i, 570, 200 + i * 40, 20, "bold");
    }
    this.preenchimento("#FFFFFF");
    this.texto("VIDAS: " + this.vidas, 560, 650, 25, "bold");
    this.texto(
      "Use as setas para escolher e ENTER para jogar",
      430,
      690,
      20,
      "normal",
    );
  }

  desenharFase() {
    this.limparTela("#FEB854");
    this.preenchimento("#996B07");

    for (let p of this.plataformas) {
      this.retangulo(p.x, p.y, p.largura, p.altura, Estilo.PREENCHIDO);
    }

    // Desenha a porta
    this.preenchimento("#8B4513");

    this.retangulo(
      this.porta.x,
      this.porta.y,
      this.porta.largura,
      this.porta.altura,
      Estilo.PREENCHIDO,
    );

    // Desenha o personagem
    this.desenharSprite(this.sprite);

    // Informações da fase
    this.preenchimento("#000000");

    this.texto("FASE " + this.faseAtual, 600, 40, 25, "bold");

    this.texto("VIDAS: " + this.vidas, 1050, 40, 20, "bold");

    this.texto(
      "Setas: movimentar | Espaco/Seta para cima: pular | R: reiniciar | ESC: menu",
      600,
      75,
      16,
      "normal",
    );
  }
}
window.addEventListener("load", () => {
  new Template("Jogo Final", "gameCanvas", 1200, 800);
});
