var config = {
    type: Phaser.AUTO,
    width: 365,
    height: 600,

    scene: {
        preload: preload,
        create: create,
        update: update
    }
}

var game = new Phaser.Game(config);
var texto1;

function preload() {
    this.load.image('logo', 'assets/image 1.png');
    this.load.image('masterclass', 'assets/masterclass.png');
    this.load.image('elipse', 'assets/Ellipse 4.png');
    this.load.image('branco', 'assets/branco-2.jpg');
    this.load.image('lista', 'assets/list.png');
    this.load.image('botao', 'assets/Rectangle 1.png');
    this.load.image('fundo', 'assets/fundo-azul1.png');

}

function create() {
    this.add.image(182.5, 300, 'fundo').setScale(1);
    this.add.image(182.5, 300, 'branco').setScale(3);
    this.add.image(182.5, 220, 'logo').setScale(0.8);
    this.add.image(182.5, 310, 'masterclass').setScale(0.8);
    this.add.image(300, 530, 'elipse').setScale(0.8);
    this.add.image(65, 70, 'elipse').setScale(0.8).setFlip(1, 1)
    this.add.image(50, 55, 'lista').setScale(0.8);
    // Botão "Jogar", e abrir a tela de carregamento ao clicar
    this.add.image(182.5, 480, 'botao').setScale(0.8).setInteractive().on('pointerdown', () => {
        window.location.href = 'http://127.0.0.1:5500/g04/Sprint%2001/Tela-2-carregamento/index-tela-2.html';
    });
    this.add.text(182.5, 477, 'Jogar', { font: '24px Arial', fill: '#000' }).setOrigin(0.5);
}

<<<<<<< HEAD
function update() {}
=======
function update() {

}

//teste
>>>>>>> 61d4d4e01846ebf48ddc0c7fd7241efdbfa7ce47
