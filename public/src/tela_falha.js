class TelaFalha extends Phaser.Scene {
    constructor() {
        super({ key: 'telaFalha' });
    }

    // Init: recebe o modo, ilha e pontuação final da cena-pergunta para exibir as informações corretas
    init(data) {
        this.modo = data.modo;
        this.ilha = data.ilha;
        this.pontuacao = data.pontuacao || 0;
    }

    create() {
        // Fundo escuro semitransparente sobre o mapa
        this.add.rectangle(182.5, 300, 365, 600, 0x000000, 0.7);

        // Título da tela de falha
        this.add.text(182.5, 200, 'Pontuação insuficiente!', {
            fontFamily: 'Inclusive Sans',
            fontSize: '22px',
            color: '#ffffff',
            align: 'center'
        }).setOrigin(0.5);

        // PONTUACAO_MINIMA é a constante global definida em configPhaser.js
        // Informa ao jogador quanto ele fez e quanto precisava
        const pontuacaoMinima = PONTUACAO_MINIMA[this.modo];

        this.add.text(182.5, 260,
            `Você fez R$ ${this.pontuacao}\nPrecisa de pelo menos R$ ${pontuacaoMinima}`,
            {
                fontFamily: 'Inclusive Sans',
                fontSize: '16px',
                color: '#ffffff',
                align: 'center'
            }
        ).setOrigin(0.5);

        // Botão "Tentar novamente":
        // - Restaura a pontuação ao valor salvo no início desta dificuldade
        //   (não zera tudo — pontos de dificuldades anteriores são preservados).
        // - Reinicia o progresso de ilhas do modo atual para obrigar o jogador
        //   a recomeçar pela ilha1, acumulando pontos desde o início da trilha.
        // - Remove apenas as questões pontuadas deste modo para que possam
        //   valer pontos novamente na nova tentativa.
        const btnTentar = this.add.rectangle(182.5, 350, 200, 50, 0xEB001B)
            .setInteractive({ useHandCursor: true });

        this.add.text(182.5, 350, 'Tentar novamente', {
            fontFamily: 'Inclusive Sans',
            fontSize: '16px',
            color: '#ffffff'
        }).setOrigin(0.5);

        btnTentar.on('pointerdown', () => {
            // 1. Restaura a pontuação ao ponto de partida desta dificuldade.
            //    A chave 'pontuacao_inicio_<modo>' é gravada em tela_dificuldade.js
            //    no momento em que o jogador seleciona a trilha.
            const pontuacaoInicio = this.registry.get('pontuacao_inicio_' + this.modo) || 0;
            this.registry.set('pontuacao', pontuacaoInicio);
            localStorage.setItem('pontuacao', String(pontuacaoInicio));

            // 2. Reinicia o progresso de ilhas do modo atual.
            //    Isso força o mapa a mostrar apenas a ilha1 desbloqueada,
            //    impedindo que o jogador pule direto para a última ilha.
            this.registry.set('nivelDesbloqueado_' + this.modo, 0);
            localStorage.setItem('nivelDesbloqueado_' + this.modo, '0');

            // 3. Remove apenas as questões pontuadas dentro deste modo.
            //    Questões de dificuldades anteriores já concluídas são mantidas
            //    para que o jogador não perca pontos que já consolidou.
            const questoesPontuadas = this.registry.get('questoesPontuadas') || {};
            const questoesFiltradas = {};
            Object.keys(questoesPontuadas).forEach(chave => {
                if (!chave.startsWith(this.modo + ':')) {
                    questoesFiltradas[chave] = questoesPontuadas[chave];
                }
            });
            this.registry.set('questoesPontuadas', questoesFiltradas);
            localStorage.setItem('questoesPontuadas', JSON.stringify(questoesFiltradas));

            // 4. Sempre recomeça pela primeira ilha da dificuldade.
            this.scene.start('cenaPergunta', {
                modo: this.modo,
                ilha: 'ilha1'
            });
        });

        // Botão "Voltar ao mapa": retorna ao mapa sem resetar pontuação,
        // útil para o jogador visualizar o estado atual das ilhas
        const btnMapa = this.add.rectangle(182.5, 420, 200, 50, 0x555555)
            .setInteractive({ useHandCursor: true });

        this.add.text(182.5, 420, 'Voltar ao mapa', {
            fontFamily: 'Inclusive Sans',
            fontSize: '16px',
            color: '#ffffff'
        }).setOrigin(0.5);

        btnMapa.on('pointerdown', () => {
            // Direciona para o mapa do modo atual
            let telaMapa = 'telaTrilha'; // padrão: iniciante

            if (this.modo === 'intermediario') telaMapa = 'telaTrilhaIntermediaria';
            if (this.modo === 'avancado') telaMapa = 'telaTrilhaAvancada';

            this.scene.start(telaMapa);
        });
    }
}