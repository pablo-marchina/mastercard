// Cena do Phaser responsável por exibir as perguntas
class CenaPergunta extends Phaser.Scene {
    constructor() {
        super({ key: 'cenaPergunta' });
    }

    // Init: executado antes do preload, recebe os dados enviados pela cena anterior via scene.start()
    init(data) {
        this.modo = data.modo || 'iniciante'; // Dificuldade escolhida na tela de seleção
        this.ilha = data.ilha || 'ilha1'; // Ilha escolhida no mapa da trilha
        this.indiceQuestao = 0; // Começa sempre na primeira questão da ilha
    }

    // Preload: carrega todos os assets (imagens) necessários para esta cena
    preload() {

        // Carrega as imagens de fundo de todas as questões de todas as ilhas e dificuldades
        const dificuldades = ['iniciante', 'intermediario', 'avancado'];
        for (let i = 1; i <= 5; i++) { // Geram automaticamente todos os nomes de arquivo possíveis, sem esses loops teríamos que escrever 75 linhas de this.load.image()
            dificuldades.forEach(d => {
                this.load.image(`${d}_i${i}_q1`, `assets/${d}_i${i}_q1.png`);
                this.load.image(`${d}_i${i}_q2`, `assets/${d}_i${i}_q2.png`);
                this.load.image(`${d}_i${i}_q3`, `assets/${d}_i${i}_q3.png`);
                this.load.image(`${d}_i${i}_q4`, `assets/${d}_i${i}_q4.png`);
                this.load.image(`${d}_i${i}_q5`, `assets/${d}_i${i}_q5.png`);
            });
        }

        this.load.image('lista', 'assets/lista.png'); // Ícone do menu
        this.load.image('errado', 'assets/errado.png'); // Imagem do pop-up de erro
        this.load.image('ok-erro', 'assets/ok-erro.png'); // Botão de confirmação do pop-up de erro
        this.load.image('ok-acerto', 'assets/ok-acerto.png'); // Botão de confirmação do pop-up de acerto
        this.load.image('certo', 'assets/certo.png'); // Imagem 
        this.load.image('fundo-opcao', 'assets/fundoopcao.png');
        this.load.image('voltar', 'assets/voltar.png');
    }

    create() {    
        this.montarQuestao();
    }

    montarQuestao() {
        // Remove todos os elementos visuais da questão anterior antes de montar a nova
        this.children.removeAll();

        // Verifica se o modo e a ilha existem no objeto de perguntas antes de acessá-los
        if (!perguntas[this.modo] || !perguntas[this.modo][this.ilha]) {
            console.error(`Modo "${this.modo}" ou ilha "${this.ilha}" não encontrados em perguntas.`);
            this.scene.start('telaTrilha');
            return;
        }

        // Recupera os dados da questão atual com base no modo, ilha e índice correntes
        const dadosQuestao = perguntas[this.modo][this.ilha][this.indiceQuestao];

        // Exibe a imagem de fundo correspondente à questão atual
        this.add.image(182.5, 300, dadosQuestao.fundo).setScale(0.226);

        // Ícone de menu no canto superior esquerdo
        this.add.image(50, 55, 'lista').setScale(0.8);

        // Botão voltar recriado a cada questão
        this.add.image(315, 560, 'voltar').setScale(0.8).setInteractive({ useHandCursor: true }).on('pointerdown', () => {
            if (this.indiceQuestao > 0) {
                // Ainda há perguntas anteriores: volta uma questão
                this.indiceQuestao--;
                this.montarQuestao();
            } else {
                // Já está na primeira questão: volta para o contexto
                this.scene.start('contextoFacil');
            }
        });
   
        // Cria os botões de alternativa com base nos dados da questão
        this.criarBotoes(dadosQuestao);
    }   

    criarBotoes(dadosQuestao) {
    // Itera sobre cada alternativa da questão para criar seu botão correspondente
    dadosQuestao.alternativas.forEach((texto, index) => {
        // Posiciona cada botão verticalmente com espaçamento fixo entre eles
        const x = 182.5; 
        const y = 330 + (index * 85);

        // Container agrupa a imagem de fundo e o texto da alternativa para movê-los juntos
        const containerAlternativa = this.add.container(x, y);
        const fundoAlternativaImage = this.add.image(0, 0, 'fundo-opcao').setScale(1.02, 1.2).setInteractive({ useHandCursor: true });
        const textoAlternativa = this.add.text(0, -5, texto, { 
            fontFamily: 'Inclusive Sans',
            fontSize: '13px', 
            color: '#000',
            align: 'center',
            wordWrap: { 
                width: fundoAlternativaImage.width * 0.9,
                useAdvancedWrap: true
            }
        }).setOrigin(0.5);

        containerAlternativa.add([fundoAlternativaImage, textoAlternativa]);

        // Ao clicar, verifica se o índice da alternativa corresponde à resposta correta
        fundoAlternativaImage.on('pointerdown', () => {
            if (index === dadosQuestao.correta) {
                this.respostaCorreta(fundoAlternativaImage);
            } else {
                this.respostaErrada(fundoAlternativaImage);
            }
        });
    });
    }

    respostaCorreta(botaoAlternativaImage) {
    // Destaca o botão clicado com cor verde para indicar acerto
    botaoAlternativaImage.setTint(0x00FF00);

    // Bloqueador escuro cobre a tela para impedir cliques fora do pop-up de acerto
    const bloqueador = this.add.rectangle(182.5, 300, 365, 600, 0x000000, 0.6);
    bloqueador.setInteractive();

    // Container do pop-up começa invisível e pequeno para animar a entrada
    const containerAcerto = this.add.container(182.5, 650);
    containerAcerto.setScale(0);
    containerAcerto.setAlpha(0);
    containerAcerto.setDepth(1000);

    // Recupera os dados da questão atual para exibir o feedback de acerto
    const dadosQuestao = perguntas[this.modo][this.ilha][this.indiceQuestao];

    const imgCerto = this.add.image(0, 0, 'certo').setScale(0.32);

    const txtHeaderAcerto = this.add.text(0, -70, 'Parabéns! Você escolheu com consciência.', {
        fontFamily: 'Inclusive Sans',
        fontSize: '15px',
        color: '#007204',
        stroke: '#007204',
        strokeThickness: 0.8,
        align: 'center',
        wordWrap: { width: 400 }
    }).setOrigin(0.5);

    const txtFeedbackAcerto = this.add.text(30, -19, dadosQuestao.feedback[1], {
        fontFamily: 'Inclusive Sans',
        fontSize: '14px',
        color: '#000000',
        align: 'center',
        wordWrap: { width: 200 }
    }).setOrigin(0.5);

    const btnOkAcerto = this.add.image(25, 50, 'ok-acerto').setScale(0.11).setInteractive({ useHandCursor: true });

    containerAcerto.add([imgCerto, txtHeaderAcerto, txtFeedbackAcerto, btnOkAcerto]);

    // Anima a entrada do pop-up com efeito elástico de crescimento
    this.tweens.add({
        targets: containerAcerto,
        scale: 1.04,
        alpha: 1,
        duration: 400,
        ease: 'Back.easeOut'
    });

    // Rola a câmera para baixo para revelar o pop-up posicionado abaixo da área visível
    this.tweens.add({
        targets: this.cameras.main,
        scrollY: 120,
        duration: 400,
        ease: 'Power2'
    });

    btnOkAcerto.on('pointerdown', () => {
        // Restaura a câmera e destrói o pop-up antes de avançar
        this.cameras.main.scrollY = 0;
        containerAcerto.destroy();
        bloqueador.destroy();
        this.indiceQuestao++;

        if (this.indiceQuestao < perguntas[this.modo][this.ilha].length) {
            // Ainda há perguntas na ilha atual: monta a próxima questão
            this.montarQuestao();
        } else {
            // Todas as perguntas da ilha foram respondidas: atualiza o progresso e retorna ao mapa
            let numeroIlhaAtual = parseInt(this.ilha.replace('ilha', ''));
            let nivelMaximoAlcancado = this.registry.get('nivelDesbloqueado') || 0;

            // Atualiza o nível desbloqueado no registry se o jogador avançou além do máximo anterior
            if (numeroIlhaAtual >= nivelMaximoAlcancado) {
                this.registry.set('nivelDesbloqueado', numeroIlhaAtual);
            }

            this.scene.start('telaTrilha');
        }
    });
}

    respostaErrada(botaoAlternativaImage) {
    // Destaca o botão clicado com cor vermelha para indicar erro
    botaoAlternativaImage.setTint(0xE63946);

    // Bloqueador escuro cobre a tela para impedir cliques fora do pop-up de erro
    const bloqueador = this.add.rectangle(182.5, 300, 365, 600, 0x000000, 0.6);
    bloqueador.setInteractive();

    // Efeito de tremida na câmera para reforçar o feedback visual de erro
    this.cameras.main.shake(200, 0.01);

    // Container do pop-up de erro posicionado abaixo da área visível para animar a entrada via scroll
    const containerErro = this.add.container(182.5, 650).setScale(1.04);

    // Recupera os dados da questão atual para exibir o feedback de erro
    const dadosQuestao = perguntas[this.modo][this.ilha][this.indiceQuestao];

    const imgErrado = this.add.image(0, 0, 'errado').setScale(0.32);

    const txtHeaderErro = this.add.text(0, -70, 'Ops! Essa escolha pode trazer consequências...', {
        fontFamily: 'Inclusive Sans',
        fontSize: '15px',
        color: '#ff0000',
        stroke: '#ff0000',
        strokeThickness: 0.8,
        align: 'center',
        wordWrap: { width: 400 }
    }).setOrigin(0.5);

    const txtFeedbackErro = this.add.text(30, -20, dadosQuestao.feedback[0], {
        fontFamily: 'Inclusive Sans',
        fontSize: '14px',
        color: '#000000',
        align: 'center',
        wordWrap: { width: 280 }
    }).setOrigin(0.5);

    // Rola a câmera para baixo para revelar o pop-up de erro
    this.tweens.add({
        targets: this.cameras.main,
        scrollY: 120,
        duration: 400,
        ease: 'Power2'
    });

    const btnOkErro = this.add.image(20, 50, 'ok-erro').setScale(0.32).setInteractive({ useHandCursor: true });

    containerErro.add([imgErrado, txtHeaderErro, txtFeedbackErro, btnOkErro]);

    btnOkErro.on('pointerdown', () => {
        // Remove o destaque do botão errado e destrói o pop-up para permitir nova tentativa
        botaoAlternativaImage.clearTint();
        containerErro.destroy();
        this.cameras.main.scrollY = 0;
        bloqueador.destroy();
    });
}
}