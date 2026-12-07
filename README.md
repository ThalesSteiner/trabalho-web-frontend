# Trabalho Web - Frontend de Gestão de Mercados de Condomínio

Aplicação web desenvolvida com **React**, **TypeScript** e **Vite** para administrar mercados de condomínio, consumindo a [API REST desenvolvida na P1](https://github.com/ThalesSteiner/Trabalho-Web). O sistema reúne gerenciamento de usuários, lojas, itens, fornecedores, compras, estoque, preços, promoções, vendas, pagamentos, notas fiscais, despesas e relatórios.

## Requisitos do Trabalho

| Requisito Obrigatório | Implementação no Projeto |
| --- | --- |
| Frontend com React ou Next.js | Aplicação desenvolvida com React, TypeScript e Vite. |
| Login com JWT | Autenticação integrada à API, com envio automático do token Bearer nas requisições. |
| Rotas Protegidas | Redirecionamento para o login quando o usuário não está autenticado e restrição de acesso por perfil. |
| CRUD das Entidades | Interfaces de cadastro, consulta, edição e exclusão conforme as operações disponíveis na API. |
| Tratamento de Status Codes | Tratamento das respostas HTTP e apresentação das mensagens de erro retornadas pela API. |
| Layout Comum com Menu | Layout compartilhado com menu lateral e rodapé. |
| Carregamento, Lista Vazia e Erros | Exibição dos estados de carregamento, ausência de registros e falhas nas requisições. |
| Filtros e Paginação | Listagens com filtros, busca e navegação entre páginas. |
| Validação de Formulários | Validação dos campos antes do envio e tratamento das validações do backend. |
| Componentização | Uso de componentes autorais reutilizáveis de pequeno, médio e grande porte, além de componentes específicos de cada módulo. |

## Componentização

A aplicação é organizada em páginas, componentes, hooks e services, separando a interface, o gerenciamento de estado e a comunicação com a API.

| Porte | Exemplos de Componentes |
| --- | --- |
| Grande | `DataTable` e `FormBuilder` |
| Médio | `FormModal`, `FilterBar` e `Sidebar` |
| Pequeno | `ConfirmDialog`, `StatusBadge`, `PriceTag` e `AcoesLinha` |


## Organização do Frontend

- `pages/` — Composição das telas a partir de componentes e hooks.
- `components/` — Componentes de interface que recebem dados e funções por props.
- `services/` — Comunicação com a API, organizada por entidade.
- `data/` — Tipos e mapeamentos dos dados recebidos da API para a interface.
- `lib/api/` — Instância do Axios, configuração da baseURL, envio do token e tratamento do status `401`.
- `hooks/`, `contexts/`, `layouts/` e `routes/` — Lógica reutilizável, estado global, layout e controle de acesso.
