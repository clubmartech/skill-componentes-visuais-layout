# Medido × julgamento, severidade e modo da peça

Serve ao laudo de `infograficos`, `carrossel`, `ferramentas-html` e `componentes-visuais-layout`. Um laudo que mistura régua com gosto reprova por opinião e deixa passar o que quebra: aqui as duas coisas ficam separadas e cada achado leva severidade.

## 1. Medido — o que se verifica com número

| Checagem | Limite | Como medir | Sev. |
| --- | --- | --- | --- |
| Contraste de texto normal | ≥ 4,5:1 | razão de luminância relativa (fórmula WCAG) entre a cor do texto e o fundo **renderizado**; sobre foto ou gradiente, no pior trecho | P1 |
| Contraste de texto grande (≥ 24 px, ou ≥ 18,7 px em negrito) e de componente de UI ou ícone que informa | ≥ 3:1 | idem; borda de campo e estado de controle contam | P1 |
| Texto essencial ou CTA abaixo de 3:1 | — | idem | P0 |
| Alvo de toque | ≥ 44 px no lado menor | controle tocável (web, ferramenta, e-mail) | P1 |
| Medida de linha | 65–75 caracteres | texto corrido, na largura renderizada; não vale para título, rótulo nem card curto | P2 |
| `alt` em imagem informativa | descreve a informação; imagem decorativa leva `alt=""` | leitura do HTML | P1 |
| Rótulo acessível em controle sem texto | `aria-label` (ou texto associado) | botão de ícone, campo sem rótulo visível | P1 |
| Foco visível | todo controle focável mostra indicador ao receber foco por teclado | navegar por Tab; `outline: none` sem substituto é falha | P1 |
| Movimento reduzido | animação não essencial parada ou reduzida sob `prefers-reduced-motion: reduce` | emular a preferência | P1 |
| Fotossensibilidade | trocas claro↔escuro dentro do limite do projeto | ver §3 de [`componentes-visuais-layout`](../SKILL.md) | P0 |
| Níveis de título | sem pular nível (H2 → H4); em widget, o H1 é da página | leitura do HTML | P2 |
| Cor por token | toda cor vem da fonte dos tokens da identidade; valor fixo fora dela é achado | busca por hex e `rgb()` no código | P1 |

- Peça estática (PNG, quadro de vídeo) não tem toque, foco, `alt` nem `aria-label`: escreva **n/a**, nunca "aprovado".
- A severidade acima é o padrão. Ela **sobe** quando a falha atinge a ação principal ou o conteúdo essencial; nunca desce por gosto.
- Contraste que falha por causa de cor **fixa da marca**: o achado cita as duas cores e a razão medida. Resolva trocando o par, o tamanho ou usando a derivada que a identidade já registra; nunca invente cor. Se nada registrado alcança o limite, deixe como P1 em aberto e leve a decisão a [`identidade-de-marca`](../../identidade-de-marca/SKILL.md).

## 2. Severidade

| Nível | Significa |
| --- | --- |
| **P0** | bloqueia publicar |
| **P1** | corrigir antes de entregar |
| **P2** | melhorar se houver tempo |
| **P3** | nota, sem ação obrigatória |

Veredito do laudo: qualquer P0 = não publica; P1 aberto = não entrega; só P2/P3 = pode entregar com as notas.

## 3. Julgamento — opinião

Ritmo, hierarquia percebida, equilíbrio, densidade, "cara de template" e gosto em geral não se medem. Regras:

- Rotule sempre **"opinião"**; severidade no máximo **P2** (P3 por padrão).
- **Nunca reprova sozinha.** Reprovam as checagens medidas e as regras fixas da skill.
- **Nunca contradiz a marca fixa** (cor, tipografia, gradiente, CTA, tagline, mascote, handle): ela é decidida por [`identidade-de-marca`](../../identidade-de-marca/SKILL.md). Opinião que pede algo fora dela é descartada, não rebaixada.
- Não vira regra nova: opinião repetida é proposta à skill dona da regra, não critério de reprovação.

## 4. Modo da peça

Pergunta de abertura de `ferramentas-html` e `componentes-visuais-layout`: **a peça serve para persuadir, operar ou ler?** O modo muda a ordem de ataque e o que a opinião observa; não muda limite nem severidade padrão. Registre-o na primeira linha do laudo.

| Modo | A peça é | Priorize | Pesam mais | Não cobre |
| --- | --- | --- | --- | --- |
| **Persuadir** | página, LP, CTA, capa | hierarquia e gancho: uma ação dominante, a promessa antes do detalhe | contraste do CTA, alvo de toque, cor por token | densidade de ferramenta, estados de erro elaborados |
| **Operar** | ferramenta, painel, calculadora, formulário | densidade legível e estados (vazio, carregando, erro, sucesso); erro que diz o que fazer; uso por teclado | foco visível, rótulo acessível, alvo de toque, contraste de UI (3:1) | gancho, impacto de abertura |
| **Ler** | artigo, documento, relatório | medida e ritmo de leitura: linha de 65–75 caracteres, entrelinha, espaço entre blocos, títulos em ordem | medida de linha, contraste de texto, níveis de título, `alt` | CTA competindo com o texto |

Peça mista (ferramenta ao lado de artigo): declare o modo por bloco.

## 5. Formato do laudo

```
Modo: operar            (só ferramentas-html e componentes-visuais-layout)
Medido
- P1 contraste 3,2:1 — rótulo do gráfico, texto sobre fundo (limite 4,5:1)
- n/a foco, toque, alt (peça estática)
Opinião
- P3 opinião: ritmo da seção 2 uniforme
Veredito: corrigir antes de entregar
```

Quando a peça tem validador por script, rotule a severidade do que ele já mede (no `infograficos`, [`regras-e-fluxo.md`](../../infograficos/references/regras-e-fluxo.md)); não escreva medição nova onde o script já cobre.

## 6. Evidência por achado

- Alvo e estado: página/componente ou quadro, viewport, interação e versão examinada.
- Tipo: **medido** quando há instrumento e resultado reproduzível; **julgamento** quando é avaliação de hierarquia, clareza, ritmo ou personalidade.
- Evidência: captura renderizada e localização; para medidas, ferramenta, valor, unidade e critério usado. Não invente valores de contraste, performance ou legibilidade.
- Correção localizada e reteste nas condições originais, preservando tokens e decisões aprovadas.

Formato por achado: `modo · alvo/estado · medido ou julgamento · evidência · impacto/P0–P3 · correção · reteste`.

Para interface, exercite estados aplicáveis de erro, vazio, carregamento e sucesso, teclado, toque, largura móvel e redução de movimento quando houver animação. Para peça estática, confira o formato real de leitura; para vídeo, o tempo e o som continuam sujeitos ao QA próprio. Código lido ou detector sem alertas não substitui inspeção renderizada. Sem acesso à prova, declare não verificado. Critério de marca aprovado prevalece sobre preferência genérica de detector; registre exceção justificada e não altere a regra só para esconder defeito real.
