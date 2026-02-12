window.onload = function () {
    const config = {
    type: Phaser.AUTO,
    width: 365,
    height: 600,
    scene: []
};

const game = new Phaser.Game(config);

game.scene.add('inicialScene', InicialScene);
game.scene.add('carregamentoScene', CarregamentoScene);
game.scene.add('jogadorScene', JogadorScene);
game.scene.add('diffScene', DiffScene);

game.scene.start('inicialScene');

}



