class TelaTutorial extends Phaser.Scene {
    constructor() {
        super({ key: 'telaTutorial' });
    }

    preload() {
        this.load.image('branco', 'assets/identidade_de_marca/branco.jpg');
        this.load.image('retangulo', 'assets/identidade_de_marca/retangulo_2.png');
        this.load.image('lista', 'assets/navegacao/lista_branca.png');
        this.load.image('botao', 'assets/identidade_de_marca/retangulo_2.png');
        this.load.image('seta', 'assets/navegacao/seta.png');
        this.load.image('voltar', 'assets/navegacao/voltar.png');
    }

    create() {
        this.add.image(182.5, 300, 'branco');
        this.add.image(182.5, 45, 'retangulo').setDisplaySize(365, 90);

        this.primeiroClique = true;
        this.animacaoBotao = null;
        const delayEntreParagrafos = 2700;

        const textoParagrafo1 = this.add.text(
            this.cameras.main.centerX,
            115,
            'O Masterclass tem 3 níveis, você só pode passar de nível quando concluir o anterior.',
            {
                fontFamily: 'Inclusive Sans',
                fontSize: '22px',
                color: '#000000e7',
                align: 'center',
                wordWrap: { width: 320 }
            }
        ).setOrigin(0.5, 0).setAlpha(0);

        this.tweens.add({
            targets: textoParagrafo1,
            alpha: 1,
            duration: 600,
            delay: 0
        });

        const textoParagrafo2 = this.add.text(
            this.cameras.main.centerX,
            221,
            'Cada nível tem uma dificuldade e um contexto diferentes, nos quais as perguntas irão se basear.',
            {
                fontFamily: 'Inclusive Sans',
                fontSize: '22px',
                color: '#B60000',
                align: 'center',
                wordWrap: { width: 320 }
            }
        ).setOrigin(0.5, 0).setAlpha(0);

        this.tweens.add({
            targets: textoParagrafo2,
            alpha: 1,
            duration: 600,
            delay: delayEntreParagrafos
        });

        const textoParagrafo3 = this.add.text(
            this.cameras.main.centerX,
            355,
            'Não se preocupe! O Wink irá te acompanhar na sua jornada. Clique nele quando estiver com dúvida ou precisar de uma ajudinha.',
            {
                fontFamily: 'Inclusive Sans',
                fontSize: '22px',
                color: '#000000e7',
                align: 'center',
                wordWrap: { width: 320 }
            }
        ).setOrigin(0.5, 0).setAlpha(0);

        const textoParagrafo4 = this.add.text(
            this.cameras.main.centerX,
            165,
            'A sua pontuação é representada em R$. Você deve ter no mínimo 100 pontos para avançar ao próximo nível.',
            {
                fontFamily: 'Inclusive Sans',
                fontSize: '22px',
                color: '#B60000',
                align: 'center',
                wordWrap: { width: 320 }
            }
        ).setOrigin(0.5, 0).setAlpha(0);

        const textoParagrafo5 = this.add.text(
            this.cameras.main.centerX,
            330,
            'Ao acertar uma pergunta de primeira, você ganha 10 pontos, enquanto ganha menos quando pede dicas ou erra. O custo do aprendizado!',
            {
                fontFamily: 'Inclusive Sans',
                fontSize: '22px',
                color: '#000000e7',
                align: 'center',
                wordWrap: { width: 320 }
            }
        ).setOrigin(0.5, 0).setAlpha(0);

        const pontuacao = this.registry.get('pontuacao') || 0;
        const textoPontuacao = this.add.text(335, 30, `R$ ${pontuacao}`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '20px',
            color: '#ffffff',
            align: 'right'
        }).setOrigin(1, 0).setDepth(1000).setAlpha(0);

        const circuloPontuacao = this.add.circle(314, 42, 28);
        circuloPontuacao.setStrokeStyle(3, 0xffffff, 1);
        circuloPontuacao.setFillStyle(0xffffff, 0.08);
        circuloPontuacao.setDepth(999);
        circuloPontuacao.setAlpha(0);

        const setaPontuacao = this.add.image(203, 42, 'seta')
            .setScale(0.5)
            .setTint(0xffffff)
            .setDepth(999)
            .setAlpha(0);

        let graphics = this.make.graphics();
        graphics.fillStyle(0xB60000, 1);
        graphics.fillRoundedRect(0, 0, 180, 50, 25);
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

        const iniciarOndulacaoBotao = () => {
            this.animacaoBotao = this.tweens.add({
                targets: containerBotao,
                scale: 1.1,
                duration: 600,
                yoyo: true,
                repeat: 5,
                ease: 'Sine.easeInOut'
            });
        };

        this.tweens.add({
            targets: textoParagrafo3,
            alpha: 1,
            duration: 600,
            delay: delayEntreParagrafos * 2,
            onComplete: () => {
                iniciarOndulacaoBotao();
            }
        });

        this.add.image(315, 560, 'voltar').setScale(0.8).setInteractive({ useHandCursor: true }).on('pointerdown', () => {
            this.scene.start('telaInicial');
        });

        containerBotao.on('pointerdown', () => {
            if (this.primeiroClique) {
                this.primeiroClique = false;
                containerBotao.disableInteractive();

                if (this.animacaoBotao) {
                    this.animacaoBotao.stop();
                    this.animacaoBotao = null;
                }
                containerBotao.setScale(1);

                this.tweens.add({
                    targets: containerBotao,
                    scale: 0.95,
                    duration: 100,
                    yoyo: true,
                    onComplete: () => {
                        this.tweens.add({
                            targets: [textoParagrafo1, textoParagrafo2, textoParagrafo3],
                            alpha: 0,
                            duration: 600,
                            onComplete: () => {
                                containerBotao.setAlpha(1);
                                this.tweens.add({
                                    targets: textoParagrafo4,
                                    alpha: 1,
                                    duration: 600,
                                    delay: 0,
                                    onComplete: () => {
                                        this.tweens.add({
                                            targets: [circuloPontuacao, textoPontuacao, setaPontuacao],
                                            alpha: 0.65,
                                            duration: 400
                                        });

                                        this.tweens.add({
                                            targets: setaPontuacao,
                                            x: setaPontuacao.x + 10,
                                            duration: 600,
                                            yoyo: true,
                                            repeat: -1,
                                            ease: 'Sine.easeInOut'
                                        });

                                        this.tweens.add({
                                            targets: textoParagrafo5,
                                            alpha: 1,
                                            duration: 600,
                                            delay: delayEntreParagrafos,
                                            onComplete: () => {
                                                containerBotao.setInteractive({ useHandCursor: true });
                                                this.time.delayedCall(delayEntreParagrafos, () => {
                                                    iniciarOndulacaoBotao();
                                                });
                                            }
                                        });
                                    }
                                });
                            }
                        });
                    }
                });
            } else {
                containerBotao.disableInteractive();

                if (this.animacaoBotao) {
                    this.animacaoBotao.stop();
                    this.animacaoBotao = null;
                }
                containerBotao.setScale(1);

                this.tweens.add({
                    targets: containerBotao,
                    scale: 0.95,
                    duration: 100,
                    yoyo: true,
                    onComplete: () => {
                        this.cameras.main.fadeOut(700);
                        this.cameras.main.once('camerafadeoutcomplete', () => {
                            this.scene.start('telaDificuldade');
                        });
                    }
                });
            }
        });
    }
}
