class Template extends JS_CG_2D_API {
  acaoAoIniciar() {
    this.plataformas = [
      new Retangulo2D(0, 500, 900, 300),
      new Retangulo2D(950, 500, 250, 300),
      new Retangulo2D(0, 0, 70, 500),
      new Retangulo2D(1130, 0, 70, 500),
      new Retangulo2D(70, 0, 1130, 300),
    ];
    this.plataformaDesaparece = new Retangulo2D(900, 500, 50, 300);
    this.plataformas.push(this.plataformaDesaparece);
    this.porta = new Retangulo2D(1010, 420, 60, 80);
    this.bordaPorta = new Retangulo2D(1010, 420, 60, 80);
    this.velocidadeHorizontal = 300;
    this.teclas = {};
    this.anim_correndo_d = this.carregarFrames("correndo_d", 5);
    this.anim_correndo_e = this.carregarFrames("correndo_e", 5);
    this.anim_parado_d = this.carregarFrames("parado_d", 5);
    this.anim_parado_e = this.carregarFrames("parado_e", 5);
    this.anim_pular_d = this.carregarFrames("pular_d", 5);
    this.anim_pular_e = this.carregarFrames("pular_e", 5);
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

  teclaPressionada(e) {
    this.teclas[e.key] = true;
  }

  teclaLiberada(e) {
    this.teclas[e.key] = false;
  }
  atualizar(dt) {
    const passo = this.velocidadeHorizontal * dt;
    if (this.teclas["ArrowLeft"]) {
      this.jogador.x -= passo;
      this.direcao = "e";
    }
    if (this.teclas["ArrowRight"]) {
      this.jogador.x += passo;
      this.direcao = "d";
    }
    if (this.teclas["ArrowUp"] || this.teclas[" "]) {
      this.jogador.pular();
    }
    this.jogador.atualizar();
    this.perso.px = this.jogador.getX() - 4;
    this.perso.py = this.jogador.getY();
    if (!this.jogador.noChao) {
      if (this.direcao === "d") {
        this.perso.setAnimacao(this.anim_pular_d);
      } else {
        this.perso.setAnimacao(this.anim_pular_e);
      }
    } else if (this.teclas["ArrowRight"]) {
      this.perso.setAnimacao(this.anim_correndo_d);
    } else if (this.teclas["ArrowLeft"]) {
      this.perso.setAnimacao(this.anim_correndo_e);
    } else if (this.direcao === "d") {
      this.perso.setAnimacao(this.anim_parado_d);
    } else {
      this.perso.setAnimacao(this.anim_parado_e);
    }

    if (this.plataformaDesaparece) {
      const distancia = Math.abs(
        this.jogador.getX() +
          this.jogador.w / 2 -
          (this.plataformaDesaparece.x + this.plataformaDesaparece.largura / 2),
      );

      if (distancia < 20) {
        const indice = this.plataformas.indexOf(this.plataformaDesaparece);

        if (indice !== -1) {
          this.plataformas.splice(indice, 1);
        }

        this.plataformaDesaparece = null;
      }
    }

    const jogadorX = this.jogador.getX();

    if (jogadorX + this.jogador.w >= this.porta.x + this.porta.largura * 0.9) {
      this.ganhou = true;
    }

    if (this.jogador.getY() > 800) {
      this.perdeu = true;
      return;
    }

    this.perso.setVelocidade(0, 0);
    this.perso.atualizar();
  }

  desenhar() {
    this.limparTela("#FEB854");
    this.preenchimento("#996B07");
    for (const plat of this.plataformas) {
      this.retangulo(plat, Estilo.PREENCHIDO);
    }
    this.contorno(10, "#996B07");
    this.retangulo(this.bordaPorta, Estilo.LINHAS);
    this.preenchimento("#C8C8C8");
    this.retangulo(this.porta, Estilo.PREENCHIDO);
    this.desenharSprite(this.perso);
    if (this.ganhou) {
      this.limparTela("#000000");
      this.preenchimento("#FFFFFF");
      this.texto("VOCÊ GANHOU!", 450, 350);
      this.texto("Você encontrou a saída!", 420, 400);
      return;
    }

    if (this.perdeu) {
      this.limparTela("#000000");
      this.preenchimento("#FFFFFF");
      this.texto("VOCÊ PERDEU!", 450, 350);
      return;
    }
  }
}
window.addEventListener("load", () => {
  new Template("Jogo Final", "gameCanvas", 1200, 800);
});
