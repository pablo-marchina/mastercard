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
        .setCollideWorldBounds(true)

    elipseBaixo = this.physics.add.image(65, 530, 'elipse')
        .setScale(0.8)
        .setFlip(true, false)
        .setCollideWorldBounds(true)

    this.add.image(120, 505, 'cartao-dificil').setScale(0.25);
    this.add.image(245, 400, 'cartao-medio').setScale(0.25);
    this.add.image(120, 295, 'cartao-facil').setScale(0.25);

    this.add.image(290, 420, 'lock').setScale(0.7);
    this.add.image(165, 525, 'lock-branco').setScale(0.7);

    this.add.image(50, 55, 'lista').setScale(0.8);
    this.add.image(315, 55, 'accout').setScale(0.8);
    this.add.image(315, 560, 'return').setScale(0.8);

    texto1 = this.add.text(50, 102, 'Trilha', {
        fontFamily: 'Arial',
        fontSize: '35px',
        color: '#000000',
        resolution: 2
    });

    texto2 = this.add.text(50, 142, 'CRÉDITO', {
        fontFamily: 'Arial',
        fontSize: '35px',
        color: '#007d7d',
        fontStyle: 'bold',
        resolution: 2
    });

    texto3 = this.add.text(
        50,
        182,
        'Na trilha do crédito, o usuário aprenderia a usar o cartão de forma consciente e estratégica, entendendo como suas decisões impactam diretamente a fatura, o limite disponível e sua saúde financeira no longo prazo.',
        {
            fontFamily: 'Arial',
            fontSize: '12px',
            color: '#000000',
            wordWrap: { width: 300 },
            resolution: 2
        }
    );
}

function update() { }
