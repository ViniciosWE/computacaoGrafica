class Template extends JS_CG_2D_API {
  acaoAoIniciar() {
    this.plataformas = [
      { x: 0, y: 500, largura: 800, altura: 100 },
      new Retangulo2D(300, 400, 200, 30),
      new Retangulo2D(500, 300, 200, 30),
    ];
    this.jogador = new Personagem(100, 300, 40, 60, this.plataformas);
    this.teclas = {};
    this.jogador.setForcaPulo(-12);
    this.jogador.setGravidade(0.6);

    this.velocidadeHorizontal = 5;
  }
  teclaPressionada(e) {
    this.teclas[e.key] = true;
  }
  teclaLiberada(e) {
    this.teclas[e.key] = false;
  }

  atualizar() {
    if (this.teclas["ArrowLeft"]) {
      this.jogador.x -= this.velocidadeHorizontal;
    }
    if (this.teclas["ArrowRight"]) {
      this.jogador.x += this.velocidadeHorizontal;
    }
    if (this.teclas["ArrowUp"]) {
      this.jogador.pular();
    }
    this.jogador.atualizar();
  }
  desenhar() {
    this.limparTela("#1e1e2e");
    this.preenchimento("green");
    for (let plataforma of this.plataformas) {
      this.retangulo(
        plataforma.x,
        plataforma.y,
        plataforma.largura,
        plataforma.altura,
        Estilo.PREENCHIDO,
      );
    }
    this.preenchimento("red");
    this.retangulo(
      this.jogador.getX(),
      this.jogador.getY(),
      40,
      60,
      Estilo.PREENCHIDO,
    );
  }
}
window.addEventListener("load", () => {
  new Template("Exemplo jogo plataforma", "gameCanvas", 800, 600);
});
