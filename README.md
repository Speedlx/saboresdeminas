# Sabores de Minas

Site sobre a culinária mineira, com páginas de início, história e catálogo de pratos.

## Páginas e arquivos

- `index.html`: apresentação, pratos típicos e formulário de contato.
- `historia.html`: conteúdo sobre a história e as tradições da culinária mineira.
- `catalogo.html`: catálogo com busca, filtros, detalhes e favoritos.
- `style.css`: aparência, variáveis de cores, tema claro/escuro e responsividade.
- `app.js`: menu responsivo, tema e validação do formulário.
- `catalogo.js`: leitura do JSON, criação dos cartões, filtros e janela de detalhes.
- `dados.json`: dados dos pratos.
- `imagens/`: imagens utilizadas no site.

## Catálogo em JSON

O arquivo `dados.json` reúne 12 itens da culinária mineira. Cada item possui identificador, nome, categoria, tempo de preparo, indicação de tradição, ingredientes, tags, localização e foto. A página `catalogo.html` carrega os dados usando `fetch` e `async/await`.

## Funcionalidade extra

**Favoritos:** é possível marcar e desmarcar pratos como favoritos. A escolha fica salva no `localStorage` do navegador, mesmo depois de fechar e abrir a página.

## Recursos da Atividade 4

- Menu responsivo com `aria-expanded`, `aria-controls` e `hidden`.
- Tema claro/escuro controlado pelo atributo `data-tema` e salvo no `localStorage`.
- Cartões gerados a partir do JSON, com informações em atributos `data-*`.
- Filtros por categoria usando `dataset` e classe `ativo`.
- Janela `<dialog>` com imagem e texto atualizados por `setAttribute`.
- Formulário com `required`, `pattern`, `minlength`, `aria-invalid` e mensagens na página.

## Publicação

- Repositório: https://github.com/Speedlx/saboresdeminas
- GitHub Pages: https://speedlx.github.io/saboresdeminas/

## Prints 

![página home](image.png)
![história](image-1.png)
![catálogo](image-2.png)