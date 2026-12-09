<h1 align="center">Hit &amp; Clean</h1>

<p align="center">
  <b>Um pack de cenas para o <a href="https://github.com/marmottajr/habblaud">Habblaud</a>.</b><br>
  Encerre um agente no seu escritório em pixel art e veja um matador atirar nele e um limpador esfregar o chão.
</p>

<p align="center"><a href="README.md">English</a> · <b>Português</b></p>

<p align="center">
  <a href="https://atomosdovini.github.io/office-hit-pack/"><b>Landing page (demo animada)</b></a> ·
  <a href="#instalar">Instalar</a> ·
  <a href="#faq">FAQ</a>
</p>

<p align="center">
  <img alt="Habblaud 1.0.7" src="https://img.shields.io/badge/Habblaud-1.0.7-4aa8e8">
  <img alt="Agentic Office 1.0.3" src="https://img.shields.io/badge/Agentic%20Office-1.0.3-f08a3c">
  <img alt="Node 22.12+" src="https://img.shields.io/badge/node-%E2%89%A522.12-5fa04e">
  <img alt="MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-lightgrey">
</p>

---

## O que faz

Quando você aperta **Encerrar** num agente do seu escritório Habblaud, o personagem não sai mais só de elevador:

1. O personagem fica parado onde está.
2. **Um matador** sai do elevador, corre até ele, mira e atira. Clarão no cano, "BANG!", o sangue jorra.
3. O personagem cai e some. **Uma poça de sangue** fica no chão.
4. O matador sopra o cano e vai embora.
5. **Uma van de limpeza** entra pela rua e estaciona. **O limpador** entra, sobe de elevador, esfrega cada poça (elas encolhem
   enquanto ele trabalha), volta para a van e a van vai embora.

A sessão real continua encerrando **na hora**. A cena é só o que você vê no navegador.

### Bom saber
- Funciona em **todo botão de encerrar** (janela do terminal e abas).
- Várias execuções seguidas: um tiro por alvo, uma poça cada, e **uma van só** limpa tudo.
- A sala do último agente **fica acesa** até o chão ficar limpo, e só então segue o fluxo normal.
- Aba oculta, avanço rápido ou encerrar que falha: a cena é descartada e nada fica preso.
- 100% no navegador: **nenhuma chamada nova de rede**, nenhum token a mais.
- 6 testes de cenário incluídos; typecheck limpo.

## Instalar

### Opção 1 · Peça para o seu agente (recomendado)
Cole isto no Claude Code (ou outro agente de código) aberto na pasta do seu Habblaud:

> Instale o pack Hit & Clean neste Habblaud. Clone https://github.com/atomosdovini/office-hit-pack, leia o README e rode o `install.mjs` dele nesta pasta, primeiro com `--check`. Pergunte quais nomes eu quero para o matador e o limpador (padrão Dwight e Creed), depois instale, rode `npm run build`, reinicie o servidor e me avise para recarregar a aba com Ctrl+Shift+R. Não mude mais nada.

### Opção 2 · Manualmente
Você precisa de **Node ≥ 22.12**, **git** e um checkout git do Habblaud.

```bash
git clone https://github.com/atomosdovini/office-hit-pack
cd office-hit-pack

node install.mjs ~/habblaud --check      # teste: confere o patch, não altera nada
node install.mjs ~/habblaud              # instala (atores: Dwight e Creed)

cd ~/habblaud && npm run build && npm start
```

Depois **recarregue a aba do navegador com Ctrl+Shift+R**: uma aba aberta antes da instalação continua com o código antigo.
Para usar: clique no personagem → Abrir terminal → **Encerrar** → Confirmar.

### Escolha os seus atores
```bash
node install.mjs ~/habblaud --matador Ana --limpador Beto
```
A landing page tem um formulário que monta esse comando para você.

### Desfazer
```bash
node install.mjs ~/habblaud --uninstall
```

### Versões suportadas
| Projeto | Versão | Commit |
|---|---|---|
| Habblaud | v1.0.7 | `3a3d32f` |
| Agentic Office (fork) | v1.0.3 | `0ebe5d6` |

O instalador detecta qual patch serve. Em outra versão, o `--check` avisa e não altera nada; abra uma issue com a sua versão.

## O que o instalador muda

Ele aplica um patch simples com `git apply` (leia em [`patches/`](patches/)) e grava um pequeno `.hit-pack.json` para poder se desfazer.
Nada é baixado e nada mais roda.

| Arquivo | Mudança |
|---|---|
| `client/src/world/sim/hit.ts` | **novo**: a cena (marcas, alvos, matador, poças, van, limpador) |
| `client/src/world/render/hit-fx.ts` | **novo**: poça, arma com clarão, esfregão e balde, sprite da van |
| `client/src/world/sim/hit.test.ts` | **novo**: 6 testes de cenário |
| `sim.ts`, `renderer.ts`, `particles.ts`, `character.ts` | pequenos ganchos: partículas de sangue, corpo caído, gancho no planejamento de saída |
| `ui/pty.ts`, `ui/ptyapi.ts`, `ui/index.ts`, `world/api.ts`, `world/index.ts` | marca o agente logo antes do **Encerrar** |
| `server/http/pty.ts`, `server/pty/manager.ts` | campo opcional `resume` no `POST /api/pty` |

## Ajustes
As constantes ficam no topo de `client/src/world/sim/hit.ts` (quanto dura a marca, tempo do corpo, da limpeza, velocidade da van).
A arte em pixel está em `render/hit-fx.ts`. Faça o build de novo depois de mudar.

## FAQ

**Gasta token ou mexe nas minhas sessões?** Não. Só anima o que o navegador mostra; encerrar manda o mesmo pedido que o escritório já mandava.

**Já mexi no código do Habblaud. Vai quebrar?** Se as suas mudanças tocarem as mesmas linhas, o `--check` falha e nada é alterado.
Dá para aplicar na mão com `git apply --3way` e resolver os conflitos. O `--uninstall` só funciona se esses arquivos
ainda estiverem como o instalador deixou.

**A cena não aconteceu.** Faça o build e reinicie; recarregue a aba (Ctrl+Shift+R); use o **Encerrar** da janela ou da aba do
terminal. Em sessões de teste, use uma pasta que o Claude já confia, senão ele fica no aviso de confiança e o personagem
nem chega ao escritório.

**Windows?** O instalador é um script Node sem dependências, então deve rodar onde houver Node e git; só testei no Linux.

## Créditos e licença

MIT. Este pack é derivado do **[Habblaud](https://github.com/marmottajr/habblaud)**, de Márcio Junior (também MIT).
Feito por fã; sem afiliação com o Habblaud ou qualquer série. Violência fictícia em pixel art.
