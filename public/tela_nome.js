class TelaNome extends Phaser.Scene {
    constructor() {
        super({ key: 'telaNome' });
    }

    // Preload: assets locais desta cena
    preload() {
        this.load.image('branco', 'assets/branco.jpg');
        this.load.image('retangulo', 'assets/retangulo_2.png');
        this.load.image('lista', 'assets/lista_branca.png');
        this.load.image('botao', 'assets/retangulo_2.png');
        this.load.image('voltar', 'assets/voltar.png');
    }

    // Criação dos elementos da cena e configuração de interações/animações
    create() {
        // Background
        this.add.image(182.5, 300, 'branco');
        this.add.image(182.5, 45, 'retangulo').setDisplaySize(365, 90);
        this.add.image(40, 45, 'lista').setScale(0.65);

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

        // Criação container para fazer o botão com bordas arredondadas (estilo pílula)
        let graphics = this.make.graphics();
        graphics.fillStyle(0xB60000, 1); // Vermelho Masterclass
        graphics.fillRoundedRect(0, 0, 180, 50, 25); // x, y, largura, altura, raio (25 = pílula)
        graphics.generateTexture('botao_continuar', 180, 50);

        const botaoImg = this.add.image(0, 0, 'botao_continuar');
        const botaoTexto = this.add.text(0, -2, 'Continuar', {
            fontFamily: 'Inclusive Sans',
            fontSize: '20px',
            color: '#ffffff',
            resolution: 2,
        }).setOrigin(0.5);

        const containerBotao = this.add.container(182.5, 540, [botaoImg, botaoTexto]);
        containerBotao.setSize(180, 50);
        containerBotao.setInteractive({ useHandCursor: true });

        // Botão de voltar (Canto inferior direito)
        this.add.image(315, 560, 'voltar').setScale(0.8).setInteractive({ useHandCursor: true }).on('pointerdown', () => {
            // remove a barra antes de trocar de cena
            if (this.inputNome) {
                this.inputNome.remove();
                this.inputNome = null;
            }
            this.scene.start('telaInicial');
        });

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

       // --- Centralização Dinâmica da Barra de Nome ---
        
        // Cria a barra
        this.inputNome = document.createElement("input");
        this.inputNome.type = "text";
        this.inputNome.placeholder = "Digite aqui";
        this.inputNome.maxLength = 15;
        this.inputNome.style.textAlign = "center";
        
        // Estilos base (coisas que não mudam com o tamanho da tela)
        this.inputNome.style.position = "absolute";
        this.inputNome.style.border = "none";
        this.inputNome.style.borderRadius = "8px";
        this.inputNome.style.background = "#d9d9d9";
        this.inputNome.style.paddingLeft = "0";
        this.inputNome.style.outline = "none"; // Tira a borda azul ao clicar

        // Adiciona a barra no corpo do documento
        document.body.appendChild(this.inputNome);

        // Função mágica para recalcular a posição baseada na escala atual do jogo
        const posicionarInput = () => {
            if (!this.inputNome) return;

            const canvasBounds = this.game.canvas.getBoundingClientRect();
            
            // Descobre o quanto o Phaser esticou a tela (largura atual / largura original)
            const scaleX = canvasBounds.width / 365;
            const scaleY = canvasBounds.height / 600;

            // Medidas originais que você queria no Phaser (365x600)
            const larguraBase = 240;
            const alturaBase = 45;
            const xBase = 182.5 - (larguraBase / 2); // Centralizado
            const yBase = 450; 

            // Aplica a escala nas medidas em CSS
            this.inputNome.style.left = (canvasBounds.left + (xBase * scaleX)) + "px";
            this.inputNome.style.top = (canvasBounds.top + (yBase * scaleY)) + "px";
            this.inputNome.style.width = (larguraBase * scaleX) + "px";
            this.inputNome.style.height = (alturaBase * scaleY) + "px";
            
            // Escala também a fonte, usando a menor proporção para não vazar
            this.inputNome.style.fontSize = (18 * Math.min(scaleX, scaleY)) + "px";
        };

        // Chama a função a primeira vez para posicionar logo que a cena abre
        posicionarInput();

        // Faz o input acompanhar caso o jogador gire o celular ou redimensione a janela
        this.scale.on('resize', posicionarInput);
        // Adiciona a barra no corpo do documento
        document.body.appendChild(this.inputNome);
    }

}