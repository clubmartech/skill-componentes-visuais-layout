# Estruturas e formatos por posição

Esta referência e seu [JSON](configuracoes-visuais.json) são a fonte única de presets de composição das skills visuais. Prevalecem sobre regras antigas de tamanho único, proibição absoluta de emojis e acento exclusivamente na cor primária para peças gráficas. Valores de identidade continuam na fonte da marca. Presets são padrões editoriais, não alegações de desempenho ou limites de upload.

## Escolher posição antes do palco

Identifique papel da imagem, posição, container exibido, conteúdo essencial e executor. Recompose cada proporção: reorganize nós, título e rodapé; não estique, comprima nem apenas recorte o arquivo de feed. Se a direção exigir mais texto que cabe com legibilidade, divida a peça. Não existe um formato universalmente melhor: use o padrão abaixo e ajuste à leitura real.

| Posição | Export padrão | Composição |
| --- | --- | --- |
| blog-interno | 1600 × 900 · 16:9 | Horizontal; fluxo da esquerda para a direita, comparativo lado a lado ou ciclo amplo. Até 6 nós; dividir se a leitura móvel falhar. Linha do tempo com mais de 6 itens vai na vertical (ver abaixo). |
| blog-interno-vertical | 1080 × altura do conteúdo | Linha do tempo com mais de 6 itens: trilho vertical à esquerda, um cartão por item com ano, nome e descrição curta de uma ou duas linhas. Altura cresce com o conteúdo; o CMS (WordPress, por exemplo) pode servir reduzido a 2560 px no lado maior. |
| blog-capa | 1600 × 900 · 16:9 | Assunto reconhecível sem depender de texto; ponto focal protegido do recorte do tema do CMS. |
| thumbnail-mascote | 1536 × 1024 · 3:2 | Para séries com personagem ou mascote (por exemplo, uma série sobre vieses cognitivos, erros comuns ou conceitos): preservar o personagem e o estilo aprovados; a cena mostra comportamento e mecanismo, sem objetos associados apenas ao nome do conceito. |
| stories | 1080 × 1920 · 9:16 | Uma mensagem; empilhar 2–3 etapas; CTA dentro da área protegida. Dividir ciclos densos em sequência. |
| feed | 1080 × 1350 · 4:5 | Uma ideia; comparação em duas colunas, checklist curto, ciclo de 3–5 nós ou diagrama simples. |
| feed-quadrado | 1080 × 1080 · 1:1 | Uma relação ou frase visual; reduzir conteúdo em vez de encolher tipografia. |
| carrossel-instagram | 1080 × 1350 · 4:5 | Gancho, desenvolvimento com uma ideia por página, aplicação e fechamento; mesma proporção e posições em toda sequência. |
| linkedin-feed | 1200 × 1500 · 4:5 | Conteúdo educativo orgânico: tese, relação visual e aplicação; validar a prévia desktop e móvel. |
| linkedin-link | 1200 × 628 · 1200:628 | Preview de link ou imagem horizontal; poucos rótulos, assunto e marca protegidos do crop. |
| linkedin-documento | 1080 × 1350 · 4:5 | Carrossel orgânico em PDF: páginas homogêneas, texto selecionável quando possível, fontes incorporadas, ordem e cortes conferidos. |
| linkedin-anuncio-quadrado | 1200 × 1200 · 1:1 | Anúncio de imagem única com cobertura desktop/móvel; prévia no Campaign Manager obrigatória. |
| linkedin-carrossel-anuncio | 1080 × 1080 · 1:1 | Anúncio: 2–10 cards; não confundir com PDF orgânico. |
| banner-site | 1920 × 640 · 3:1 | Título e visual em duas áreas; reservar espaço conforme o container real; recompor para móvel. |
| faixa-site | 1920 × 320 · 6:1 | Uma frase e um símbolo; não colocar ciclo completo ou parágrafo. |
| email-faixa | 1200 × 300 · 4:1 | Imagem exibida a aproximadamente 600 px; texto essencial também no HTML do e-mail. |
| popup | 900 × 1000 · 9:10 | Gancho, benefício e um CTA; imagem é protótipo. Popup real deve usar texto e botão acessíveis no HTML, sem impedir rolagem móvel. |
| banner-promocional | 1600 × 900 · 16:9 | Promessa e CTA reais; condições só quando fornecidas e verificadas, nunca inventar oferta. |
| sidebar | 600 × 1200 · 1:2 | Export 2× para exibição 300×600; título curto e um CTA; conferir tamanho exibido. |
| funil-editorial | 1200 × 1600 · 3:4 | Três etapas verticais com relação explícita; larguras qualitativas, sem sugerir conversões medidas. |
| diagrama-mestre | 1320 × 1200 · 11:10 | Arquivo de trabalho para ciclos e fluxos; recompor para o destino, não publicar universalmente neste tamanho. |

Story: a reserva editorial no JSON protege topo, base e laterais; grafismos podem sangrar. Texto, logo e CTA ficam dentro. A reserva não garante ausência de todos os overlays: conferir preview real. Reels usa palco vertical 9:16, mas exige vídeo e áreas próprias da interface; um PNG não é entrega de Reel. Capa de Reel deve manter o assunto reconhecível nos recortes de perfil/feed, conferidos no canal.

Carrossel: export atual do builder é 4:5. Importar o builder; outros presets exigem executor que suporte aquele palco e export verificado. Não alterar apenas viewport/scale do builder. Documento LinkedIn é PDF orgânico; anúncio em carrossel usa cards quadrados. Feed orgânico e anúncio têm requisitos distintos. A resolução de anúncios Meta deve ser revalidada no Ads Guide/gerenciador antes de campanha; as páginas oficiais estavam bloqueadas nesta consulta, portanto não há certificação atual de anúncios Meta.

## Estruturas pela relação que precisa ficar visível

| Estrutura | Quando | Configuração |
| --- | --- | --- |
| comparacao | Duas alternativas | 2 colunas espelhadas; mesmos objetos, pesos e tamanhos; diferenças só nas variáveis explicadas. |
| checklist | Ações verificáveis | 3–5 cards; verbos curtos; sequência apenas se existir ordem real. |
| grade-bento | Conceitos independentes | 3–6 itens; célula dominante no bento; nenhuma seta sem relação. |
| ciclo | Processo recorrente | 3–5 nós; sentido único; último nó volta ao primeiro; centro resume o propósito, sem competir com as etapas. |
| loop-feedback | Resultado modifica uma etapa anterior | Linha principal de 3–4 nós e retorno fora dos cards; identificar o que volta e para onde. |
| fluxo-linear | Etapas ordenadas | 3–6 nós; setas da borda de origem à borda de destino; leitura horizontal no blog, vertical em stories. |
| fluxograma-decisao | Pergunta altera o caminho | Losango com pergunta; saídas Sim/Não ou critérios explícitos; cada ramo com destino. |
| swimlanes | Responsabilidades diferentes | 2–3 raias identificadas por ator; nós dentro da raia; passagem entre atores visível. |
| bifurcacao-convergencia | Alternativas depois avaliadas | Uma entrada, 2 ramos equivalentes e junção clara; não inventar resultado de teste A/B. |
| radial | Hub conecta sistemas | Centro dominante e 3–5 satélites; distinguir vínculo, direção e troca bidirecional; não chamar de ciclo. |
| arvore-decisao | Escolha entre resultados | Raiz com critério e 2–3 saídas nomeadas; cores diferenciam opções, não julgam universalmente a resposta. |
| funil | Etapas de progressão | 3–4 trapézios; texto dentro da forma real; área não representa volume sem dado e escala. |
| linha-tempo | Fatos com ordem temporal | Marcos e intervalos só quando conhecidos; fonte em datas e quantidades. Até 6 itens: horizontal no blog. Mais de 6: vertical, com descrição curta de cada item (legibilidade). |
| geometria | Organizar relações conceituais | Círculo, losango, trapézio ou bloco inclinado com significado explícito; texto legível sem inclinação desnecessária. |
| mockup | Mostrar uso ou estado de interface | Simulação identificada; captura real quando disponível; nunca apresentar UI inventada como print de produto. |
| banner-faixa-popup | Chamar para uma ação | Uma mensagem dominante e um CTA; grafismo apoia a hierarquia; adaptação ao container real. |

## Cards, texto e conectores

- Centralizar verticalmente o grupo de texto de todos os cards. Título e descrição formam um grupo; emoji e texto, quando compõem um bloco único, centralizam juntos. `display:flex; flex-direction:column; justify-content:center` é o ponto de partida. Alinhamento horizontal depende da composição. Padding simétrico; não corrigir com deslocamento arbitrário de uma linha.
- Em SVG, aguardar `document.fonts.ready`, medir `getBBox()` e transladar o grupo para o centro; processar grupos internos antes dos externos. Em `foreignObject`, usar flex centralizado. Aumentar altura/largura do nó ou editar a copy quando houver overflow; centralização não resolve texto cortado.
- Escala inicial para canvas de largura 1200: emoji 48–56 px, título de nó 30–32 px, descrição 20–22 px, gap interno 6–12 px. Ajustar à leitura final; nunca reduzir para caber sem rever a densidade. Card compacto exige escala própria. Margens, gaps e raios proporcionais no JSON são pontos de partida, não obrigações cegas.
- Medir diferença entre centro do conteúdo e centro útil do card: tolerância 1 px no arquivo final. Revisar centro óptico manualmente em formas inclinadas, losangos e trapézios; bounding box retangular não prova que o texto cabe na forma.
- Conectores chegam às bordas e usam pontas legíveis. Espessura inicial 4–5 px em canvas 1200, com escala proporcional. Retornos passam por fora dos nós; não atravessam texto. Rotular bifurcações junto aos ramos. Em ciclos, revisar direção e fechamento; em radial, bidireção só quando existe troca real. Interseção em junção é explícita; cruzamento acidental não é conexão.

## Emojis, marca e efeitos

Substituir ícones ilustrativos chapados por emojis quando TODOS os componentes ilustrativos equivalentes da peça tiverem emoji adequado (🎧, 📣, 👥, 🔎, 📊 etc.). Se faltar equivalente, manter uma biblioteca de ícones para a peça inteira. Setas, conectores, marcadores de dados e logo são estruturais e ficam vetoriais. Mesmo objeto usa mesmo emoji; manter uma família visual de renderização. Emoji é componente visual, não decoração da copy. Cores nativas dos emojis ficam preservadas e são exceção no detector de paleta. PNG fixa aparência; HTML editável pode variar por sistema.

Sempre interpretar cores solicitadas pela paleta da marca (`marca.json`) ou complementares. Cor ausente: adaptar ao contexto da imagem sem cadastrar nova cor de marca. Selos de função (por exemplo, "gratuito") usam a cor definida no guia de marca. Preto/branco puros e os fundos já previstos são preservados. As demais cores da paleta e da escala semântica substituem a cor primária nos elementos do design. A interpretação anterior que autorizava slides inteiramente coloridos foi corrigida pelo usuário. Escolher foreground pelo contraste real, não usar branco em fundo claro por costume. Cores de opção não implicam certo/errado sem justificativa.

Fonte da marca (`fontes.*`): título/número 600, subtítulo 500–600, corpo 400; 800/900 proibidos, 700 apenas rótulo pequeno/botão. Capitalizar primeira palavra, nomes próprios e siglas conforme identidade vigente. Logo da marca (`logo.*`) sem redesenho; assinatura oficial deve manter sua configuração e contraste, sem recolorir o logo junto com os acentos.

| Variação | Configuração inicial | Conferência |
| --- | --- | --- |
| Limpo | Fundo previsto preservado, contorno/acento na cor oficial escolhida e espaços claros | Hierarquia primeiro |
| Textura | Pontilhado de 24 px na escala 1080, linhas ou ruído suave sob conteúdo | Não parecer dado nem reduzir leitura |
| Profundidade | Sombra na cor primária, `dy=8`, blur 6, opacidade inicial 0,22 em SVG | Não recortar sombra nem criar tons dominantes alheios |
| Neon | Fundo preto, gradiente da primária → preto, borda na primária clareada e brilho suave | Nada de brilho sobre texto; não piscar |
| Grafismos | Órbitas, círculos, diagonais, contornos e formas da relação | Nunca colisão com título/CTA |

SVG com filtros: definir `color-interpolation-filters="sRGB"` para evitar desvio involuntário de matiz. Opacidade/sombra criam pixels compostos; o QA deve distinguir composição legítima de nova cor de identidade. Duas versões clara/escura são úteis quando solicitadas; variante de acento substituto também é válida, preservando o fundo, sem multiplicar lotes automaticamente.

## Papel editorial e geração

Blog interno: imagem imediatamente junto à seção que explica, com alt descrevendo a relação e legenda/fonte quando pertinente. Thumbnail é outro artefato. Séries com personagem: thumbnail com o personagem no estilo aprovado; objetos somente se ajudam a reconhecer comportamento, não trocadilho com o nome. Artigos: diagramas, mockups, dicas e infográficos pela dúvida da seção. Notícias: logo oficial da fonte, print real ou diagrama contextual; ilustração deve expressar efeito emocional nas pessoas sem apresentar cena inventada como registro factual. Glossário: ilustração realista com elementos 3D exemplificando o significado. Ferramentas: apenas thumbnail prevista, com o selo definido no guia de marca; não criar imagens internas por padrão.

Peças determinísticas: HTML/CSS/SVG local, fontes e assets locais, rasterização no navegador após carregamento das fontes. Bitmap por IA: a ferramenta de geração de imagem definida no seu projeto, conforme a política vigente. Preservar fonte editável, PNG final, manifesto (posição, dimensões, variante, alt, origem de tokens/dados), provas e histórico. Em site, derivar WebP conforme suporte, preservando master; diagramas podem usar SVG sanitizado quando o destino suporta. Não distribuir SVG com fonte/emoji ausentes sem testar.

## Gate de verificação

Conferir dimensão/proporção, fontes carregadas, logo, paleta, centralização medida, cortes e sobreposição em todos os arquivos; abrir no tamanho exibido, especialmente a largura móvel real do artigo. Conferir sentido das setas, ramos, fechamento, ordem do PDF e continuidade do carrossel. Dados, fontes, capturas e CTA precisam ser reais ou explicitamente hipotéticos. Revisão semântica: a imagem explica a seção sem induzir causalidade, volume ou resultado não demonstrado. Exportar localmente quando solicitado já está autorizado; nova publicação no CMS/rede social requer autorização específica.

## Evidência local e fontes de plataforma

Os lotes `lote-local-versoes-02` (40 peças), `lote-formatos-cores` (12) e `lote-ciclos-fluxos` (10) em Assets/Mapa de imagens editoriais - 2026-10-08 contêm fontes, imagens e QA de aplicação. O lote de ciclos registrou 40 emojis, 40 cards centralizados e 39 conexões; isso valida os exemplares, não todo executor futuro. Este guia extrai configurações reutilizáveis sem exigir os caminhos de uma máquina.

Consulta em 08/10/2026: [LinkedIn — imagem única em anúncios](https://www.linkedin.com/help/linkedin/answer/a427596/) confirma formatos horizontal, quadrado e 4:5 e informa entrega dos anúncios verticais apenas no móvel; [LinkedIn — carrossel em anúncios](https://www.linkedin.com/help/linkedin/answer/a427596/) remete a cards 1:1 e 2–10 cards. A tabela editorial usa 1200×1500 para master vertical orgânico; a fonte de anúncio recomenda 720×900 para vertical. Não confundir recomendação editorial com dimensão exigida pela plataforma.

[Meta Ads Guide — Stories](https://www.facebook.com/business/ads-guide/update/image/instagram-story) redirecionou para login/bloqueio e [Instagram — resolução de fotos](https://help.instagram.com/1631821640426723) retornou 429. Não se confirmou limite atual de feed/Stories/ads nesta consulta. Os padrões 4:5 e 9:16 são decisões de composição; revalidar specs e preview do destino antes de veicular anúncio. Nenhuma alegação de melhor desempenho é feita apenas pela proporção.

## Precedência da correção de cor

Quando o usuário pedir outras cores ou cores complementares, substituir a cor primária nos elementos que recebiam essa cor (linhas, contornos, títulos, nós, destaques, grafismos e efeitos) pela cor escolhida da paleta da marca. Preservar os fundos e a composição previstos; o pedido não autoriza preencher o slide/cena de cor. Fundo colorido exige pedido explícito de fundo colorido. Conferir contraste do acento substituto. Logo oficial e cores nativas dos emojis permanecem preservados.
Os lotes antigos com fundos coloridos são históricos dessa interpretação equivocada; não constituem aprovação nem padrão para novas peças.

## Linha do tempo com mais de 6 itens: vertical

Regra de legibilidade. Linha do tempo dentro de artigo com **mais de 6 itens** (marcos, algoritmos, versões, eventos) sai na **vertical**, não em 1600 × 900: trilho à esquerda, grupos (eras, fases) com número e período, e um cartão por item com ano, nome e **descrição curta** de uma ou duas linhas que diga o que o item mudou. A descrição facilita a leitura além do texto do artigo, por isso não repete só o nome. Cada descrição precisa estar sustentada pela mesma fonte que o artigo usa para o item. Largura 1080, altura conforme o conteúdo (uma peça com 15 itens chegou a 1080 × 3100); CMS costumam reduzir imagens acima de 2560 px no lado maior, e a letra precisa continuar legível na versão reduzida. Até 6 itens, vale o `blog-interno` horizontal.

