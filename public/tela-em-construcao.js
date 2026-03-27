class TelaEmConstrucao extends Phaser.Scene {
    constructor() {
        super({ key: 'telaEmConstrucao' });
    }

    preload() {
        this.load.image('emConstrucao', 'assets/icones_gerais/emConstrucao.png');
    }

    create() {
        const bloqueador = this.add.rectangle(182.5, 300, 365, 600, 0x000000, 0.65)
            .setInteractive()
            .setDepth(100);

        const containerPopup = this.add.container(182.5, 300)
            .setDepth(101)
            .setScale(0)
            .setAlpha(0);

        const fundoPopup = this.add.rectangle(0, 0, 300, 340, 0xffffff)
            .setStrokeStyle(3, 0xB60000);

        const imagemConstrucao = this.add.image(0, -65, 'emConstrucao')
            .setScale(0.38);

        const txtTitulo = this.add.text(0, 45, 'Voce concluiu toda a trilha disponivel!', {
            fontFamily: 'Inclusive Sans',
            fontSize: '18px',
            color: '#B60000',
            align: 'center',
            wordWrap: { width: 250 }
        }).setOrigin(0.5);

        const txtDescricao = this.add.text(0, 105, 'O restante do game ainda esta em construcao. Em breve teremos mais fases para continuar essa jornada.', {
            fontFamily: 'Inclusive Sans',
            fontSize: '15px',
            color: '#000000',
            align: 'center',
            wordWrap: { width: 245 }
        }).setOrigin(0.5);

        const btnOk = this.add.text(0, 145, 'OK', {
            fontFamily: 'Inclusive Sans',
            fontSize: '16px',
            color: '#ffffff',
            backgroundColor: '#B60000',
            padding: { x: 26, y: 10 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        containerPopup.add([fundoPopup, imagemConstrucao, txtTitulo, txtDescricao, btnOk]);

        this.tweens.add({
            targets: containerPopup,
            scale: 1,
            alpha: 1,
            duration: 350,
            ease: 'Back.easeOut'
        });

        const fecharCena = () => {
            this.tweens.add({
                targets: containerPopup,
                scale: 0,
                alpha: 0,
                duration: 180,
                ease: 'Back.easeIn',
                onComplete: () => {
                    this.scene.stop();
                }
            });
        };

        btnOk.on('pointerdown', fecharCena);
        bloqueador.on('pointerdown', fecharCena);
    }
}
