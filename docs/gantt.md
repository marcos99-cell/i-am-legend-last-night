# Gantt — I AM LEGEND: LAST NIGHT

> Janela planejada: 08 a 27 de dezembro de 2026. As datas são uma proposta de execução; atualize o status conforme o trabalho real avançar.

```mermaid
gantt
    title LAST NIGHT — Plano de desenvolvimento
    dateFormat YYYY-MM-DD
    axisFormat %d/%m
    section Planejamento
    Conceito e escopo                  :done, a1, 2026-12-08, 1d
    Repositório e estrutura            :a2, 2026-12-08, 1d
    section Jogo
    Configurar Excalibur               :a3, 2026-12-09, 1d
    Jogador e movimentação             :a4, 2026-12-09, 2d
    Cenário e colisões                 :a5, 2026-12-10, 2d
    Mira e disparo                     :a6, 2026-12-12, 1d
    IA dos inimigos                    :a7, 2026-12-13, 3d
    Vida e dano                        :a8, 2026-12-15, 1d
    Coleta de recursos                 :a9, 2026-12-16, 1d
    Ciclo dia/noite                    :a10, 2026-12-17, 2d
    HUD, menus e pausa                 :a11, 2026-12-18, 2d
    section Site e publicação
    Site oficial responsivo            :a12, 2026-12-20, 2d
    Testes e correções                 :a13, 2026-12-22, 2d
    Polimento e balanceamento          :a14, 2026-12-24, 1d
    Publicar GitHub Pages              :milestone, m2, 2026-12-25, 0d
    Configurar GitHub Project          :a16, 2026-12-25, 1d
    Revisar documentação e licenças    :a17, 2026-12-26, 1d
    Entrega final                      :milestone, m3, 2026-12-27, 0d
```

A lista detalhada, com status, prioridade e dependências, está em [`cronograma-gantt.csv`](cronograma-gantt.csv). O GitHub Projects Roadmap deve ser a fonte viva para acompanhar o progresso.
