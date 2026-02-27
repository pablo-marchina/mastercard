class TelaInicial extends Phaser.Scene {
    constructor() {
        super({ key: 'telaInicial' });
    };

    // Carregamento dos assets (imagens) necessários para a tela inicial
    preload() {
        this.load.image('logo', 'assets/logo.png');
        this.load.image('masterclass', 'assets/masterclass.png');
        this.load.image('elipse', 'assets/elipse.png');
        this.load.image('branco', 'assets/branco.jpg');
        this.load.image('botao', 'assets/retangulo.png');
        this.load.image('fundo', 'assets/fundo_azul.png');
        this.load.image('som', 'assets/som.png');
        this.load.image('som_desligado', 'assets/som_desligado.png');
    }

    // Criação dos elementos da cena e configuração de interações/animações
    create() {

        // Imagem de background
        this.add.image(182.5, 300, 'fundo').setScale(1);
        // Sobreposição clara
        this.add.image(182.5, 300, 'branco').setScale(3);

        // Ellipse de baixo animada com tween de subida e descida
        this.elipseBaixo = this.add.image(275, 500, 'elipse').setScale(0.7);

        this.tweens.add({
            targets: this.elipseBaixo,
            y: this.elipseBaixo.y + 10,
            scaleX: 1.03,
            scaleY: 1.03,
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Ellipse de cima girada e também animada
        this.elipseTopo = this.add.image(30, 70, 'elipse').setScale(0.7).setFlip(1, 1);

        this.tweens.add({
            targets: this.elipseTopo,
            y: this.elipseTopo.y + 20,
            scaleX: 1.03,
            scaleY: 1.03,
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Ajudar na centralização
        const { width, height } = this.scale;

        // A logo principal primeiro é adicionada fora da vista e depois faz tween de entrada
        // Adiciona imagem do logo deslocada pra baixo
        const logo = this.add.image(width / 2, height / 2 - 100, 'logo');
        logo.setAlpha(0);
        logo.y += 50;

        // Ssobe e faz um fade-in
        this.tweens.add({
            targets: logo,
            y: logo.y - 50,
            alpha: 1,
            duration: 2000,
            ease: 'Power1'
        });

        // Adiciona a imagem masterclass deslocada pra baixo
        const masterclass = this.add.image(width / 2, height / 2 + 100, 'masterclass').setScale(0.8);
        logo.setAlpha(0);
        logo.y += 110;

        // Entrada para masterclass que usa a posição da logo como referência
        this.tweens.add({
            targets: masterclass,
            y: logo.y - 50,
            alpha: 1,
            duration: 2000,
            ease: 'Power1'
        });

        // Cria a imagem de fundo do botão
        let botaoImg = this.add.image(0, 0, 'botao').setScale(1.2);

        // Cria o texto centralizado dentro do botão
        let botaoTexto = this.add.text(0, -3, 'Jogar', {
            fontFamily: 'Inclusive Sans',
            fontSize: '24px',
            color: '#ffffff',
        }).setOrigin(0.5);

        // Cria um container que agrupa a imagem e o texto para animar os dois em conjunto
        let botao = this.add.container(width / 2, height / 2 + 100, [botaoImg, botaoTexto]);

        // Define o tamanho interativo do container que vai ser igual o tamanho da imagem do botão
        botao.setSize(botaoImg.width, botaoImg.height);
        botao.setInteractive({ useHandCursor: true });

        // Animação pulsante contínua do botão
        this.tweens.add({
            targets: botao,
            scale: 1.05,
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Efeito de clique no botão
        botao.on('pointerdown', () => {
            this.tweens.add({
                targets: botao,
                scale: 0.9,
                duration: 100,
                yoyo: true,
                onComplete: () => {
                    this.scene.start('telaCarregamento');
                 }
            });
        });

        this.somBotao = this.add.image(300, 55, 'som').setScale(0.04);
        this.somBotao.setInteractive();

        this.somBotao.on('pointerdown', () => {

            if (this.somBotao.texture.key === 'som') {
                this.somBotao.setTexture('som_desligado').setScale(0.04);
            } else {
                this.somBotao.setTexture('som').setScale(0.04);
            }
        });
        
    }
}