//Define a classe da cena de carregamento
class CarregamentoScene extends Phaser.Scene {
    constructor() {
        super({ key:'carregamentoScene' });
    }

    preload() {
        this.load.image('logo', 'assets/image 1.png');
        this.load.image('masterclass', 'assets/masterclass.png');
        this.load.image('elipse', 'assets/Ellipse 4.png');
        this.load.image('branco', 'assets/branco-2.jpg');
    }
    
    create() {
        this.add.image(182.5, 300, 'branco').setScale(3);
        this.add.image(300, 530, 'elipse').setScale(0.8);
        this.add.image(65, 70, 'elipse').setScale(0.8).setFlip(1, 1);

        const subtitle = this.add.text(182.5, 380, 'Carregando possibilidades', { 
            fontFamily: 'Inclusive Sans',
            fontSize: '24px',
            color: '#000000',
        }).setOrigin(0.5);

        let dots = "";

        this.time.addEvent({
            delay: 200,
            loop: true,
            callback: () => {
                dots = dots.length < 3 ? dots + "." : "";
                subtitle.setText("Carregando possibilidades" + dots);
            }
        });

        // Efeito breathing contínuo
        const logo = this.add.image(182.5, 220, 'logo').setScale(0.4);

        this.tweens.add({
            targets: logo,
            scale: 0.8,
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: "Sine.easeInOut"
        });

        const masterclass = this.add.image(182.5, 310, 'masterclass').setScale(0.4);

        // Tween de entrada
        this.tweens.add({
            targets: masterclass,
            scale: 0.8,
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: "Sine.easeInOut"
        });


        // Redirecionar para a tela de dificuldades após 1.5 segundos
        this.time.delayedCall(1500, () => {
            this.scene.start('jogadorScene');
        });

        let barraBg = this.add.rectangle(182.5, 420, 250, 20, 0xcccccc);
        let barra = this.add.rectangle(60, 420, 0, 20, 0xB60000).setOrigin(0, 0.5);

        this.tweens.add({
            targets: barra,
            width: 250,
            duration: 1500,
            ease: 'Linear'
        });
    }
}
