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

## Funcionalidades do Sistema

- *Dashboard e relatórios:* visualização de indicadores e consultas de estoque.
- *Usuários, lojas e itens:* gerenciamento dos cadastros e consulta ao catálogo.
- *Fornecedores e pedidos de compra:* gerenciamento dos fornecedores e das compras de mercadorias.
- *Estoque:* consulta de movimentações, quantidades e lotes.
- *Preços e promoções:* gerenciamento de preços, histórico de valores e campanhas promocionais.
- *Vendas, pagamentos e notas fiscais:* gerenciamento e consulta dos registros comerciais.
- *Custos e categorias de custo:* gerenciamento de despesas, classificação e consultas financeiras.

## Autenticação, Perfis e Permissões

- *Autenticação JWT:* gerenciamento da sessão pelo AuthProvider e envio do token por interceptador do Axios.
- *Proteção de rotas:* uso do componente ProtectedRoute para controlar o acesso às páginas.
- *Controle por perfil:* restrição de páginas conforme o perfil do usuário autenticado e adaptação das opções do menu lateral.
- *Sessão inválida:* tratamento do status 401, com remoção do token e redirecionamento para o login, exceto nas requisições de login.

## Tecnologias Utilizadas

- *React & TypeScript* — Componentes e desenvolvimento da interface.
- *Vite* — Ambiente de desenvolvimento e build.
- *React Router* — Navegação e proteção de rotas.
- *Axios* — Comunicação com a API REST.
- *Tailwind CSS e shadcn/ui* — Estilização e componentes de interface.
- *Lucide React* — Ícones.
- *date-fns e React DayPicker* — Manipulação e seleção de datas.
- *Oxlint e Prettier* — Análise estática e padronização do código.
- *Vercel* — Publicação da aplicação ([Frontend](https://trabalho-web-frontend-gamma.vercel.app/)).

## Integrantes do Grupo

- Daniel da Costa Carvalho
- Isabela Rezende
- Iuri Sajnin
- Pedro Favato
- Thales Steiner
