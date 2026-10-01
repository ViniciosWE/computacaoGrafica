class Template extends JS_CG_2D_API {
  acaoAoIniciar() {
    this.personagem = new Retangulo2D(50, 400, 80, 80);
    this.parede = new Retangulo2D(250, 100, 50, 300);
    this.personagem.velocidade = 100;
    this.teclas = {};
  }
  teclaPressionada(e) {
    this.teclas[e.key] = true;
  }
  teclaLiberada(e) {
    this.teclas[e.key] = false;
  }
  atualizar(dt) {
    let vx = 0;
    let vy = 0;
    if (this.teclas["ArrowRight"]) {
      vx = 1;
    }
    if (this.teclas["ArrowLeft"]) {
      vx = -1;
    }
    if (this.teclas["ArrowUp"]) {
      vy = -1;
    }
    if (this.teclas["ArrowDown"]) {
      vy = 1;
    }
    if (vx != 0 && vy != 0) {
      vx *= 0.7;
      vy *= 0.7;
    }
    let passo = this.personagem.velocidade * dt;
    let xAnt = this.personagem.x;
    this.personagem.x += passo * vx;
    if (this.colisao(this.personagem, this.parede)) {
      this.personagem.x = xAnt;
    }
    let yAnt = this.personagem.y;
    this.personagem.y += passo * vy;
    if (this.colisao(this.personagem, this.parede)) {
      this.personagem.y = yAnt;
    }

    if (this.personagem.x < 0) {
      this.personagem.x = 0;
    }
    if (this.personagem.x > this.larguraTela() - this.personagem.getWidth()) {
      this.personagem.x = this.larguraTela() - this.personagem.getWidth();
    }
    if (this.personagem.y < 0) {
      this.personagem.y = 0;
    }
    if (this.personagem.y > this.alturaTela() - this.personagem.getHeight()) {
      this.personagem.y = this.alturaTela() - this.personagem.getHeight();
    }
  }
  desenhar() {
    this.limparTela("#1e1e2e");
    this.preenchimento("#3434f0");
    this.retangulo(this.personagem, Estilo.PREENCHIDO);
    this.preenchimento("#f0a534");
    this.retangulo(this.parede, Estilo.PREENCHIDO);
  }
}
window.addEventListener("load", () => {
  new Template("Exemplo001", "gameCanvas", 800, 600);
});
