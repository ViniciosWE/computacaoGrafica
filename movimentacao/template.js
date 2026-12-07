class Template extends JS_CG_2D_API {
  acaoAoIniciar() {
    this.jogador = new Personagem(0, 200, 50, 50, this.plataformas);
    this.teclas = {};
    this.arrastando = false;
    this.criarBotaoTouch("btnCima", 70, 405, 55, 55, "▲", "ArrowUp");
    this.criarBotaoTouch("btnEsq", 10, 465, 55, 55, "◄", "ArrowLeft");
    this.criarBotaoTouch("btnDir", 130, 465, 55, 55, "►", "ArrowRight");
    this.criarBotaoTouch("btnBaixo", 70, 525, 55, 55, "▼", "ArrowDown");
  }
  teclaPressionada(e) {
    this.teclas[e.key] = true;
  }
  teclaLiberada(e) {
    this.teclas[e.key] = false;
  }
  cliqueDoMouse(e) {
    if (
      (e.offsetX >= 10 &&
        e.offsetX <= 65 &&
        e.offsetY >= 465 &&
        e.offsetY <= 520) ||
      (e.offsetX >= 130 &&
        e.offsetX <= 185 &&
        e.offsetY >= 465 &&
        e.offsetY <= 520) ||
      (e.offsetX >= 70 &&
        e.offsetX <= 125 &&
        e.offsetY >= 405 &&
        e.offsetY <= 460) ||
      (e.offsetX >= 70 &&
        e.offsetX <= 125 &&
        e.offsetY >= 525 &&
        e.offsetY <= 580)
    ) {
      return;
    }

    this.arrastando = !this.arrastando;
  }
  movimentoDoMouse(e) {
    if (this.arrastando) {
      this.jogador.setX(e.offsetX);
      this.jogador.setY(e.offsetY);
    }
  }

  atualizar() {
    let vx = 0;
    let vy = 0;
    if (this.teclas["ArrowLeft"]) {
      vx = -2;
    }
    if (this.teclas["ArrowRight"]) {
      vx = 2;
    }
    if (this.teclas["ArrowUp"]) {
      vy = -2;
    }
    if (this.teclas["ArrowDown"]) {
      vy = 2;
    }
    if (!this.arrastando) {
      this.jogador.setX(this.jogador.getX() + vx);
      this.jogador.setY(this.jogador.getY() + vy);
    }
    if (this.jogador.x < 0) {
      this.jogador.x = 0;
    }
    if (this.jogador.x > this.larguraTela() - this.jogador.w) {
      this.jogador.x = this.larguraTela() - this.jogador.w;
    }
    if (this.jogador.y < 0) {
      this.jogador.y = 0;
    }
    if (this.jogador.y > this.alturaTela() - this.jogador.h) {
      this.jogador.y = this.alturaTela() - this.jogador.h;
    }
  }

  desenhar() {
    this.limparTela("#1e1e2e");
    this.preenchimento("white");
    this.texto("X: " + this.jogador.getX().toFixed(0), 20, 30, 20);
    this.preenchimento("red");
    this.retangulo(
      this.jogador.getX(),
      this.jogador.getY(),
      50,
      50,
      Estilo.PREENCHIDO,
    );
    this.contorno(2, "darkred");
    this.retangulo(
      this.jogador.getX(),
      this.jogador.getY(),
      50,
      50,
      Estilo.LINHAS,
    );
  }
}
window.addEventListener("load", () => {
  new Template("Exercio002", "gameCanvas", 800, 600);
});
