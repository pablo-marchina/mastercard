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
<<<<<<< HEAD
        this.load.audio('sound', 'g04/public/assets/sound.mp3');
=======
        this.load.audio('sound', 'public/assets/sound-otimizado.mp3');
>>>>>>> 8f63fc7e06b03beb1430c4ccd837c3b070c51822
        this.load.image('volume', 'assets/volume.png');
        this.load.image('sound-off', 'assets/sound-off.png');

    }

    create() {

        this.add.image(182.5, 300, 'fundo').setScale(1);
        this.add.image(182.5, 300, 'branco').setScale(3);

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
            ease: 'Power1'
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
            ease: 'Power1'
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
        let botao = this.add.container(width / 2, height / 2 + 100, [botaoImg, botaoTexto]);

        // Ativa interação no container
        botao.setSize(botaoImg.width, botaoImg.height);
        botao.setInteractive({ useHandCursor: true });

        this.tweens.add({
            targets: botao,
            scale: 1.05,
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        botao.on('pointerdown', () => {

            this.tweens.add({
                targets: botao,
                scale: 0.9,
                duration: 100,
                yoyo: true,
                onComplete: () => {
                    this.scene.start('carregamentoScene');
                 }
            });
        });

        this.bgMusic = this.sound.add('sound', { loop: true });
        if (!this.sound.locked) {
            this.bgMusic.play()
        }
        else {
            this.sound.once(Phaser.Sound.Events.UNLOCKED, () => {
                this.bgMusic.play()
            })
        }
        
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