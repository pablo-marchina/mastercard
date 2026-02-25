//Variáveis globais para os elementos de texto e elipses
var texto1;
var texto2;
var texto3;
var elipseTopo;
var elipseBaixo;

//Execultado quando a página for carregada
window.onload = function () {  
    const config = {
    type: Phaser.AUTO,
    width: 365,
    height: 600,
    scene: []
};

 document.fonts.load("16px 'Inclusive Sans'").then(() => {

        const game = new Phaser.Game(config);

        // Adiciona as cenas ao jogo
        game.scene.add('inicialScene', InicialScene);   
        game.scene.add('carregamentoScene', CarregamentoScene);
        game.scene.add('jogadorScene', JogadorScene);
        game.scene.add('diffScene', DiffScene);

        // Inicia pela inicialScene
        game.scene.start('inicialScene');
    });
};



