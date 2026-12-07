class Template extends JS_CG_2D_API {
  acaoAoIniciar() {
    this.tela = "menu";
    this.faseSelecionada = 1;
    this.faseAtual = 1;
    this.vidas = 3;
    this.fasesConcluidas = [];
    this.velocidadeHorizontal = 285;
    this.teclas = {};
    this.anim_correndo_d = this.carregarFrames("correndo_d", 5);
    this.anim_correndo_e = this.carregarFrames("correndo_e", 5);
    this.anim_parado_d = this.carregarFrames("parado_d", 5);
    this.anim_parado_e = this.carregarFrames("parado_e", 5);
    this.anim_pular_d = this.carregarFrames("pular_d", 5);
    this.anim_pular_e = this.carregarFrames("pular_e", 5);
    EfeitosSonoros.carregarSom("sumirPlataforma", "sons/sumirPlataforma.mp3");
    EfeitosSonoros.carregarSom("Renascer", "sons/Renascer.mp3");
    EfeitosSonoros.carregarSom("pulo", "sons/pulo.mp3");
    EfeitosSonoros.carregarSom("morreu", "sons/morreu.mp3");
    EfeitosSonoros.carregarSom("Ganhou", "sons/Ganhou.mp3");
    EfeitosSonoros.volumeSom("sumirPlataforma", 0.5);
    EfeitosSonoros.volumeSom("Renascer", 0.5);
    EfeitosSonoros.volumeSom("pulo", 0.5);
    EfeitosSonoros.volumeSom("morreu", 0.5);
    EfeitosSonoros.volumeSom("Ganhou", 0.5);
    this.configurarFase(1);
    this.tempoInicio = 0;
    this.tempoFase = 0;
    this.tempoTotal = 0;
  }

  configurarFase(numero) {
    this.faseAtual = numero;
    this.plataformas = [];
    this.plataformaDesaparece = null;
    this.indicePlataformaDesaparece = null;
    this.plataformaAnda = null;
    this.tempoPlataforma = 0;
    this.plataformaAtivada = false;
    this.bola = null;
    this.bolaAtiva = false;
    this.bolaNoChao = false;
    this.velocidadeBolaX = 150;
    this.velocidadeBolaY = 0;
    this.etapaFase4 = 0;
    this.espinhosChaoAtivos = false;
    this.torreAtiva = false;
    this.torreAltura = 0;
    this.velocidadeTorre = 800;
    this.torreCrescendo = true;
    this.tempoTorre = 0;
    this.controlesInvertidosFase5 = false;
    this.primeiraInversaoFase5 = false;
    this.segundaInversaoFase5 = false;
    this.moeda = null;
    this.moedaColetada = false;
    this.barreiraFase7 = null;
    this.barreiraFase7Ativa = false;
    this.tempoBarreiraFase7 = 0;
    this.barreiraFase7JaApareceu = false;
    this.barreiraFase7B = null;
    this.barreiraFase7BAtiva = false;
    this.tempoBarreiraFase7B = 0;
    this.barreiraFase7BJaApareceu = false;
    this.plataformaFase8 = null;
    this.plataformaFase8Ativada = false;
    this.tempoPlataformaFase8 = 0;
    this.espinhosFase8Ativos = false;
    this.indiceDesapareceFase9 = 0;
    this.tempoDesapareceFase9 = 0;
    this.obstaculoFase9 = null;
    this.obstaculoFase9Ativo = false;
    this.obstaculoFase9Caindo = false;
    this.velocidadeObstaculoFase9Y = 0;
    this.espinhosFase6Ativos = false;
    if (numero === 1) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 750, 300),
        new Retangulo2D(950, 500, 250, 300),
        new Retangulo2D(0, 0, 70, 500),
        new Retangulo2D(1130, 0, 70, 500),
        new Retangulo2D(70, 0, 1130, 300),
        new Retangulo2D(750, 500, 200, 300),
      );
      this.porta = new Retangulo2D(1010, 420, 60, 80);
      this.bordaPorta = new Retangulo2D(1010, 420, 60, 80);
      this.plataformaDesaparece = this.plataformas[5];
      this.indicePlataformaDesaparece = 5;
    } else if (numero === 2) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 140, 300),
        new Retangulo2D(240, 500, 100, 300),
        new Retangulo2D(340, 500, 710, 300),
        new Retangulo2D(950, 500, 250, 300),
        new Retangulo2D(0, 0, 70, 500),
        new Retangulo2D(1130, 0, 70, 500),
        new Retangulo2D(70, 0, 1130, 300),
        new Retangulo2D(140, 500, 100, 300),
      );
      this.porta = new Retangulo2D(1010, 420, 60, 80);
      this.bordaPorta = new Retangulo2D(1010, 420, 60, 80);
      this.plataformaDesaparece = this.plataformas[7];
      this.indicePlataformaDesaparece = 7;
      this.plataformaAnda = this.plataformas[2];
    } else if (numero === 3) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 500, 300),
        new Retangulo2D(700, 500, 500, 300),
        new Retangulo2D(0, 0, 70, 500),
        new Retangulo2D(1130, 0, 70, 500),
        new Retangulo2D(70, 0, 1130, 300),
        new Retangulo2D(500, 500, 200, 300),
      );
      this.porta = new Retangulo2D(1010, 420, 60, 80);
      this.bordaPorta = new Retangulo2D(1010, 420, 60, 80);
      this.plataformaDesaparece = this.plataformas[5];
      this.indicePlataformaDesaparece = 5;
      this.bola = new Retangulo2D(850, 100, 50, 50);
    } else if (numero === 4) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 1200, 300),
        new Retangulo2D(0, 0, 70, 500),
        new Retangulo2D(1130, 0, 70, 500),
        new Retangulo2D(70, 0, 1130, 300),
      );
      this.porta = new Retangulo2D(400, 420, 60, 80);
      this.bordaPorta = new Retangulo2D(400, 420, 60, 80);
    } else if (numero === 5) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 500, 300),
        new Retangulo2D(600, 500, 220, 300),
        new Retangulo2D(900, 500, 400, 300),
        new Retangulo2D(0, 0, 70, 500),
        new Retangulo2D(1130, 0, 70, 500),
        new Retangulo2D(70, 0, 1130, 300),
        new Retangulo2D(820, 500, 80, 300),
      );
      this.porta = new Retangulo2D(1010, 420, 60, 80);
      this.bordaPorta = new Retangulo2D(1010, 420, 60, 80);
      this.plataformaDesaparece = this.plataformas[6];
      this.indicePlataformaDesaparece = 6;
    } else if (numero === 6) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 600, 300),
        new Retangulo2D(720, 500, 500, 300),
        new Retangulo2D(0, 0, 70, 500),
        new Retangulo2D(1130, 0, 70, 500),
        new Retangulo2D(70, 0, 1130, 300),
        new Retangulo2D(600, 500, 180, 300),
      );

      this.porta = new Retangulo2D(1010, 420, 60, 80);
      this.bordaPorta = new Retangulo2D(1010, 420, 60, 80);

      this.moeda = new Retangulo2D(610, 450, 30, 30);

      this.plataformaDesaparece = this.plataformas[5];
      this.indicePlataformaDesaparece = 5;

      this.espinhosFase6Ativos = false;
    } else if (numero === 7) {
      this.plataformas.push(
        new Retangulo2D(0, 600, 400, 300),
        new Retangulo2D(0, 0, 70, 600),
        new Retangulo2D(1130, 0, 70, 600),
        new Retangulo2D(70, 0, 1130, 200),
        new Retangulo2D(300, 510, 100, 90),
        new Retangulo2D(900, 300, 250, 300),
        new Retangulo2D(500, 420, 100, 20),
        new Retangulo2D(700, 340, 100, 20),
        new Retangulo2D(900, 600, 300, 300),
        new Retangulo2D(400, 600, 500, 300),
      );
      this.barreiraFase7 = new Retangulo2D(490, 420, 20, 0);
      this.barreiraFase7B = new Retangulo2D(900, 230, 20, 0);
      this.porta = new Retangulo2D(1040, 220, 60, 80);
      this.bordaPorta = new Retangulo2D(1040, 220, 60, 80);
      this.plataformaDesaparece = this.plataformas[9];
      this.indicePlataformaDesaparece = 9;
    } else if (numero === 8) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 200, 300),
        new Retangulo2D(200, 500, 500, 300),
        new Retangulo2D(700, 500, 500, 300),
        new Retangulo2D(0, 0, 70, 500),
        new Retangulo2D(1130, 0, 70, 500),
        new Retangulo2D(70, 0, 1130, 300),
      );

      this.porta = new Retangulo2D(1010, 420, 60, 80);
      this.bordaPorta = new Retangulo2D(1010, 420, 60, 80);

      this.plataformaFase8 = this.plataformas[1];
    } else if (numero === 9) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 400, 300),
        new Retangulo2D(400, 500, 100, 300),
        new Retangulo2D(500, 500, 360, 300),
        new Retangulo2D(860, 500, 100, 300),
        new Retangulo2D(960, 500, 260, 300),
        new Retangulo2D(0, 0, 70, 500),
        new Retangulo2D(1130, 0, 70, 500),
        new Retangulo2D(70, 0, 1130, 300),
      );
      this.porta = new Retangulo2D(1010, 420, 60, 80);
      this.bordaPorta = new Retangulo2D(1010, 420, 60, 80);
      this.obstaculoFase9 = new Retangulo2D(800, 400, 20, 70);
      this.plataformasDesaparecemFase9 = [
        this.plataformas[1],
        this.plataformas[3],
      ];
    } else if (numero === 10) {
      this.plataformas.push(
        new Retangulo2D(0, 500, 300, 300),
        new Retangulo2D(300, 500, 100, 300),
        new Retangulo2D(400, 500, 200, 300),
        new Retangulo2D(600, 500, 100, 300),
        new Retangulo2D(700, 500, 500, 300),
        new Retangulo2D(0, 0, 70, 500),
        new Retangulo2D(1130, 0, 70, 500),
        new Retangulo2D(70, 0, 1130, 300),
      );
      this.porta = new Retangulo2D(1010, 420, 60, 80);
      this.bordaPorta = new Retangulo2D(1010, 420, 60, 80);
      this.plataformasDesaparecemFase10 = [
        this.plataformas[1],
        this.plataformas[3],
      ];

      this.indiceDesapareceFase10 = 0;
      this.tempoDesapareceFase10 = 0;
      this.espinhoFase10Ativo = false;
      this.bolaFase10 = null;
      this.bolaFase10Ativa = false;
      this.velocidadeBolaFase10Y = 0;
    }
    this.reiniciarJogo();
  }

  reiniciarJogo() {
    this.jogador = new Personagem(100, 440, 40, 60, this.plataformas);
    this.jogador.setForcaPulo(-11);
    this.perso = new Sprite(100, 440, 48, 60);
    if (this.faseAtual === 7) {
      this.jogador.y = 540;
      this.perso.py = 540;
    }
    this.direcao = "d";
    this.perso.setAnimacao(this.anim_parado_d);
    this.teclas = {};
    this.vitoria = false;
    this.derrota = false;
    EfeitosSonoros.tocarSom("Renascer");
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
    } else if (this.tela === "jogo") {
      if (e.key === "ArrowUp" || e.key === " ") {
        this.jogador.pular();
        EfeitosSonoros.tocarSom("pulo");
      }

      if (e.key === "Escape") {
        this.tela = "menu";
        this.teclas = {};
      }

      if (e.key.toLowerCase() === "r") {
        this.configurarFase(this.faseAtual);
      }
    } else if (this.tela === "resultado") {
      if (e.key === "Enter") {
        if (this.vitoria) {
          if (this.fasesConcluidas.length === 10) {
            this.reiniciarTudo();
          } else {
            let proximaFase = this.faseAtual + 1;

            if (proximaFase > 10) {
              this.tela = "menu";
            } else {
              this.iniciarFase(proximaFase);
            }
          }
        } else {
          if (this.vidas > 0) {
            this.iniciarFase(this.faseAtual);
          } else {
            this.reiniciarTudo();
          }
        }

        this.teclas = {};
      }

      if (e.key === "Escape") {
        if (this.derrota && this.vidas <= 0) {
          this.reiniciarTudo();
        } else if (this.vitoria && this.fasesConcluidas.length === 10) {
          this.reiniciarTudo();
        } else {
          this.tela = "menu";
          this.teclas = {};
        }
      }
    }
  }

  reiniciarTudo() {
    this.vidas = 3;
    this.fasesConcluidas = [];
    this.faseSelecionada = 1;
    this.faseAtual = 1;
    this.tempoTotal = 0;
    this.tempoFase = 0;
    this.tela = "menu";
    this.teclas = {};
    this.configurarFase(1);
    this.tela = "menu";
  }

  teclaLiberada(e) {
    this.teclas[e.key] = false;
  }
  atualizar(dt) {
    if (this.tela !== "jogo") {
      return;
    }
    this.tempoTotal += dt;
    this.tempoFase = this.tempoTotal;
    const passo = this.velocidadeHorizontal * dt;

    let esquerda = this.teclas["ArrowLeft"];
    let direita = this.teclas["ArrowRight"];

    if (this.faseAtual === 5) {
      let x = this.jogador.getX();

      if (x > 400 && !this.primeiraInversaoFase5) {
        this.controlesInvertidosFase5 = true;
        this.primeiraInversaoFase5 = true;
      }
      if (x > 650 && this.primeiraInversaoFase5 && !this.segundaInversaoFase5) {
        this.controlesInvertidosFase5 = false;
      }
      if (x > 930 && !this.segundaInversaoFase5) {
        this.controlesInvertidosFase5 = true;
        this.segundaInversaoFase5 = true;
      }

      if (this.controlesInvertidosFase5) {
        let auxiliar = esquerda;
        esquerda = direita;
        direita = auxiliar;
      }
    }

    if (esquerda) {
      this.jogador.x -= passo;
      this.direcao = "e";
    }

    if (direita) {
      this.jogador.x += passo;
      this.direcao = "d";
    }
    if (this.teclas["ArrowUp"] || this.teclas[" "]) {
      this.jogador.pular();
    }
    this.jogador.atualizar();
    if (this.faseAtual === 6 && !this.moedaColetada) {
      if (
        this.jogador.getX() + 40 > this.moeda.x &&
        this.jogador.getX() < this.moeda.x + this.moeda.largura &&
        this.jogador.getY() + 60 > this.moeda.y &&
        this.jogador.getY() < this.moeda.y + this.moeda.altura
      ) {
        this.moedaColetada = true;
      }
    }
    if (this.faseAtual === 9 && this.indiceDesapareceFase9 < 2) {
      let plataforma =
        this.plataformasDesaparecemFase9[this.indiceDesapareceFase9];

      if (this.jogador.getX() + 40 > plataforma.x - 50) { // faz a plataforma sumir
        this.tempoDesapareceFase9 += dt;
        if (this.tempoDesapareceFase9 >= 0.5) {
          let indice = this.plataformas.indexOf(plataforma);
          if (indice !== -1) {
            this.plataformas.splice(indice, 1);
          }
          this.indiceDesapareceFase9++;
          this.tempoDesapareceFase9 = 0;
          EfeitosSonoros.tocarSom("sumirPlataforma");
        }
      }
    }
    if (
      this.faseAtual === 9 &&
      !this.obstaculoFase9Ativo &&
      this.jogador.getX() > 650
    ) {
      this.obstaculoFase9Ativo = true;
    }
    if (this.faseAtual === 9 && this.obstaculoFase9Ativo) {
      if (!this.obstaculoFase9Caindo) {//enquanto não estiver caindo o retângulo se movimenta para a esquerda
        this.obstaculoFase9.x -= 250 * dt;
        if (this.obstaculoFase9.x <= 480) { //ao chegar na posição 480, para de andar e começa a cair
          this.obstaculoFase9.x = 480;
          this.obstaculoFase9Caindo = true;
          this.velocidadeObstaculoFase9Y = 0;
        }
      } else {
        this.velocidadeObstaculoFase9Y += 1200 * dt;
        this.obstaculoFase9.y += this.velocidadeObstaculoFase9Y * dt;
      }
      if (
        this.jogador.getX() + 40 > this.obstaculoFase9.x &&
        this.jogador.getX() < this.obstaculoFase9.x + 20 &&
        this.jogador.getY() + 60 > this.obstaculoFase9.y &&
        this.jogador.getY() < this.obstaculoFase9.y + 70
      ) {
        this.derrota = true;
        this.vidas--;
        EfeitosSonoros.tocarSom("morreu");
        this.tela = "resultado";
        return;
      }
      if (this.obstaculoFase9.y > 800) {
        this.obstaculoFase9Ativo = false;
      }
    }
    if (this.faseAtual === 10 && this.indiceDesapareceFase10 < 2) {
      let plataforma =
        this.plataformasDesaparecemFase10[this.indiceDesapareceFase10];

      if (this.jogador.getX() + 40 > plataforma.x - 50) {
        this.tempoDesapareceFase10 += dt;

        if (this.tempoDesapareceFase10 >= 0.5) {
          let indice = this.plataformas.indexOf(plataforma);

          if (indice !== -1) {
            this.plataformas.splice(indice, 1);
          }

          this.indiceDesapareceFase10++;
          this.tempoDesapareceFase10 = 0;
          EfeitosSonoros.tocarSom("sumirPlataforma");

          if (this.indiceDesapareceFase10 === 2) {
            this.espinhoFase10Ativo = true;
            this.bolaFase10 = new Retangulo2D(1050, 100, 50, 50);
            this.bolaFase10Ativa = true;
            this.velocidadeBolaFase10Y = 0;
            this.velocidadeBolaFase10X = 300;
            this.bolaFase10NoChao = false;
          }
        }
      }
    }
    if (this.faseAtual === 10 && this.bolaFase10Ativa) {
      if (!this.bolaFase10NoChao) {
        this.velocidadeBolaFase10Y += 1200 * dt;
        this.bolaFase10.y += this.velocidadeBolaFase10Y * dt;
        if (this.bolaFase10.y + 50 >= 500 && this.bolaFase10.x >= 700) {
          this.bolaFase10.y = 450;
          this.velocidadeBolaFase10Y = 0;
          this.bolaFase10NoChao = true;
        }
      } else {
        this.bolaFase10.x -= this.velocidadeBolaFase10X * dt;
        if (this.bolaFase10.x + 50 <= 700) {
          this.bolaFase10NoChao = false;
          this.velocidadeBolaFase10Y = 0;
        }
      }
      if (
        this.jogador.getX() + 40 > this.bolaFase10.x &&
        this.jogador.getX() < this.bolaFase10.x + 50 &&
        this.jogador.getY() + 60 > this.bolaFase10.y &&
        this.jogador.getY() < this.bolaFase10.y + 50
      ) {
        this.derrota = true;
        this.vidas--;
        EfeitosSonoros.tocarSom("morreu");
        this.tela = "resultado";
        return;
      }
      if (this.bolaFase10.y > 800) {
        this.bolaFase10Ativa = false;
      }
    }
    if (
      this.faseAtual === 10 &&
      this.espinhoFase10Ativo &&
      this.jogador.getX() + 40 > 760 &&
      this.jogador.getX() < 820 &&
      this.jogador.getY() + 60 > 480
    ) {
      this.derrota = true;
      this.vidas--;
      EfeitosSonoros.tocarSom("morreu");
      this.tela = "resultado";
      return;
    }
    if (this.faseAtual === 8 && !this.bolaAtiva) {
      if (this.jogador.getX() > 780) {
        this.bola = new Retangulo2D(950, 100, 50, 50);
        this.bolaAtiva = true;
        this.bolaNoChao = false;
        this.velocidadeBolaY = 0;
        this.velocidadeBolaX = 250;
      }
    }
    if (this.faseAtual === 8 && this.bolaAtiva) {
      if (!this.bolaNoChao) {
        this.velocidadeBolaY += 1200 * dt;
        this.bola.y += this.velocidadeBolaY * dt;
        if (this.bola.y + 50 >= 500 && this.bola.x >= 750) {
          this.bola.y = 450;
          this.velocidadeBolaY = 0;
          this.bolaNoChao = true;
        }
      } else {
        this.bola.x -= this.velocidadeBolaX * dt;
        if (this.bola.x <= 650) {
          this.bolaNoChao = false;
          this.velocidadeBolaY = 0;
        }
      }
      if (
        this.jogador.getX() + 40 > this.bola.x &&
        this.jogador.getX() < this.bola.x + 50 &&
        this.jogador.getY() + 60 > this.bola.y &&
        this.jogador.getY() < this.bola.y + 50
      ) {
        this.derrota = true;
        this.vidas--;
        EfeitosSonoros.tocarSom("morreu");
        this.tela = "resultado";
        return;
      }
    }
    if (this.faseAtual === 8 && !this.plataformaFase8Ativada) {
      if (this.jogador.getX() > 250) {
        this.plataformaFase8Ativada = true;
      }
    }
    if (this.faseAtual === 8 && this.plataformaFase8Ativada) {
      this.plataformaFase8.x += 200 * dt;
    }
    if (this.faseAtual === 8 && !this.espinhosFase8Ativos) {
      if (this.jogador.getX() > 620) {
        this.espinhosFase8Ativos = true;
      }
    }
    if (
      this.faseAtual === 8 &&
      this.espinhosFase8Ativos &&
      this.jogador.getX() + 40 > 700 &&
      this.jogador.getX() < 780 &&
      this.jogador.getY() + 60 > 480
    ) {
      this.derrota = true;
      this.vidas--;
      EfeitosSonoros.tocarSom("morreu");
      this.tela = "resultado";
      return;
    }
    if (this.faseAtual === 7 && !this.barreiraFase7JaApareceu) {
      let x = this.jogador.getX();
      let y = this.jogador.getY();

      if (!this.jogador.noChao && x + 40 > 480 && x < 620 && y < 500) {
        this.barreiraFase7Ativa = true;
        this.barreiraFase7JaApareceu = true;
        this.tempoBarreiraFase7 = 1;

        this.barreiraFase7.y = 340;
        this.barreiraFase7.altura = 100;
      }
    }
    if (this.faseAtual === 7 && this.barreiraFase7Ativa) {
      this.tempoBarreiraFase7 -= dt;

      if (this.tempoBarreiraFase7 <= 0) {
        this.barreiraFase7Ativa = false;
        this.barreiraFase7.altura = 0;
      }
      let jogadorX = this.jogador.getX();
      let jogadorY = this.jogador.getY();

      if (
        jogadorX + 40 > this.barreiraFase7.x &&
        jogadorX < this.barreiraFase7.x + this.barreiraFase7.largura &&
        jogadorY + 60 > this.barreiraFase7.y &&
        jogadorY < this.barreiraFase7.y + this.barreiraFase7.altura
      ) {
        if (jogadorX < this.barreiraFase7.x) {
          this.jogador.x = this.barreiraFase7.x - 40;
        } else {
          this.jogador.x = this.barreiraFase7.x + this.barreiraFase7.largura;
        }
      }
    }
    if (this.faseAtual === 7 && !this.barreiraFase7BJaApareceu) {
      let x = this.jogador.getX();
      let y = this.jogador.getY();

      if (!this.jogador.noChao && x + 40 > 850 && x < 950 && y < 300) {
        this.barreiraFase7BAtiva = true;
        this.barreiraFase7BJaApareceu = true;
        this.tempoBarreiraFase7B = 1;

        this.barreiraFase7B.altura = 100;
      }
    }
    if (this.faseAtual === 7 && this.barreiraFase7BAtiva) {
      this.tempoBarreiraFase7B -= dt;

      if (this.tempoBarreiraFase7B <= 0) {
        this.barreiraFase7BAtiva = false;
        this.barreiraFase7B.altura = 0;
      }
      let jogadorX = this.jogador.getX();
      let jogadorY = this.jogador.getY();

      if (
        jogadorX + 40 > this.barreiraFase7B.x &&
        jogadorX < this.barreiraFase7B.x + this.barreiraFase7B.largura &&
        jogadorY + 60 > this.barreiraFase7B.y &&
        jogadorY < this.barreiraFase7B.y + this.barreiraFase7B.altura
      ) {
        if (jogadorX < this.barreiraFase7B.x) {
          this.jogador.x = this.barreiraFase7B.x - 40;
        } else {
          this.jogador.x = this.barreiraFase7B.x + this.barreiraFase7B.largura;
        }
      }
    }
    if (this.faseAtual === 4) {
      let x = this.jogador.getX();
      let y = this.jogador.getY();
      if (this.etapaFase4 === 0 && x > 350) {
        this.porta.x = 1010;
        this.bordaPorta.x = 1010;
        this.etapaFase4 = 1;
      }
      if (this.etapaFase4 === 1 && x > 430) { //quando o jogador passa da posição 430, os espinhos do chão aparecem
        this.espinhosChaoAtivos = true;
        this.etapaFase4 = 2;
      }
      if (this.etapaFase4 === 2 && x > 840) {
        this.torreAtiva = true;
        this.torreCrescendo = true;
        this.etapaFase4 = 3;
      }
      if (this.torreAtiva) {
        if (this.torreCrescendo) {
          this.torreAltura += this.velocidadeTorre * dt;

          if (this.torreAltura >= 200) {
            this.torreAltura = 200;
            this.torreCrescendo = false;
            this.tempoTorre = 0;
          }
        } else {
          this.tempoTorre += dt;

          if (this.tempoTorre >= 1) {
            this.torreAltura -= this.velocidadeTorre * dt;

            if (this.torreAltura <= 0) {
              this.torreAltura = 0;
              this.torreAtiva = false;
            }
          }
        }
      }
      if (this.espinhosChaoAtivos && x + 40 > 500 && x < 560 && y + 60 > 480) {
        this.derrota = true;
        this.vidas--;
        EfeitosSonoros.tocarSom("morreu");
        this.tela = "resultado";
        return;
      }
      if (
        this.torreAtiva &&
        this.torreAltura > 0 &&
        x + 40 > 900 &&
        x < 940 &&
        y + 60 > 300 &&
        y < 320 + this.torreAltura
      ) {
        this.derrota = true;
        this.vidas--;
        EfeitosSonoros.tocarSom("morreu");
        this.tela = "resultado";
        return;
      }
    }
    if (this.plataformaAnda && !this.plataformaAtivada) {
      if (this.jogador.getX() > this.plataformaAnda.x - 50) {
        this.plataformaAtivada = true;
      }
    }

    if (this.plataformaAtivada) {
      this.tempoPlataforma += dt;

      if (this.tempoPlataforma >= 0.03) {
        this.plataformaAnda.largura -= 5;
        this.plataformaAnda.x += 5;
        this.tempoPlataforma = 0;
      }
    }
    this.perso.px = this.jogador.getX() - 4;
    this.perso.py = this.jogador.getY();
    if (!this.jogador.noChao) {
      if (this.direcao === "d") {
        this.perso.setAnimacao(this.anim_pular_d);
      } else {
        this.perso.setAnimacao(this.anim_pular_e);
      }
    } else if (direita) {
      this.perso.setAnimacao(this.anim_correndo_d);
    } else if (esquerda) {
      this.perso.setAnimacao(this.anim_correndo_e);
    } else if (this.direcao === "d") {
      this.perso.setAnimacao(this.anim_parado_d);
    } else {
      this.perso.setAnimacao(this.anim_parado_e);
    }

    if (this.plataformaDesaparece) {
      if (this.jogador.getX() > this.plataformaDesaparece.x) {
        this.plataformas.splice(this.indicePlataformaDesaparece, 1);
        this.plataformaDesaparece = null;
        EfeitosSonoros.tocarSom("sumirPlataforma");

        if (this.faseAtual === 3) {
          this.bolaAtiva = true;
        }
      }
    }
    if (this.faseAtual === 6 && !this.espinhosFase6Ativos) {
      if (this.jogador.getX() > 850) {
        this.espinhosFase6Ativos = true;
      }
    }
    if (
      this.faseAtual === 6 &&
      this.espinhosFase6Ativos &&
      this.jogador.getX() + 40 > 900 &&
      this.jogador.getX() < 960 &&
      this.jogador.getY() + 60 > 480
    ) {
      this.derrota = true;
      this.vidas--;
      EfeitosSonoros.tocarSom("morreu");
      this.tela = "resultado";
      return;
    }
    if (this.faseAtual === 3 && this.bolaAtiva) {
      if (!this.bolaNoChao) {
        this.velocidadeBolaY += 900 * dt; // faz a bola cair pela gravidade
        this.bola.y += this.velocidadeBolaY * dt;
        if (this.bola.x >= 700 && this.bola.y + 50 >= 500) {//verifica se a bola chegou ao chão
          this.bola.y = 450;
          this.velocidadeBolaY = 0;
          this.bolaNoChao = true;
        }
      } else {
        this.bola.x -= this.velocidadeBolaX * dt; //bola começa a rolar para a esquerda
        if (this.bola.x + 50 <= 700) { // cai no buraco
          this.bolaNoChao = false;
          this.velocidadeBolaY = 0;
        }
      }
      if (
        this.jogador.getX() + 40 > this.bola.x &&
        this.jogador.getX() < this.bola.x + 50 &&
        this.jogador.getY() + 60 > this.bola.y &&
        this.jogador.getY() < this.bola.y + 50
      ) {
        this.derrota = true;
        this.vidas--;
        EfeitosSonoros.tocarSom("morreu");
        this.tela = "resultado";
      }
      if (this.bola.y > 800) {
        this.bolaAtiva = false;
      }
    }

    if (
      (this.faseAtual !== 6 || this.moedaColetada) &&
      this.jogador.getX() + 10 >= this.porta.x &&
      this.jogador.getX() <= this.porta.x + this.porta.largura &&
      this.jogador.getY() + 60 >= this.porta.y &&
      this.jogador.getY() <= this.porta.y + this.porta.altura
    ) {
      this.vitoria = true;
      EfeitosSonoros.tocarSom("Ganhou");
      this.tela = "resultado";
      if (!this.fasesConcluidas.includes(this.faseAtual)) {
        this.fasesConcluidas.push(this.faseAtual);
      }
    }

    if (this.jogador.getY() > 800) {
      this.derrota = true;
      EfeitosSonoros.tocarSom("morreu");
      this.vidas--;
      this.tela = "resultado";
    }

    this.perso.setVelocidade(0, 0);
    this.perso.atualizar();
  }

  desenhar() {
    if (this.tela === "menu") {
      this.desenharMenu();
    } else if (this.tela === "jogo") {
      this.desenharFase();
    } else if (this.tela === "resultado") {
      this.desenharResultado();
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
        this.preenchimento("#0c5a2c");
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
    if (this.faseAtual === 6 && this.espinhosFase6Ativos) {
      this.preenchimento("#555555");

      for (let x = 900; x < 960; x += 20) {
        this.triangulo(x, 500, x + 10, 480, x + 20, 500, Estilo.PREENCHIDO);
      }
    }
    if (this.faseAtual === 9 && this.obstaculoFase9Ativo) { 
      this.preenchimento("#996b07");
      this.retangulo(this.obstaculoFase9, Estilo.PREENCHIDO);
    }
    if (this.faseAtual === 10 && this.espinhoFase10Ativo) {
      this.preenchimento("#555555");

      for (let x = 760; x <= 800; x += 20) {
        this.triangulo(x, 500, x + 10, 480, x + 20, 500, Estilo.PREENCHIDO);
      }
    }

    if (this.faseAtual === 10 && this.bolaFase10Ativa) {
      this.preenchimento("#bd0202");
      this.circulo(
        this.bolaFase10.x,
        this.bolaFase10.y,
        50,
        50,
        Estilo.PREENCHIDO,
      );
    }
    if (this.faseAtual === 8 && this.espinhosFase8Ativos) {
      this.preenchimento("#555555");

      for (let x = 700; x <= 740; x += 20) {
        this.triangulo(x, 500, x + 10, 480, x + 20, 500, Estilo.PREENCHIDO);
      }
    }
    if (this.faseAtual === 7 && this.barreiraFase7Ativa) {
      this.preenchimento("#996B07");
      this.retangulo(this.barreiraFase7, Estilo.PREENCHIDO);
    }
    if (this.faseAtual === 7 && this.barreiraFase7BAtiva) {
      this.preenchimento("#996b07");
      this.retangulo(this.barreiraFase7B, Estilo.PREENCHIDO);
    }
    if (this.faseAtual === 6 && !this.moedaColetada) {
      this.preenchimento("#FFD700");

      this.circulo(
        this.moeda.x,
        this.moeda.y,
        this.moeda.largura,
        this.moeda.altura,
        Estilo.PREENCHIDO,
      );
    }
    if (this.faseAtual === 4) {
      if (this.espinhosChaoAtivos) {
        this.preenchimento("#555555");

        for (let x = 500; x <= 540; x += 20) {
          this.triangulo(x, 500, x + 10, 480, x + 20, 500, Estilo.PREENCHIDO);
        }
      }

      if (this.torreAtiva && this.torreAltura > 0) {
        this.preenchimento("#555555");
        let alturaEspinhos = Math.min(20, this.torreAltura);
        let alturaCorpo = this.torreAltura - alturaEspinhos;
        this.retangulo(900, 300, 40, alturaCorpo, Estilo.PREENCHIDO);
        for (let x = 900; x < 940; x += 20) {
          this.triangulo(
            x,
            300 + alturaCorpo,
            x + 10,
            300 + this.torreAltura,
            x + 20,
            300 + alturaCorpo,
            Estilo.PREENCHIDO,
          );
        }
      }
    }
    if (this.faseAtual === 3 && this.bolaAtiva) {
      this.preenchimento("#bd0202");
      this.circulo(this.bola.x, this.bola.y, 50, 50, Estilo.PREENCHIDO);
    }
    if (this.faseAtual === 8 && this.bolaAtiva) {
      this.preenchimento("#bd0202");
      this.circulo(this.bola.x, this.bola.y, 50, 50, Estilo.PREENCHIDO);
    }
    this.contorno(10, "#996B07");
    this.retangulo(this.bordaPorta, Estilo.LINHAS);
    if (this.faseAtual === 6 && !this.moedaColetada) {
      this.preenchimento("#888888");
    } else {
      this.preenchimento("#C8C8C8");
    }
    this.retangulo(this.porta, Estilo.PREENCHIDO);
    this.desenharSprite(this.perso);
    this.preenchimento("#6D1102");
    this.texto(
      "TEMPO: " + this.tempoFase.toFixed(1) + "s",
      200,
      75,
      20,
      "bold",
    );
    this.texto("FASE " + this.faseAtual, 50, 40, 25, "bold");
    this.texto("VIDAS: " + this.vidas, 200, 40, 20, "bold");
    this.texto(
      "Setas: movimentar | Espaco/Seta para cima: pular | R: reiniciar | ESC: menu",
      350,
      40,
      16,
      "normal",
    );
  }
  desenharResultado() {
    this.limparTela("#182238");
    this.preenchimento("#FFFFFF");
    if (this.vitoria) {
      this.texto("FASE CONCLUIDA!", 430, 300, 40, "bold");
      if (this.fasesConcluidas.length < 10) {
        this.texto("FASE CONCLUIDA!", 430, 300, 40, "bold");
        this.texto(
          "Fases restantes: " + (10 - this.fasesConcluidas.length),
          530,
          350,
          22,
          "normal",
        );
        this.texto(
          "Pressione ENTER para voltar ao menu",
          440,
          420,
          22,
          "normal",
        );
      } else {
        this.texto(
          "PARABENS! VOCE CONCLUIU TODAS AS FASES!",
          330,
          380,
          25,
          "bold",
        );

        let minutos = Math.floor(this.tempoTotal / 60);
        let segundos = Math.floor(this.tempoTotal % 60);

        this.texto(
          "TEMPO TOTAL: " + minutos + " min " + segundos + " seg",
          450,
          430,
          25,
          "bold",
        );
      }
      this.texto("Pressione ESC para voltar ao menu", 470, 460, 20, "normal");
    } else {
      this.texto("VOCE PERDEU!", 430, 280, 40, "bold");
      this.texto("Vidas restantes: " + this.vidas, 490, 350, 25, "normal");
      if (this.vidas > 0) {
        this.texto(
          "Pressione ENTER para tentar novamente",
          410,
          420,
          22,
          "normal",
        );
      } else {
        this.texto("VOCE PERDEU TODAS AS VIDAS!", 400, 420, 25, "bold");
        this.texto("Todo o progresso sera reiniciado.", 460, 470, 20, "normal");
        this.texto(
          "Pressione ENTER para comecar novamente",
          430,
          530,
          20,
          "normal",
        );
      }
      this.texto("Pressione ESC para voltar ao menu", 450, 570, 20, "normal");
    }
  }
}
window.addEventListener("load", () => {
  new Template("Jogo Final", "gameCanvas", 1200, 800);
});
