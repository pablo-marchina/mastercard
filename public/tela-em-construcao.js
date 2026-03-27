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


        const imagemConstrucao = this.add.image(0, -15, 'emConstrucao')
            .setScale(0.5);

        const btnOk = this.add.text(0, 190, 'OK', {
            fontFamily: 'Inclusive Sans',
            fontSize: '16px',
            color: '#ffffff',
            backgroundColor: '#B60000',
            padding: { x: 17, y: 3 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        containerPopup.add([imagemConstrucao, btnOk]);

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
