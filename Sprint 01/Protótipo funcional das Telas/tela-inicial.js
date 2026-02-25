class InicialScene extends Phaser.Scene {
    constructor() {
        super({ key: 'inicialScene' });
    }

    preload() {
        this.load.image('logo', 'assets/image 1.png');
        this.load.image('masterclass', 'assets/masterclass.png');
        this.load.image('elipse', 'assets/Ellipse 4.png');
        this.load.image('branco', 'assets/branco-2.jpg');
        this.load.image('botao', 'assets/Rectangle 1.png');
        this.load.image('fundo', 'assets/fundo-azul1.png');
        this.load.audio('sound', 'assets/sound.mp3');
        this.load.image('volume', 'assets/volume.png');
        this.load.image('sound-off', 'assets/sound-off.png');

    }

    create() {

        this.add.image(182.5, 300, 'fundo').setScale(1);
        this.add.image(182.5, 300, 'branco').setScale(3);
        this.add.image(300, 530, 'elipse').setScale(0.8);
        this.add.image(65, 70, 'elipse').setScale(0.8).setFlip(1, 1);

        const { width, height } = this.scale;

        // Logo começa mais embaixo e invisível
        const logo = this.add.image(width / 2, height / 2 - 100, 'logo');
        logo.setAlpha(0);
        logo.y += 50;

        // Tween de entrada
        this.tweens.add({
            targets: logo,
            y: logo.y - 50,
            alpha: 1,
            duration: 2000,
            ease: 'Power2'
        });

        // Logo começa mais embaixo e invisível
        const masterclass = this.add.image(width / 2, height / 2 + 100, 'masterclass').setScale(0.8);
        logo.setAlpha(0);
        logo.y += 110;

        // Tween de entrada
        this.tweens.add({
            targets: masterclass,
            y: logo.y - 50,
            alpha: 1,
            duration: 2000,
            ease: 'Power2'
        });

        // cria imagem do botão
        let botaoImg = this.add.image(0, 0, 'botao').setScale(1.2);

        // cria texto
        let botaoTexto = this.add.text(0, -3, 'Jogar', {
            fontFamily: 'Inclusive Sans',
            fontSize: '24px',
            color: '#ffffff',
        }).setOrigin(0.5);

        // Cria um container centralizado
        let botao = this.add.container(182.5, 420, [botaoImg, botaoTexto]);

        // Ativa interação no container
        botao.setSize(botaoImg.width, botaoImg.height);
        botao.setInteractive({ useHandCursor: true });

        botao.on('pointerdown', () => {
            this.scene.start('carregamentoScene');
            this.bgMusic.pause();
        });

        let tweenPulso = this.tweens.add({
            targets: botao,
            scale: 1.2,          // tamanho máximo do pulso
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        tweenPulso.pause();

        // quando o mouse passa em cima
        botao.on('pointerover', () => {
            tweenPulso.resume(); // começa a pulsar
        });

        // quando sai o mouse de cima
        botao.on('pointerout', () => {
            tweenPulso.pause(); // para o pulso
        botao.setScale(1); // volta tamanho original
        });

        this.bgMusic = this.sound.add('sound', { loop: true });
        this.bgMusic.play();
        this.bgMusic.setVolume(0.2);

        this.soundOn = true;

        this.soundButton = this.add.image(300, 55, 'volume').setScale(0.04);
        this.soundButton.setInteractive();

        this.soundButton.on('pointerdown', () => {
            if (this.soundOn) {
                this.bgMusic.pause();
                this.soundButton.setTexture('sound-off').setScale(0.04);
                this.soundOn = false;
            } else {
                this.bgMusic.resume();
                this.soundButton.setTexture('volume').setScale(0.04);
                this.soundOn = true;
            }
        });

    }
}