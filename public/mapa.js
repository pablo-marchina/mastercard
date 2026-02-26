class MapaScene extends Phaser.Scene {
    constructor() {
        super({ key:'mapaScene' });
    }

    preload() {
        this.load.image('branco', 'assets/branco 3.jpg');
        this.load.image('elipse', 'assets/Ellipse 4.png');
        this.load.image('lista', 'assets/list.png');
        this.load.image('accout', 'assets/account_circle.png');
        this.load.image('return', 'assets/keyboard_return.png');
        this.load.image('retangulo', 'assets/Rectangle 6.png');
    }

    create() {

        this.add.image(182.5, 300, 'branco');
        this.add.image(182.5, 5, 'retangulo').setScale(4);
    }
};
