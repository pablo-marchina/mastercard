const perguntas = {
    // Perguntas do Nível Fácil
    iniciante: {
        // Ilha 1
        ilha1: [
            {
                fundo: 'iniciante_i1_q1',
                alternativas: [
                    'Compra lanche todo dia na escola e gasta R$120,00 por mês.',
                    'Não compra lanche na escola e guarda o dinheiro para gastar fora.',
                    'Compra um lanche uma vez por semana, gastando somente R$24 no mês.'
                ],
                correta: 2,
                dica:'Tente pensar em uma escolha que permita se divertir sem gastar todo o dinheiro de uma vez.',
                feedback: [
                    'Seu dinheiro no mês é limitado, então gaste-o com cautela. Encontre o equilíbrio para gerir seu dinheiro corretamente.',
                    'Ótimo! Você encontrou o equilíbrio entre satisfazer sua vontade e gerir bem o dinheiro.'
                ]
            },
            {
                fundo: 'iniciante_i1_q2',
                alternativas: [
                    'Gasta tudo no churrasco, pois vai te fazer muito feliz, mas fica sem dinheiro até a próxima semana.',
                    'Vai ao hambúrguer, se diverte e ainda consegue economizar R$10,00.',
                    'Vai ao hambúrguer e vai implorar aos pais para adiantar a mesada para o churrasco.'
                ],
                correta: 1,
                dica: 'O segredo não é apenas guardar, mas sim equilibrar o agora e o amanhã.',
                feedback: [
                    'Você nunca deve gastar todo seu dinheiro. É importante guardar um pouco para eventualidades.',
                    'Ótimo! Você se divertiu e ainda guardou dinheiro. Isso é equilíbrio financeiro!'
                ]
            },
            {
                fundo: 'iniciante_i1_q3',
                alternativas: [
                    'Tentar passar o cartão várias vezes até o banco liberar por insistência.',
                    'Gastar tudo o que tem e pedir o resto emprestado para um estranho.',
                    'Guardar uma parte da mesada no cartão (ex: R$50) por alguns meses até somar o valor total.'
                ],
                correta: 2,
                dica: 'Pense em uma forma honesta e organizada de conseguir o que você quer ao longo do tempo.',
                feedback: [
                    'Insistir não resolve! O cartão pré-pago só libera o que você carregou.',
                    'Juntar um pouquinho todo mês é o jeito mais inteligente de realizar um sonho grande sem dever nada a ninguém.'
                ]
            },
            {
                fundo: 'iniciante_i1_q4',
                alternativas: [
                    'Esperar alguns dias para ver se alguém encontra e te devolve.',
                    'Bloquear o cartão imediatamente pelo aplicativo ou central de atendimento.',
                    'Sair correndo e tentar gastar o que resta antes que alguém ache o cartão.'
                ],
                correta: 1,
                dica: 'Pense na diferença entre o que é vital para sobreviver e o que é apenas vontade.',
                feedback: [
                    'Esperar é arriscado! Qualquer pessoa pode usar seu saldo enquanto isso.',
                    'Segurança em primeiro lugar! Ao bloquear rápido, seu saldo fica protegido e você pode solicitar uma segunda via.'
                ]
            },
            {
                fundo: 'iniciante_i1_q5',
                alternativas: [
                    'O cartão cria uma dívida negativa e cobra juros por 30 dias.',
                    'A assinatura só é renovada se houver saldo; se não tiver, o serviço é suspenso.',
                    'Seus pais recebem uma multa automática no CPF deles.'
                ],
                correta: 1,
                dica: 'Para controlar o dinheiro, você precisa saber exatamente para onde cada centavo vai.',
                feedback: [
                    'No pré-pago não existe dívida negativa. Se não tiver saldo, a transação é simplesmente negada.',
                    'No pré-pago, você só gasta o que carregou. Fique de olho nas assinaturas para não ver seu saldo sumir sozinho!'
                ]
            }
        ],
 
        // Ilha 2
        ilha2: [
            {
                fundo: 'iniciante_i2_q1',
                alternativas: [
                    'O valor fica "congelado" e só sai da conta daqui a 30 dias.',
                    'O banco paga para você e depois te manda uma conta por correio.',
                    'O valor é retirado imediatamente do seu saldo disponível na conta corrente.'
                ],
                correta: 2,
                dica: 'Pense no nome do cartão: "débito" vem de debitar, ou seja, subtrair na hora.',
                feedback: [
                    'O débito não funciona como crédito. O dinheiro sai na hora!',
                    'O débito é dinheiro vivo, só que digital! Gastou agora, sumiu da conta na hora. Fique de olho no extrato!'
                ]
            },
            {
                fundo: 'iniciante_i2_q2',
                alternativas: [
                    'Você ganhou um bônus de boas-vindas do banco por ser um novo trabalhador.',
                    'Você está pegando um empréstimo automático com uma das taxas de juros mais caras do mercado.',
                    'Esse dinheiro é um seguro que você pode usar e devolver sem custos em 6 meses.'
                ],
                correta: 1,
                dica: 'Bancos raramente dão dinheiro de graça. Se aparecer um valor extra na conta, pergunte: de onde veio e qual é o custo?',
                feedback: [
                    'O cheque especial não é presente! É um empréstimo automático com juros altíssimos.',
                    'Cuidado! O Cheque Especial é um empréstimo de emergência muito caro. O ideal é fingir que esse valor nem existe!'
                ]
            },
            {
                fundo: 'iniciante_i2_q3',
                alternativas: [
                    'Conferir seus gastos obrigatórios do mês primeiro e só comprar se sobrar dinheiro.',
                    'Comprar a blusa agora, afinal, você trabalhou duro e merece um prêmio imediato.',
                    'Usar o limite do cheque especial para comprar a blusa e depois ver como paga as outras contas.'
                ],
                correta: 0,
                dica: 'Pergunte-se: se eu gastar agora, consigo pagar aluguel, comida e transporte até o fim do mês?',
                feedback: [
                    'Ótimo! Diferencie o "eu quero" do "eu preciso". O prazer da blusa nova dura um dia, mas a fome dura o mês todo!',
                    'Gestão de salário exige priorizar custos fixos antes de gastar com desejos. Isso evita dívidas logo no início da vida adulta.'
                ]
            },
            {
                fundo: 'iniciante_i2_q4',
                alternativas: [
                    'Clicar logo para não perder o prêmio, afinal, é um brinde oficial.',
                    'Ignorar a mensagem e nunca digitar dados do cartão em links suspeitos.',
                    'Preencher apenas o número do cartão, mas não a senha, para garantir a segurança.'
                ],
                correta: 1,
                dica: 'Se você não participou de nenhuma promoção, como poderia ter ganhado um prêmio? Desconfie sempre de mensagens inesperadas.',
                feedback: [
                    'Se parece bom demais para ser verdade, provavelmente é golpe! Nunca clique em links suspeitos.',
                    'Correto! Bancos e bandeiras de cartão nunca pedem sua senha ou dados por mensagem. Acesse sempre pelo app oficial.'
                ]
            },
            {
                fundo: 'iniciante_i2_q5',
                alternativas: [
                    'Criar uma Reserva de Emergência guardando uma parte na conta para imprevistos.',
                    'Gastar tudo em diversão, já que o mês que vem tem mais salário.',
                    'Emprestar o dinheiro para um amigo que promete devolver com juros.'
                ],
                correta: 0,
                dica: 'Imprevistos acontecem. O que você faria se o celular quebrasse ou ficasse doente sem ter nada guardado?',
                feedback: [
                    'Quem guarda, sempre tem! Ter uma reserva é o que te impede de entrar no Cheque Especial quando algo quebra.',
                    'A Reserva de Emergência é o seu colchão de segurança. É o primeiro passo para a liberdade financeira!'
                ]
            }
        ],
 
        // Ilha 3
        ilha3: [
            {
                fundo: 'iniciante_i3_q1',
                alternativas: [
                    'O banco está te dando o notebook de presente por você ser adulto.',
                    'Você está usando um dinheiro que não é seu ainda, criando uma promessa de pagamento para o mês que vem.',
                    'O valor é descontado na hora do seu salário, igual ao cartão de débito.'
                ],
                correta: 1,
                dica: 'A palavra "crédito" significa confiança. O banco confia que você vai devolver o dinheiro depois.',
                feedback: [
                    'O crédito não é presente! É um empréstimo que precisa ser pago no mês seguinte.',
                    'O crédito é um empréstimo instantâneo! Use com sabedoria, pois no mês que vem a fatura chega.'
                ]
            },
            {
                fundo: 'iniciante_i3_q2',
                alternativas: [
                    'O restante da dívida desaparece como um bônus de fidelidade.',
                    'O restante da dívida vai para o mês que vem com juros altíssimos (o famoso Crédito Rotativo).',
                    'Seu limite de crédito aumenta automaticamente no mês seguinte.'
                ],
                correta: 1,
                dica: 'Pagar o mínimo parece aliviar, mas pense: de onde vem o lucro do banco quando você faz isso?',
                feedback: [
                    'A dívida não desaparece! Ela cresce com os juros do rotativo.',
                    'Pagar o mínimo é o começo de uma bola de neve! Tente sempre pagar o valor total da fatura.'
                ]
            },
            {
                fundo: 'iniciante_i3_q3',
                alternativas: [
                    'Gastar muito mais do que ganha só para acumular mais pontos e milhas.',
                    'Passar os gastos que você já teria no crédito e pagar a fatura total em dia com o dinheiro reservado.',
                    'Deixar a fatura vencer para o banco ver que você tem movimento na conta.'
                ],
                correta: 1,
                dica: 'Os pontos só valem a pena se você não pagar juros por eles. Qual opção não gera dívida?',
                feedback: [
                    'Gastar mais para acumular pontos gera dívidas que superam qualquer benefício.',
                    'Use o sistema a seu favor! Se você paga em dia, ganha pontos e prêmios sem pagar um centavo de juros.'
                ]
            },
            {
                fundo: 'iniciante_i3_q4',
                alternativas: [
                    'Parcelar no máximo de vezes possível, ignorando o valor final com juros.',
                    'Pagar à vista com a reserva e usar o cartão apenas para compras supérfluas.',
                    'Passar o valor no cartão e usar a reserva para quitar a fatura total no vencimento, ganhando tempo e milhas.'
                ],
                correta: 2,
                dica: 'O cartão é seu aliado nos imprevistos! Se você tem a reserva, use o prazo do cartão a seu favor, mas garanta que o dinheiro estará lá no dia do vencimento.',
                feedback: [
                    'Parcelar com juros ou pagar o mínimo cria uma bola de neve. O segredo é usar o cartão para ganhar prazo e quitar o total com sua reserva no vencimento.',
                    'Você usou o prazo do seu Mastercard a seu favor, enquanto seu dinheiro continuou rendendo na reserva. Isso é inteligência financeira pura!'
                    
                ]
            },
            {
                fundo: 'iniciante_i3_q5',
                alternativas: [
                    'Ter o limite do cartão sempre estourado para mostrar que você consome muito.',
                    'Pedir um cartão novo em cada banco diferente toda semana.',
                    'Pagar o valor total das faturas sempre em dia, criando um histórico de confiança.'
                ],
                correta: 2,
                dica: 'O score de crédito é como uma nota escolar: o que demonstra responsabilidade e comprometimento ao longo do tempo?',
                feedback: [
                    'Estourar o limite prejudica seu score! O sistema interpreta isso como risco.',
                    'O seu comportamento hoje dita o seu crédito amanhã! Ser pontual com o cartão abre as portas para seus maiores sonhos.'
                ]
            }
        ],
 
        // Ilha 4
        ilha4: [
            {
                fundo: 'iniciante_i4_q1',
                alternativas: [
                    'O banco cancela a dívida da viagem automaticamente se você perder a mala.',
                    'Você tem acesso a seguros gratuitos (como Seguro de Viagem e Proteção de Compra) oferecidos pela bandeira do cartão.',
                    'O cartão dobra o valor do seu saldo toda vez que você sai do país.'
                ],
                correta: 1,
                dica: 'Cartões de crédito costumam oferecer muito mais do que crédito. Você já leu os benefícios do seu cartão?',
                feedback: [
                    'O banco não cancela dívidas por perda de bagagem. Mas o cartão oferece seguros para isso!',
                    'Nesta fase, seu cartão é mais que crédito, é um escudo! Conheça os benefícios da sua categoria Mastercard.'
                ]
            },
            {
                fundo: 'iniciante_i4_q2',
                alternativas: [
                    'Cada filho terá uma fatura separada que eles mesmos devem pagar ao banco.',
                    'O limite do adicional é infinito e não consome o limite do cartão titular.',
                    'O titular define o limite de gastos de cada cartão e todas as despesas vêm em uma única fatura.'
                ],
                correta: 2,
                dica: 'Se o cartão adicional é vinculado ao titular, quem você acha que recebe a cobrança no final do mês?',
                feedback: [
                    'O adicional não tem fatura própria. Tudo vai para a fatura do titular.',
                    'Dar um adicional é treinar a próxima geração! Você mantém o controle do orçamento familiar enquanto ensina autonomia.'
                ]
            },
            {
                fundo: 'iniciante_i4_q3',
                alternativas: [
                    'Pedir que o cliente digite a senha e o CVV em um link enviado por e-mail ou WhatsApp.',
                    'Enviar um funcionário até sua casa para recolher o cartão físico e "periciá-lo".',
                    'Bloquear o cartão preventivamente e solicitar que o cliente entre em contato pelos canais oficiais.'
                ],
                correta: 2,
                dica: 'Um banco de verdade nunca precisa da sua senha para te ajudar. Qual opção respeita essa regra?',
                feedback: [
                    'Nenhum banco pede senha por link! Isso é golpe.',
                    'O seu banco já tem seus dados, ele nunca vai te pedir senha por link! Em caso de dúvida, abra o aplicativo oficial.'
                ]
            },
            {
                fundo: 'iniciante_i4_q4',
                alternativas: [
                    'Sacar todo o dinheiro do investimento e pagar tudo à vista, mesmo sem ganhar desconto.',
                    'Parcelar sem juros no cartão, mantendo seu dinheiro investido e rendendo enquanto paga as parcelas.',
                    'Deixar para reformar daqui a 10 anos, pois usar o cartão para grandes valores diminui o limite para sempre.'
                ],
                correta: 1,
                dica: 'Se o dinheiro está rendendo no investimento e o parcelamento não tem juros, qual opção faz o dinheiro trabalhar mais para você?',
                feedback: [
                    'Sacar o investimento desnecessariamente faz você perder os juros que estavam rendendo.',
                    'O tempo é seu aliado! Se o dinheiro investido rende mais do que o custo do parcelamento, você está ganhando.'
                ]
            },
            {
                fundo: 'iniciante_i4_q5',
                alternativas: [
                    'Ignorar as ligações de cobrança e esperar 5 anos para a dívida "caducar".',
                    'Procurar o banco para negociar, trocando a dívida de juros altos por uma de juros menores.',
                    'Pegar o cartão de um familiar emprestado para continuar comprando enquanto não paga o seu.'
                ],
                correta: 1,
                dica: 'Qual dessas opções diminui a dívida de verdade em vez de ignorá-la ou aumentá-la?',
                feedback: [
                    'Ignorar a dívida não a faz sumir. Os juros continuam crescendo!',
                    'Negociar não é vergonha, é estratégia! Bancos preferem receber com juros menores do que não receber nada.'
                ]
            }
        ],
 
        // Ilha 5
        ilha5: [
            {
                fundo: 'iniciante_i5_q1',
                alternativas: [
                    'Trocar seus pontos e milhas acumulados por passagens aéreas e hospedagens.',
                    'Cancelar o cartão imediatamente para não pagar anuidade, mesmo perdendo todos os pontos.',
                    'Transferir todos os seus pontos para um desconhecido que prometeu pagar em dinheiro vivo depois.'
                ],
                correta: 0,
                dica: 'Você passou anos acumulando pontos. Qual opção aproveita ao máximo esse patrimônio conquistado?',
                feedback: [
                    'Seus pontos são como uma "segunda aposentadoria"! Use-os para realizar sonhos sem mexer na sua renda mensal.',
                    'Na aposentadoria, usar programas de fidelidade permite manter um padrão de vida alto com os bônus conquistados.'
                ]
            },
            {
                fundo: 'iniciante_i5_q2',
                alternativas: [
                    'O banco dobrar o seu limite como recompensa por você ser uma pessoa bondosa.',
                    'A dívida não ser paga pelo parente e o valor ser descontado automaticamente da sua aposentadoria.',
                    'O cartão ser cancelado pelo banco por "excesso de uso" em lojas que você não frequenta.'
                ],
                correta: 1,
                dica: 'Se o seu nome está no contrato, quem o banco vai cobrar se a outra pessoa não pagar?',
                feedback: [
                    'O banco não recompensa quem empresta o nome. Pelo contrário, você assume o risco total.',
                    'Nunca empreste seu nome para dívidas que você não possa pagar sozinho. Se o outro não pagar, a conta sobra para você!'
                ]
            },
            {
                fundo: 'iniciante_i5_q3',
                alternativas: [
                    'Usar o limite total do cartão para comprar máquinas e insumos, esperando pagar com o lucro do primeiro mês.',
                    'Vender sua casa e investir tudo no novo projeto, afinal, o risco faz parte da vida.',
                    'Planejar e usar o cartão apenas para compras que caibam na sua reserva de lazer, mantendo a reserva de emergência intocada.'
                ],
                correta: 2,
                dica: 'Todo negócio novo tem riscos. Qual opção permite realizar o sonho sem comprometer o que você já conquistou?',
                feedback: [
                    'Arriscar tudo no primeiro mês é perigoso! Lucro leva tempo para aparecer.',
                    'Sonhar não tem idade, mas arriscar o essencial, sim! Use seu crédito como ponte, não como corda bamba.'
                ]
            },
            {
                fundo: 'iniciante_i5_q4',
                alternativas: [
                    'O banco pode aumentar o valor das parcelas sempre que o salário mínimo subir.',
                    'O desconto é direto na fonte, ou seja, você recebe menos todo mês antes de pagar aluguel ou comida.',
                    'Esse tipo de empréstimo cancela automaticamente o seu cartão Mastercard.'
                ],
                correta: 1,
                dica: 'Se o dinheiro é descontado antes de chegar até você, como isso afeta sua capacidade de pagar as despesas do dia a dia?',
                feedback: [
                    'O banco não aumenta parcelas arbitrariamente, mas o desconto direto na fonte já é problema suficiente.',
                    'Cuidado com o dinheiro fácil! O desconto direto no contracheque tira o seu poder de escolha.'
                ]
            },
            {
                fundo: 'iniciante_i5_q5',
                alternativas: [
                    'Deixar todas as suas senhas anotadas em um papel colado na geladeira para qualquer um ver.',
                    'Esconder o cartão físico dentro de um livro e não contar para ninguém onde está.',
                    'Fazer um Inventário Financeiro: listar suas contas, cartões e seguros, compartilhando com uma pessoa de extrema confiança.'
                ],
                correta: 2,
                dica: 'Se algo acontecesse com você hoje, sua família saberia como acessar e gerenciar suas finanças?',
                feedback: [
                    'Anotar senhas em lugares visíveis é um risco enorme de segurança!',
                    'Organização é o último ato de amor! Deixar suas finanças claras evita que sua família passe por problemas após a sua partida.'
                ]
            }
        ]
    },

    // Perguntas do Nível Intermediário
    intermediario: {

        //Ilha 1
        ilha1: [
            { fundo: 'intermediario_i1_q1', alternativas: ['A', 'B', 'C'], correta: 0, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i1_q2', alternativas: ['D', 'E', 'F'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i1_q3', alternativas: ['G', 'H', 'I'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i1_q4', alternativas: ['J', 'K', 'L'], correta: 2, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i1_q5', alternativas: ['M', 'N', 'O'], correta: 0, dica: '', feedback: ['', ''] }
        ],

        // Ilha 2
        ilha2: [
            { fundo: 'intermediario_i2_q1', alternativas: ['A', 'B', 'C'], correta: 0, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i2_q2', alternativas: ['D', 'E', 'F'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i2_q3', alternativas: ['G', 'H', 'I'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i2_q4', alternativas: ['J', 'K', 'L'], correta: 2, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i2_q5', alternativas: ['M', 'N', 'O'], correta: 0, dica: '', feedback: ['', ''] }
        ],

        // Ilha 3
        ilha3: [
            { fundo: 'intermediario_i3_q1', alternativas: ['A', 'B', 'C'], correta: 0, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i3_q2', alternativas: ['D', 'E', 'F'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i3_q3', alternativas: ['G', 'H', 'I'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i3_q4', alternativas: ['J', 'K', 'L'], correta: 2, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i3_q5', alternativas: ['M', 'N', 'O'], correta: 0, dica: '', feedback: ['', ''] }
        ],

        // Ilha 4
        ilha4: [
            { fundo: 'intermediario_i4_q1', alternativas: ['A', 'B', 'C'], correta: 0, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i4_q2', alternativas: ['D', 'E', 'F'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i4_q3', alternativas: ['G', 'H', 'I'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i4_q4', alternativas: ['J', 'K', 'L'], correta: 2, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i4_q5', alternativas: ['M', 'N', 'O'], correta: 0, dica: '', feedback: ['', ''] }
        ],

        // Ilha 5
        ilha5: [
            { fundo: 'intermediario_i5_q1', alternativas: ['A', 'B', 'C'], correta: 0, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i5_q2', alternativas: ['D', 'E', 'F'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i5_q3', alternativas: ['G', 'H', 'I'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i5_q4', alternativas: ['J', 'K', 'L'], correta: 2, dica: '', feedback: ['', ''] },
            { fundo: 'intermediario_i5_q5', alternativas: ['M', 'N', 'O'], correta: 0, dica: '', feedback: ['', ''] },
        ]
    },

    // Perguntas do Nível Avançado
    avancado: {

        // Ilha 1
        ilha1: [
            { fundo: 'avancado_i1_q1', alternativas: ['A', 'B', 'C'], correta: 0, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i1_q2', alternativas: ['D', 'E', 'F'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i1_q3', alternativas: ['G', 'H', 'I'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i1_q4', alternativas: ['J', 'K', 'L'], correta: 2, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i1_q5', alternativas: ['M', 'N', 'O'], correta: 0, dica: '', feedback: ['', ''] }
        ],

        // Ilha 2
        ilha2: [
            { fundo: 'avancado_i2_q1', alternativas: ['A', 'B', 'C'], correta: 0, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i2_q2', alternativas: ['D', 'E', 'F'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i2_q3', alternativas: ['G', 'H', 'I'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i2_q4', alternativas: ['J', 'K', 'L'], correta: 2, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i2_q5', alternativas: ['M', 'N', 'O'], correta: 0, dica: '', feedback: ['', ''] }
        ],

        // Ilha 3
        ilha3: [
            { fundo: 'avancado_i3_q1', alternativas: ['A', 'B', 'C'], correta: 0, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i3_q2', alternativas: ['D', 'E', 'F'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i3_q3', alternativas: ['G', 'H', 'I'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i3_q4', alternativas: ['J', 'K', 'L'], correta: 2, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i3_q5', alternativas: ['M', 'N', 'O'], correta: 0, dica: '', feedback: ['', ''] }
        ],

        // Ilha 4
        ilha4: [
            { fundo: 'avancado_i4_q1', alternativas: ['A', 'B', 'C'], correta: 0, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i4_q2', alternativas: ['D', 'E', 'F'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i4_q3', alternativas: ['G', 'H', 'I'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i4_q4', alternativas: ['J', 'K', 'L'], correta: 2, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i4_q5', alternativas: ['M', 'N', 'O'], correta: 0, dica: '', feedback: ['', ''] }
        ],

        // Ilha 5
        ilha5: [
            { fundo: 'avancado_i5_q1', alternativas: ['A', 'B', 'C'], correta: 0, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i5_q2', alternativas: ['D', 'E', 'F'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i5_q3', alternativas: ['G', 'H', 'I'], correta: 1, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i5_q4', alternativas: ['J', 'K', 'L'], correta: 2, dica: '', feedback: ['', ''] },
            { fundo: 'avancado_i5_q5', alternativas: ['M', 'N', 'O'], correta: 0, dica: '', feedback: ['', ''] },
        ]
    }
};