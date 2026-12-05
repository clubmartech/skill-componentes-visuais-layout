# Interface — componentes-visuais-layout

**Quando entra:** Adiciona componentes reutilizáveis aos layouts de vídeos e peças estáticas: vidro, estados (antes e depois, progresso, certo e errado), cards, bento, fluxos entre sistemas e conversas, cada um com função narrativa, tokens da identidade, estado ou tempo e prova renderizada. Entra antes de especificar a composição gráfica de vídeo, infográfico, carrossel ou capa com camada gráfica. Use para "componente no vídeo", "card no slide", "bento", "efeito de vidro", "mostra o fluxo", "tela de conversa", "antes e depois". NÃO use para componente web interativo (`threejs-componentes`, `ferramentas-html`) nem para definir marca (`identidade-de-marca`).

**Recebe:** função narrativa, formato, identidade, estado inicial/final, dados e executor existente

**Entrega:** componente aplicado na composição, código/exemplo, estado/tempo e prova visual; exceção de fotografia pura ou template incompatível registrada

**Fronteira:** Complementa o executor existente; não redefine marca nem substitui os portões de vídeo ou estáticos.

## Componentes de contexto

Os caminhos abaixo são relativos à pasta desta skill (as skills da suíte ficam lado a lado na pasta de skills); se a skill citada não estiver instalada, siga sem ela. Abra somente o componente necessário ao pedido. A instrução atual do usuário e as permissões do ambiente prevalecem sobre estes contratos.

- **Contrato comum** — `../roteador-de-skills/references/interfaces/contrato.md`. Para preservar objetivo, autorização, fontes e passagem de trabalho.
- **Interlocutor** — `../roteador-de-skills/references/interfaces/interlocutor.md`. Ao conversar com o usuário ou distinguir interlocutor de autor da peça.
- **Negócio** — `../roteador-de-skills/references/interfaces/negocio.md`. Quando produto, público, promessa, números ou decisão da empresa importarem.
- **Escrita e linguagem** — `../roteador-de-skills/references/interfaces/linguagem.md`. Quando houver texto destinado a um público ou pessoa que assina.
- **Imagem e componentes visuais** — `../roteador-de-skills/references/interfaces/imagens.md`. Quando houver capa, fotografia, infográfico, carrossel ou visual de apoio.
- **Formatos e documentos** — `../roteador-de-skills/references/interfaces/formatos.md`. Ao escolher o artefato, o canal e o executor de documento ou peça.
- **Evidência de mercado e decisão** — `../roteador-de-skills/references/interfaces/mercado.md`. Quando conteúdo, planejamento, análise ou sistema depender de mercado, comportamento, oferta ou delegação de tarefas; dispensar pesquisa em tarefa simples.

## Relações

- **Ao integrar o componente nesse formato → producao-de-video** (`propria:producao-de-video`). Entregue: código, tokens de origem, estados, fontes, parâmetros e restrições preservados. Localização: `../producao-de-video/SKILL.md`.
- **Ao integrar o componente nesse formato → carrossel** (`propria:carrossel`). Entregue: código, tokens de origem, estados, fontes, parâmetros e restrições preservados. Localização: `../carrossel/SKILL.md`.
- **Ao integrar o componente nesse formato → infograficos** (`propria:infograficos`). Entregue: código, tokens de origem, estados, fontes, parâmetros e restrições preservados. Localização: `../infograficos/SKILL.md`.
- **Ao integrar o componente nesse formato → identidade-de-marca** (`propria:identidade-de-marca`). Entregue: código, tokens de origem, estados, fontes, parâmetros e restrições preservados. Localização: `../identidade-de-marca/SKILL.md`.
- **Ao compor capa com fotografia e camada gráfica → imagens-de-destaque** (`propria:imagens-de-destaque`). Entregue: foto preservada, componente na camada gráfica, fontes e evidência. Localização: `../imagens-de-destaque/SKILL.md`.

## Passagem e verificação

Passe objetivo, fatos com fonte, decisões já tomadas, artefatos, restrições e pendências. Reutilize o briefing; pergunte somente o que ainda muda materialmente a execução. Encaminhamento não é autorização para delegar a outro agente, publicar, enviar, gastar ou alterar outro sistema.

Conferir dimensões, proporção, legibilidade, identidade, integridade do arquivo e relação entre visual e mensagem.

A skill seguinte preserva a distinção entre fato, hipótese, exemplo e proposta. Memória pessoal, voz assinada e fatos do negócio permanecem nas respectivas fontes.
