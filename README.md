# componentes-visuais-layout

> Skill para agentes de IA (Claude Code, Codex, Antigravity e outros que leem `SKILL.md`) · grupo **Design e visual**
> Autor: **Dionatha Rodrigues - Club Martech** · licença MIT

Adiciona componentes reutilizáveis aos layouts de vídeos e peças estáticas: vidro, estados (antes e depois, progresso, certo e errado), cards, bento, fluxos entre sistemas e conversas, cada um com função narrativa, tokens da identidade, estado ou tempo e prova renderizada. Entra antes de especificar a composição gráfica de vídeo, infográfico, carrossel ou capa com camada gráfica.

**Quando usar.** Use para "componente no vídeo", "card no slide", "bento", "efeito de vidro", "mostra o fluxo", "tela de conversa", "antes e depois".

**Quando não usar.** NÃO use para componente web interativo (`threejs-componentes`, `ferramentas-html`) nem para definir marca (`identidade-de-marca`).

Funciona para qualquer empresa, nicho, mercado e país: o que é do seu negócio vem da configuração abaixo,
não do texto da skill.

## Como usar

1. Informe a posição de publicação (blog, story, feed, carrossel, banner, vídeo) e o conteúdo da peça.
2. A skill consulta estruturas, medidas e zonas seguras por posição e escolhe o componente certo.
3. Para auditar uma página existente, cole scripts/auditar-dom.js no console do navegador e leve o resultado à skill.
4. Revise cada estado (vazio, carregando, erro, texto longo) antes de dar a peça por pronta.

## Exemplo

**Pedido ao agente:**

> Quero o layout de um banner de topo para o blog de uma loja de bicicletas em Bogotá, que também funcione como story.

**O que você recebe:**

Duas proporções (horizontal de blog e 1080x1920 de story) com zonas seguras marcadas, hierarquia título > prova > botão, tamanhos mínimos de texto para celular, e checklist de conferência (corte, contraste, sobreposição) por estado.

## O que vem no repositório

```
SKILL.md
references/
  auditoria-web.md
  catalogo-de-componentes.md
  configuracoes-video.json
  configuracoes-visuais.json
  contexto-do-projeto.md
  design-em-video.md
  estruturas-e-posicionamentos.md
  interface.md
  medido-e-julgamento.md
  metaforas-e-curadoria.md
  revisao-por-estado.md
scripts/
  auditar-dom.js
```

## Configuração

## Contexto do projeto

A skill se adapta ao seu negócio, mercado e país pelo arquivo `CONTEXTO-DO-PROJETO.md` na raiz do projeto
(ou o caminho em `CONTEXTO_PROJETO`). O modelo completo vem neste repositório
(`CONTEXTO-DO-PROJETO.modelo.md`); a skill lê só os campos abaixo. Se faltar algum, o agente pergunta só o que
a tarefa precisa e oferece gravar — nunca inventa.

| Campo | O que é / exemplo |
| --- | --- |
| `marca.nome` | Empresa Exemplo |
| `marca.config_visual` | caminho do `marca.json` (paleta, fontes, logo) |
| `marca.tom_de_voz` | ex.: direto e próximo; técnico e sóbrio; divertido |
| `mercado.idioma` | ex.: pt-BR, pt-PT, es-MX, en-US |
| `canais.ativos` | site, blog, e-mail, Instagram, LinkedIn, YouTube, WhatsApp, comunidade, mídia paga… |
| `operacao.repositorio_ativos` | onde ficam imagens, vídeos, sons (ver `ATIVOS_DIR`) |
| `operacao.aprovacao` | quem aprova antes de publicar |
| `operacao.regras_do_projeto` | arquivo de regras/guardrails do projeto, se houver |

Detalhes, exemplos e o que acontece sem cada campo: `references/contexto-do-projeto.md` dentro da skill.

### Variáveis de ambiente

Esta skill **não lê variável de ambiente**.

## Identidade visual (`marca.json`)

Os scripts e modelos visuais leem cores, fontes e logo do `marca.json` (caminho em `MARCA_CONFIG`; padrão
`marca.json` na raiz do projeto). Sem ele, usam uma paleta neutra e avisam. Partida: `marca.exemplo.json`
deste repositório. Para criar a identidade do zero, use a skill
[`identidade-de-marca`](https://github.com/clubmartech/skill-identidade-de-marca).

## Requisitos

**Programas de linha de comando**

- `node` — Node 20+ (`brew install node`)

## Instalação

```bash
gh repo clone clubmartech/skill-componentes-visuais-layout
cd skill-componentes-visuais-layout
./instalar.sh                                  # Claude Code, para você (~/.claude/skills)
./instalar.sh claude --projeto ~/meu-projeto   # só num projeto (recomendado: já prepara o contexto)
```

Outros agentes: `./instalar.sh codex` (`~/.agents/skills`), `./instalar.sh antigravity`
(`~/.antigravity/skills`) ou `./instalar.sh todos`. Qualquer agente que leia `SKILL.md` com frontmatter
`name` + `description` funciona: copie a pasta da skill para onde ele procura skills.

Versão já instalada é guardada ao lado como `.<nome>.antes-<data>`; nada é apagado.

Com `--projeto`, o instalador também cria no projeto o `CONTEXTO-DO-PROJETO.md` (a partir do modelo) e o
`marca.json` (a partir do exemplo), **só se ainda não existirem**. Preencha os dois com os dados do seu negócio.

Depois, abra uma sessão nova do agente.

## Como conferir

1. Abra uma sessão nova e peça algo que case com "Quando usar".
2. O agente deve carregar a skill `componentes-visuais-layout` (no Claude Code, `/skills` lista as instaladas).
3. Rode um script com `--help` para conferir dependências e variáveis antes do uso real.

## Skills relacionadas

Da mesma suíte (cada uma tem repositório próprio e todas estão em [`Skills`](https://github.com/clubmartech/Skills)). Sem elas, esta skill funciona e só não encaminha:

- [`carrossel`](https://github.com/clubmartech/skill-carrossel)
- [`ferramentas-html`](https://github.com/clubmartech/skill-ferramentas-html)
- [`identidade-de-marca`](https://github.com/clubmartech/skill-identidade-de-marca)
- [`imagens-de-destaque`](https://github.com/clubmartech/skill-imagens-de-destaque)
- [`infograficos`](https://github.com/clubmartech/skill-infograficos)
- [`producao-de-video`](https://github.com/clubmartech/skill-producao-de-video)
- [`roteador-de-skills`](https://github.com/clubmartech/skill-roteador-de-skills)
- [`roteiro-motion-design`](https://github.com/clubmartech/skill-roteiro-motion-design)
- [`threejs-componentes`](https://github.com/clubmartech/skill-threejs-componentes)

---

**Autor:** Dionatha Rodrigues - Club Martech · [clubmartech.com.br](https://clubmartech.com.br) · Licença [MIT](LICENSE): use, adapte e redistribua mantendo o aviso de copyright.
