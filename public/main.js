// Código que será executado automaticamente quando a página for carregada, com as configurações principais do jogo
window.onload = function () {  
    const config = {
    type: Phaser.AUTO,
    width: 365,
    height: 600,
    scene: []
};

// Carrega a fonte personalizada antes de iniciar o jogo
 document.fonts.load("16px 'Inclusive Sans'").then(() => {

        const game = new Phaser.Game(config);

        // Adiciona as cenas ao jogo
        game.scene.add('inicialScene', InicialScene);   
        game.scene.add('carregamentoScene', CarregamentoScene);
        game.scene.add('jogadorScene', JogadorScene);
        game.scene.add('diffScene', DiffScene);
        game.scene.add('mapaScene', MapaScene);

        // Define qual cena será iniciada primeiro
        game.scene.start('inicialScene');
    });
};



