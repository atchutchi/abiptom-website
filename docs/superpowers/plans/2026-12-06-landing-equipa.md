# Plano de implementação da abertura com a equipa

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Reproduzir a composição da referência com retratos reais que respondem ao rato, em versão de teste.

**Architecture:** Galeria isolada com transformações CSS 3D e MotionValues. O componente HeroSection contém o texto e as ligações. O tema escuro usa o cabeçalho existente. Derivados fotográficos com fundos carvão servem a galeria e Quem Somos.

**Tech Stack:** Next.js 16.4, React 19, Framer Motion, CSS Modules e Sharp para derivados WebP.

**Spec:** docs/superpowers/specs/2026-12-06-landing-equipa-design.txt

## Global Constraints

Preservar a identidade ABIPTOM, as fotografias originais e todos os dados. Sem novas dependências. Sem publicação em produção. Sem alterações ao admin. Usar o servidor local em modo de revisão.

## Review Focus

Movimento prolongado e posições negativas devem manter o ciclo estável.
Rato na zona central ou fora da galeria deve parar o movimento.
Movimento reduzido deve permitir navegar manualmente sem animação.
Toque horizontal não deve impedir a deslocação vertical da página.
O menu deve manter contraste nas páginas claras, escuras e quando aberto.

## Tarefa 1: Galeria e abertura

- [x] Criar checks/hero-gallery.test.ts e observar falha por ausência de lib/team-gallery.ts.
- [x] Implementar funções de ciclo, velocidade e selecção em lib/team-gallery.ts e verificar os testes.
- [x] Preparar 16 derivados WebP em public/images/team/hero, sem modificar os originais.
- [x] Implementar components/team-gallery.tsx e components/hero-section.module.css com perspectiva, rato, toque, teclado e movimento reduzido.
- [x] Substituir components/hero-section.tsx mantendo a mensagem e os destinos comerciais.
- [x] Manter o contraste escuro de components/site-header.tsx, conforme a indicação posterior do utilizador.
- [x] Verificar tipos, lint e git diff --check.
- [x] Verificar no navegador a composição, movimento, controlos, retratos e menu, incluindo 390 e 1440 px.
- [x] Efectuar uma revisão independente do ramo e corrigir problemas relevantes.
- [x] Verificar build de revisão, guardar commit local e mostrar a versão de teste sem publicar.
