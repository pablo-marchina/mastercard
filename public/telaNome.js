class TelaNome extends Phaser.Scene {
    constructor() {
        super({ key: 'telaNome' });
    }

    // Preload: assets locais desta cena
    preload() {
        this.load.image('branco', 'assets/branco_2.jpg');
        this.load.image('retangulo', 'assets/retangulo_2.png');
        this.load.image('lista', 'assets/lista_branca.png');
        this.load.image('botao', 'assets/retangulo.png');
    }

    // Criação dos elementos da cena e configuração de interações/animações
    create() {
        // Background
        this.add.image(182.5, 300, 'branco');
        this.add.image(182.5, 5, 'retangulo').setScale(4);
        this.add.image(50, 55, 'lista').setScale(0.8);

        const textoTitulo = this.add.text(
            this.cameras.main.centerX,
            120,
            'O Masterclass é um jogo de educação financeira.',
            {
                fontFamily: 'Inclusive Sans',
                fontSize: '27px',
                color: '#000000',
                align: 'center',
                wordWrap: { width: 320 }
            }
        ).setOrigin(0.5, 0).setAlpha(0);

        this.tweens.add({
            targets: textoTitulo,
            alpha: 1,
            y: 120,
            duration: 600,
            delay: 500
        });

        const textoMeio = this.add.text(
            this.cameras.main.centerX,
            235,
            'Esta pronto(a) para iniciar uma nova jornada de aprendizado?',
            {
                fontFamily: 'Inclusive Sans',
                fontSize: '27px',
                color: '#B60000',
                align: 'center',
                wordWrap: { width: 320 }
            }
        ).setOrigin(0.5, 0).setAlpha(0);

        this.tweens.add({
            targets: textoMeio,
            alpha: 1,
            y: 235,
            duration: 600,
            delay: 1300
        });

        const textoFinal = this.add.text(
            this.cameras.main.centerX,
            400,
            'Insira seu nome:',
            {
                fontFamily: 'Inclusive Sans',
                fontSize: '27px',
                color: '#000000e7',
                align: 'center',
                wordWrap: { width: 320 }
            }
        ).setOrigin(0.5, 0).setAlpha(0);

        this.tweens.add({
            targets: textoFinal,
            alpha: 1,
            y: 400,
            duration: 600,
            delay: 2100
        });

        // Criação container para fazer o botão
        const botaoImg = this.add.image(0, 0, 'botao').setScale(1.2);
        const botaoTexto = this.add.text(0, 0, 'Continuar', {
            fontFamily: 'Inclusive Sans',
            fontSize: '20px',
            color: '#ffffff'
        }).setOrigin(0.5);

        const containerBotao = this.add.container(182.5, 540, [botaoImg, botaoTexto]);
        containerBotao.setSize(botaoImg.width, botaoTexto.height);
        containerBotao.setInteractive({ useHandCursor: true });

        // Remove a barra quando a cena for passar
        this.events.on('shutdown', () => {
            if (this.inputNome) {
                this.inputNome.remove();
                this.inputNome = null;
            }
        });

        // Troca de cena e guardar o nome
        containerBotao.on('pointerdown', () => {
            this.tweens.add({
                targets: containerBotao,
                scale: 0.95,
                duration: 100,
                yoyo: true,
                onComplete: () => {
                    const nomeJogador = (this.inputNome && this.inputNome.value) ? this.inputNome.value.trim() : "";

                    if (nomeJogador !== "") {
                        this.registry.set('nomeJogador', nomeJogador);
                    }

                    // remove a barra
                    if (this.inputNome) {
                        this.inputNome.remove();
                        this.inputNome = null;
                    }

                    // inicia o fade da câmera e troca a cena quando terminar
                    this.cameras.main.fadeOut(700);
                    this.cameras.main.once('camerafadeoutcomplete', () => {
                        this.scene.start('telaDificuldade');
                    });
                }
            });
        });

        // Centralização da barra
        // Propriedades do posicionamento 
        const posXcentro = 182.5;  // posição cenralizada
        const posYinput = 450;     // posição vertical

        // Cria a barra
        this.inputNome = document.createElement("input");
        this.inputNome.type = "text";
        this.inputNome.placeholder = "Digite aqui";

        // Calcula a posição real do tela na página do jogador
        const canvasBounds = this.game.canvas.getBoundingClientRect();

        // Estilizando a barra e ficar conectada com a cena
        this.inputNome.style.position = "absolute";
        this.inputNome.style.left = (canvasBounds.left + posXcentro - 120) + "px";
        this.inputNome.style.top = (canvasBounds.top + posYinput) + "px";
        this.inputNome.style.width = "240px";
        this.inputNome.style.height = "45px";
        this.inputNome.style.border = "none";
        this.inputNome.style.borderRadius = "8px";
        this.inputNome.style.paddingLeft = "15px";
        this.inputNome.style.fontSize = "18px";
        this.inputNome.style.background = "#d9d9d9";

        // Atualiza posição da barra
        this.scale.on('resize', () => {
            const newBounds = this.game.canvas.getBoundingClientRect();
            this.inputNome.style.left = (newBounds.left + posXcentro - 120) + "px";
            this.inputNome.style.top = (newBounds.top + posYinput) + "px";
        });

        // Adiciona a barra no corpo do documento
        document.body.appendChild(this.inputNome);
    }

}