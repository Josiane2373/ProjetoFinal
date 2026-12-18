# Controle de Vencimentos – Legalização de Empresas

Aplicação web simples para acompanhar o vencimento dos documentos de legalização de empresas: **Alvará de Funcionamento**, **Alvará Sanitário**, **AVCB** e **Certificado Digital**.

Projeto Integrador Final do curso **Fundamentos de Git e GitHub (CEFET-MG)**.

**Site publicado:** https://josiane2373.github.io/ProjetoFinal

## O problema

Na rotina de legalização de empresas, cada cliente tem vários documentos com prazos diferentes. Quando um deles vence sem renovação, a empresa pode ser multada, ter o estabelecimento interditado ou ficar impedida de emitir notas fiscais. Controlar esses prazos em planilhas soltas ou de memória aumenta o risco de perder uma data.

## Funcionalidades

- Página inicial com a apresentação dos documentos acompanhados
- Painel para cadastrar documentos por empresa, com o cálculo automático dos dias restantes
- Status por cores: **em dia** (mais de 60 dias), **atenção** (até 60 dias) e **vencido**
- Filtro por status e resumo com a quantidade de documentos em cada situação
- Guia com a finalidade, o órgão responsável e a validade de cada documento

## Tecnologias

- HTML5
- CSS3
- JavaScript (sem bibliotecas externas)
- `localStorage` do navegador para guardar os cadastros
- GitHub Pages para a publicação

## Como usar

1. Acesse o site publicado ou abra o `index.html` no navegador.
2. Entre em **Painel de vencimentos**.
3. Preencha a empresa, o tipo de documento e a data de vencimento e clique em **Adicionar**.
4. Acompanhe o status de cada documento pelas cores.

Os dados ficam salvos apenas no navegador de quem usa. Nada é enviado para a internet.

## Estrutura do projeto

```
ProjetoFinal/
|-- index.html        # página inicial
|-- painel.html       # painel de vencimentos
|-- guia.html         # guia de documentos
|-- css/
|   |-- style.css     # estilos gerais
|   `-- painel.css    # estilos do painel e dos status
|-- js/
|   |-- painel.js     # cadastro, cálculo de prazos e filtros
|   `-- exemplos.js   # dados fictícios de demonstração
|-- README.md
`-- reflexao.md       # reflexão sobre o aprendizado no curso
```

## Fluxo de trabalho com Git

O projeto foi desenvolvido com o fluxo trabalhado no curso:

- **Issues** para planejar cada etapa
- uma **branch** por Issue (`feature/estrutura`, `feature/painel-vencimentos`, `feature/guia-documentos`)
- **Pull Requests** para integrar cada branch à `main`, fechando as Issues com `Closes #N`
- mensagens de commit no padrão **Conventional Commits**

## Aviso

Todas as empresas que aparecem no painel são **fictícias** e servem apenas para demonstração. Prazos de validade variam conforme o município, o estado e a atividade da empresa: sempre confirme com o órgão responsável.

## Autora

**Josiane Luiza da Silva**, profissional da área de legalização de empresas.
GitHub: [Josiane2373](https://github.com/Josiane2373)
