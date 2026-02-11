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
}
function create() {
    this.add.image(182.5, 300, 'branco');
    this.add.image(182.5, 53, 'retangulo');
    this.add.image(50, 55, 'lista').setScale(0.8);
    this.add.text(24, 140, 'O Masterclass é um\njogo de educação\nfincanceira.', { font: '24px Arial', fill: '#000' }).setResolution(2);
    this.add.text(24, 265, 'Esta pronto(a) para\niniciar uma nova\njornada de\naprendizado?', { font: '32px Arial', fill: '#207E7E' }).setResolution(2);
    this.add.text(24, 420, 'Insira seu nome', { font: '27px Arial', fill: '#000' }).setResolution(2);
    let input = document.createElement("input");

    input.type = "text";
    input.placeholder = "Digite aqui";

    input.style.position = "absolute";
    input.style.top = "550px";
    input.style.left = "550px";
    input.style.width = "240px";
    input.style.height = "45px";
    input.style.border = "none";
    input.style.borderRadius = "8px";
    input.style.paddingLeft = "15px";
    input.style.fontSize = "18px";
    input.style.background = "#d9d9d9";

    document.body.appendChild(input);


}
function update() { }