
var texto1;

class CarregamentoScene extends Phaser.Scene {
    constructor() {
        super({ key:'carregamentoScene' });
    }

    preload() {
        this.load.image('logo', 'assets/image 1.png');
        this.load.image('masterclass', 'assets/masterclass.png');
        this.load.image('elipse', 'assets/Ellipse 4.png');
        this.load.image('branco', 'assets/branco-2.jpg');
    }
    
    create() {
        this.add.image(182.5, 300, 'branco').setScale(3);
        this.add.image(182.5, 220, 'logo').setScale(0.8);
        this.add.image(182.5, 310, 'masterclass').setScale(0.8);
        this.add.image(300, 530, 'elipse').setScale(0.8);
        this.add.image(65, 70, 'elipse').setScale(0.8).setFlip(1, 1);
        this.add.text(182.5, 380, 'Carregando...', { font: '24px Arial Black', fill: '#000' }).setOrigin(0.5);
        // Redirecionar para a tela de dificuldades após 1.5 segundos
        this.time.delayedCall(1500, () => {
            this.scene.start('jogadorScene');
        });

    }
}

function preload() {
    this.load.image('logo', 'assets/image 1.png');
    this.load.image('masterclass', 'assets/masterclass.png');
    this.load.image('elipse', 'assets/Ellipse 4.png');
    this.load.image('branco', 'assets/branco-2.jpg');
}

function create() {
    this.add.image(182.5, 300, 'branco').setScale(3);
    this.add.image(182.5, 220, 'logo').setScale(0.8);
    this.add.image(182.5, 310, 'masterclass').setScale(0.8);
    this.add.image(300, 530, 'elipse').setScale(0.8);
    this.add.image(65, 70, 'elipse').setScale(0.8).setFlip(1, 1);
    this.add.text(182.5, 380, 'Carregando...', { font: '24px Arial Black', fill: '#000' }).setOrigin(0.5);
    // Redirecionar para a tela de dificuldades após 1.5 segundos
    
}


function update() {}