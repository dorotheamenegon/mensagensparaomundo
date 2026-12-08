BIBLIOTECA DOM ORIONE — VERSÃO 108
OTIMIZAÇÃO DE ABERTURA EM CELULARES

O QUE FOI MELHORADO
1. A abertura do aplicativo passou a usar primeiro a cópia local da página principal. Assim, depois que o aplicativo estiver instalado e tiver sido aberto uma vez com conexão, uma nova abertura não precisa esperar a resposta do servidor.
2. A atualização do conteúdo continua sendo verificada pelo Service Worker, em segundo plano, quando uma nova versão é publicada.
3. O índice completo de pesquisa deixou de ser montado durante a abertura. Os registros são preparados para pesquisa somente quando necessário.
4. O mecanismo de pesquisa passou a guardar apenas as palavras normalizadas durante a indexação. O mapa detalhado de caracteres, usado para destacar o trecho encontrado, é calculado somente no trecho que será exibido.
5. As fontes externas deixaram de bloquear a primeira apresentação da página. A aparência inicial usa as fontes alternativas disponíveis e troca para as fontes escolhidas quando elas terminam de carregar.
6. O Service Worker inicia sua verificação assim que o documento é montado, sem esperar pelo carregamento das fontes externas.

O QUE FOI PRESERVADO
- Os 320 registros do catálogo.
- As cartas, os relatos, as notas e a classificação de autores.
- Os quatro documentos PDF e a transcrição de referência disponíveis.
- A identidade visual e a interface em português brasileiro.
- Os favoritos, o progresso de leitura e as preferências locais.

OBSERVAÇÃO
Na primeira abertura após a atualização, o navegador precisa receber a nova versão. Depois que o Service Worker v108 estiver ativo e a página tiver sido armazenada, as próximas aberturas devem usar a cópia local. A primeira pesquisa após abrir a versão pode exigir a preparação dos índices; os resultados ficam guardados em memória durante a sessão.
