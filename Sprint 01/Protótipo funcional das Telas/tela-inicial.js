var texto1;

class InicialScene extends Phaser.Scene {
    constructor() {
        super({ key: 'inicialScene' });
    }

    preload() {
        this.load.image('logo', 'assets/image 1.png');
        this.load.image('masterclass', 'assets/masterclass.png');
        this.load.image('elipse', 'assets/Ellipse 4.png');
        this.load.image('branco', 'assets/branco-2.jpg');
        this.load.image('lista', 'assets/list.png');
        this.load.image('botao', 'assets/Rectangle 1.png');
        this.load.image('fundo', 'assets/fundo-azul1.png');
        this.load.audio('sound', 'assets/musica.mp3');
        this.load.image('volume', 'assets/volume.png');
        this.load.image('sound-off', 'assets/soundoff.png');

    }

    create() {

        this.add.image(182.5, 300, 'fundo').setScale(1);
        this.add.image(182.5, 300, 'branco').setScale(3);
        this.add.image(182.5, 220, 'logo').setScale(0.8);
        this.add.image(182.5, 310, 'masterclass').setScale(0.8);
        this.add.image(300, 530, 'elipse').setScale(0.8);
        this.add.image(65, 70, 'elipse').setScale(0.8).setFlip(1, 1);
        this.add.image(50, 55, 'lista').setScale(0.8);

        // cria imagem do botão
        let botaoImg = this.add.image(0, 0, 'botao').setScale(0.8);

        // cria texto
        let botaoTexto = this.add.text(0, -3, 'Jogar', {
            font: '24px Inclusive Sans',
            fill: '#000000'
        }).setOrigin(0.5);

        // Cria um container centralizado
        let botao = this.add.container(182.5, 480, [botaoImg, botaoTexto]);

        // Ativa interação no container
        botao.setSize(botaoImg.width, botaoImg.height);
        botao.setInteractive({ useHandCursor: true });

        botao.on('pointerdown', () => {
            this.scene.start('carregamentoScene');
        });

        let tweenPulso = this.tweens.add({
            targets: botao,
            scale: 1.4,          // tamanho máximo do pulso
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

        this.soundButton = this.add.image(150, 70, 'volume').setScale(0.8);
        this.soundButton.setInteractive();

        this.soundButton.on('pointerdown', () => {
            if (this.soundOn) {
                this.bgMusic.pause();
                this.soundButton.setTexture('sound-off').setScale(0.1);
                this.soundOn = false;
            } else {
                this.bgMusic.resume();
                this.soundButton.setTexture('volume').setScale(0.2);
                this.soundOn = true;
            }
        });

    }
}