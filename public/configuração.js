class Configuracao extends Phaser.Scene {
    constructor() {
        super({ key: 'configuração' });
    }

    preload() {
        this.load.image('fechar', 'assets/navegacao/fechar.png');
        this.load.image('fundo', 'assets/identidade_de_marca/fundo.png');
        this.load.image('conta', 'assets/icones_gerais/conta.png');
        this.load.image('editar', 'assets/icones_gerais/edit.png');
        this.load.image('som', 'assets/icones_gerais/som.png');
        this.load.image('som-off', 'assets/icones_gerais/som-off.png');
        this.load.image('musica-off', 'assets/icones_gerais/musica-off.png');
        this.load.image('musica', 'assets/icones_gerais/musica.png');
        this.load.image('acessibilidade', 'assets/icones_gerais/acessibilidade.png')
    }

   create() {


        const bloqueadorFundo = this.add.rectangle(199.5, 300, 365, 600, 0x000000, 0.6)
            .setInteractive() 
            .setOrigin(0.5);


        const nome = this.registry.get('nomeJogador') || 'Jogador';


        let larguraJogo = this.sys.game.config.width;
        let alturaJogo = this.sys.game.config.height;

        let larguraJanela = 400;
        let alturaJanela = 600;
            
        const tela = this.add.image(larguraJanela / 2, alturaJanela - 260, 'fundo').setScale(0.75);
       
        let posX = (larguraJogo - larguraJanela) / 2;
        let posY = (alturaJogo - alturaJanela) / 2;

        this.cameras.main.setViewport(posX, posY, larguraJanela, alturaJanela);

        this.add.text(larguraJanela / 2, 135, 'Configurações', { 
            fontFamily: 'Inclusive Sans',
            fontSize: '26px',
            align: 'center',
            color: '#000000',
            stroke: '#000000',
            strokeThickness: 0.8,
        }).setOrigin(0.5);

        this.add.text(larguraJanela / 2, 300, 'Sons e música', { 
            fontFamily: 'Inclusive Sans',
            fontSize: '22px',
            align: 'center',
            color: '#000000',
            stroke: '#000000',
            strokeThickness: 0.8,
        }).setOrigin(0.5);

        this.add.text(larguraJanela / 2, 430, 'Modo daltonismo', { 
            fontFamily: 'Inclusive Sans',
            fontSize: '22px',
            align: 'center',
            color: '#000000',
            stroke: '#000000',
            strokeThickness: 0.8,
        }).setOrigin(0.5);


        this.add.image(larguraJanela / 2, 200, 'conta').setScale(0.6);

        let textoNome = this.add.text(larguraJanela / 2, 250, `${nome}`, { 
            fontFamily: 'Inclusive Sans',
            fontSize: '24px',
            align: 'center',
            color: '#000000',
        }).setOrigin(0.5);

        let posicaoXEdit = textoNome.x + (textoNome.width / 2) + 20;
        let posicaoYEdit = textoNome.y;


      
        const edit = this.add.image(posicaoXEdit, posicaoYEdit, 'editar')
            .setScale(0.9)
            .setInteractive();

        edit.on('pointerover', () => { edit.setScale(1.0); }); 
        edit.on('pointerout', () => { edit.setScale(0.9); });  

        edit.on('pointerdown', () => {
            
           
        if (document.getElementById('inputNomeJogador')) return;

            this.inputNome = document.createElement("input");
            this.inputNome.id = 'inputNomeJogador'; 
            this.inputNome.type = "text";
            this.inputNome.value = textoNome.text; 
            this.inputNome.maxLength = 15;
            this.inputNome.style.textAlign = "center";
            
            let posXcentro = posX + textoNome.x;
            let posYinput = posY + textoNome.y;

            const updateInputPosition = () => {
                const canvasBounds = this.game.canvas.getBoundingClientRect();
                const scaleX = canvasBounds.width / larguraJogo; 
                const scaleY = canvasBounds.height / alturaJogo; 
               
                let ajusteParaBaixo = 50; 

                const left = canvasBounds.left + (posXcentro * scaleX) - (120 * scaleX);
                const top = canvasBounds.top + (posYinput * scaleY) - (22.5 * scaleY) + (ajusteParaBaixo * scaleY);

                this.inputNome.style.top = top + "px";
                this.inputNome.style.width = (240 * scaleX) + "px";
                this.inputNome.style.height = (45 * scaleY) + "px";
                this.inputNome.style.fontSize = (18 * scaleY) + "px";
            };

            this.inputNome.style.position = "absolute";
            this.inputNome.style.border = "none";
            this.inputNome.style.borderRadius = "8px";
            this.inputNome.style.paddingLeft = "0";
            this.inputNome.style.background = "#d9d9d9";
            this.inputNome.style.zIndex = "10";
            this.inputNome.style.outline = "2px solid #333";

        updateInputPosition();

            this.scale.on('resize', updateInputPosition);

            document.body.appendChild(this.inputNome);
            
            
            this.inputNome.focus();

            this.inputNome.addEventListener('keydown', (event) => {
                if (event.key === 'Enter') {
                    let novoNome = this.inputNome.value.trim();
                    
                    if (novoNome !== "") {
    
                        textoNome.setText(novoNome);
                        
                        this.registry.set('nomeJogador', novoNome);
                        
             
                        edit.x = textoNome.x + (textoNome.width / 2) + 20;
                    }
                    
                    this.inputNome.remove();
                }
            });
        });


    
        let btnFechar = this.add.image(larguraJanela / 2, alturaJanela - 50, 'fechar')
            .setOrigin(0.5)
            .setScale(0.1)
            .setInteractive();

        btnFechar.on('pointerover', () => { btnFechar.setScale(0.11); }); 
        btnFechar.on('pointerout', () => { btnFechar.setScale(0.1); });  

        btnFechar.on('pointerdown', () => {
            // Se o cara fechar a tela enquanto o input estiver aberto, destroi o HTML pra não ficar flutuando
            if (this.inputNome) {
                this.inputNome.remove();
            }
            this.scene.stop(); 
        });

                
        
        this.btnMusica = this.add.image(160, 360, 'musica').setScale(0.8);
        this.btnMusica.setInteractive({ useHandCursor: true });

        this.btnMusica.on('pointerdown', () => {
            // Lógica de Toggle: verifica a chave da textura para aleternar entre os estados ligado/ desligado
            if (this.btnMusica.texture.key === 'musica') {
                this.btnMusica.setTexture('musica-off').setScale(0.8);
            } else {
                this.btnMusica.setTexture('musica').setScale(0.8);
            }
        });

        this.btnSom = this.add.image(240, 360, 'som').setScale(0.8);
        this.btnSom.setInteractive({ useHandCursor: true });

        this.btnSom.on('pointerdown', () => {
            // Lógica de Toggle: verifica a chave da textura para aleternar entre os estados ligado/ desligado
            if (this.btnSom.texture.key === 'som') {
                this.btnSom.setTexture('som-off').setScale(0.8);
            } else {
                this.btnSom.setTexture('som').setScale(0.8);
            }
        });


        this.btnDaltonismo = this.add.image(larguraJanela / 2, 480, 'acessibilidade').setScale(0.7).setInteractive({ useHandCursor: true });

        this.btnDaltonismo.on('pointerdown', () => {
  
        let modoAtual = this.registry.get('modoDaltonismo') || 0;
        
    
        let proximoModo = modoAtual + 1;
    
        if (proximoModo > 3) {
            proximoModo = 0;
        }

        this.registry.set('modoDaltonismo', proximoModo);

        let canvasDoJogo = this.game.canvas;

        if (proximoModo === 0) {
            canvasDoJogo.style.filter = 'none'; 
            btnDaltonismo.setAlpha(1); 
        } 
        else if (proximoModo === 1) {
    
            canvasDoJogo.style.filter = 'hue-rotate(45deg) contrast(1.1)'; 
            btnDaltonismo.setAlpha(0.8); //protanopia
         
        }
        else if (proximoModo === 2) {
            
            canvasDoJogo.style.filter = 'sepia(40%) hue-rotate(-30deg) contrast(1.2)'; 
            btnDaltonismo.setAlpha(0.6); //deutranopia
    
        }
        else if (proximoModo === 3) {
        
            canvasDoJogo.style.filter = 'hue-rotate(180deg) saturate(1.5)'; 
            btnDaltonismo.setAlpha(0.4); //tritanopia
        
        }
    });
        }
        
}