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
    
}

function create() {
    this.add.image(182.5, 300, 'branco');
    this.add.image(300, 70, 'elipse').setScale(0.8).setFlip(false, true);
    this.add.image(65, 530, 'elipse').setScale(0.8).setFlip(true, false);
    this.add.image(120, 520, 'cartao-dificil').setScale(0.35);
    this.add.image(245, 400, 'cartao-medio').setScale(0.35);
    this.add.image(120, 280, 'cartao-facil').setScale(0.35);
    this.add.image(315, 435, 'lock').setScale(0.8)
    this.add.image(190, 555, 'lock-branco').setScale(0.8)
    this.add.image(50, 80, 'lista').setScale(0.8)
    this.add.image(315, 80, 'accout').setScale(0.8)
    this.add.image(315, 560, 'return').setScale(0.8)
}

function update() {}