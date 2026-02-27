class TelaTrilha extends Phaser.Scene {
    constructor() {
        super({ key: 'telaTrilha' });
    }

    // Preload: assets locais desta cena
    preload() {
        this.load.image('branco', 'assets/branco.jpg');
        this.load.image('lista', 'assets/lista.png');
        this.load.image('voltar', 'assets/voltar.png');
        this.load.image('retangulo', 'assets/retangulo_2.png');
        this.load.image('perfil', 'assets/perfil.png');
        this.load.image('circulo', 'assets/circulo.png');
        this.load.image('linha', 'assets/linha.png');
    }

    // Criação dos elementos da cena e configuração de interações/animações
    create() {

        // Recuperação do nome do player do registry
        const nome = this.registry.get('nomeJogador') || 'Jogador';

        // Background
        this.add.image(182.5, 300, 'branco');
        this.add.image(182.5, 5, 'retangulo').setScale(4);
        this.add.image(50, 55, 'lista').setScale(0.8);
        this.add.image(315, 560, 'voltar').setScale(0.8).setInteractive({ useHandCursor: true }).on('pointerdown', () => {
            this.scene.start('telaDificuldade');
        });

        this.add.image(50, 160, 'perfil').setScale(0.2)

        // Nome do jogador
        const textoNome = this.add.text(100, 120, `${nome}`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '24px',
            color: '#000000',
            resolution: 2,
        });

        // Idade ou outras informações
        const textoIdade = this.add.text(100, 150, `18 anos`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '18px',
            color: '#000000',
            resolution: 2,
        });

        // Dificuldade atual do jogador
        const textoDificuldade = this.add.text(100, 170, `Iniciante`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '18px',
            color: '#000000',
            resolution: 2,
        });

        // Dinheiro
        const textoSaldo = this.add.text(280, 40, `R$ 0`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '24px',
            color: '#ffffff',
            resolution: 2,
        });


        this.add.image(182, 297, 'linha').setScale(0.5).setDepth(1);
        this.add.image(182, 360, 'linha').setScale(0.5).setDepth(1).setFlip(true);
        this.add.image(182, 427, 'linha').setScale(0.5).setDepth(1);


        // Cada nível tem a imagem do circulo, um emoji e um nível
        // Círculo 1 (Nível 1)
        const circulo1Image = this.add.image(100, 270, 'circulo').setScale(0.15).setDepth(2);
        const circulo1Icon = this.add.text(100, 270, "💳", { fontSize: '28px' }).setOrigin(0.5).setDepth(3);
        const circulo1Label = this.add.text(80, 285, `Nível 1`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '12px',
            color: '#000000',
            resolution: 2,
        }).setDepth(4);

        // Círculo 2 (Nível 2)
        const circulo2Image = this.add.image(265, 325, 'circulo').setScale(0.15).setDepth(2);
        const circulo2Icon = this.add.text(265, 325, "👨‍🎓", { fontSize: '28px' }).setOrigin(0.5).setDepth(3);
        const circulo2Label = this.add.text(245, 340, `Nível 2`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '12px',
            color: '#000000',
            resolution: 2,
        }).setDepth(4);

        // Círculo 3 (Nível 3)
        const circulo3Image = this.add.image(100, 395, 'circulo').setScale(0.15).setDepth(2);
        const circulo3Icon = this.add.text(100, 395, "🙎‍♂️", { fontSize: '28px' }).setOrigin(0.5).setDepth(3);
        const circulo3Label = this.add.text(80, 410, `Nível 3`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '12px',
            color: '#000000',
            resolution: 2,
        }).setDepth(4);

        // Círculo 4 (Nível 4)
        const circulo4Image = this.add.image(265, 460, 'circulo').setScale(0.15).setDepth(2);
        const circulo4Icon = this.add.text(265, 460, "🏣", { fontSize: '28px' }).setOrigin(0.5).setDepth(3);
        const circulo4Label = this.add.text(245, 475, `Nível 4`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '12px',
            color: '#000000',
            resolution: 2,
        }).setDepth(4);

        // Círculo 5 (Nível 5)
        const circulo5Image = this.add.image(100, 525, 'circulo').setScale(0.15).setDepth(2);
        const circulo5Icon = this.add.text(100, 525, "🏝️", { fontSize: '28px' }).setOrigin(0.5).setDepth(3);
        const circulo5Label = this.add.text(80, 540, `Nível 5`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '12px',
            color: '#000000',
            resolution: 2,
        }).setDepth(4);

    }
};