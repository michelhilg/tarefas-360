<p align="center">
  <img src="imagens/tarefas-360.gif" alt="Uma tarefa vai para a coluna Feito, e os cartões viram linha do tempo, calendário e resumo" width="100%">
</p>

# tarefas-360

Um gerenciador de tarefas com quatro telas: quadro, linha do tempo, calendário e resumo. São sempre as mesmas tarefas. Quando você troca de tela, os cartões andam até o lugar novo.

**Você não instala nada na mão.** Passa o link deste repositório para o Claude Code ou para o Codex, e ele devolve o app pronto num link só seu: um **artefato** no Claude ou um **site** no ChatGPT. É lá que você usa, e é por lá que você pede mudanças.

## Instale com o seu agente

### Claude Code → artefato

Cole isto no Claude Code:

```text
Clona https://github.com/michelhilg/tarefas-360 e lê o AGENTS.md.
Publica o app como um artefato privado na minha conta, com o banco de dados ligado.
Meus projetos são: [até 4 projetos].
No fim, me manda o link.
```

Precisa de um plano pago do Claude e do Claude Code conectado à sua conta com `/login` ([requisitos](https://code.claude.com/docs/en/artifacts#availability)).

### Codex → ChatGPT Sites

Cole isto no Codex, no app do ChatGPT para computador:

```text
@Sites Clona https://github.com/michelhilg/tarefas-360 e lê o AGENTS.md.
Publica o app como um site privado na minha conta, com o banco de dados ligado.
Meus projetos são: [até 4 projetos].
No fim, me manda o link.
```

Precisa de um plano do ChatGPT com o Sites liberado ([quem tem acesso](https://help.openai.com/en/articles/20001339)). Depois de 31 de janeiro de 2027, a hospedagem passa a usar a cota mensal do plano ([custos](https://learn.chatgpt.com/docs/sites/usage-and-cost)).

### Depois de instalar

Guarde o link nos favoritos e abra no **computador**: o app foi desenhado para tela grande, e no celular fica pequeno.

## Atualize pelo agente

O link continua o mesmo e os seus dados ficam onde estão. Mande o link do seu app junto com o pedido:

```text
Atualiza o meu Tarefas 360: [link do seu app]
Lê o AGENTS.md de https://github.com/michelhilg/tarefas-360 antes.
Quero: [o que mudar]
Mantém o mesmo link e os meus dados.
```

Algumas ideias:

- "Cria uma versão que funcione bem no celular."
- "Põe um botão que baixa uma cópia das minhas tarefas."
- "Cria tarefas que se repetem toda semana."
- "Deixa eu ter 6 projetos em vez de 4."

No Claude, você também pode mandar as tarefas direto: "Coloca no meu Tarefas 360 [link] as tarefas desta reunião: [anotações]".

## O que tem nele

| Tela | O que mostra | O que dá para fazer |
|---|---|---|
| **Quadro** | Ideias, A fazer, Fazendo e Feito | Arrastar os cartões entre as colunas |
| **Linha do tempo** | Duas semanas, com as tarefas em barras | Arrastar uma barra para mudar as datas |
| **Calendário** | Quatro semanas, pelo dia da entrega | Arrastar para outro dia |
| **Resumo** | O que foi entregue por projeto e quem está com o quê | Ver onde o trabalho está parado |

![A linha do tempo, com as tarefas em barras por projeto](imagens/linha.png)

![O resumo, com um bloco por tarefa e a carga de cada pessoa](imagens/resumo.png)

**Crie escrevendo uma frase.** No campo de cima, `gravar reel sexta #Vídeos @Ana` já vira uma tarefa com prazo, projeto e pessoa. Também funcionam "hoje", "amanhã" e datas como `28/12`.

**Clique num cartão** para mudar título, datas, pessoa, etapas e capa.

## Deixe com a sua cara

**Projetos e pessoas:** dê dois cliques no nome de um projeto, no menu, ou no nome de uma pessoa, no Resumo. Escreva o novo e aperte Enter.

**Cores e o resto:** peça para o agente. As cores do app ficam no começo do `index.html`, e as dos projetos, na lista `PROJETOS`.

## Onde ficam os seus dados

| Onde o app está | Onde os dados ficam |
|---|---|
| Artefato do Claude | No banco de dados do próprio artefato, na sua conta do Claude |
| ChatGPT Sites | No banco de dados do site, na sua conta do ChatGPT |
| Arquivo `index.html` aberto no computador | Só naquele navegador |

- Nos dois primeiros, você abre o link em outro computador e está tudo lá.
- O app nasce privado. Se você compartilhar o link no Claude, só quem você colocar como editor vê os seus dados.
- **Apagar o artefato ou o site apaga os dados junto.**
- Nada passa por mim. A única coisa que o app busca fora são as letras, no Google Fonts.

## Atalhos

| Tecla | O que faz |
|---|---|
| N | Escrever uma tarefa nova |
| 1, 2, 3 e 4 | Trocam de tela |
| ← e → | Andam duas semanas, na linha do tempo e no calendário |
| Esc | Fecha a tarefa aberta |
| M | Troca entre o exemplo e o seu |
| F | Tela cheia, quando o navegador deixa |
| H | Esconde o botão do exemplo e o cursor, para gravar a tela |

No exemplo, **Enter** faz a próxima ação, **A** roda tudo sozinho e **0** volta ao começo.

## Licença

[MIT](LICENSE): pode usar, mudar e compartilhar.

Feito por [@michelhilg](https://instagram.com/michelhilg).
