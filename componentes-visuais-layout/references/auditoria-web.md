# Auditoria web: função, marca e evidência

Comece em modo somente leitura. Defina a tarefa primária do visitante, o emissor, a URL/arquivo, o estado da página e o CTA. Em redesign, só execute mudanças se solicitadas. Use a pilha e os tokens vigentes; não troque a identidade por um tema externo.

| Destino | Fontes e teste da primeira dobra |
| --- | --- |
| Site institucional da marca | Leia o guia de marca e o `marca.json`. A dobra explica para quem é a oferta, o que muda para o cliente e qual ação seguir? Estilos ousados (tech-noir, neon, gradiente, serifa) são legítimos quando não competem com informação. Não invente números, logos, depoimentos ou integrações. |
| Site pessoal ou portfólio de uma pessoa | Leia a voz da pessoa (guia de voz, se houver) e a direção visual vigente do site. A dobra tem ponto de vista e prova de trabalho que não serviriam para qualquer profissional do mesmo ramo? Citar a empresa como credencial não torna o site institucional. Não atribua tese ou experiência sem respaldo. |

## Rodadas de auditoria

1. Capture a primeira dobra e o caminho até o CTA em 360, 390, 768 e 1440 px; inclua a largura real em que o problema aparece. Use o [coletor](../scripts/auditar-dom.js) no contexto da página renderizada para registrar largura, inventário e alertas. Trate alertas como sinais para inspeção, não como aprovação ou diagnóstico automático.
2. Teste teclado, foco visível e ordem de navegação, zoom do navegador, contraste e preferência por movimento reduzido. No hero animado, teste CTA antes, durante e depois do efeito; a página deve permanecer utilizável sem o movimento. Registre navegador, viewport, estado e ações executadas.
3. Teste destino e resposta real do CTA em ambiente de teste autorizado. Não envie formulário real nem gere lead só para auditar; sem ambiente seguro, marque o envio de ponta a ponta como não verificado. Verifique estados de erro e sucesso, e confirme o sucesso no destino quando permitido.
4. Classifique **bloqueio** (tarefa impossível, quebra responsiva, alegação sem base, problema de acessibilidade confirmado), **alerta de composição** (repetição, hierarquia, elementos decorativos concorrentes) ou **polimento** (acabamento sem dano à tarefa). Entregue achado → evidência → impacto → correção proposta → verificação. Não reprove neon, serifas, gradientes ou animação só por estilo.
5. Para redesign autorizado, guarde o inventário antes e depois para o mesmo estado e viewport. Compare headings, CTAs, destinos, formulários, campos e obrigações. Liste remoções ou mudanças intencionais. O coletor não inspeciona handlers, Shadow DOM nem confirma que os envios funcionam; teste os fluxos separadamente.

## Coletor

Para converter um achado em ajuste verificável, ou ensaiar estados que o coletor não reproduz, abra [revisão por estado](revisao-por-estado.md).

Leia `scripts/auditar-dom.js` e execute-o como expressão JavaScript no contexto de uma página de teste autorizada. Ele retorna um objeto local, sem escrever na página ou enviar dados. Não coleta valores de campos nem inclui query strings de destinos; o inventário pode conter títulos, rótulos e caminhos internos. Antes de compartilhar evidências, revise-as. Elementos responsivos ocultos não entram no inventário daquele estado.
