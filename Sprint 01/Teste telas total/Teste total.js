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


var a = 0
var game = new Phaser.Game(config);
var texto1;

function preload() {
    if (a === 0) {
        this.load.image('logo', 'assets/image 1.png');
        this.load.image('masterclass', 'assets/masterclass.png');
        this.load.image('elipse', 'assets/Ellipse 4.png');
        this.load.image('branco', 'assets/branco-2.jpg');
        this.load.image('lista', 'assets/list.png');
        this.load.image('botao', 'assets/Rectangle 1.png');
        this.load.image('fundo', 'assets/fundo-azul1.png');
    
    
    } else if (a === 1) {
        this.load.image('logo', 'assets - Copia/image 1.png');
        this.load.image('masterclass', 'assets - Copia/masterclass.png');
        this.load.image('elipse', 'assets - Copia/Ellipse 4.png');
        this.load.image('branco', 'assets - Copia/branco-2.jpg');
    }

}

function create() {
    if (a === 0) {
        this.add.image(182.5, 300, 'fundo').setScale(1);
        this.add.image(182.5, 300, 'branco').setScale(3);
        this.add.image(182.5, 220, 'logo').setScale(0.8);
        this.add.image(182.5, 310, 'masterclass').setScale(0.8);
        this.add.image(300, 530, 'elipse').setScale(0.8);
        this.add.image(65, 70, 'elipse').setScale(0.8).setFlip(1, 1)
        this.add.image(50, 55, 'lista').setScale(0.8);
    // Botão "Jogar", e abrir a tela de carregamento ao clicar
        this.add.image(182.5, 480, 'botao').setScale(0.8).setInteractive().on('pointerdown', () => {
            a += 1;
        });
        this.add.text(182.5, 477, 'Jogar', { font: '24px Arial', fill: '#000' }).setOrigin(0.5);
   
   
    } else if (a === 1) {
        this.add.image(182.5, 300, 'branco').setScale(3);
        this.add.image(182.5, 220, 'logo').setScale(0.8);
        this.add.image(182.5, 310, 'masterclass').setScale(0.8);
        this.add.image(300, 530, 'elipse').setScale(0.8);
        this.add.image(65, 70, 'elipse').setScale(0.8).setFlip(1, 1);
        this.add.text(182.5, 380, 'Carregando...', { font: '24px Arial Black', fill: '#000' }).setOrigin(0.5);
        // Redirecionar para a tela de dificuldades após 1.5 segundos
        this.time.delayedCall(1500, () => {
            window.location.href = 'http://127.0.0.1:5500/g04/Sprint%2001/Tela%20do%20jogador/index.html';
        });
    }
}

function update() {}






