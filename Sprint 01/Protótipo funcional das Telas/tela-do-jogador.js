//Define a classe da cena do jogador
class JogadorScene extends Phaser.Scene {
    constructor() {
        super({ key:'jogadorScene' });
    }

    preload() {
        this.load.image('branco', 'assets/branco 3.jpg');
        this.load.image('retangulo', 'assets/Rectangle 6.png');
        this.load.image('lista', 'assets/list-white.png');
        this.load.image('botao', 'assets/Rectangle 1.png');
    }

    create() {
        this.add.image(182.5, 300, 'branco');
        this.add.image(182.5, 53, 'retangulo');
        this.add.image(50, 55, 'lista').setScale(0.8);
        this.add.text(
            this.cameras.main.centerX,
            120,
            'O Masterclass é um jogo de educação financeira.\nEsta pronto(a) para\niniciar uma nova\njornada de\naprendizado?\nInsira seu nome:',
            {               
            font: '30px Inclusive Sans',
            fill: '#000',
            align: 'center',
            wordWrap: { width: 300 }
        }   
        )
        .setOrigin(0.5, 0);        
        
        // Adiciona o botão "Continuar" e define a ação de clique
        this.add.image(182.5, 565, 'botao').setScale(0.9).setInteractive().on('pointerdown', () => {

            if (this.inputNome) {
                this.inputNome.remove();
            }
            //Redireciona para a tela de dificuldades
            this.scene.start('diffScene');
        });
        
        this.add.text(
            this.cameras.main.centerX,
            550,
            'Continuar',
            {               
            font: '24px Inclusive Sans',
            fill: '#000',
            align: 'center',
            wordWrap: { width: 300 }
        }   
        )
        .setOrigin(0.5, 0);        
        
        // Cria o campo de entrada para o nome do jogador
        this.inputNome = document.createElement("input");

        this.inputNome.type = "text";
        this.inputNome.placeholder = "Digite aqui";

        // posição dentro do jogo 
        const gameX = 182.5;  // centro horizontal do seu jogo
        const gameY = 460;    // altura desejada

        // pega posição real do canvas na página
        const canvasBounds = this.game.canvas.getBoundingClientRect();


        //Estiliza o campo de entrada
        this.inputNome.style.position = "absolute";
        this.inputNome.style.left = canvasBounds.left + gameX - 120 + "px";
        this.inputNome.style.top = canvasBounds.top + gameY + "px";
        this.inputNome.style.width = "240px";
        this.inputNome.style.height = "45px";
        this.inputNome.style.border = "none";
        this.inputNome.style.borderRadius = "8px";
        this.inputNome.style.paddingLeft = "15px";
        this.inputNome.style.fontSize = "18px";
        this.inputNome.style.background = "#d9d9d9";

        this.scale.on('resize', () => {
            const canvasBounds = this.game.canvas.getBoundingClientRect();
            this.inputNome.style.left = canvasBounds.left + gameX - 120 + "px";
            this.inputNome.style.top = canvasBounds.top + gameY + "px";
        });
        // Adiciona o campo de entrada ao corpo do documento
        document.body.appendChild(this.inputNome);  
    } 
}

function update() { }