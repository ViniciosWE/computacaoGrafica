class Template extends JS_CG_2D_API {
  acaoAoIniciar() {
    // ==========================================
    // CONFIGURAÇÕES DO MUNDO
    // ==========================================
    this.mundoLargura = 2000;
    this.mundoAltura = 1400;
    this.celula = 50;
    this.tamanhoTerreno = 200;

    // ==========================================
    // JOGADOR
    // ==========================================
    this.jogador = {
      x: 270,
      y: 440,
      largura: 30,
      altura: 38,
      velocidade: 190,
    };

    this.energiaMaxima = 100;
    this.energia = 100;

    // ==========================================
    // CÂMERA
    // ==========================================
    this.cameraX = 0;
    this.cameraY = 0;

    // ==========================================
    // ECONOMIA
    // ==========================================
    this.moedas = 350;
    this.dia = 1;

    // O tempo começa às 8 horas
    this.hora = 8;
    this.minuto = 0;

    // Velocidade do relógio:
    // 1 segundo real = 4 minutos no jogo
    this.velocidadeTempo = 4;

    // ==========================================
    // PLANTAÇÕES E INVENTÁRIO
    // ==========================================
    this.terrenos = [];
    this.plantacoes = [];

    this.inventarioSementes = {
      cenoura: 0,
      tomate: 0,
      morango: 0,
      abobora: 0,
    };

    this.colheitas = {
      cenoura: 0,
      tomate: 0,
      morango: 0,
      abobora: 0,
    };

    this.culturas = {
      cenoura: {
        nome: "Cenoura",
        semente: 10,
        venda: 25,
        crescimento: 2,
        agua: 1,
        cor: "#ed8b35",
      },
      tomate: {
        nome: "Tomate",
        semente: 20,
        venda: 50,
        crescimento: 3,
        agua: 1,
        cor: "#e34b42",
      },
      morango: {
        nome: "Morango",
        semente: 35,
        venda: 85,
        crescimento: 4,
        agua: 2,
        cor: "#ef5272",
      },
      abobora: {
        nome: "Abóbora",
        semente: 50,
        venda: 140,
        crescimento: 5,
        agua: 2,
        cor: "#ed9a31",
      },
    };

    // ==========================================
    // ÁGUA E POÇO
    // ==========================================
    this.nivelPoco = 1;
    this.agua = 0;
    this.capacidadeAgua = 5;

    // ==========================================
    // NÍVEIS DAS CONSTRUÇÕES
    // ==========================================
    this.nivelLoja = 1;
    this.nivelMercado = 1;

    // ==========================================
    // CONSTRUÇÕES FIXAS
    // ==========================================
    this.casa = {
      x: 180,
      y: 230,
      largura: 120,
      altura: 100,
    };

    this.loja = {
      x: 420,
      y: 230,
      largura: 120,
      altura: 100,
    };

    this.mercado = {
      x: 660,
      y: 230,
      largura: 120,
      altura: 100,
    };

    this.poco = {
      x: 360,
      y: 480,
      largura: 60,
      altura: 60,
    };

    // ==========================================
    // MENUS E POSICIONAMENTO DE TERRENOS
    // ==========================================
    this.menuAberto = false;
    this.modoColocarTerreno = false;
    this.terrenoFantasma = null;

    this.teclas = {};

    this.mensagem = "Bem-vindo ao Meu Pequeno Vale!";
    this.tempoMensagem = 5;

    this.chuva = false;
  }

  // ==========================================
  // UTILITÁRIOS
  // ==========================================

  mostrarMensagem(texto) {
    this.mensagem = texto;
    this.tempoMensagem = 3.5;
  }

  dinheiro(valor) {
    return Math.round(valor);
  }

  centroJogador() {
    return {
      x: this.jogador.x + this.jogador.largura / 2,
      y: this.jogador.y + this.jogador.altura / 2,
    };
  }

  distancia(ax, ay, bx, by) {
    const dx = ax - bx;
    const dy = ay - by;
    return Math.sqrt(dx * dx + dy * dy);
  }

  perto(construcao, alcance = 100) {
    const jogador = this.centroJogador();

    const cx = construcao.x + construcao.largura / 2;
    const cy = construcao.y + construcao.altura / 2;

    return this.distancia(jogador.x, jogador.y, cx, cy) <= alcance;
  }

  sobrepoe(a, b) {
    return (
      a.x < b.x + b.largura &&
      a.x + a.largura > b.x &&
      a.y < b.y + b.altura &&
      a.y + a.altura > b.y
    );
  }

  terrenoNoLocal(x, y) {
    return this.terrenos.some(
      (t) =>
        x >= t.x &&
        x < t.x + this.tamanhoTerreno &&
        y >= t.y &&
        y < t.y + this.tamanhoTerreno,
    );
  }

  dentroDoMundo(x, y, largura, altura) {
    return (
      x >= 0 &&
      y >= 0 &&
      x + largura <= this.mundoLargura &&
      y + altura <= this.mundoAltura
    );
  }

  totalColheitas() {
    return Object.values(this.colheitas).reduce(
      (soma, quantidade) => soma + quantidade,
      0,
    );
  }

  // ==========================================
  // RELÓGIO
  // ==========================================

  minutosDoDia() {
    return this.hora * 60 + this.minuto;
  }

  estaDeNoite() {
    const minutos = this.minutosDoDia();

    return minutos >= 20 * 60 || minutos < 6 * 60;
  }

  avancarRelogio(minutos) {
    let total = this.minutosDoDia() + minutos;

    while (total >= 24 * 60) {
      total -= 24 * 60;
    }

    this.hora = Math.floor(total / 60);
    this.minuto = Math.floor(total % 60);
  }

  textoHora() {
    return (
      String(this.hora).padStart(2, "0") +
      ":" +
      String(this.minuto).padStart(2, "0")
    );
  }

  iniciarNovoDia() {
    this.dia++;

    this.hora = 6;
    this.minuto = 0;
    this.energia = this.energiaMaxima;

    // Plantações precisam ser regadas novamente
    this.plantacoes.forEach((p) => {
      p.regadaHoje = false;

      if (p.regadaOntem) {
        p.diasCrescimento++;
      }

      p.regadaOntem = false;

      const cultura = this.culturas[p.tipo];

      if (p.diasCrescimento >= cultura.crescimento) {
        p.pronta = true;
      }
    });

    this.mostrarMensagem(
      "Dia " + this.dia + "! Você descansou e recuperou a energia.",
    );
  }

  // ==========================================
  // TECLADO
  // ==========================================

  teclaPressionada(e) {
    const tecla = e.key.toLowerCase();

    // Impedir repetição contínua das teclas de ação
    const primeiraPressao = !this.teclas[tecla];
    this.teclas[tecla] = true;

    if (!primeiraPressao) return;

    // Fechar menus ou cancelar ações
    if (tecla === "escape") {
      if (this.modoColocarTerreno) {
        this.modoColocarTerreno = false;
        this.terrenoFantasma = null;
        this.mostrarMensagem("Compra de terreno cancelada.");
      } else if (this.menuAberto) {
        this.menuAberto = false;
      }
      return;
    }

    // Teclas do menu da loja
    if (this.menuAberto) {
      if (tecla === "1") this.comprarSementes("cenoura");
      if (tecla === "2") this.comprarSementes("tomate");
      if (tecla === "3") this.comprarSementes("morango");
      if (tecla === "4") this.comprarSementes("abobora");
      if (tecla === "5") this.comprarTerreno();
      if (tecla === "6") this.melhorarLoja();
      if (tecla === "7") this.melhorarMercado();
      if (tecla === "8") this.melhorarPoco();
      return;
    }

    // Modo de posicionamento de terreno
    if (this.modoColocarTerreno) {
      if (
        tecla === "arrowup" ||
        tecla === "w" ||
        tecla === "arrowdown" ||
        tecla === "s" ||
        tecla === "arrowleft" ||
        tecla === "a" ||
        tecla === "arrowright" ||
        tecla === "d"
      ) {
        this.moverTerreno(tecla);
      }

      if (tecla === "e" || tecla === "enter") {
        this.confirmarTerreno();
      }

      return;
    }

    // Interação com construções
    if (tecla === "e") {
      if (this.perto(this.casa)) {
        this.tentarDormir();
      } else if (this.perto(this.loja)) {
        this.menuAberto = true;
      } else if (this.perto(this.mercado)) {
        this.venderColheitas();
      } else if (this.perto(this.poco)) {
        this.buscarAgua();
      } else {
        this.mostrarMensagem("Aproxime-se da casa, loja, mercado ou poço.");
      }

      return;
    }

    // Plantar ou colher
    if (tecla === "p" || tecla === " ") {
      this.plantarOuColher();
      return;
    }

    // Regar
    if (tecla === "f") {
      this.regarPlantacao();
      return;
    }

    // Descansar é permitido somente à noite
    if (tecla === "n") {
      this.tentarDormir();
    }
  }

  teclaLiberada(e) {
    this.teclas[e.key.toLowerCase()] = false;
  }

  // ==========================================
  // CASA E SONO
  // ==========================================

  tentarDormir() {
    if (!this.perto(this.casa, 125)) {
      this.mostrarMensagem("Você precisa estar perto da casa.");
      return;
    }

    if (!this.estaDeNoite()) {
      this.mostrarMensagem(
        "Você só pode dormir a partir das 20h. Agora são " +
          this.textoHora() +
          ".",
      );
      return;
    }

    this.iniciarNovoDia();
  }

  // ==========================================
  // LOJA: SEMENTES E TERRENOS
  // ==========================================

  precoComDesconto(precoBase) {
    const desconto = Math.min(0.3, (this.nivelLoja - 1) * 0.075);

    return Math.max(1, Math.round(precoBase * (1 - desconto)));
  }

  comprarSementes(tipo) {
    const cultura = this.culturas[tipo];

    if (!cultura) return;

    const preco = this.precoComDesconto(cultura.semente);

    if (this.moedas < preco) {
      this.mostrarMensagem("Moedas insuficientes!");
      return;
    }

    this.moedas -= preco;
    this.inventarioSementes[tipo]++;

    this.mostrarMensagem(
      "Semente de " + cultura.nome + " comprada por " + preco + " moedas.",
    );
  }

  precoTerreno() {
    return this.precoComDesconto(250 + this.terrenos.length * 100);
  }

  comprarTerreno() {
    const preco = this.precoTerreno();

    if (this.moedas < preco) {
      this.mostrarMensagem("Moedas insuficientes para comprar terreno.");
      return;
    }

    this.moedas -= preco;
    this.menuAberto = false;
    this.modoColocarTerreno = true;

    // Posicionamento inicial perto do personagem
    const jogador = this.centroJogador();
    const tamanho = this.tamanhoTerreno;

    let x = Math.floor((jogador.x + 120) / tamanho) * tamanho;
    let y = Math.floor(jogador.y / tamanho) * tamanho;

    x = Math.max(0, Math.min(this.mundoLargura - tamanho, x));
    y = Math.max(0, Math.min(this.mundoAltura - tamanho, y));

    this.terrenoFantasma = {
      x,
      y,
      largura: tamanho,
      altura: tamanho,
    };

    this.mostrarMensagem(
      "Use WASD ou as setas para posicionar. E confirma; ESC cancela.",
    );
  }

  moverTerreno(tecla) {
    if (!this.terrenoFantasma) return;

    const passo = this.tamanhoTerreno;

    if (tecla === "arrowup" || tecla === "w") {
      this.terrenoFantasma.y -= passo;
    }

    if (tecla === "arrowdown" || tecla === "s") {
      this.terrenoFantasma.y += passo;
    }

    if (tecla === "arrowleft" || tecla === "a") {
      this.terrenoFantasma.x -= passo;
    }

    if (tecla === "arrowright" || tecla === "d") {
      this.terrenoFantasma.x += passo;
    }

    this.terrenoFantasma.x = Math.max(
      0,
      Math.min(this.mundoLargura - this.tamanhoTerreno, this.terrenoFantasma.x),
    );

    this.terrenoFantasma.y = Math.max(
      0,
      Math.min(this.mundoAltura - this.tamanhoTerreno, this.terrenoFantasma.y),
    );
  }

  confirmarTerreno() {
    const novo = this.terrenoFantasma;

    if (!novo) return;

    // Não permitir sobreposição de terrenos
    const sobrepoeTerreno = this.terrenos.some((t) =>
      this.sobrepoe(novo, {
        x: t.x,
        y: t.y,
        largura: this.tamanhoTerreno,
        altura: this.tamanhoTerreno,
      }),
    );

    if (sobrepoeTerreno) {
      this.mostrarMensagem("Já existe um terreno nesse local.");
      return;
    }

    // Construções protegidas
    const construcoes = [this.casa, this.loja, this.mercado, this.poco];

    if (construcoes.some((c) => this.sobrepoe(novo, c))) {
      this.mostrarMensagem(
        "Não é possível colocar terreno sobre uma construção.",
      );
      return;
    }

    this.terrenos.push({
      x: novo.x,
      y: novo.y,
    });

    this.modoColocarTerreno = false;
    this.terrenoFantasma = null;

    this.mostrarMensagem("Novo terreno adicionado à sua fazenda!");
  }

  // ==========================================
  // MELHORIAS
  // ==========================================

  melhorarLoja() {
    if (this.nivelLoja >= 5) {
      this.mostrarMensagem("A loja já está no nível máximo!");
      return;
    }

    const preco = this.nivelLoja * 350;

    if (this.moedas < preco) {
      this.mostrarMensagem(
        "São necessárias " + preco + " moedas para melhorar a loja.",
      );
      return;
    }

    this.moedas -= preco;
    this.nivelLoja++;

    this.mostrarMensagem(
      "Loja melhorada para o nível " +
        this.nivelLoja +
        "! Agora os preços estão menores.",
    );
  }

  melhorarMercado() {
    if (this.nivelMercado >= 5) {
      this.mostrarMensagem("O mercado já está no nível máximo!");
      return;
    }

    const preco = this.nivelMercado * 400;

    if (this.moedas < preco) {
      this.mostrarMensagem(
        "São necessárias " + preco + " moedas para melhorar o mercado.",
      );
      return;
    }

    this.moedas -= preco;
    this.nivelMercado++;

    this.mostrarMensagem(
      "Mercado melhorado para o nível " +
        this.nivelMercado +
        "! Suas vendas agora valem mais.",
    );
  }

  melhorarPoco() {
    if (this.nivelPoco >= 5) {
      this.mostrarMensagem("O poço já está no nível máximo!");
      return;
    }

    const preco = this.nivelPoco * 300;

    if (this.moedas < preco) {
      this.mostrarMensagem(
        "São necessárias " + preco + " moedas para melhorar o poço.",
      );
      return;
    }

    this.moedas -= preco;
    this.nivelPoco++;

    this.capacidadeAgua = 5 + (this.nivelPoco - 1) * 3;

    this.mostrarMensagem(
      "Poço melhorado! Capacidade: " +
        this.capacidadeAgua +
        " unidades de água.",
    );
  }

  // ==========================================
  // POÇO E ÁGUA
  // ==========================================

  buscarAgua() {
    if (!this.perto(this.poco, 100)) {
      this.mostrarMensagem("Aproxime-se do poço.");
      return;
    }

    if (this.agua >= this.capacidadeAgua) {
      this.mostrarMensagem("Seu balde já está cheio!");
      return;
    }

    if (!this.gastarEnergia(3)) return;

    // Poços melhores permitem coletar mais água por interação
    const quantidade = Math.min(
      1 + Math.floor((this.nivelPoco - 1) / 2),
      this.capacidadeAgua - this.agua,
    );

    this.agua += quantidade;

    this.mostrarMensagem(
      "Você buscou " +
        quantidade +
        " unidade(s) de água. " +
        "Balde: " +
        this.agua +
        "/" +
        this.capacidadeAgua +
        ".",
    );
  }

  // ==========================================
  // ENERGIA
  // ==========================================

  gastarEnergia(valor) {
    if (this.energia < valor) {
      this.mostrarMensagem(
        "Você está sem energia! Volte para casa e durma à noite.",
      );
      return false;
    }

    this.energia -= valor;
    return true;
  }

  // ==========================================
  // PLANTAR, REGAR E COLHER
  // ==========================================

  plantarOuColher() {
    const centro = this.centroJogador();

    const x = Math.floor(centro.x / this.celula) * this.celula;
    const y = Math.floor(centro.y / this.celula) * this.celula;

    if (!this.terrenoNoLocal(x + 1, y + 1)) {
      this.mostrarMensagem("Você precisa comprar um terreno antes de plantar.");
      return;
    }

    const plantacao = this.plantacoes.find((p) => p.x === x && p.y === y);

    if (plantacao) {
      if (!plantacao.pronta) {
        this.mostrarMensagem("Essa planta ainda está crescendo. Regue com F.");
        return;
      }

      if (!this.gastarEnergia(2)) return;

      this.colheitas[plantacao.tipo]++;
      this.plantacoes = this.plantacoes.filter((p) => p !== plantacao);

      this.mostrarMensagem(this.culturas[plantacao.tipo].nome + " colhido!");
      return;
    }

    // Escolhe a primeira semente disponível
    const tipo = Object.keys(this.inventarioSementes).find(
      (nome) => this.inventarioSementes[nome] > 0,
    );

    if (!tipo) {
      this.mostrarMensagem("Você não tem sementes. Compre na loja usando E.");
      return;
    }

    if (!this.gastarEnergia(3)) return;

    this.inventarioSementes[tipo]--;

    this.plantacoes.push({
      x,
      y,
      tipo,
      diasCrescimento: 0,
      regadaHoje: false,
      regadaOntem: false,
      pronta: false,
    });

    this.mostrarMensagem(this.culturas[tipo].nome + " plantado! Regue com F.");
  }

  regarPlantacao() {
    const centro = this.centroJogador();

    const x = Math.floor(centro.x / this.celula) * this.celula;
    const y = Math.floor(centro.y / this.celula) * this.celula;

    const plantacao = this.plantacoes.find((p) => p.x === x && p.y === y);

    if (!plantacao) {
      this.mostrarMensagem("Fique sobre uma plantação para regá-la.");
      return;
    }

    if (plantacao.pronta) {
      this.mostrarMensagem("Essa plantação já está pronta para colher.");
      return;
    }

    if (plantacao.regadaHoje) {
      this.mostrarMensagem("Você já regou essa planta hoje.");
      return;
    }

    const cultura = this.culturas[plantacao.tipo];

    if (this.agua < cultura.agua) {
      this.mostrarMensagem("Água insuficiente! Busque água no poço.");
      return;
    }

    if (!this.gastarEnergia(2)) return;

    this.agua -= cultura.agua;
    plantacao.regadaHoje = true;
    plantacao.regadaOntem = true;

    this.mostrarMensagem(
      cultura.nome + " regado! Água restante: " + this.agua + ".",
    );
  }

  // ==========================================
  // MERCADO
  // ==========================================

  venderColheitas() {
    if (!this.perto(this.mercado, 125)) {
      this.mostrarMensagem("Aproxime-se do mercado.");
      return;
    }

    const quantidade = this.totalColheitas();

    if (quantidade <= 0) {
      this.mostrarMensagem("Você ainda não tem colheitas para vender.");
      return;
    }

    // Cada nível aumenta o valor de venda em 12,5%
    const multiplicador = 1 + (this.nivelMercado - 1) * 0.125;

    let total = 0;

    Object.keys(this.colheitas).forEach((tipo) => {
      const cultura = this.culturas[tipo];

      total += this.colheitas[tipo] * cultura.venda * multiplicador;

      this.colheitas[tipo] = 0;
    });

    total = Math.round(total);
    this.moedas += total;

    this.mostrarMensagem(
      "Você vendeu " + quantidade + " colheita(s) por " + total + " moedas!",
    );
  }

  // ==========================================
  // ATUALIZAÇÃO
  // ==========================================

  atualizar(dt) {
    if (this.tempoMensagem > 0) {
      this.tempoMensagem -= dt;
    }

    if (this.menuAberto || this.modoColocarTerreno) {
      return;
    }

    // O relógio continua avançando durante o dia
    this.avancarRelogio(dt * this.velocidadeTempo);

    // Movimento do jogador
    let dx = 0;
    let dy = 0;

    if (this.teclas["arrowup"] || this.teclas["w"]) dy--;
    if (this.teclas["arrowdown"] || this.teclas["s"]) dy++;
    if (this.teclas["arrowleft"] || this.teclas["a"]) dx--;
    if (this.teclas["arrowright"] || this.teclas["d"]) dx++;

    if (dx && dy) {
      dx *= 0.7071;
      dy *= 0.7071;
    }

    // Movimento consome energia lentamente
    if ((dx !== 0 || dy !== 0) && this.energia > 0) {
      this.jogador.x += dx * this.jogador.velocidade * dt;
      this.jogador.y += dy * this.jogador.velocidade * dt;

      this.energia = Math.max(0, this.energia - dt * 0.4);
    }

    this.jogador.x = Math.max(
      0,
      Math.min(this.mundoLargura - this.jogador.largura, this.jogador.x),
    );

    this.jogador.y = Math.max(
      0,
      Math.min(this.mundoAltura - this.jogador.altura, this.jogador.y),
    );

    // Câmera acompanha o personagem
    this.cameraX = this.jogador.x + this.jogador.largura / 2 - this.largura / 2;

    this.cameraY = this.jogador.y + this.jogador.altura / 2 - this.altura / 2;

    this.cameraX = Math.max(
      0,
      Math.min(this.mundoLargura - this.largura, this.cameraX),
    );

    this.cameraY = Math.max(
      0,
      Math.min(this.mundoAltura - this.altura, this.cameraY),
    );
  }

  // ==========================================
  // DESENHO DO MUNDO
  // ==========================================

  desenhar() {
    const ctx = this.gc;

    ctx.clearRect(0, 0, this.largura, this.altura);

    // Fundo de grama
    ctx.fillStyle = "#78b957";
    ctx.fillRect(0, 0, this.largura, this.altura);

    ctx.save();
    ctx.translate(-this.cameraX, -this.cameraY);

    this.desenharGrama(ctx);
    this.desenharTerrenos(ctx);
    this.desenharPlantacoes(ctx);

    this.desenharCasa(ctx);
    this.desenharLoja(ctx);
    this.desenharMercado(ctx);
    this.desenharPoco(ctx);
    this.desenharJogador(ctx);

    if (this.modoColocarTerreno) {
      this.desenharTerrenoFantasma(ctx);
    }

    ctx.restore();

    this.desenharInterface(ctx);

    if (this.menuAberto) {
      this.desenharMenuLoja(ctx);
    }

    if (this.modoColocarTerreno) {
      this.desenharAjudaTerreno(ctx);
    }
  }

  desenharGrama(ctx) {
    ctx.fillStyle = "#78b957";
    ctx.fillRect(0, 0, this.mundoLargura, this.mundoAltura);

    ctx.fillStyle = "#6fad50";

    for (let x = 0; x < this.mundoLargura; x += 100) {
      for (let y = 0; y < this.mundoAltura; y += 100) {
        ctx.fillRect(x + 18, y + 20, 3, 7);
        ctx.fillRect(x + 63, y + 66, 3, 8);
      }
    }
  }

  desenharTerrenos(ctx) {
    this.terrenos.forEach((t) => {
      ctx.fillStyle = "#a8794c";
      ctx.fillRect(t.x, t.y, this.tamanhoTerreno, this.tamanhoTerreno);

      ctx.strokeStyle = "#6d472b";
      ctx.lineWidth = 4;
      ctx.strokeRect(t.x, t.y, this.tamanhoTerreno, this.tamanhoTerreno);

      ctx.strokeStyle = "#c49a68";
      ctx.lineWidth = 1;

      for (
        let x = t.x + this.celula;
        x < t.x + this.tamanhoTerreno;
        x += this.celula
      ) {
        ctx.beginPath();
        ctx.moveTo(x, t.y);
        ctx.lineTo(x, t.y + this.tamanhoTerreno);
        ctx.stroke();
      }

      for (
        let y = t.y + this.celula;
        y < t.y + this.tamanhoTerreno;
        y += this.celula
      ) {
        ctx.beginPath();
        ctx.moveTo(t.x, y);
        ctx.lineTo(t.x + this.tamanhoTerreno, y);
        ctx.stroke();
      }
    });
  }

  desenharPlantacoes(ctx) {
    this.plantacoes.forEach((p) => {
      ctx.fillStyle = p.regadaHoje ? "#65472f" : "#805431";

      ctx.fillRect(p.x + 4, p.y + 4, 42, 42);

      const cultura = this.culturas[p.tipo];

      if (p.pronta) {
        ctx.fillStyle = cultura.cor;
        ctx.beginPath();
        ctx.arc(p.x + 25, p.y + 24, 13, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#39833b";
        ctx.fillRect(p.x + 22, p.y + 7, 7, 13);
      } else {
        ctx.fillStyle = "#3c8e3b";
        ctx.fillRect(p.x + 21, p.y + 20, 8, 16);
        ctx.fillRect(p.x + 13, p.y + 24, 9, 5);
        ctx.fillRect(p.x + 28, p.y + 25, 9, 5);
      }
    });
  }

  desenharCasa(ctx) {
    const c = this.casa;

    ctx.fillStyle = "#c38b54";
    ctx.fillRect(c.x, c.y + 28, c.largura, c.altura - 28);

    ctx.fillStyle = "#8c4737";
    ctx.beginPath();
    ctx.moveTo(c.x - 10, c.y + 30);
    ctx.lineTo(c.x + c.largura / 2, c.y - 18);
    ctx.lineTo(c.x + c.largura + 10, c.y + 30);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#62402d";
    ctx.fillRect(c.x + 47, c.y + 55, 27, 45);

    ctx.fillStyle = "#fff1c5";
    ctx.fillRect(c.x + 10, c.y + 37, c.largura - 20, 18);

    ctx.fillStyle = "#38291d";
    ctx.font = "bold 13px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("CASA", c.x + c.largura / 2, c.y + 46);
  }

  desenharLoja(ctx) {
    this.desenharConstrucao(ctx, this.loja, "#bd874a", "#78463b", "LOJA");
  }

  desenharMercado(ctx) {
    this.desenharConstrucao(ctx, this.mercado, "#d9b858", "#a35b40", "MERCADO");
  }

  desenharConstrucao(ctx, c, cor, corTelhado, nome) {
    ctx.fillStyle = cor;
    ctx.fillRect(c.x, c.y + 25, c.largura, c.altura - 25);

    ctx.fillStyle = corTelhado;
    ctx.beginPath();
    ctx.moveTo(c.x - 10, c.y + 28);
    ctx.lineTo(c.x + c.largura / 2, c.y - 15);
    ctx.lineTo(c.x + c.largura + 10, c.y + 28);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#63422e";
    ctx.fillRect(c.x + 48, c.y + 58, 24, 42);

    ctx.fillStyle = "#fff2cb";
    ctx.fillRect(c.x + 10, c.y + 32, c.largura - 20, 20);

    ctx.fillStyle = "#38291d";
    ctx.font = "bold 12px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(nome, c.x + c.largura / 2, c.y + 42);
  }

  desenharPoco(ctx) {
    const p = this.poco;

    ctx.fillStyle = "#8b8b82";
    ctx.fillRect(p.x, p.y + 12, p.largura, p.altura - 12);

    ctx.fillStyle = "#5b5146";
    ctx.fillRect(p.x - 5, p.y + 8, p.largura + 10, 14);

    ctx.fillStyle = "#347caa";
    ctx.beginPath();
    ctx.ellipse(p.x + p.largura / 2, p.y + 20, 23, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#65462e";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(p.x + 5, p.y + 8);
    ctx.lineTo(p.x + 5, p.y - 15);
    ctx.moveTo(p.x + p.largura - 5, p.y + 8);
    ctx.lineTo(p.x + p.largura - 5, p.y - 15);
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "12px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(
      "POÇO Nv." + this.nivelPoco,
      p.x + p.largura / 2,
      p.y + p.altura + 5,
    );
  }

  desenharJogador(ctx) {
    const j = this.jogador;

    ctx.fillStyle = "#3479d3";
    ctx.fillRect(j.x + 5, j.y + 14, 20, 20);

    ctx.fillStyle = "#f0c49a";
    ctx.fillRect(j.x + 6, j.y, 18, 18);

    ctx.fillStyle = "#633d29";
    ctx.fillRect(j.x + 5, j.y, 20, 6);

    ctx.fillStyle = "#493d32";
    ctx.fillRect(j.x + 6, j.y + 32, 7, 6);
    ctx.fillRect(j.x + 17, j.y + 32, 7, 6);
  }

  desenharTerrenoFantasma(ctx) {
    const t = this.terrenoFantasma;
    if (!t) return;

    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.fillRect(t.x, t.y, t.largura, t.altura);

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.strokeRect(t.x, t.y, t.largura, t.altura);
  }

  // ==========================================
  // INTERFACE
  // ==========================================

  desenharInterface(ctx) {
    ctx.save();

    // Dia, horário e dinheiro
    ctx.fillStyle = "rgba(30,45,25,0.88)";
    ctx.fillRect(10, 10, 265, 145);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.font = "bold 17px Arial";
    ctx.fillText("Meu Pequeno Vale", 20, 18);

    ctx.font = "14px Arial";
    ctx.fillText("Dia: " + this.dia, 20, 44);
    ctx.fillText("Hora: " + this.textoHora(), 20, 63);
    ctx.fillText("Moedas: " + this.moedas, 20, 82);
    ctx.fillText("Água: " + this.agua + "/" + this.capacidadeAgua, 20, 101);

    // Barra de energia
    ctx.fillStyle = "#4b4038";
    ctx.fillRect(20, 126, 230, 15);

    ctx.fillStyle = this.energia > 30 ? "#65d46b" : "#e75b4b";
    ctx.fillRect(20, 126, 230 * (this.energia / this.energiaMaxima), 15);

    ctx.strokeStyle = "#ffffff";
    ctx.strokeRect(20, 126, 230, 15);

    ctx.fillStyle = "#ffffff";
    ctx.font = "11px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      "Energia " + Math.floor(this.energia) + "/" + this.energiaMaxima,
      135,
      133,
    );

    // Inventário resumido
    ctx.fillStyle = "rgba(30,45,25,0.88)";
    ctx.fillRect(this.largura - 245, 10, 235, 112);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = "bold 14px Arial";
    ctx.fillText("Inventário", this.largura - 233, 18);

    ctx.font = "12px Arial";
    ctx.fillText(
      "Cenoura: " + this.inventarioSementes.cenoura,
      this.largura - 233,
      40,
    );
    ctx.fillText(
      "Tomate: " + this.inventarioSementes.tomate,
      this.largura - 233,
      56,
    );
    ctx.fillText(
      "Morango: " + this.inventarioSementes.morango,
      this.largura - 233,
      72,
    );
    ctx.fillText(
      "Abóbora: " + this.inventarioSementes.abobora,
      this.largura - 233,
      88,
    );

    // Instruções
    ctx.fillStyle = "rgba(30,45,25,0.88)";
    ctx.fillRect(10, this.altura - 75, this.largura - 20, 65);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = "12px Arial";

    ctx.fillText(
      "WASD/Setas: mover | E: interagir | P/Espaço: plantar ou colher",
      20,
      this.altura - 65,
    );

    ctx.fillText(
      "F: regar | N: tentar dormir | Loja: sementes, terrenos e melhorias",
      20,
      this.altura - 45,
    );

    // Mensagem
    if (this.tempoMensagem > 0) {
      ctx.fillStyle = "rgba(30,45,25,0.9)";
      ctx.fillRect(this.largura / 2 - 220, 12, 440, 36);

      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "13px Arial";
      ctx.fillText(this.mensagem, this.largura / 2, 30, 420);
    }

    // Escurecer o mundo durante a noite
    if (this.estaDeNoite()) {
      ctx.fillStyle = "rgba(20,30,70,0.25)";
      ctx.fillRect(0, 0, this.largura, this.altura);
    }

    ctx.restore();
  }

  desenharMenuLoja(ctx) {
    ctx.save();

    const largura = 500;
    const altura = 440;
    const x = (this.largura - largura) / 2;
    const y = (this.altura - altura) / 2;

    ctx.fillStyle = "rgba(35,45,30,0.97)";
    ctx.fillRect(x, y, largura, altura);

    ctx.strokeStyle = "#e7d39b";
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, largura, altura);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.fillStyle = "#f7df9b";
    ctx.font = "bold 23px Arial";
    ctx.fillText("LOJA DA FAZENDA", x + 22, y + 16);

    ctx.fillStyle = "#ffffff";
    ctx.font = "13px Arial";
    ctx.fillText(
      "Dinheiro: " +
        this.moedas +
        " | Loja Nv." +
        this.nivelLoja +
        " | Mercado Nv." +
        this.nivelMercado +
        " | Poço Nv." +
        this.nivelPoco,
      x + 22,
      y + 48,
    );

    ctx.font = "14px Arial";

    const linhas = [
      "1 - Semente de cenoura: " +
        this.precoComDesconto(this.culturas.cenoura.semente),
      "2 - Semente de tomate: " +
        this.precoComDesconto(this.culturas.tomate.semente),
      "3 - Semente de morango: " +
        this.precoComDesconto(this.culturas.morango.semente),
      "4 - Semente de abóbora: " +
        this.precoComDesconto(this.culturas.abobora.semente),
      "5 - Comprar terreno: " + this.precoTerreno(),
      "6 - Melhorar loja: " +
        (this.nivelLoja >= 5 ? "NÍVEL MÁXIMO" : this.nivelLoja * 350),
      "7 - Melhorar mercado: " +
        (this.nivelMercado >= 5 ? "NÍVEL MÁXIMO" : this.nivelMercado * 400),
      "8 - Melhorar poço: " +
        (this.nivelPoco >= 5 ? "NÍVEL MÁXIMO" : this.nivelPoco * 300),
    ];

    linhas.forEach((linha, i) => {
      ctx.fillStyle = "#ffffff";
      ctx.fillText(linha, x + 25, y + 85 + i * 35);
    });

    ctx.fillStyle = "#f5c6a5";
    ctx.fillText("ESC - Fechar loja", x + 25, y + 390);

    ctx.restore();
  }

  desenharAjudaTerreno(ctx) {
    ctx.save();

    ctx.fillStyle = "rgba(30,45,25,0.92)";
    ctx.fillRect(this.largura / 2 - 245, this.altura - 130, 490, 45);

    ctx.fillStyle = "#ffffff";
    ctx.font = "13px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText(
      "Posicione o lote: WASD/Setas | E confirma | ESC cancela",
      this.largura / 2,
      this.altura - 107,
    );

    ctx.restore();
  }
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================

window.addEventListener("load", () => {
  new Template("Meu Pequeno Vale", "gameCanvas", 1000, 700);
});
