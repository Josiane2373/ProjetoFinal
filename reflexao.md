# Reflexão sobre o curso de Git e GitHub

## Ponto de partida

Comecei o curso sem nunca ter usado Git. Na primeira atividade, até instalar o programa e escolher as opções do instalador foi um desafio. Também aprendi que, no terminal, cada detalhe importa.

## O que foi mais difícil

- **Digitar os comandos com precisão.** Vários erros meus foram de digitação: `conf` no lugar de `config`, `gir` no lugar de `git`, `--online` no lugar de `--oneline`, um espaço a mais em `-- global`. Aprendi a ler a mensagem de erro com calma, porque quase sempre ela mostra exatamente o que está errado.
- **Aspas e o terminal "travado".** Ao abrir uma aspa simples e fechar com aspa dupla, o terminal ficou esperando o fim do comando. Entendi o que significa o `>` no começo da linha e que o `Ctrl+C` cancela o comando.
- **Resolver o conflito de merge.** Ver as marcações `<<<<<<<`, `=======` e `>>>>>>>` no arquivo assustou no começo. Depois entendi que o Git só está pedindo para eu decidir o que fica.

## O que mais aprendi

- O ciclo `git add` → `git commit` e a diferença entre a área de trabalho, o *staging* e o repositório.
- Que dá para errar com segurança: `git restore` descarta alterações, `git commit --amend` corrige a última mensagem e `git revert` desfaz um commit sem apagar o histórico.
- A conexão com o GitHub por chave SSH e os comandos `push` e `pull` para manter o computador e o GitHub sincronizados.
- O trabalho com branches, merges e, neste projeto, Issues e Pull Requests para organizar cada etapa.
- O padrão Conventional Commits, que deixa o histórico fácil de entender.
- O GitHub Pages, que transformou meus arquivos em um site público.

## Relação com o meu trabalho

Trabalho com legalização de empresas, e por isso escolhi um controle de vencimentos de alvarás, AVCB e certificado digital como tema do projeto final. Percebi que o Git tem uma ideia parecida com a do meu dia a dia: manter um registro de cada mudança, saber quem fez o quê e quando, e poder voltar atrás com segurança.

## Próximos passos

Quero continuar melhorando o painel, por exemplo com exportação para planilha e alertas por e-mail, e usar o Git para versionar outros documentos e projetos.
