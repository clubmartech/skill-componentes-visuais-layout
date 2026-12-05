# Catálogo de componentes

Cada componente traz função, anatomia, variações e um CSS de partida com variáveis. Troque as
variáveis pelos tokens da identidade do projeto; os valores neutros abaixo existem só para o
trecho funcionar isolado.

```css
:root {
  --c-fundo: #000;         /* trocar pelo token de fundo */
  --c-texto: #fff;
  --c-marca: #7b63ff;      /* trocar pelo token da marca */
  --c-tema: var(--c-marca);/* cor do tema quando houver */
  --raio: 24px;
  --contorno: 4px;
}
```

## Vidro

- **Função:** separar texto ou dado de um fundo vivo sem apagar o fundo.
- **Anatomia:** painel translúcido + desfoque do que está atrás + borda de 1px translúcida +
  realce na borda superior.
- **Quando não usar:** fundo chapado (não há o que desfocar) ou texto longo.

```css
.vidro {
  background: color-mix(in srgb, var(--c-texto) 8%, transparent);
  backdrop-filter: blur(16px);
  border: 1px solid color-mix(in srgb, var(--c-texto) 18%, transparent);
  border-radius: var(--raio);
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--c-texto) 30%, transparent);
}
```

Em renderização de vídeo, confira se o motor de render suporta `backdrop-filter`; se não, use
uma cópia desfocada da imagem de fundo recortada atrás do painel.

## Estados

- **Função:** mostrar mudança. Variações: antes/depois, errado/certo, vazio/cheio, progresso.
- **Anatomia:** dois estados com rótulo curto ("Antes", "Depois"); a diferença é visível em
  menos de um segundo de olhar.
- **Vídeo:** a transição dura entre 0,5 e 1,0 s e acontece na fala que explica a mudança.
- **Estático:** lado a lado na mesma peça ou em slides consecutivos com o mesmo enquadramento.
- **Errado/certo:** marque o errado com um sinal claro (X, corte), nunca só com cor.

## Card

- **Função:** destacar um dado, uma regra ou um exemplo.
- **Anatomia:** rótulo em pill de contorno + título + texto curto; opcional um número grande.
- **Tamanho acompanha o conteúdo**; em grade, cards da mesma linha com a mesma altura.

```css
.card {
  padding: 32px;
  border-radius: var(--raio);
  border: 1px solid color-mix(in srgb, var(--c-texto) 14%, transparent);
}
.card .rotulo {
  display: inline-block;
  padding: 6px 16px;
  border: 3px solid currentColor;
  border-radius: 999px;
  font-weight: 700;
}
```

## Bento

- **Função:** agrupar 3 a 6 itens de pesos diferentes numa leitura só.
- **Anatomia:** grade com uma célula dominante (2×2) e células de apoio (1×1, 2×1).
- **Regra:** a célula dominante carrega a mensagem; as outras a sustentam. Sem célula vazia.

```css
.bento {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 160px;
  gap: 16px;
}
.bento .dominante { grid-column: span 2; grid-row: span 2; }
.bento .larga { grid-column: span 2; }
```

## Fluxo entre sistemas

- **Função:** mostrar como áreas, ferramentas ou etapas se ligam.
- **Anatomia:** nós em círculo com a cor do tema de cada um + linhas na cor da marca + rótulo na
  aresta quando a ligação tem nome.
- **Vídeo:** as linhas se desenham na ordem do raciocínio; um ponto pode percorrer a linha para
  mostrar o sentido. Ligação negada: um X sobre o centro da ligação, cobrindo todas as linhas.
- **Estático:** setas ou pontas indicam o sentido; no máximo 7 nós por peça.

## Conversa

- **Função:** simular uma troca (cliente e atendente, pessoa e IA, prompt e resposta).
- **Anatomia:** janela ou fundo neutro + bolhas alinhadas por falante + nome ou ícone de cada
  lado. Texto curto, legível no tamanho final.
- **Vídeo:** as bolhas entram no ritmo da leitura; indicador de digitação curto antes da
  resposta, se ajudar.
- **Nunca:** interface fictícia que imite um produto real com a marca dele.

## Indicador

- **Função:** mostrar um número, uma tendência ou um painel de poucos números.
- **Anatomia:** valor grande (algarismos de largura fixa) + rótulo curto + variação ou mini-gráfico
  opcional + **fonte e data** em texto menor. Painel: 2 a 4 indicadores, um dominante.
- **Vídeo:** a régua antes do valor — eixo e rótulos, depois as marcas, depois o número; o contador
  termina exatamente no valor da fonte e fica parado o bastante para ler a fonte.
- **Estático:** o número dominante ocupa o maior bloco; os demais em tom mais baixo.
- **Nunca:** número sem fonte e data; número de exemplo sem a marca "ilustrativo".

## Linha do tempo

- **Função:** situar fatos, versões ou etapas no tempo.
- **Anatomia:** eixo + marcos datados + rótulo curto por marco; um marco ativo por vez em destaque.
- **Vídeo:** a câmera desliza pelo eixo e para em cada marco ativo; o eixo se desenha no sentido
  do tempo.
- **Estático:** no máximo 7 marcos; datas alinhadas no mesmo lado.
- **Nunca:** data sem fonte; escala de tempo distorcida sem aviso.
