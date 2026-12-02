# Petrobras — Painel de Estudos (individual)

Aplicação estática para GitHub Pages, com banco SQLite local no navegador (SQLite WASM via sql.js).

## Publicar no GitHub Pages
1. Extraia o conteúdo deste ZIP.
2. Envie os arquivos `index.html`, `styles.css` e `app.js` para a raiz do repositório GitHub.
3. Em **Settings → Pages**, selecione a branch e a pasta raiz (`/root`).
4. Abra a URL publicada. Na primeira abertura, o edital será carregado automaticamente.

## Recursos
- Quadro Kanban: A fazer, Em andamento, Revisar e Concluído.
- Arrastar cartões entre colunas para alterar o status.
- Busca por qualquer parte do nome, disciplina ou bloco (ignora acentos e maiúsculas/minúsculas).
- Mapa de assuntos em balões clicáveis.
- Zoom de 125%.
- Controle de leitura, aulas, questões, anotações e pontuação.
- SQLite local no navegador, com exportação e importação de backup `.sqlite`.

## Armazenamento
Os dados ficam no navegador e dispositivo em que foram registrados. Para transportar ou guardar o progresso, use **Exportar banco SQLite** e depois **Importar banco SQLite** no outro navegador/dispositivo. O GitHub Pages não fornece backend nem sincronização automática entre dispositivos.

A biblioteca sql.js é carregada por CDN; a primeira abertura requer conexão com a internet.
