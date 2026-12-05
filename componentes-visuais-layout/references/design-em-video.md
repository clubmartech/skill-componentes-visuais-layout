# Design compartilhado aplicado ao vídeo

Princípio: as características de design das peças estáticas também se aplicam aos vídeos onde couberem. Vídeo acrescenta características e movimento próprios. Esta referência complementa [estruturas e posicionamentos](estruturas-e-posicionamentos.md), sem substituir roteiro, direção de movimento, mídia, áudio, montagem e validação do MP4.

## O que o vídeo herda

Paleta e interpretação de cores, a fonte da marca e seus pesos, capitalização vigente, logo da marca, hierarquia, geometria, espaçamento, contraste, centralização vertical do texto nos cards, emojis condicionais, grafismos, textura, profundidade e os arquétipos visuais. As cores complementares substituem a cor primária nos elementos da cena, mantendo os fundos previstos. Fundo colorido exige solicitação explícita dessa mudança. A faixa final aprovada com logo oficial mantém contraste, mesmo que as cenas anteriores usem acentos substitutos da primária.

Emojis substituem os ícones ilustrativos equivalentes de uma cena/diagrama quando todos têm equivalentes; símbolos recorrentes preservam a mesma família ao longo do vídeo. Setas, dados e logo ficam vetoriais. Não alternar emoji/ícone do mesmo objeto entre beats. Renderizar a fonte de emoji no executor e conferir o MP4: um HTML com glyph correto não prova export correto.

O grupo de texto permanece centralizado no espaço útil do card em todos os estados legíveis. Card e conteúdo podem entrar, sair e se mover juntos; tipografia cinética pode revelar palavras sem mudar o alinhamento do estado de leitura. Medir centro no sistema local do card, não no centro do quadro. Não aplicar a regra de card cegamente a legendas, títulos de cena, lower thirds, webcam ou fotografia: cada um segue sua função e zona segura.

## O que exige direção temporal própria

| Estrutura visual | Aplicação no tempo | O que conferir |
| --- | --- | --- |
| Card, checklist, bento | Revelar por ideia; texto pousa e permanece para leitura | Ritmo da fala, espaço, tempo legível, sem adicionar card a cada palavra |
| Comparação | Apresentar variável comum e depois o contraste; preservar escala/posição | Não sugerir resultado medido onde só há exemplo |
| Fluxo | Nó aparece, conector se desenha, destino ganha foco | Seta chega a nó existente e não atravessa texto |
| Ciclo | Etapas entram na ordem causal; fechamento só depois de estabelecer a recorrência | Sentido e retorno compreensíveis; não girar sem propósito |
| Loop de feedback | Percorrer fluxo principal e mostrar retorno fora dos cards | Nomear o que retorna; permanência após fechamento |
| Decisão, árvore, teste A/B | Pergunta primeiro, ramos rotulados, saídas; junção só se real | Alternativas legíveis; não inventar vencedor |
| Radial, raias | Revelar hub/atores e conexões por relação | Bidireção não significa ciclo; responsável continua reconhecível |
| Funil, gráfico | Revelar etapas/dados preservando escala semântica | Área, comprimento e velocidade não inventam volume ou taxa |
| Mockup e captura | Foco, pan ou zoom acompanha ação explicada | Texto/cursor/fala sincronizados; simulação identificada |
| Grafismo, neon, textura | Camada secundária; intensidade coerente com a emoção do beat | Não competir com rosto, texto, CTA; sem clarões/repetição gratuita |

Para cada beat, especificar função e emoção → elemento dominante → estado inicial → entrada (propriedade, trajetória, duração, easing) → permanência/tempo de leitura → reação secundária → saída/transição → âncora de fala e som. Usar valores de movimento da referência própria do vídeo, não transformar o blur/sombra do estático em receita de animação.

Ritmo, antecipação, continuidade, câmera, pose, luz, oclusão, parallax, máscaras, transições, profundidade, trilha, SFX, legendas, mix e sincronização continuam cobertos por `roteiro-motion-design`, `producao-de-video` e suas referências. No máximo dois elementos dominantes animando simultaneamente; os demais entram em sequência. Título e logo sem rebote conforme regra de produção. Fotossensibilidade, legibilidade e tempo de leitura prevalecem sobre a vontade de animar. A reprodução com áudio é necessária: folha de contato sozinha não prova movimento ou sincronia.

## Formato é composição, não apenas escala

Os [presets de vídeo](configuracoes-video.json) são padrões editoriais para entrega; a plataforma e o executor devem ser conferidos antes de exportar. Reels/Stories/Shorts: 1080×1920; vídeo horizontal de blog, aula ou YouTube: 1920×1080; feed 4:5: 1080×1350; quadrado: 1080×1080. O destino, a duração e a narrativa definem a escolha, não apenas o nome da rede. LinkedIn aceita linguagens distintas: escolher horizontal para explicação ampla/apresentação; vertical para conteúdo curto móvel, conferindo preview real.

Recompor título, legenda, rosto, diagrama e CTA por proporção. Não encaixar universalmente um filme horizontal dentro de uma moldura vertical. O modelo de apresentador pode reutilizar o palco 16:9 da mídia como cartão dentro do 9:16; isso é uma receita daquele modelo, não um limite para motion graphics nativos verticais. Presets 4:5/1:1 exigem renderer configurado e export verificado; documentação não comprova suporte implementado.

As zonas seguras do registro de vídeo são reservas editoriais e se somam a legenda e apresentador. Verificar overlays reais do canal; não reutilizar automaticamente a reserva de Stories estáticos para Reels. Gráficos densos viram etapas/cenas, preservando um resumo reconhecível no fechamento. Dimensões, proporção, duração, FPS, codec e áudio entram no manifesto de entrega. FPS e codec seguem a mídia de origem, destino e executor; não são determinados por um preset estático.

## Gate específico de vídeo

1. Conferir quadro inicial, estados de leitura, maior densidade, transições, saídas e fechamento no tamanho final e em preview móvel; medir card no estado legível e conferir trajetória inteira quando ele se move.
2. Reproduzir trechos críticos e o vídeo final: cortes, easing, continuidade, congelamentos intencionais, tempo de leitura, legendas, fala, música, picos e SFX. Separar defeito de movimento de preferência estética.
3. Rodar verificadores existentes de roteiro, render, áudio/sincronia e contêiner; registrar o que foi medido, visto e ouvido. Corrigir e repetir o trecho afetado. Revisão independente quando exigida pelo fluxo de produção continua obrigatória.
4. Preservar fontes e estados, assets/licenças, mapa de tempo e corte, MP4, contato de quadros e laudo. Publicação exige autorização. Esta atualização é de design e documentação; não gera nem publica vídeo e não aprova automaticamente efeitos novos para produção.

## Correção da interpretação de cores

Quando o usuário pedir outras cores ou cores complementares, substituir a cor primária nos elementos que recebiam essa cor (linhas, contornos, títulos, nós, destaques, grafismos e efeitos) pela cor escolhida da paleta da marca. Preservar os fundos e a composição previstos; o pedido não autoriza preencher o slide/cena de cor. Fundo colorido exige pedido explícito de fundo colorido. Conferir contraste do acento substituto. Logo oficial e cores nativas dos emojis permanecem preservados.
A substituição se aplica também a linhas animadas, bordas, halos, grafismos e destaques; não transforma automaticamente o fundo do quadro em cor chapada.
