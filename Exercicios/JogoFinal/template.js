class Template extends JS_CG_2D_API {
  acaoAoIniciar() {
    this.fundo = new Image();
    this.fundo.src = "imagens/fundo.png";

    this.casa = new Image();
    this.casa.src = "imagens/CasaInicial.png";
  }

  desenhar() {
    this.imagem(this.fundo, 0, 0, 800, 600);
    this.imagem(this.casa, 325, 200, 150, 150);
  }
}

window.addEventListener("load", () => {
  new Template("Jogo Final", "meuCanvas", 800, 600);
});