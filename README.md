BIBLIOTECA DOM ORIONE — VERSÃO 119
EDIÇÃO EM PORTUGUÊS BRASILEIRO

Esta versão mantém o acervo e as otimizações de abertura em celulares preservadas desde a v108 e aplica a Agenda Oficial 2027 da Província Nossa Senhora da Anunciação, com eventos correntes e próximos na página inicial e uma seção própria de consulta.

HISTÓRICO EDITORIAL PRESERVADO DA VERSÃO 118
- A versão anterior revisou a Carta 13, “Grande caridade no Senhor, união e concórdia: segredo de paz e de trabalho na vida comum”, nas páginas impressas 43–45 do Volume I.
- Foram preservadas as 12 notas explicativas e as chamadas correspondentes.

DESEMPENHO
- Mantém as otimizações de abertura, pesquisa e cache local introduzidas na v108.
- A versão do Service Worker foi atualizada para v119 para que os aparelhos instalados recebam o novo conteúdo.

CONTEÚDO DO PACOTE
- index.html: biblioteca interativa.
- manifest.webmanifest: identificação do aplicativo instalável.
- sw.js: funcionamento e atualização do armazenamento temporário.
- offline.html: página de contingência sem conexão.
- icon-192.png e icon-512.png: ícones do aplicativo.
- fontes/: documentos originais disponíveis para consulta, incluindo a agenda oficial 2027.
- agenda-2027.js: dados estruturados da programação oficial.
- NOTAS-DE-ATUALIZACAO-V119.md: registro da inclusão da agenda oficial 2027.
- NOTAS-EDITORIAIS-V118.md: registro da revisão editorial anterior.
- NOTAS-DE-ATUALIZACAO-V119.md: registro da inclusão da agenda oficial 2027.
- NOTAS-DE-DESEMPENHO-V108.md: histórico das otimizações preservadas.

PUBLICAÇÃO NO GITHUB PAGES
Envie o conteúdo deste pacote para a raiz publicada do repositório, mantendo a estrutura das pastas. Não coloque os arquivos dentro de uma pasta extra. O site deve ser servido por HTTPS.

Depois da publicação, abra a Biblioteca uma vez com internet e aguarde a atualização do Service Worker. Nas próximas aberturas, a página principal será servida primeiro pelo cache local.

IDIOMA
A interface, a navegação, os textos editoriais, as traduções, as notas e as instruções permanecem em português brasileiro. Expressões em espanhol, italiano ou latim são conservadas quando necessárias à identificação da fonte ou à explicação de uma escolha de tradução.

CATÁLOGO
320 registros: 177 cartas, 134 textos de obras, 7 textos de abertura, 1 relato e 1 último escrito.


## Agenda oficial 2027 (v119)

A navegação inclui a seção Agenda, com eventos correntes e próximos na página inicial, consulta por mês, busca e abertura do PDF oficial. Os dados estão em `agenda-2027.js`; o documento-fonte está em `fontes/agenda-oficial-2027.pdf`. O Service Worker inclui ambos no cache essencial.


ATUALIZAÇÃO V119
- Botão Agenda 2027 na navegação inferior, na página inicial e no leitor.
- Resumo automático dos eventos em andamento e dos próximos cinco eventos, conforme a data local do aparelho.
- Agenda mensal com busca, filtros e link para o PDF oficial.
- O PDF original e o arquivo de dados da agenda são incluídos no cache essencial para consulta offline.
