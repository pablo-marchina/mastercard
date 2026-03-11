class TelaTrilha extends Phaser.Scene {
    constructor() {
        super({ key: 'telaTrilha' });
    }

    // Preload: assets locais desta cena
    preload() {
        this.load.image('fundo_mapa', 'assets/mapatrilha.png');
        this.load.image('icone_lista', 'assets/lista_branca.png');
        this.load.image('voltar', 'assets/voltar.png');
        this.load.image('retangulo_2', 'assets/retangulo_2.png');

        // Mantendo o circulo para os níveis temporários, se precisar
        this.load.image('circulo', 'assets/circulo.png');

        // Carregando as imagens dos níveis (parts)
        this.load.image('part_01', 'assets/part_01.png');
        this.load.image('part_02', 'assets/part_02.png');
        this.load.image('part_03', 'assets/part_03.png');
        this.load.image('part_04', 'assets/part_04.png');
        this.load.image('part_05', 'assets/part_05.png');
    }

    // Criação dos elementos da cena e configuração de interações/animações
    create() {

        // Recuperação do nome do player do registry
        const nome = this.registry.get('nomeJogador') || 'Jogador';

        // Fundo do Mapa ajustado para o tamanho da tela
        const fundo = this.add.image(182.5, 300, 'fundo_mapa').setDisplaySize(365, 600);
        // Cabeçalho (Fundo Vermelho Escuro)
        const barraTopo = this.add.image(182.5, 45, 'retangulo_2').setDisplaySize(365, 90).setDepth(10);
        // Ícone do Menu (Esquerda) (trilha.png)
        this.add.image(40, 45, 'icone_lista').setScale(0.65).setDepth(11)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => {
                // Adicione a ação do menu aqui se precisar
                console.log("Menu clicado");
            });

        // Saldo / Reais (Direita)
        const textoSaldo = this.add.text(320, 45, `R$ 0`, {
            fontFamily: 'Inclusive Sans',
            fontSize: '20px',
            color: '#ffffff',
            resolution: 2,
        }).setOrigin(1, 0.5).setDepth(11); // setOrigin(1, 0.5) alinha à direita

        // Botão de voltar provisório (Canto inferior direito)
        this.add.image(315, 560, 'voltar').setScale(0.8).setInteractive({ useHandCursor: true }).on('pointerdown', () => {
            this.scene.start('telaDificuldade');
        }).setDepth(12);

        // Adicionando os níveis (parts) na trilha
        // Os valores de X e Y foram estimados baseados no fundo da tela (365x600)

        // Função auxiliar para adicionar efeito de "mexer" ao passar o mouse
        const adicionarEfeitoHover = (item) => {
            item.on('pointerover', () => {
                this.tweens.add({
                    targets: item,
                    scale: 0.25, // Aumenta um pouco
                    duration: 200,
                    ease: 'Power2'
                });
            });

            item.on('pointerout', () => {
                this.tweens.add({
                    targets: item,
                    scale: 0.22, // Volta ao normal
                    duration: 200,
                    ease: 'Power2'
                });
            });

            item.on('pointerdown', () => {
                this.tweens.add({
                    targets: item,
                    scale: 0.20, // Efeito de clique (encolhe)
                    duration: 100,
                    yoyo: true,
                    ease: 'Power2'
                });
            });
        };

        // 1. Inferior Esquerdo (início da trilha)
        const part1 = this.add.image(90, 490, 'part_01').setScale(0.22).setOrigin(0.5, 1).setDepth(2).setInteractive({ useHandCursor: true }).on('pointerdown', () => {
        // Envia o nome da ilha, o jogo resolve o resto
        this.scene.start('cenaPergunta', { modo: 'iniciante', ilha: 'ilha1' });;
        });

        adicionarEfeitoHover(part1);

        // 2. Centro-Direita
        const part2 = this.add.image(165, 430, 'part_02').setScale(0.22).setOrigin(0.5, 1).setDepth(2);
        const estaLiberada2 = localStorage.getItem('liberado_ilha2') === 'true';
        if (estaLiberada2) {
        part2.setInteractive({ useHandCursor: true });
        part2.on('pointerdown', () => {
            this.scene.start('cenaPergunta', { modo: 'iniciante', ilha: 'ilha2' });
            });
        }
    
        adicionarEfeitoHover(part2);

        // 3. Centro-Esquerda
        const part3 = this.add.image(90, 350, 'part_03').setScale(0.22).setOrigin(0.5, 1).setDepth(2);
        const estaLiberada3 = localStorage.getItem('liberado_ilha3') === 'true';
        if (estaLiberada3) {
        part3.setInteractive({ useHandCursor: true });
        part3.on('pointerdown', () => {
            this.scene.start('cenaPergunta', { modo: 'iniciante', ilha: 'ilha3' });
            });
        }
        adicionarEfeitoHover(part3);

        // 4. Superior Esquerda
        const part4 = this.add.image(65, 240, 'part_04').setScale(0.22).setOrigin(0.5, 1).setDepth(2);
        const estaLiberada4 = localStorage.getItem('liberado_ilha4') === 'true';
        if (estaLiberada4) {
        part3.setInteractive({ useHandCursor: true });
        part3.on('pointerdown', () => {
            this.scene.start('cenaPergunta', { modo: 'iniciante', ilha: 'ilha4' });
            });
        }
        adicionarEfeitoHover(part4);

        // 5. Superior Centro-Direita (topo da trilha)
        const part5 = this.add.image(235, 175, 'part_05').setScale(0.22).setOrigin(0.5, 1).setDepth(2);
        const estaLiberada5 = localStorage.getItem('liberado_ilha5') === 'true';
        if (estaLiberada5) {
        part3.setInteractive({ useHandCursor: true });
        part3.on('pointerdown', () => {
            this.scene.start('cenaPergunta', { modo: 'iniciante', ilha: 'ilha5' });
            });
        }
        adicionarEfeitoHover(part5);

    }
};