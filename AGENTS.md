# tarefas-360: instruções para agentes

Gerenciador de tarefas com quatro telas (quadro, linha do tempo, calendário e resumo). O app inteiro está em `index.html`: HTML, CSS e JavaScript puro, sem dependências e sem build.

Quem pediu provavelmente não programa. Responda no idioma da pessoa, sem jargão, e termine com o **link do app funcionando**, não com um arquivo local.

## Qual caminho seguir

| Você é | Entregue |
|---|---|
| Claude Code, ou outro Claude que publica artefatos | Artefato: seção 1 |
| Codex ou ChatGPT, com o Sites | Site no ChatGPT Sites: seção 2 |
| Outro agente, ou sem acesso a nenhum dos dois | Diga o que falta e abra o `index.html` no navegador. Avise que ali os dados ficam só naquele navegador |

Antes de publicar, nos dois casos, edite a seção 1 do script no `index.html`:

- `PROJETOS[].nome` com os projetos da pessoa. São sempre quatro: se ela disse menos, mantenha os nomes que sobrarem. Não mexa em `exemplo`.
- `PESSOAS[].nome`, se ela falou de equipe. São sempre três.
- `COMECA_NO = 'meu'`, para o app abrir vazio e na data de hoje, e não no exemplo.

Se a pessoa não disse os projetos, pergunte uma vez. Se ela não quiser escolher, publique com os que já estão lá. Não reescreva, não minifique e não redesenhe o app: publique o arquivo que está aqui.

## 1. Claude: publicar como artefato

1. Publique o `index.html` como um artefato **novo e privado**, com o título "Tarefas 360". Não crie um HTML seu nem um resumo do projeto.
2. Declare o banco de dados do artefato, com leitura e escrita só para o dono e os editores:

   ```json
   { "db": { "rules": [{ "path": "", "read": "admin", "write": "admin" }] } }
   ```

   Se a sua ferramenta recebe `capabilities` na publicação, mande junto. Se declara à parte, publique primeiro e declare em seguida.
3. Leia de volta o que ficou declarado e confirme que `db` está lá. Sem ele, o app avisa "Este artefato está sem banco de dados" e os dados se perdem.
4. Mande o link e peça para a pessoa guardar.

## 2. Codex: publicar no ChatGPT Sites

Siga o fluxo normal da skill `sites`, com estas diferenças. É um site com servidor próprio e banco D1, já pronto em `chatgpt-site/`. **Não use o modelo Vinext, não instale dependências e não publique como estático**: site estático não tem banco.

1. Crie a pasta do novo Site e copie para a raiz dela **tudo** de `chatgpt-site/`, com as pastas ocultas, mais o `index.html` já editado.
2. Registre o Site como privado e grave o `project_id` em `.openai/hosting.json`. Preserve `"d1": "DB"` e não acrescente `static`.
3. O único comando de build é `["node", "montar.mjs"]`. Ele junta a página com o servidor em `dist/server/index.js`.
4. Empacote e publique. A pasta `drizzle/` tem a migração que cria a tabela `dados`: ela precisa ir junto, sem alteração.
5. Mande o link e peça para a pessoa guardar.

O servidor separa os dados pelo cabeçalho `oai-authenticated-user-id`. Mantenha o Site privado ou com login: sem login, nada é salvo.

## 3. Atualizar um app que já está no ar

- Peça o link, se a pessoa não mandou. **Publique por cima do mesmo artefato ou Site**, nunca um novo: os dados moram nele.
- Parta do código que está **no ar**, e não deste repositório: a pessoa pode ter mudado coisas.
- No Claude, mantenha a declaração `db`. No Sites, mantenha o `project_id`, o `d1` e as migrações antigas.
- Antes de mudar o formato dos dados, faça o app converter o que já existe. Pode ser o ano inteiro de alguém.
- Depois do primeiro uso, os nomes de projetos e pessoas vêm dos **dados salvos**, e não de `PROJETOS` e `PESSOAS`. Para trocar, mude nos dados ou ensine os dois cliques no nome.

## Os dados

São um JSON só. No Claude, é o documento `app/dados` do banco do artefato. No Sites, é a coluna `conteudo` da tabela `dados`, uma linha por pessoa. No navegador, é a chave `meu-tarefas` do `localStorage`.

```json
{
  "projetos": ["Trabalho", "Clientes", "Pessoal", "Finanças"],
  "pessoas": ["Você", "Pessoa 2", "Pessoa 3"],
  "tarefas": [{
    "id": "t1", "titulo": "Enviar proposta", "projeto": 1, "coluna": 1, "pessoa": 0,
    "inicio": "2027-01-04", "entrega": "2027-01-08",
    "etapas": [{ "texto": "Escopo", "feita": false }], "capa": true
  }]
}
```

- `projeto` (0 a 3) e `pessoa` (0 a 2) são posições nas listas. `coluna`: 0 Ideias, 1 A fazer, 2 Fazendo, 3 Feito.
- `inicio` e `entrega` são textos AAAA-MM-DD, e `inicio` nunca passa de `entrega`.
- `id` é único e não muda. A ordem da lista é a ordem dos cartões na coluna.
- Todos os campos são obrigatórios. `etapas` pode ser `[]`.

No Claude, se a pessoa pedir para criar, mover ou concluir tarefas, leia o documento, mude só o necessário e grave com a versão que você leu. O app aberto se atualiza sozinho. Se o documento não existir, a pessoa ainda não mexeu no app: monte um com o formato acima.

## Onde mudar no código

O script tem seções numeradas. Procure por `=====`.

| Pedido | Onde |
|---|---|
| Projetos, pessoas, colunas e como o app abre | Seção 1 |
| Cores do app | As quatro variáveis em `:root` |
| Onde salva | `cofre`, seção 3. Mude só se for necessário |
| Capas dos cartões | `desenhaCapa`, seção 5 |
| Posição dos cartões em cada tela | `LUGARES`, seção 6 |
| Títulos, dias, linhas e números de cada tela | `CENARIOS`, seção 7 |
| O que o campo de nova tarefa entende | `criaTarefa`, seção 9 |
| Painel da tarefa | `escrevePainel`, seção 9 |
| Tarefas do exemplo | `criaExemplo`, seção 11 |

O palco tem sempre 1440 x 900, e `--escala` ajusta ele à janela. É o mesmo cartão nas quatro telas: `LUGARES` diz onde ele fica, e o CSS anima o caminho.

## Limites

- São 4 projetos, 3 pessoas e 4 colunas. Para mudar a quantidade, reveja as medidas da seção 6, o resumo na seção 7, a capa na seção 5 e os botões do painel.
- O documento do Claude aceita até 256 KB. Dá para centenas de tarefas. O botão Limpar esvazia a coluna Feito.
- Não há versão para celular. Se a pessoa pedir, crie um layout próprio para tela estreita: encolher o palco não resolve.

## Antes de dizer que terminou

Se você consegue abrir o app publicado, crie uma tarefa, arraste para outra coluna, passe pelas quatro telas e recarregue a página: a tarefa tem que continuar lá. Apague a tarefa de teste. Se não consegue abrir, diga isso e peça para a pessoa fazer esse teste.
