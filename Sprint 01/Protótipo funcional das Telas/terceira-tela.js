class DiffScene extends Phaser.Scene {
    constructor() {
        super({ key: 'diffScene' });
    }

    preload() {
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

    create() {
        // Toda função create é separada para adicionar os canvas, imagens, textos e interações.
        this.add.image(182.5, 300, 'branco');
        this.add.image(182.5, 5, 'retangulo').setScale(4);
        this.add.image(140, 505, 'cartao-dificil').setScale(0.3);
        this.add.image(230, 400, 'cartao-medio').setScale(0.3);
        this.add.image(140, 295, 'cartao-facil').setScale(0.3);
        
        this.add.text(110, 275, 'Iniciante', {
            fontFamily: 'Inclusive Sans',
            fontSize: '15px',
            color: '#000000',
        });
        
        this.add.text(200, 380, 'Intermediário', {
            fontFamily: 'Inclusive Sans',
            fontSize: '15px',
            color: '#000000',
            resolution: 2
        });
        
        this.add.text(110, 485, 'Avançado', {
            fontFamily: 'Inclusive Sans',
            fontSize: '15px',
            color: '#ffffff',
            resolution: 2
        });


        this.add.image(290, 430, 'lock').setScale(0.7);
        this.add.image(200, 535, 'lock-branco').setScale(0.7);
        this.add.image(50, 55, 'lista').setScale(0.8);
        this.add.image(315, 55, 'accout').setScale(0.8);
        // Botão "Voltar", e abrir a tela do jogador ao clicar
        this.add.image(315, 560, 'return').setScale(0.8).setInteractive().on('pointerdown', () => {
            this.scene.start('jogadorScene');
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
}


