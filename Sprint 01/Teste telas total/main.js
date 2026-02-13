
window.onload = function () {   // Inicializa o jogo quando a janela é carregada
    const config = {
    type: Phaser.AUTO,
    width: 365,
    height: 600,
    scene: []
};

const game = new Phaser.Game(config);

// Adiciona as cenas ao jogo
game.scene.add('inicialScene', InicialScene);   
game.scene.add('carregamentoScene', CarregamentoScene);
game.scene.add('jogadorScene', JogadorScene);
game.scene.add('diffScene', DiffScene);

game.scene.start('inicialScene');

}



