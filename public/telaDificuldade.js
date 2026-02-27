class TelaDificuldade extends Phaser.Scene {
    constructor() {
        super({ key: 'telaDificuldade' });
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

        const nome = this.registry.get('nomeJogador');
                
        // Toda função create é separada para adicionar os canvas, imagens, textos e interações.
        this.add.image(182.5, 300, 'branco');
        this.add.image(182.5, 5, 'retangulo').setScale(4);

        let cardInter = this.add.container(-100, 400);

        let bg = this.add.image(0, 0, 'cartao-medio').setScale(0.3);
        let text = this.add.text(12, -8, 'Intermediário', {fontFamily: 'Inclusive Sans',
            fontSize: '15px',
            color: '#000000',
            resolution: 2}).setOrigin(0.5);
        let lock = this.add.image(60, 30, 'lock').setScale(0.7);

        cardInter.add([bg, text, lock]);

        cardInter.setSize(200, 120);
        cardInter.setInteractive({ useHandCursor: true });

        this.tweens.add({
            targets: cardInter,
            alpha: 1,
            x: 230,
            duration: 200,
            delay: 1000
        });

        let cardAvan = this.add.container(-100, 500);        
        
        let bg2 = this.add.image(0, 0, 'cartao-dificil').setScale(0.3);
        let text2 = this.add.text(0, -8, 'Avançado', {fontFamily: 'Inclusive Sans',
            fontSize: '15px',
            color: '#ffffff',
            resolution: 2}).setOrigin(0.5);
        let lock2 = this.add.image(60, 30, 'lock-branco').setScale(0.7);

        cardAvan.add([bg2, text2, lock2]);

        cardAvan.setSize(200, 120);
        cardAvan.setInteractive({ useHandCursor: true });

        this.tweens.add({
            targets: cardAvan,
            alpha: 1,
            x: 140,
            duration: 200,
            delay: 1800
        });

        cardAvan.on('pointerdown', () => {
            this.tweens.add({
                targets: cardAvan,
                x: '+=10',
                yoyo: true,
                repeat: 4,
                duration: 50
            });
        });

        cardInter.on('pointerdown', () => {
            this.tweens.add({
                targets: cardInter,
                x: '+=10',
                yoyo: true,
                repeat: 4,
                duration: 50
            });
        });

        this.add.image(50, 55, 'lista').setScale(0.8);
        this.add.image(315, 55, 'accout').setScale(0.8);
        // Botão "Voltar", e abrir a tela do jogador ao clicar
        this.add.image(315, 560, 'return').setScale(0.8).setInteractive().on('pointerdown', () => {
            this.scene.start('jogadorScene');
        });

        let cardIni = this.add.container(-100, 295);        
        
        let bg3 = this.add.image(0, 0, 'cartao-facil').setScale(0.3);
        let text3 = this.add.text(0, -8, 'Iniciante', {fontFamily: 'Inclusive Sans',
            fontSize: '15px',
            color: '#000000',
            resolution: 2}).setOrigin(0.5);

        cardIni.add([bg3, text3]);

        cardIni.setSize(200, 120);
        cardIni.setInteractive({ useHandCursor: true });

        this.tweens.add({
            targets: cardIni,
            alpha: 1,
            x: 140,
            duration: 200,
            delay: 200
        });

        cardIni.on('pointerdown', () => {
            this.tweens.add({
                targets: cardIni,
                scale: 0.2,
                duration: 100,
                yoyo: true,
                onComplete: () => {
                    // inicia fade
                    this.cameras.main.fadeOut(700);

                    // quando o fade terminar, troca de cena
                    this.cameras.main.once('camerafadeoutcomplete', () => {
                        this.scene.start('mapaScene');
                    });
                 }
            });
        });

        const texto1 = this.add.text(
            this.cameras.main.centerX,
            120, 
            `Olá, ${nome}!`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '35px',
            color: '#000000',
            resolution: 2,
            align: 'center',
            wordWrap: { width: 320 }
        }).setOrigin(0.5, 0);

        const texto3 = this.add.text(
            this.cameras.main.centerX,
            172, 
            'Qual trilha deseja seguir?', {
            fontFamily: 'Inclusive Sans',
            fontSize: '20px',
            color: '#B60000',
            resolution: 2,
            align: 'center',
            wordWrap: { width: 320 }
            }
        ).setOrigin(0.5, 0);
    }
}


