# Contexto do projeto — campos que esta skill usa

Esta skill se adapta ao seu projeto pelo `CONTEXTO-DO-PROJETO.md` (ou o caminho em `CONTEXTO_PROJETO`) e pelo `marca.json` (`MARCA_CONFIG`). Ela não define marca: aplica os tokens que existirem.

| Campo | Para que serve | Exemplo neutro | Obrigatório? |
|---|---|---|---|
| `marca.nome` | Assinatura e rótulos nos componentes | Empresa Exemplo | recomendado |
| `marca.config_visual` | Caminho do `marca.json`: cores, fontes, logo (os tokens de todo componente) | `./marca.json` | sim |
| `marca.tom_de_voz` | Texto curto dos componentes (cartão, conversa, rótulo) | direto e próximo | recomendado |
| `mercado.idioma` | Idioma do texto nos componentes e formato de número/data | es-MX | sim |
| `canais.ativos` | Posições de publicação (feed, stories, blog, vídeo) e seus palcos | Instagram, blog, YouTube | recomendado |
| `operacao.repositorio_ativos` | Onde estão a biblioteca de componentes e efeitos aprovados (`ATIVOS_DIR`) | `./ativos/componentes` | opcional |
| `operacao.aprovacao` | Quem aprova efeito novo antes de entrar em peça publicada | a diretora de marca | recomendado |
| `operacao.regras_do_projeto` | Regras que já causaram retrabalho (limite de flashes, emoji, mascote em peça de dado) | `docs/regras-visuais.md` | opcional |

## Valores da identidade que mais entram nos componentes

Vêm do `marca.json` e do guia de marca (skill `identidade-de-marca`), nunca de valor solto: fundo (preto ou branco puro, conforme o guia), cor primária e variantes clara/escura, fonte e pesos, rótulo em pill de contorno (3 px, `currentColor`; variante clara no escuro e escura no claro), botão com contorno de ~4 px na primária ou na cor do tema. **Cor do tema fica fixa quando ligada a outros temas** (ex.: um tema por módulo ou categoria); o que é da marca (linhas de ligação, rótulos, brilho) usa a primária.

## Executores por formato

| Formato | Executor | Não mexa em |
|---|---|---|
| vídeo | composição de vídeo da skill `producao-de-video` / `hyperframes` | palco 1920×1080 escalado para os formatos de saída |
| infográfico 1080×1350 | `infograficos/scripts/base.py` | cabeçalho, rodapé e export do script base |
| carrossel | gerador da skill `carrossel` | largura de layout do gerador (o export escala) |
| capa de artigo | fluxo da skill `imagens-de-destaque` | a fotografia gerada; o componente vai na camada gráfica |

## Biblioteca de componentes e efeitos

Procure primeiro em `$ATIVOS_DIR` (ou no caminho de `operacao.repositorio_ativos`) uma pasta de componentes e efeitos com prévia e manual; **peça publicada só usa efeitos da subpasta de aprovados**, e os "em avaliação" só entram em teste. Sem biblioteca, monte o componente do catálogo ([`catalogo-de-componentes.md`](catalogo-de-componentes.md)) e registre-o como candidato.

## Regras de retrabalho que valem em qualquer projeto

- Nenhum componente sobre outro: o rótulo-pill ocupa ~63 px de altura no vídeo 1080p; deixe respiro até o título.
- Fotossensibilidade: nunca mais de 3 trocas preto↔branco por segundo; um clarão por cena.
- Decida por escrito a regra de emoji em peça de produção e se o mascote/personagem pode aparecer em peça de dado (padrão: não; dado fica com o protagonismo).

## Sem o campo

- **Sem `marca.json`**: use a paleta neutra e avise; ofereça criar a identidade (skill `identidade-de-marca`).
- **Sem biblioteca de efeitos**: use só o catálogo e não publique efeito novo sem aprovação de `operacao.aprovacao`.
- **Sem `mercado.idioma`**: pergunte antes de escrever texto no componente.

## Metáforas e curadoria editorial

O método de metáfora e curadoria (relação visual que explica a tese; coleção numerada com critério e aplicação; grade estável; legenda complementar; CTA coerente; QA de feed, recorte e PDF completo) está em [`metaforas-e-curadoria.md`](metaforas-e-curadoria.md). Condicional: índice, colagem, textura e alternância de fundos. Não incorporar de uma referência externa: selos, fontes e cores próprias, obras prontas ou relatos do autor, quantidade fixa de páginas, promessa de alcance. O método não altera gerador, templates, export, publicação ou contratos de autorização. Nas capas fotográficas, títulos e rótulos ficam fora da imagem gerada.

## Padrões visuais por posição e substituição de cor

Consultar [estruturas, configurações e presets](estruturas-e-posicionamentos.md). Diretrizes antigas que fixavam 1080×1350 em todos os canais, proibiam emojis visuais ou fixavam todos os acentos na primária cedem a esses presets. Cards centralizam verticalmente o texto. Identidade, dados reais, legibilidade e publicação autorizada continuam obrigatórios.

Quando o usuário pedir outras cores ou cores complementares, substitua a cor primária nos elementos que a recebiam (linhas, contornos, títulos, nós, destaques, grafismos e efeitos) pela cor escolhida da paleta da marca. Preserve os fundos e a composição; fundo colorido exige pedido explícito. Confira o contraste do acento substituto. Logo e cores nativas dos emojis permanecem preservados.
