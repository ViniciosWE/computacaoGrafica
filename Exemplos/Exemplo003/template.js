class Template extends JS_CG_2D_API {
  acaoAoIniciar() {}
  atualizar() {}
  desenhar() {
    this.limparTela("#1e1e2e");
  }
}
window.addEventListener("load", () => {
  new Template("Exercio003", "gameCanvas", 800, 600);
});
