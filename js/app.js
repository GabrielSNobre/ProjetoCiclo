// Dados do conteúdo do app
const appContent = {
    module1: {
        title: "O Ciclo Sem Mistério",
        cards: [
            {
                id: "card-ciclo",
                title: "O que é o Ciclo?",
                content: "O ciclo menstrual começa no primeiro dia da sua menstruação e vai até o dia anterior à próxima. Seu corpo se prepara para uma possível gravidez a cada mês. Se ela não acontece, ele 'limpa a casa' e o sangramento vem. <strong>Duração Normal:</strong> 21 a 35 dias.",
                modalContent: `
                    <h2 class="modal-title">O que é o Ciclo Menstrual?</h2>
                    <div class="modal-body">
                        <p>O ciclo menstrual é um processo natural que ocorre no corpo feminino, preparando-o para uma possível gravidez a cada mês.</p>
                        
                        <h3>Como funciona:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">📅</div>
                                <div><strong>Início:</strong> O ciclo começa no primeiro dia da menstruação</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🔄</div>
                                <div><strong>Duração:</strong> Vai até o dia anterior à próxima menstruação</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">⏱️</div>
                                <div><strong>Duração Normal:</strong> 21 a 35 dias</div>
                            </li>
                        </ul>
                        
                        <h3>O que acontece:</h3>
                        <p>Seu corpo se prepara para uma possível gravidez a cada mês. Se ela não acontece, o útero elimina o endométrio (camada interna que havia se preparado) através do sangramento menstrual.</p>
                        
                        <div style="background-color: var(--rosa-claro); padding: 15px; border-radius: 10px; margin-top: 15px;">
                            <strong>💡 Lembrete:</strong> Cada corpo é único! Sua experiência pode ser diferente da de suas amigas.
                        </div>
                    </div>
                `
            },
            {
                id: "card-fases",
                title: "Fases do Ciclo Menstrual",
                content: "Conheça as quatro fases principais do seu ciclo menstrual e entenda as mudanças que ocorrem em cada uma delas.",
                modalContent: `
                    <h2 class="modal-title">Fases do Ciclo Menstrual</h2>
                    <div class="modal-body">
                        <p>O ciclo menstrual é dividido em quatro fases principais, cada uma com características específicas:</p>
                        
                        <div class="modal-phase-container">
                            <div class="modal-phase-card">
                                <div class="modal-phase-title">🌙 Menstruação (Dia 1-5)</div>
                                <div class="modal-phase-content">
                                    É a descamação da camada interna do seu útero (endométrio). <strong>Dica:</strong> Não é sangue 'sujo'! É apenas um tecido que seu corpo não precisava mais. A duração costuma ser de 3 a 7 dias.
                                </div>
                            </div>
                            <div class="modal-phase-card">
                                <div class="modal-phase-title">🌱 Folicular (Pré-Ovulação) (Dia 6-13)</div>
                                <div class="modal-phase-content">
                                    Seu corpo está produzindo estrogênio e preparando um óvulo. Muitas vezes você se sente com mais energia, disposta e com mais foco.
                                </div>
                            </div>
                            <div class="modal-phase-card">
                                <div class="modal-phase-title">🥚 Ovulação (Dia 14)</div>
                                <div class="modal-phase-content">
                                    O óvulo é liberado. É o "ápice" do seu ciclo, e você pode notar um muco vaginal mais transparente e elástico neste período.
                                </div>
                            </div>
                            <div class="modal-phase-card">
                                <div class="modal-phase-title">🌊 Lútea (Pré-Menstrual) (Dia 15-28)</div>
                                <div class="modal-phase-content">
                                    O hormônio progesterona domina aqui. É normal sentir mais sono, inchaço e algumas mudanças de humor (TPM). Seu corpo está guardando energia.
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                id: "card-alertas",
                title: "🚨 Sinais de Alerta",
                content: "Saiba quando é importante procurar ajuda médica em relação ao seu ciclo menstrual.",
                modalContent: `
                    <h2 class="modal-title">🚨 Sinais de Alerta (Quando procurar o Enfermeiro?)</h2>
                    <div class="modal-body">
                        <p>É importante conhecer seu corpo e identificar quando algo não está normal. Procure ajuda se notar:</p>
                        
                        <ul class="modal-alert-list">
                            <li class="modal-alert-item">
                                <strong>Fluxo Muito Forte:</strong> Precisa trocar absorvente de hora em hora por mais de 4 horas seguidas.
                            </li>
                            <li class="modal-alert-item">
                                <strong>Dor Incapacitante:</strong> Cólica que não passa com remédio ou te impede de ir à aula/trabalho, ou que te faz vomitar.
                            </li>
                            <li class="modal-alert-item">
                                <strong>Ciclos Extremos:</strong> Ciclo com menos de 21 dias ou mais de 35 dias, de forma persistente.
                            </li>
                            <li class="modal-alert-item">
                                <strong>Sangramento Entre Períodos:</strong> Qualquer sangramento que ocorra fora do seu período menstrual.
                            </li>
                            <li class="modal-alert-item">
                                <strong>Ausência de Menstruação:</strong> Se passar mais de 90 dias sem menstruar (e você não estiver grávida).
                            </li>
                        </ul>
                        
                        <div style="background-color: var(--salmão-claro); padding: 15px; border-radius: 10px; margin-top: 15px;">
                            <strong>💬 Não tenha vergonha:</strong> Os profissionais de saúde estão acostumados com essas questões e podem te ajudar!
                        </div>
                    </div>
                `
            }
        ]
    },
    module2: {
        title: "Bem-estar e Emoções",
        cards: [
            {
                id: "card-colicas",
                title: "Cólicas: O Que Alivia?",
                content: "Dicas práticas para aliviar as cólicas menstruais e tornar esse período mais confortável.",
                modalContent: `
                    <h2 class="modal-title">Cólicas: O Que Alivia?</h2>
                    <div class="modal-body">
                        <p>As cólicas menstruais (dismenorreia) são comuns, mas existem várias formas de aliviá-las:</p>
                        
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🔥</div>
                                <div>
                                    <strong>Calor:</strong> Use bolsa de água quente na barriga/costas. Ajuda a relaxar os músculos do útero. Você também pode tomar um banho quente.
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💊</div>
                                <div>
                                    <strong>Remédio:</strong> Tome o analgésico no início do incômodo (não espere a dor ficar insuportável). Converse com o enfermeiro sobre qual é o mais indicado para você.
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🧘‍♀️</div>
                                <div>
                                    <strong>Movimento:</strong> Alongamentos suaves e caminhadas leves podem ajudar a relaxar. A ioga também é uma ótima opção.
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🍵</div>
                                <div>
                                    <strong>Chás:</strong> Chás de camomila, gengibre ou canela podem ajudar a aliviar as cólicas.
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💆‍♀️</div>
                                <div>
                                    <strong>Massagem:</strong> Massagens suaves na região abdominal podem proporcionar alívio.
                                </div>
                            </li>
                        </ul>
                    </div>
                `
            },
            {
                id: "card-tpm",
                title: "TPM vs. TDPM",
                content: "Entenda a diferença entre a TPM comum e o Transtorno Disfórico Pré-Menstrual.",
                modalContent: `
                    <h2 class="modal-title">TPM vs. TDPM (Transtorno Disfórico Pré-Menstrual)</h2>
                    <div class="modal-body">
                        <p>É normal sentir-se diferente (irritada, cansada) antes da menstruação. Mas quando esses sintomas são muito intensos, pode ser TDPM.</p>
                        
                        <h3>TPM (Tensão Pré-Menstrual):</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">😔</div>
                                <div>Mudanças de humor leves a moderadas</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🍫</div>
                                <div>Desejo por comidas específicas</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💤</div>
                                <div>Cansaço e alterações no sono</div>
                            </li>
                        </ul>
                        
                        <h3>TDPM (Transtorno Disfórico Pré-Menstrual):</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">😢</div>
                                <div>Tristeza profunda ou desesperança</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">😠</div>
                                <div>Raiva ou irritabilidade intensa</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">😰</div>
                                <div>Ansiedade ou tensão extrema</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">📚</div>
                                <div>Dificuldade de concentração que atrapalha estudos/trabalho</div>
                            </li>
                        </ul>
                        
                        <div style="background-color: var(--rosa-claro); padding: 15px; border-radius: 10px; margin-top: 15px;">
                            <strong>💡 Importante:</strong> Se as emoções ou a ansiedade forem tão fortes que atrapalham seus estudos ou sua vida social, chame isso de TDPM. Nesses casos, converse com o enfermeiro ou um psicólogo.
                        </div>
                    </div>
                `
            },
            {
                id: "card-nutricao",
                title: "Nutrição e Seu Humor",
                content: "Como a alimentação pode influenciar seu bem-estar durante o ciclo menstrual.",
                modalContent: `
                    <h2 class="modal-title">Nutrição e Seu Humor</h2>
                    <div class="modal-body">
                        <p>O que você come pode influenciar diretamente como você se sente durante o ciclo menstrual:</p>
                        
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💧</div>
                                <div>
                                    <strong>Beba Água:</strong> Ajuda a reduzir o inchaço e a retenção de líquido da fase pré-menstrual. Tente beber pelo menos 8 copos por dia.
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🥩</div>
                                <div>
                                    <strong>Coma Ferro:</strong> Durante o fluxo, alimentos ricos em ferro (carne, legumes escuros, feijão, lentilha) ajudam a repor o que foi perdido e evitam a fraqueza.
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🧂</div>
                                <div>
                                    <strong>Reduza o Sal:</strong> Menos sal ajuda a reduzir o inchaço. Evite alimentos processados e muito salgados.
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🥦</div>
                                <div>
                                    <strong>Vegetais Verdes:</strong> Espinafre, brócolis e couve são ricos em magnésio, que pode ajudar a reduzir cólicas.
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🍌</div>
                                <div>
                                    <strong>Banana:</strong> Rica em potássio e vitamina B6, que podem ajudar com o inchaço e mudanças de humor.
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🍫</div>
                                <div>
                                    <strong>Chocolate Amargo:</strong> Em moderação, pode melhorar o humor e é fonte de magnésio.
                                </div>
                            </li>
                        </ul>
                    </div>
                `
            }
        ]
    },
    // ... (mantenha o código anterior do módulo 1 e 2)

    module3: {
        title: "Cuidados Práticos e Higiene",
        cards: [
            {
                id: "card-higiene",
                title: "Higiene Íntima Correta",
                content: "Aprenda os cuidados essenciais para manter sua saúde íntima durante o período menstrual.",
                modalContent: `
                    <h2 class="modal-title">Higiene Íntima Correta</h2>
                    <div class="modal-body">
                        <p>Manter uma boa higiene íntima é fundamental para sua saúde e bem-estar durante o ciclo menstrual:</p>
                        
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🚿</div>
                                <div>
                                    <strong>Como lavar:</strong> Sempre de frente para trás. Use água e sabão neutro (ou sabonete íntimo) somente na parte externa. Lave-se pelo menos uma vez ao dia, e mais frequentemente durante a menstruação.
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">❌</div>
                                <div>
                                    <strong>O quê evitar:</strong> Nunca lave o canal vaginal por dentro (ele se limpa sozinho!). Evite duchas vaginais, pois podem alterar o pH natural e causar infecções.
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">👙</div>
                                <div>
                                    <strong>Roupas íntimas:</strong> Prefira calcinhas de algodão e evite roupas muito apertadas que possam abafar a região.
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🌬️</div>
                                <div>
                                    <strong>Ventilação:</strong> Deixe a região "respirar" sempre que possível, especialmente durante o sono.
                                </div>
                            </li>
                        </ul>
                        
                        <div style="background-color: var(--rosa-claro); padding: 15px; border-radius: 10px; margin-top: 15px;">
                            <strong>💡 Lembrete:</strong> Cada corpo tem seu odor natural. Se notar um cheiro muito forte ou diferente do habitual, pode ser sinal de infecção.
                        </div>
                    </div>
                `
            },
            {
                id: "card-frequencia",
                title: "Frequência de Troca",
                content: "Saiba com que frequência trocar os absorventes para manter sua saúde e conforto.",
                modalContent: `
                    <h2 class="modal-title">Frequência de Troca</h2>
                    <div class="modal-body">
                        <p>A frequência correta de troca dos absorventes é essencial para sua saúde e conforto:</p>
                        
                        <div style="background-color: var(--salmão-claro); padding: 15px; border-radius: 10px; margin-bottom: 20px;">
                            <strong>📏 Regra de Ouro:</strong> Trocar absorvente (externo) a cada 3 a 4 horas, mesmo com pouco fluxo. Trocar a tempo evita odores e ajuda a manter a pele saudável.
                        </div>
                        
                        <h3>Recomendações por tipo de fluxo:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🔴</div>
                                <div>
                                    <strong>Fluxo intenso:</strong> Troque a cada 2-3 horas ou sempre que sentir necessidade
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🟠</div>
                                <div>
                                    <strong>Fluxo moderado:</strong> Troque a cada 3-4 horas
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🟢</div>
                                <div>
                                    <strong>Fluxo leve:</strong> Troque a cada 4-6 horas, mas nunca ultrapasse 8 horas
                                </div>
                            </li>
                        </ul>
                        
                        <h3>Durante a noite:</h3>
                        <p>Use absorventes noturnos (mais longos e absorventes) e troque assim que acordar. Se acordar durante a noite, é recomendado trocar.</p>
                        
                        <div style="background-color: var(--rosa-claro); padding: 15px; border-radius: 10px; margin-top: 15px;">
                            <strong>⚠️ Atenção:</strong> Trocar com frequência inadequada pode causar irritações, alergias e até infecções.
                        </div>
                    </div>
                `
            },
            {
                id: "card-ecoabsorvente",
                title: "EcoAbsorvente de Pano",
                content: "Conheça essa alternativa sustentável e econômica para o período menstrual.",
                modalContent: `
                    <h2 class="modal-title">EcoAbsorvente de Pano</h2>
                    <div class="modal-body">
                        <p>Os absorventes de pano são uma alternativa ecológica e saudável aos absorventes descartáveis:</p>
                        
                        <h3>✅ Vantagens:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🌱</div>
                                <div>
                                    <strong>Sustentável:</strong> Reduz drasticamente o lixo gerado (cada mulher usa em média 10-15 mil absorventes na vida)
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💰</div>
                                <div>
                                    <strong>Econômico:</strong> O investimento inicial se paga em poucos meses, durando anos com os cuidados corretos
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">😊</div>
                                <div>
                                    <strong>Confortável:</strong> Feitos de tecidos naturais que permitem a pele respirar
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🌿</div>
                                <div>
                                    <strong>Saudável:</strong> Sem produtos químicos, perfumes ou plásticos em contato com sua pele
                                </div>
                            </li>
                        </ul>
                        
                        <h3>⚠️ Atenção - Cuidados Essenciais:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🧼</div>
                                <div>
                                    <strong>Lave-o à mão</strong> após o uso com água fria primeiro (para remover o sangue) e depois com sabão neutro
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">☀️</div>
                                <div>
                                    <strong>Seque-o totalmente ao sol</strong> - o sol é um ótimo bactericida natural
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💨</div>
                                <div>
                                    <strong>Guarde-o em local arejado</strong> para evitar mofo e umidade
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🔄</div>
                                <div>
                                    <strong>Tenha vários na rotatividade</strong> para sempre ter um limpo e seco disponível
                                </div>
                            </li>
                        </ul>
                    </div>
                `
            },
            {
                id: "card-descarte",
                title: "Descarte Consciente",
                content: "Aprenda a descartar corretamente os produtos menstruais para cuidar do meio ambiente.",
                modalContent: `
                    <h2 class="modal-title">Descarte Consciente</h2>
                    <div class="modal-body">
                        <p>O descarte correto dos produtos menstruais é importante para o meio ambiente e para o funcionamento do saneamento:</p>
                        
                        <h3>📍 Onde Jogar:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🗑️</div>
                                <div>
                                    <strong>No lixo comum:</strong> Sempre embrulhe o produto usado em papel higiênico ou na embalagem original antes de descartar
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">📦</div>
                                <div>
                                    <strong>Em lixeiras com tampa:</strong> Isso evita odores e a proliferação de bactérias
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🏠</div>
                                <div>
                                    <strong>Em casa:</strong> Use um lixo específico no banheiro com saco plástico
                                </div>
                            </li>
                        </ul>
                        
                        <h3>🚫 O que NUNCA fazer:</h3>
                        <ul class="modal-alert-list">
                            <li class="modal-alert-item">
                                <strong>Nunca jogue no vaso sanitário:</strong> Absorventes, papel higiênico (em grande quantidade) ou outros produtos podem entupir os encanamentos
                            </li>
                            <li class="modal-alert-item">
                                <strong>Nunca queime os produtos:</strong> A queima libera substâncias tóxicas no ar
                            </li>
                            <li class="modal-alert-item">
                                <strong>Nunca descarte em lixeiras de recicláveis:</strong> Produtos usados não são recicláveis e contaminam outros materiais
                            </li>
                        </ul>
                        
                        <div style="background-color: var(--salmão-claro); padding: 15px; border-radius: 10px; margin-top: 15px;">
                            <strong>🌍 Impacto Ambiental:</strong> Cada absorvente descartável leva mais de 100 anos para se decompor na natureza. Considere alternativas reutilizáveis!
                        </div>
                    </div>
                `
            }
        ]
    },
    module4: {
        title: "Sexualidade e Prevenção",
        cards: [
            {
                id: "card-alerta-contraceptivo",
                title: "O Ciclo Não é Contraceptivo!",
                content: "Entenda por que o ciclo menstrual não é um método confiável para evitar gravidez.",
                modalContent: `
                    <h2 class="modal-title">O Ciclo Não é Contraceptivo! (Alerta)</h2>
                    <div class="modal-body">
                        <p>É muito importante entender que o ciclo menstrual NÃO é um método contraceptivo confiável:</p>
                        
                        <div style="display: grid; gap: 15px; margin: 20px 0;">
                            <div style="background-color: var(--rosa-claro); padding: 15px; border-radius: 10px;">
                                <strong>❌ Mito:</strong> O ciclo menstrual regular é confiável para evitar gravidez.
                            </div>
                            <div style="background-color: var(--salmão-claro); padding: 15px; border-radius: 10px;">
                                <strong>✅ Verdade:</strong> O corpo adolescente é irregular! Não use o app como um calendário contraceptivo. A única forma segura de evitar gravidez é o uso consistente de métodos contraceptivos.
                            </div>
                        </div>
                        
                        <h3>Por que não confiar no ciclo?</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🔄</div>
                                <div>
                                    <strong>Irregularidade:</strong> Especialmente na adolescência, os ciclos são imprevisíveis
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">😴</div>
                                <div>
                                    <strong>Fatores externos:</strong> Estresse, mudanças na rotina, doenças podem alterar a ovulação
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">📱</div>
                                <div>
                                    <strong>Aplicativos:</strong> São apenas estimativas, não garantias
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🥚</div>
                                <div>
                                    <strong>Ovulação:</strong> O espermatozoide pode sobreviver por até 5 dias no corpo feminino
                                </div>
                            </li>
                        </ul>
                        
                        <div style="background-color: var(--vermelho-claro); padding: 15px; border-radius: 10px; margin-top: 15px;">
                            <strong>⚠️ Atenção:</strong> A tabelinha ou método do ciclo tem alta taxa de falha e não é recomendado para adolescentes.
                        </div>
                    </div>
                `
            },
            {
                id: "card-ists",
                title: "Prevenção de ISTs/Aids",
                content: "Conheça a importância da camisinha na prevenção de infecções sexualmente transmissíveis.",
                modalContent: `
                    <h2 class="modal-title">Prevenção de ISTs/Aids</h2>
                    <div class="modal-body">
                        <p>A camisinha é o método mais importante para prevenir Infecções Sexualmente Transmissíveis (ISTs):</p>
                        
                        <div style="background-color: var(--salmão-claro); padding: 15px; border-radius: 10px; margin: 20px 0;">
                            <strong>🎯 Fato importante:</strong> A camisinha (masculina ou feminina) é o único método que evita as Infecções Sexualmente Transmissíveis (ISTs) e ainda ajuda a evitar gravidez.
                        </div>
                        
                        <h3>Quais ISTs a camisinha previne?</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🦠</div>
                                <div>HIV/Aids</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🦠</div>
                                <div>HPV (que pode causar câncer do colo do útero)</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🦠</div>
                                <div>Herpes genital</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🦠</div>
                                <div>Clamídia</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🦠</div>
                                <div>Gonorreia</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🦠</div>
                                <div>Sífilis</div>
                            </li>
                        </ul>
                        
                        <h3>📍 Onde conseguir camisinhas gratuitas:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🏫</div>
                                <div>Enfermaria da escola</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🏥</div>
                                <div>Postos de saúde (UBS)</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💊</div>
                                <div>Farmácias populares</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🎯</div>
                                <div>Centros de testagem</div>
                            </li>
                        </ul>
                        
                        <div style="background-color: var(--rosa-claro); padding: 15px; border-radius: 10px; margin-top: 15px;">
                            <strong>💡 Dica:</strong> Sempre use camisinha, mesmo em relacionamentos estáveis, até que ambos tenham feito teste para ISTs.
                        </div>
                    </div>
                `
            },
            {
                id: "card-metodos-contraceptivos",
                title: "Métodos Contraceptivos",
                content: "Conheça as opções de métodos contraceptivos e a importância do acompanhamento profissional.",
                modalContent: `
                    <h2 class="modal-title">Métodos Contraceptivos</h2>
                    <div class="modal-body">
                        <p>Existem diversos métodos contraceptivos disponíveis. A escolha deve ser feita com orientação profissional:</p>
                        
                        <h3>🎯 Métodos Hormonais:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💊</div>
                                <div>
                                    <strong>Pílula anticoncepcional:</strong> Tomada diária, requer disciplina
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💉</div>
                                <div>
                                    <strong>Injetável:</strong> Aplicada mensal ou trimestralmente
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">📱</div>
                                <div>
                                    <strong>Implante:</strong> Bastonete colocado no braço, dura até 3 anos
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💍</div>
                                <div>
                                    <strong>DIU hormonal:</strong> Dispositivo intrauterino, dura anos
                                </div>
                            </li>
                        </ul>
                        
                        <h3>🛡️ Métodos de Barreira:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🎈</div>
                                <div>
                                    <strong>Camisinha masculina:</strong> Previne ISTs e gravidez
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🎀</div>
                                <div>
                                    <strong>Camisinha feminina:</strong> Previne ISTs e gravidez
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💠</div>
                                <div>
                                    <strong>DIU de cobre:</strong> Não hormonal, dura até 10 anos
                                </div>
                            </li>
                        </ul>
                        
                        <h3>💊 Pílula do Dia Seguinte:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">⚠️</div>
                                <div>
                                    <strong>Não é método regular:</strong> É para emergências apenas (camisinha estourou, relação desprotegida)
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">⏰</div>
                                <div>
                                    <strong>Quanto antes, melhor:</strong> Deve ser tomada até 72 horas após a relação
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">😵</div>
                                <div>
                                    <strong>Pode causar efeitos colaterais:</strong> Náuseas, alterações no ciclo
                                </div>
                            </li>
                        </ul>
                        
                        <div style="background-color: var(--salmão-claro); padding: 15px; border-radius: 10px; margin-top: 15px;">
                            <strong>👩‍⚕️ Acompanhamento Profissional:</strong> Se você está pensando em usar um método (pílula, injetável, implante), venha conversar! O enfermeiro pode te dar o primeiro aconselhamento e te encaminhar para o serviço de saúde. Sua escolha é importante e precisa de acompanhamento profissional.
                        </div>
                    </div>
                `
            }
        ]
    },
    module5: {
        title: "Onde Buscar Ajuda",
        cards: [
            {
                id: "card-ajuda-principal",
                title: "Não Está Sozinha! Onde Buscar Ajuda?",
                content: "Conheça os profissionais e locais que podem te ajudar com dúvidas e cuidados sobre sua saúde.",
                modalContent: `
                    <h2 class="modal-title">Não Está Sozinha! Onde Buscar Ajuda?</h2>
                    <div class="modal-body">
                        <p>Existem vários profissionais e serviços disponíveis para te ajudar. Você não precisa passar por isso sozinha!</p>
                        
                        <div class="modal-phase-container">
                            <div class="modal-phase-card">
                                <div class="modal-phase-title">👩‍⚕️ Seu Enfermeiro(a) Escolar</div>
                                <div class="modal-phase-content">
                                    <strong>Para:</strong> Perguntas sobre seu ciclo, cólicas, métodos contraceptivos, e aconselhamento sobre ISTs.
                                    <br><br>
                                    <strong>Por que procurar:</strong> Ele/ela é o seu <strong>primeiro ponto de apoio</strong> e pode te orientar de forma acessível e próxima.
                                    <br><br>
                                    <strong>💡 Dica:</strong> Não tenha vergonha! Os enfermeiros estão acostumados com essas questões.
                                </div>
                            </div>
                            
                            <div class="modal-phase-card">
                                <div class="modal-phase-title">🏥 Posto de Saúde/UBS</div>
                                <div class="modal-phase-content">
                                    <strong>Serviços oferecidos:</strong>
                                    <ul>
                                        <li>Camisinhas gratuitas</li>
                                        <li>Testes rápidos (HIV, sífilis, hepatites)</li>
                                        <li>Pílula do dia seguinte (quando necessário)</li>
                                        <li>Início do uso de métodos contraceptivos</li>
                                        <li>Consulta médica e de enfermagem</li>
                                    </ul>
                                    <br>
                                    <strong>📞 Como acessar:</strong> Procure o posto de saúde mais próximo da sua casa - o atendimento é gratuito!
                                </div>
                            </div>
                            
                            <div class="modal-phase-card">
                                <div class="modal-phase-title">🧠 Psicólogo(a)</div>
                                <div class="modal-phase-content">
                                    <strong>Para:</strong> Suporte emocional, lidar com estresse, ansiedade e em casos de TDPM (Transtorno Disfórico Pré-Menstrual) ou questões sobre sexualidade e relacionamentos.
                                    <br><br>
                                    <strong>Onde encontrar:</strong>
                                    <ul>
                                        <li>Postos de saúde (alguns oferecem)</li>
                                        <li>CAPS (Centro de Atenção Psicossocial)</li>
                                        <li>Universidades (atendimento gratuito por estudantes)</li>
                                        <li>CVV - Centro de Valorização da Vida (188)</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        
                        <div style="background-color: var(--rosa-claro); padding: 15px; border-radius: 10px; margin-top: 15px;">
                            <strong>📱 Disque Saúde 136:</strong> Serviço gratuito do Ministério da Saúde para tirar dúvidas sobre saúde 24 horas por dia.
                        </div>
                    </div>
                `
            },
            {
                id: "card-enfermeiro",
                title: "Enfermeiro(a) Escolar",
                content: "Seu primeiro ponto de apoio na escola para questões de saúde.",
                modalContent: `
                    <h2 class="modal-title">Enfermeiro(a) Escolar</h2>
                    <div class="modal-body">
                        <p>O enfermeiro escolar é um profissional fundamental para sua saúde e bem-estar:</p>
                        
                        <h3>🎯 Como pode te ajudar:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🩺</div>
                                <div>
                                    <strong>Avaliação inicial:</strong> Pode avaliar suas queixas e orientar os próximos passos
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💬</div>
                                <div>
                                    <strong>Aconselhamento:</strong> Tire todas suas dúvidas sobre ciclo menstrual, métodos contraceptivos, ISTs
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💊</div>
                                <div>
                                    <strong>Primeiros cuidados:</strong> Alívio imediato para cólicas, dores de cabeça
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">📍</div>
                                <div>
                                    <strong>Encaminhamento:</strong> Pode te orientar para outros serviços de saúde quando necessário
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🎒</div>
                                <div>
                                    <strong>Absorventes emergenciais:</strong> Muitas escolas fornecem absorventes quando necessário
                                </div>
                            </li>
                        </ul>
                        
                        <h3>💡 Dicas para conversar com o enfermeiro:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🗣️</div>
                                <div>Seja honesta sobre seus sintomas e preocupações</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">📝</div>
                                <div>Anote suas dúvidas antes para não esquecer nada</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🤫</div>
                                <div>A conversa é sigilosa - suas informações são protegidas</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">😊</div>
                                <div>Não tenha vergonha - é a profissão deles ajudar!</div>
                            </li>
                        </ul>
                    </div>
                `
            },
            {
                id: "card-posto-saude",
                title: "Posto de Saúde/UBS",
                content: "Serviços gratuitos de saúde disponíveis para você.",
                modalContent: `
                    <h2 class="modal-title">Posto de Saúde/UBS</h2>
                    <div class="modal-body">
                        <p>As Unidades Básicas de Saúde (UBS) ou postos de saúde oferecem diversos serviços gratuitos:</p>
                        
                        <h3>🏥 Serviços disponíveis:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🎈</div>
                                <div>
                                    <strong>Camisinhas gratuitas:</strong> Masculinas e femininas
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🧪</div>
                                <div>
                                    <strong>Testes rápidos:</strong> HIV, sífilis, hepatites - resultado em 30 minutos
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💊</div>
                                <div>
                                    <strong>Pílula do dia seguinte:</strong> Em casos de emergência (sem necessidade de receita)
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">📋</div>
                                <div>
                                    <strong>Métodos contraceptivos:</strong> Prescrição e fornecimento de pílulas, injeções, DIU
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">👩‍⚕️</div>
                                <div>
                                    <strong>Consulta médica e de enfermagem:</strong> Para qualquer problema de saúde
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💉</div>
                                <div>
                                    <strong>Vacinas:</strong> HPV e outras vacinas do calendário
                                </div>
                            </li>
                        </ul>
                        
                        <h3>📞 Como acessar:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">📍</div>
                                <div>Procure o posto de saúde mais próximo da sua casa</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🆔</div>
                                <div>Leve documento com foto e cartão do SUS (se tiver)</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">⏰</div>
                                <div>Chegue cedo para pegar senha ou agendar consulta</div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">👥</div>
                                <div>Menores de 18 anos podem ir sozinhos para esses serviços</div>
                            </li>
                        </ul>
                        
                        <div style="background-color: var(--salmão-claro); padding: 15px; border-radius: 10px; margin-top: 15px;">
                            <strong>💡 Importante:</strong> Você não precisa levar um responsável para buscar camisinhas, fazer testes ou pegar pílula do dia seguinte!
                        </div>
                    </div>
                `
            },
            {
                id: "card-psicologo",
                title: "Apoio Psicológico",
                content: "Suporte emocional para lidar com as mudanças e desafios.",
                modalContent: `
                    <h2 class="modal-title">Apoio Psicológico</h2>
                    <div class="modal-body">
                        <p>Cuidar da saúde mental é tão importante quanto cuidar da saúde física:</p>
                        
                        <h3>🧠 Quando procurar um psicólogo?</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">😔</div>
                                <div>
                                    <strong>TDPM grave:</strong> Sintomas pré-menstruais que atrapalham sua vida
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">😰</div>
                                <div>
                                    <strong>Ansiedade:</strong> Preocupações excessivas, ataques de pânico
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">😢</div>
                                <div>
                                    <strong>Depressão:</strong> Tristeza profunda, falta de energia, desesperança
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">💔</div>
                                <div>
                                    <strong>Dificuldades nos relacionamentos:</strong> Família, amigos, namoro
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🎯</div>
                                <div>
                                    <strong>Questões sobre sexualidade:</strong> Identidade, orientação sexual, dúvidas
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">📚</div>
                                <div>
                                    <strong>Problemas na escola:</strong> Bullying, dificuldade de aprendizado, pressão
                                </div>
                            </li>
                        </ul>
                        
                        <h3>📍 Onde encontrar ajuda psicológica gratuita:</h3>
                        <ul class="modal-tip-list">
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🏫</div>
                                <div>
                                    <strong>Escola:</strong> Algumas têm psicólogos ou podem encaminhar
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🏥</div>
                                <div>
                                    <strong>CAPS:</strong> Centro de Atenção Psicossocial (para adolescentes)
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">🎓</div>
                                <div>
                                    <strong>Universidades:</strong> Atendimento gratuito por estudantes supervisionados
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">📞</div>
                                <div>
                                    <strong>CVV - Centro de Valorização da Vida:</strong> Telefone 188 (24h)
                                </div>
                            </li>
                            <li class="modal-tip-item">
                                <div class="modal-tip-icon">👥</div>
                                <div>
                                    <strong>Grupos de apoio:</strong> Na comunidade ou online
                                </div>
                            </li>
                        </ul>
                        
                        <div style="background-color: var(--rosa-claro); padding: 15px; border-radius: 10px; margin-top: 15px;">
                            <strong>💚 Lembre-se:</strong> Pedir ajuda é um sinal de força, não de fraqueza. Todo mundo precisa de apoio em algum momento da vida.
                        </div>
                    </div>
                `
            }
        ]
    }
};

// Inicialização do app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadModule('module1');
    setupNavigation();
}

function loadModule(moduleId) {
    const module = appContent[moduleId];
    const container = document.getElementById('modules-container');
    
    if (!module) return;
    
    container.innerHTML = `
        <div id="${moduleId}" class="module active">
            ${module.cards.map(card => `
                <div class="card" data-card-id="${card.id}">
                    <div class="card-title">${card.title}</div>
                    <div class="card-body">${card.content}</div>
                </div>
            `).join('')}
        </div>
    `;
    
    // Adiciona event listeners para os cards
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', function() {
            const cardId = this.getAttribute('data-card-id');
            const cardData = findCardData(cardId);
            if (cardData) {
                openModal(cardData.modalContent);
            }
        });
    });
}

function findCardData(cardId) {
    for (const moduleKey in appContent) {
        const card = appContent[moduleKey].cards.find(c => c.id === cardId);
        if (card) return card;
    }
    return null;
}

function setupNavigation() {
    // Remove a navegação antiga se existir
    const oldNav = document.querySelector('.nav-tabs');
    if (oldNav) {
        oldNav.style.display = 'none';
    }

    // Configura a nova navegação inferior
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            // Atualiza a navegação
            document.querySelectorAll('.nav-item').forEach(nav => {
                nav.classList.remove('active');
            });
            this.classList.add('active');
            
            // Carrega o módulo correspondente
            const moduleId = this.getAttribute('data-module');
            loadModule(moduleId);
            
            // Scroll para o topo
            window.scrollTo(0, 0);
        });
    });
}