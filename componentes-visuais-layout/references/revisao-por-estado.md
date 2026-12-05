# Revisão de interface por tarefa e estado

Use esta régua após localizar um problema no navegador. Revise primeiro a tarefa e a próxima ação, depois relações, legibilidade e acabamento. Aplique uma intervenção pequena por vez. Use a severidade P0–P3 de [medido × julgamento](medido-e-julgamento.md); não transforme preferência estética em defeito nem redesenhe em uma auditoria somente leitura.

| Contexto | Ordem de leitura a testar | Falha típica |
| --- | --- | --- |
| Ferramenta web (calculadora, gerador, painel) | Entrada e condição → executar → resultado → copiar, exportar ou corrigir, quando disponível | Placeholder parece instrução suficiente; erro distante do campo; resultado some sem explicação |
| Página de oferta (curso, serviço, produto) | Para quem → transformação → prova → ação (inscrever, comprar, agendar) | CTA disputa espaço com links de navegação ou o efeito visual ofusca a prova |
| Site pessoal e portfólio | Ponto de vista → caso → papel exercido e evidência → abrir caso ou contato, conforme objetivo | Foto ou motion ganha do trabalho; atribuição pessoal e institucional confundidas; métricas sem contexto |

## Corrija na ordem do problema

| Se observar… | Teste a menor correção | Evidência de aceite |
| --- | --- | --- |
| Dois controles parecem igualmente prioritários | Defina a ação que resolve **o estado atual**. Rebaixe a concorrente para link ou ação secundária sem comprometer seu acesso. | Teclado e toque alcançam as duas ações; a principal fica identificável sem depender só da cor. |
| Campo, mensagem ou caso não parecem conectados | Aproxime rótulo e ajuda do campo; aproxime prova e link do caso; separe grupos por espaço antes de adicionar linhas. | Componente continua compreensível em coluna estreita e com texto longo. |
| A escala tipográfica não orienta a leitura | Diferencie função usando peso, tamanho e posição nos tokens vigentes. Evite criar níveis para diferenças só decorativas. | Hierarquia aparece no quadro renderizado e a ordem semântica permanece correta. |
| Neon, sombra ou textura competem com o conteúdo | Reduza a intensidade no entorno da tarefa, reserve profundidade para superfícies que precisam se distinguir. | Legibilidade no fundo real e no pior quadro de motion; estados de foco continuam visíveis. |
| Cor parece indicar ação ou estado sozinha | Acrescente rótulo ou sinal redundante; meça contraste no estado e fundo efetivos. | Significado permanece sem a cor; contraste atende ao critério aplicável, não à aparência do token isolado. |

## Estados que precisam de cenários distintos

| Estado | O que a interface precisa dizer e permitir |
| --- | --- |
| Primeiro uso | O que entra, em que formato e o que a ferramenta devolve. Ofereça exemplo rotulado e um caminho para começar. |
| Carregando | Que o processo iniciou e o que continua disponível. Não anuncie sucesso nem permita duplicar operações por engano. |
| Resultado | O que foi produzido e qual ação pode reutilizá-lo; preserve contexto suficiente para interpretar. |
| Sem resultado | O processamento deu certo, mas não encontrou nada. Informe o escopo e permita rever entrada ou filtros. |
| Erro local ou falha | Distinga erro corrigível no campo de falha do sistema; preserve entrada não sensível quando apropriado, indique correção ou nova tentativa. Não simule sucesso. |

Para uma ferramenta, ensaie os estados em uma versão de teste; para um site pessoal, aplique-os onde houver coleção, filtro ou formulário — não invente uma interação só para preencher a matriz. Para um caso sem prova pública, explicite a limitação ou omita a alegação. Não invente cliente, métrica ou responsabilidade pessoal.

## Registro e passagem

Preencha uma linha por cenário: **tarefa → estado e forma de reproduzir → largura → esperado → observado → evidência → severidade → ajuste → reteste**. Marque como **não verificado** o que depende de backend, tempo, teclado, contraste medido ou movimento e não foi executado. Compare antes e depois sob o mesmo estado e largura. Preserve eventos, destinos, autoria e obrigações existentes.
