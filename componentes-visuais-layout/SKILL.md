---
name: componentes-visuais-layout
description: >-
  Adiciona componentes reutilizáveis aos layouts de vídeos e peças estáticas: vidro, estados
  (antes e depois, progresso, certo e errado), cards, bento, fluxos entre sistemas e conversas,
  cada um com função narrativa, tokens da identidade, estado ou tempo e prova renderizada. Entra
  antes de especificar a composição gráfica de vídeo, infográfico, carrossel ou capa com camada
  gráfica. Use para "componente no vídeo", "card no slide", "bento", "efeito de vidro", "mostra o
  fluxo", "tela de conversa", "antes e depois". NÃO use para componente web interativo
  (`threejs-componentes`, `ferramentas-html`) nem para definir marca (`identidade-de-marca`).
license: MIT
metadata:
  author: "Dionatha Rodrigues - Club Martech"
---

<!-- INTERFACE:BEGIN -->
## Interface de entrada e passagem

Consulte [o contrato desta skill](references/interface.md) quando precisar escolher contexto, formato ou encaminhar o resultado. Ele define entrada, saída, limites e relações; o método específico continua abaixo.
<!-- INTERFACE:END -->

## Antes de começar: contexto do projeto

Esta skill se adapta ao seu negócio pelo arquivo de contexto do projeto (`CONTEXTO-DO-PROJETO.md` na raiz do projeto, ou o caminho em `CONTEXTO_PROJETO`) e pelo `marca.json` (`MARCA_CONFIG`). Campos que ela usa: `marca.nome`, `marca.config_visual`, `marca.tom_de_voz`, `mercado.idioma`, `canais.ativos`, `operacao.repositorio_ativos`, `operacao.aprovacao`, `operacao.regras_do_projeto`. Se o arquivo não existir ou faltar um campo necessário, pergunte ao usuário só o que faltar para a tarefa atual e ofereça gravar no arquivo (modelo em `references/contexto-do-projeto.md`). Nunca invente valores.

# Componentes visuais de layout — cada componente com uma função

Componente bom carrega uma parte da mensagem: mostra uma relação, uma mudança de estado, uma
comparação ou uma fala. Componente sem função vira enfeite, disputa atenção com o texto e
envelhece a peça. Esta skill escolhe o componente pela função, aplica os valores da identidade e
entrega o código para o **executor que já existe** (gerador de carrossel, script de infográfico,
composição de vídeo). Ela não cria executor novo nem redefine a marca.

## Abertura: o modo da peça

Pergunte primeiro se a peça serve para **persuadir** (página, CTA: hierarquia e gancho), **operar** (ferramenta, painel: densidade, estados, erro) ou **ler** (artigo, documento: medida e ritmo de leitura). O modo muda o que priorizar e vai na primeira linha do laudo, que separa o medido da opinião e dá severidade P0–P3 a cada achado: [medido × julgamento](references/medido-e-julgamento.md).

## 1. Comece pela função narrativa

| A cena ou o slide precisa… | Componente | Observação |
| --- | --- | --- |
| mostrar que algo muda (antes → depois, errado → certo, 0 → 100%) | **estados** | dois estados nomeados, a transição é a mensagem |
| ligar sistemas, etapas ou áreas | **fluxo** | linhas que se desenham; nó com a cor do tema |
| comparar ou agrupar 3 a 6 itens de pesos diferentes | **bento** | uma célula dominante; o resto apoia |
| destacar um dado, uma regra ou um exemplo | **card** | tamanho acompanha o conteúdo |
| simular uma interface, um prompt ou uma conversa | **conversa** | bolhas ou janela; texto curto e legível |
| separar texto de uma imagem viva atrás | **vidro** | só onde há fundo para desfocar |
| mostrar número, tendência ou painel | **indicador** | um dado dominante; fonte e data visíveis |
| situar fatos no tempo | **linha do tempo** | um marco ativo por vez; toda data com fonte |

Se nenhuma linha descreve a função, a peça não precisa de componente. Registre a decisão.

## 2. Regras de composição

- **Um elemento dominante por cena ou slide**; no máximo dois animando ao mesmo tempo.
- **Nenhum componente sobre outro.** Rótulo, título, pill e logo com respiro entre si.
- **Cards acompanham o conteúdo**: card grande com pouco texto é defeito.
- **Tokens, não valores soltos**: cor, fonte, raio, contorno e brilho vêm da fonte de identidade
  do projeto. Cor de tema fica fixa quando o tema aparece ligado a outros.
- **Texto sobre foto ou fundo vivo** só com contraste conferido no pior trecho.
- **Fotografia pura** (retrato, cena real) pode dispensar componente: registre a exceção.

## Metáfora e coleção editorial

Quando o componente precisar explicar uma ideia abstrata ou organizar uma curadoria, use [metáforas e curadoria](references/metaforas-e-curadoria.md): defina a relação que deve ficar visível, escolha uma metáfora dominante ou uma coleção com critério de seleção e aplique a grade do executor. Metadados e assinatura são secundários na hierarquia, mas legíveis. Textura, serifa e selo de uma referência não substituem os tokens da identidade.

## 3. Estado e tempo

- **Estático** (infográfico, carrossel, capa): defina o estado mostrado. Para "antes e depois",
  os dois estados aparecem lado a lado ou em slides consecutivos, com o rótulo de cada um.
- **Vídeo**: cada componente tem entrada, permanência e saída com duração e easing da
  referência de movimento do projeto. A transição entre estados acontece no tempo da fala que a
  explica, não antes.
- **Fotossensibilidade**: nada de piscar; respeite o limite de trocas claro↔escuro do projeto.

## 4. Como aplicar

1. Escolha o componente (tabela da seção 1) e escreva a função numa frase.
2. Procure um componente pronto na biblioteca do projeto antes de escrever um novo
   (`references/contexto-do-projeto.md`).
3. Aplique os tokens e monte no executor do formato, sem mudar a largura, o palco ou o export
   dele.
4. Renderize cada estado (PNG por slide ou quadro do vídeo no meio de cada estado).
5. Confira as regras da seção 2 na imagem renderizada, não no código.
6. Entregue código ou receita, tokens de origem, estados e tempos, as imagens de prova e a
   exceção, se houver.

Especificação de cada componente, com anatomia e CSS de partida:
[`references/catalogo-de-componentes.md`](references/catalogo-de-componentes.md).

### Validar componentes web nos seus estados reais

Para componente interativo, documente só estados aplicáveis (normal, foco, indisponível, vazio, carregando, erro e sucesso). Em tela larga e estreita, execute a tarefa com teclado e ponteiro/toque; para motion, emule redução de movimento e confira que ordem, conteúdo e CTA continuam disponíveis. Capture apenas estados com contrato visual e não troque tokens ratificados para satisfazer uma fotografia ou um alerta. Use a página-amostra ou preview existente; considere biblioteca dedicada só com reutilização demonstrada. Para automação, encaminhe a [regressão de interface](../ferramentas-html/SKILL.md#regressão-de-interface-antes-do-deploy).

## Estruturas e posição de publicação

Antes de compor, consultar [estruturas e formatos por posição](references/estruturas-e-posicionamentos.md) e seu JSON de configurações. Blog horizontal, Stories, feed, carrossel, LinkedIn, banners e popup têm palcos e densidades próprios. Recompor, sem esticar o arquivo de outro canal. Texto dos cards sempre centralizado verticalmente. Emojis substituem ícones ilustrativos quando todos têm equivalentes; conectores e logo permanecem vetoriais. Outras cores da paleta substituem a cor primária nos elementos e efeitos; preservar os fundos previstos, contraste, identidade e prova renderizada.

## Design compartilhado também em vídeo

Aplicar [design visual em vídeo](references/design-em-video.md) e seus presets onde couber: cores, fonte, geometria, centralização vertical dos textos nos cards, emojis condicionais, grafismos, backgrounds e efeitos. Vídeo acrescenta direção temporal própria: emoção por beat, trajetória, easing, entrada/permanência/saída, continuidade, câmera, luz, áudio e sincronização. Não reduzir vídeo a slides animados nem substituir os verificadores e referências de movimento existentes por regras estáticas. Recompor cada posição; provar legibilidade nos estados e movimento/som por reprodução do MP4.

## Referências

Para auditar landing pages, sites pessoais ou redesigns, use o [protocolo de auditoria web](references/auditoria-web.md), com evidência renderizada, checagem de interações e comparação antes/depois.
Para decidir a correção de um achado visual, ou revisar entrada, resultado e erro de uma ferramenta, use a [régua de revisão por estado](references/revisao-por-estado.md).

| Se a pergunta é… | Abra |
| --- | --- |
| anatomia, variações e CSS de partida de cada componente | [`references/catalogo-de-componentes.md`](references/catalogo-de-componentes.md) |
| checagens medidas × opinião, severidade P0–P3, modo da peça e formato do laudo (também para `infograficos`, `carrossel` e `ferramentas-html`) | [`references/medido-e-julgamento.md`](references/medido-e-julgamento.md) |
| campos do projeto, onde estão os componentes prontos, os tokens e os executores | [`references/contexto-do-projeto.md`](references/contexto-do-projeto.md) |

## Conecta com

| Quando o trabalho for… | Vá para |
| --- | --- |
| montar o vídeo com o componente | `producao-de-video` |
| roteiro e direção de arte do vídeo | `roteiro-motion-design` |
| infográfico de uma peça | `infograficos` |
| carrossel multi-slide | `carrossel` |
| capa com fotografia e camada gráfica | `imagens-de-destaque` |
| valor de cor, fonte ou componente da marca que não está documentado | `identidade-de-marca` |
| componente web interativo ou 3D | `threejs-componentes` |

## Guard-rails

Escolher, montar e renderizar componente: livre. Efeito em peça publicada só da biblioteca
aprovada do projeto. Publicar em nome da marca: pergunte antes, pelo fluxo do formato.
