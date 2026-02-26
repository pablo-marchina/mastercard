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
        this.load.image('circulo', 'assets/circulo.png');
        this.load.image('linha', 'assets/linha.png');

    }

    create() {

        const nome = this.registry.get('nomeJogador');

        this.add.image(182.5, 300, 'branco');
        this.add.image(182.5, 5, 'retangulo').setScale(4);
        this.add.image(50, 55, 'lista').setScale(0.8);
        this.add.image(315, 560, 'return').setScale(0.8).setInteractive().on('pointerdown', () => {
            this.scene.start('diffScene');
        });
        this.add.image(50, 160, 'perfil').setScale(0.2);

        this.add.text(100, 120,
            `${nome}`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '24px',
            color: '#000000',
            resolution: 2,
        })

        this.add.text(100, 150,
            `18 anos`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '18px',
            color: '#000000',
            resolution: 2,
        })

        this.add.text(100, 170,
            `Iniciante`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '18px',
            color: '#000000',
            resolution: 2,
        })

        this.add.text(280, 40,
            `R$ 0`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '24px',
            color: '#ffffff',
            resolution: 2,
        })

        this.add.image(182, 307, 'linha').setScale(0.5).setDepth(1)
        this.add.image(182, 390, 'linha').setScale(0.5).setDepth(1).setFlip(true)
        this.add.image(182, 478, 'linha').setScale(0.5).setDepth(1)

        // Círculo 1
this.add.image(100, 270, 'circulo').setScale(0.15).setDepth(2);
this.add.text(100, 270, "💳", { fontSize: '28px' })
    .setOrigin(0.5)
    .setDepth(3);

// Círculo 2
this.add.image(265, 345, 'circulo').setScale(0.15).setDepth(2);
this.add.text(265, 345, "🤒", { fontSize: '28px' })
    .setOrigin(0.5)
    .setDepth(3);

// Círculo 3
this.add.image(100, 435, 'circulo').setScale(0.15).setDepth(2);
this.add.text(100, 435, "😘", { fontSize: '28px' })
    .setOrigin(0.5)
    .setDepth(3);

// Círculo 4
this.add.image(265, 520, 'circulo').setScale(0.15).setDepth(2);
this.add.text(265, 520, "💹", { fontSize: '28px' })
    .setOrigin(0.5)
    .setDepth(3);



        
    }
};
