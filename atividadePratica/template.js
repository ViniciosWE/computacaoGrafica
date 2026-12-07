class Template extends JS_CG_2D_API {
  acaoAoIniciar() {
    this.casaX = -80;
    this.teclas = {};
  }
  teclaPressionada(e) {
    this.teclas[e.key] = true;
  }
  teclaLiberada(e) {
    this.teclas[e.key] = false;
  }
  atualizar() {
    if (this.teclas["ArrowRight"]) {
      this.casaX += 2;
    }
    if (this.teclas["ArrowLeft"]) {
      this.casaX -= 2;
    }
    if (this.casaX < -80) {
      this.casaX = -80;
    }
    if (this.casaX > 800 - 220) {
      this.casaX = 800 - 220;
    }
  }

  desenhar() {
    this.limparTela("lightblue");
    this.preenchimento("darkblue");
    this.texto("Exercício Prático 1", 280, 45, 28, "bold");
    this.preenchimento("yellow");
    this.circulo(620, 40, 120, 120, Estilo.PREENCHIDO);
    this.preenchimento("green");
    this.retangulo(0, 470, 800, 140, Estilo.PREENCHIDO);
    this.retangulo(220, 300, 220, 170, Estilo.LINHAS);
    this.triangulo(190, 300, 330, 200, 470, 300, Estilo.LINHAS);
    this.preenchimento("#1a40eb");
    this.retangulo(this.casaX, 300, 220, 170, Estilo.PREENCHIDO);
    this.preenchimento("#58595f");
    this.triangulo(
      this.casaX - 30,
      300,
      this.casaX + 110,
      200,
      this.casaX + 250,
      300,
      Estilo.PREENCHIDO,
    );
    if (this.casaX === 220) {
      this.preenchimento("green");
      this.texto("Lugar correto!", 320, 150, 24, "bold");
    }
    this.preenchimento("#654321");
    this.retangulo(this.casaX + 85, 370, 50, 100, Estilo.PREENCHIDO);
    this.preenchimento("lightblue");
    this.retangulo(this.casaX + 25, 340, 45, 45, Estilo.PREENCHIDO);
    this.preenchimento("#8B4513");
    this.retangulo(560, 360, 35, 110, Estilo.PREENCHIDO);
    this.preenchimento("#0e441e");
    this.triangulo(530, 360, 577, 250, 625, 360, Estilo.PREENCHIDO);
    this.triangulo(535, 320, 577, 250, 620, 320, Estilo.PREENCHIDO);
  }
}

window.addEventListener("load", () => {
  new Template("Exercício001", "meuCanvas", 800, 600);
});
