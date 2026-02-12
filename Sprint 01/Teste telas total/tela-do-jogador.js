var config = {
    type: Phaser.AUTO,
    width: 365,
    height: 600,
    resolution: window.devicePixelRatio,

    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);

function preload() {
    this.load.image('branco', 'assets/branco 3.jpg');
    this.load.image('retangulo', 'assets/Rectangle 6.png');
    this.load.image('lista', 'assets/list-white.png');
    this.load.image('botao', 'assets/Rectangle 1.png');
}
function create() {
    this.add.image(182.5, 300, 'branco');
    this.add.image(182.5, 53, 'retangulo');
    this.add.image(50, 55, 'lista').setScale(0.8);
    this.add.text(24, 120, 'O Masterclass é um\njogo de educação\nfincanceira.', { font: '30px Arial', fill: '#000' }).setResolution(2);
    this.add.text(24, 240, 'Esta pronto(a) para\niniciar uma nova\njornada de\naprendizado?', { font: '28px Arial', fill: '#207E7E' }).setResolution(2);
    this.add.text(24, 420, 'Insira seu nome:', { font: '27px Arial', fill: '#000' }).setResolution(2);
    this.add.image(79, 550, 'botao').setScale(0.9).setInteractive().on('pointerdown', () => {
        window.location.href = 'http://127.0.0.1:5500/g04/Sprint%2001/Tela%20dificuldades/index-tela-dif.html';
    });
     this.add.text(79, 547, 'Continuar', { font: '20px Arial', fill: '#000' }).setOrigin(0.5);
}

    let input = document.createElement("input");

    input.type = "text";
    input.placeholder = "Digite aqui";

    input.style.position = "absolute";
    input.style.top = "535px";
    input.style.left = "552px";
    input.style.width = "240px";
    input.style.height = "45px";
    input.style.border = "none";
    input.style.borderRadius = "8px";
    input.style.paddingLeft = "15px";
    input.style.fontSize = "18px";
    input.style.background = "#d9d9d9";

    document.body.appendChild(input);



function update() { }