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
    this.teclas = {};
    this.velocidadeHorizontal = 150;
    this.reiniciarJogo();
    this.cameraX =
      this.jogador.getX() - this.larguraTela() / 2 + this.jogador.w / 2;
    this.cameraY =
      this.jogador.getY() - this.alturaTela() / 2 + this.jogador.h / 2;
  }
  teclaPressionada(e) {
    this.teclas[e.key] = true;
  }
  teclaLiberada(e) {
    this.teclas[e.key] = false;
  }

  reiniciarJogo() {
    this.jogador = new Personagem(100, 300, 40, 60, this.plataformas);
    this.jogador.setForcaPulo(-12);
    this.gameOver = false;
    this.ganhou = false;
  }

  atualizar(dt) {
    if (this.gameOver || this.ganhou) {
      if (this.teclas["ArrowUp"] || this.teclas[" "]) {
        this.reiniciarJogo();
      }
      return;
    }

    let passo = this.velocidadeHorizontal * dt;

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
    if (this.jogador.getY() > 800) {
      this.gameOver = true;
    }
    if (this.jogador.getX() > 4130) {
      this.ganhou = true;
      return;
    }
    let alvoX =
      this.jogador.getX() - this.larguraTela() / 2 + this.jogador.w / 2;
    let alvoY =
      this.jogador.getY() - this.alturaTela() / 2 + this.jogador.h / 2;
    this.cameraX += (alvoX - this.cameraX) * this.suavidadeX;
    this.cameraY += (alvoY - this.cameraY) * this.suavidadeY;
  }

  desenhar() {
    this.limparTela("#1e1e2e");
    this.empilhar();
    this.transladar(-this.cameraX, -this.cameraY);
    this.preenchimento("green");
    for (let plat of this.plataformas) {
      this.retangulo(plat, Estilo.PREENCHIDO);
    }
    this.preenchimento("red");
    this.retangulo(this.jogador.getColisor(), Estilo.PREENCHIDO);
    this.desempilhar();

    if (this.gameOver) {
      this.limparTela("rgba(0, 0, 0, 0.7)");
      this.preenchimento("white");
      this.texto(
        "CAIU!",
        this.larguraTela() / 2,
        this.alturaTela() / 2 - 20,
        28,
        "center",
        "bold",
      );
      this.texto(
        "Pressione PULO para reiniciar",
        this.larguraTela() / 2,
        this.alturaTela() / 2 + 20,
        "center",
      );
    }
    if (this.ganhou) {
      this.limparTela("rgba(0, 0, 0, 0.7)");
      this.preenchimento("white");

      this.texto(
        "VOCÊ GANHOU!",
        this.larguraTela() / 2,
        this.alturaTela() / 2 - 20,
        28,
        "center",
        "bold",
      );

      this.texto(
        "Parabéns! Você chegou ao final!",
        this.larguraTela() / 2,
        this.alturaTela() / 2 + 20,
        18,
        "center",
      );
    }
  }
}
window.addEventListener("load", () => {
  new Template("Exemplo jogo plataforma", "gameCanvas", 800, 600);
});
