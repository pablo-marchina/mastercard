var config = {
    type: Phaser.AUTO,
    width: 365,
    height: 600,

    resolution: window.devicePixelRatio,

    physics: {
        default: 'arcade',
        arcade: {
            debug: false
        }
    },

    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);

var texto1;
var texto2;
var texto3;
var elipseTopo;
var elipseBaixo;

function preload() {
    this.load.image('branco', 'assets/branco 3.jpg');
    this.load.image('elipse', 'assets/Ellipse 4.png');
    this.load.image('cartao-facil', 'assets/cartao facil.png');
    this.load.image('cartao-medio', 'assets/cartao médio.png');
    this.load.image('cartao-dificil', 'assets/cartao dificil.png');
    this.load.image('lock', 'assets/Lock.png');
    this.load.image('lock-branco', 'assets/Lock branco.png');
    this.load.image('lista', 'assets/list.png');
    this.load.image('accout', 'assets/account_circle.png');
    this.load.image('return', 'assets/keyboard_return.png');
    this.load.image('retangulo', 'assets/Rectangle 6.png');
}

function create() {

    this.add.image(182.5, 300, 'branco');

    this.add.image(182.5, 53, 'retangulo');

    elipseTopo = this.physics.add.image(300, 100, 'elipse')
        .setScale(0.8)
        .setFlip(false, true)
        .setCollideWorldBounds(true);

    elipseBaixo = this.physics.add.image(65, 530, 'elipse')
        .setScale(0.8)
        .setFlip(true, false)
        .setCollideWorldBounds(true);

    this.add.image(110, 505, 'cartao-dificil').setScale(0.3);
    this.add.image(255, 400, 'cartao-medio').setScale(0.3);
    this.add.image(110, 295, 'cartao-facil').setScale(0.3);

    this.add.text(215, 280, 'Débito', {
        fontFamily: 'Arial',
        fontSize: '28px',
        color: '#6a6969',
        resolution: 2
    });
     this.add.text(45, 385, 'Pré-pago', {
        fontFamily: 'Arial',
        fontSize: '28px',
        color: '#a17f5e',
        resolution: 2
    });
     this.add.text(215, 490, 'Crédito', {
        fontFamily: 'Arial',
        fontSize: '28px',
        color: '#000000',
        resolution: 2
    });


    this.add.image(310, 430, 'lock').setScale(0.7);
    this.add.image(165, 535, 'lock-branco').setScale(0.7);

    this.add.image(50, 55, 'lista').setScale(0.8);
    this.add.image(315, 55, 'accout').setScale(0.8);
    this.add.image(315, 560, 'return').setScale(0.8).setInteractive().on('pointerdown', () => {
        window.location.href = 'http://127.0.0.1:5500/g04/Sprint%2001/Tela%20do%20jogador/index.html'
    });

    texto1 = this.add.text(30, 120, 'Olá, ', {
        fontFamily: 'Arial',
        fontSize: '35px',
        color: '#000000',
        resolution: 2
    });

    

    texto3 = this.add.text(33, 172, 'Qual trilha deseja seguir?', {
        fontFamily: 'Arial',
        fontSize: '20px',
        color: '#207E7E',
        wordWrap: { width: 300 },
        resolution: 2
        }
    );
}

function update() { }
