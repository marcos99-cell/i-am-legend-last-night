# I AM LEGEND: LAST NIGHT

Jogo independente de sobrevivência top-down inspirado na atmosfera do livro *Eu Sou a Lenda*, de Richard Matheson. Projeto não oficial, sem vínculo com o autor ou editoras.

## Executar localmente
O jogo usa Excalibur.js via CDN. Como os módulos ES precisam de servidor HTTP, não abra `game.html` diretamente pelo sistema de arquivos.

```bash
python -m http.server 8000
```
Acesse `http://localhost:8000`.

## Publicar no GitHub Pages
1. Crie um repositório público chamado `i-am-legend-last-night`.
2. Envie os arquivos deste projeto para a raiz da branch `main`.
3. Em **Settings → Pages**, escolha **GitHub Actions** ou **Deploy from a branch**, branch `main`, pasta `/ (root)`.
4. Salve. O site ficará disponível em `https://SEU-USUARIO.github.io/i-am-legend-last-night/`.

## Tecnologias
- Excalibur.js 0.30.4 (motor de jogo)
- JavaScript ES modules, HTML5 e CSS
- GitHub Pages para hospedagem

## Assets e direitos
Os elementos visuais do jogo são desenhados proceduralmente em tempo de execução com formas vetoriais e cores (prédios, jogador, criaturas, projéteis, itens e vegetação). Não foram incorporados arquivos de terceiros. Se forem adicionados assets do itch.io futuramente, registrar aqui o link, autor, licença e atribuição exigida.

## Controles
- WASD: mover
- Setas: mirar
- Espaço ou clique: atirar
- E: coletar suprimentos
- Shift: correr
- P: pausar

## Estrutura
- `index.html`, `site.css`: site institucional
- `game.html`, `game.css`, `game.js`: jogo
- `docs/cronograma-gantt.csv`: tarefas e datas para o planejamento
- `docs/PROJECT_BOARD.md`: configuração sugerida do GitHub Projects

## Estado atual
Build inicial jogável em desenvolvimento. O projeto não deve ser apresentado como versão final sem teste em navegadores, ajustes de balanceamento e validação de controles.
