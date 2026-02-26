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
        this.load.image('perfil', 'assets/perfil.png');

    }

    create() {

        this.add.image(182.5, 300, 'branco');
        this.add.image(182.5, 5, 'retangulo').setScale(4);
        this.add.image(50, 55, 'lista').setScale(0.8);
        this.add.image(315, 560, 'return').setScale(0.8).setInteractive().on('pointerdown', () => {
            this.scene.start('diffScene');
        });
        this.add.image(100, 100, 'perfil').setScale(0.05);



    }
};
