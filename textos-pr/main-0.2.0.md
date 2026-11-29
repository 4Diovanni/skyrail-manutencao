## Lançamento da versão 0.2.0 (Marco 2) na produção

Promove a `homologacao` para a `main`. O workflow **Homologação** passou no commit atual (run 46286187534): site, noindex, CSP, robots, bundle apontando para o Supabase de homol, Auth no ar e tela de login no celular.

### O que entra

- #40 pipeline de homologação e checagens de segurança no CI · #43 repetição das chamadas ao Supabase no teste de homol
- #41 Meu perfil (nome, RE e perfil) e menu da conta no PC
- #44 número da versão no app (0.2.0) e histórico de versões (CHANGELOG)
- #45 e #58 política de uso com aceite registrado (texto oficial do contratante, versão 1)
- #46 avisos na tela no lugar dos `alert()` e hora da última sincronização
- #47 formulário de relatório de erro (Anexo III) nas issues
- #48 telas carregadas sob demanda (login mais leve no 4G)
- #49 Content-Security-Policy gerada no build
- #50 testes das filas de envio e teste ponta a ponta no CI (com correção da fila da passagem)
- #54 Netlify sem previews de PR · #60 tela amigável quando uma tela não carrega

### Antes do merge (obrigatório)

Rodar a migração `supabase/migrations/0007_aceite_politica.sql` no **Supabase de produção**, depois de confirmada no de homologação. Sem a tabela `aceites_politica`, o app fica parado na tela "Não foi possível conferir o aceite da política de uso".

### Como foi testado

Cada PR acima tem os prints do celular (Pixel 5) e do PC (1280 px), feitos com servidor simulado e dados fictícios. CI completo verde (tipos, oxlint, 195 testes, build, RLS, segredos, ponta a ponta) e workflow Homologação verde no site de homol publicado.
