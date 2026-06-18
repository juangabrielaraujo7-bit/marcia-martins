# Marcia Martins Estética — Landing Page

Landing page premium (HTML, CSS e JavaScript puro) para **Marcia Martins Estética**,
focada em gerar contatos pelo WhatsApp e transmitir bem-estar, sofisticação e
acolhimento. Especialidade em destaque: **Drenagem Linfática**, na **Vila São Vicente**
(Freguesia do Ó), São Paulo - SP.

## ✨ Destaques

- **Design feminino e premium** — branco como base, verde pastel sofisticado e
  detalhes dourados discretos, com bastante espaço em branco.
- **Glassmorphism** nos cards, micro animações suaves e _reveal on scroll_.
- **100% responsiva** e de alta performance (sem frameworks, sem build).
- **SEO completo**: meta tags, Open Graph, Twitter Card, Schema.org
  `HealthAndBeautyBusiness` com avaliações, `robots.txt` e `sitemap.xml`.
- **Conversão**: CTAs de WhatsApp distribuídos pela página + botão flutuante fixo.
- **SEO local**: referências naturais a Vila São Vicente, Freguesia do Ó e região.

## 📁 Estrutura

```
.
├── index.html              # Página completa
├── robots.txt
├── sitemap.xml
└── assets/
    ├── css/styles.css      # Estilos
    ├── js/script.js        # Interações (menu, scroll, reveal)
    └── img/
        ├── favicon.svg
        ├── marcia-hero.svg   # PLACEHOLDER — substituir pela foto real
        ├── marcia-sobre.svg  # PLACEHOLDER — substituir pela foto real
        └── og-marcia-martins.svg
```

## 📸 Substituir pelas fotos reais da Marcia (importante)

As imagens `marcia-hero.svg` e `marcia-sobre.svg` são **placeholders elegantes**.
Para usar as fotos reais:

1. Adicione as fotos em `assets/img/` (ex.: `marcia-hero.jpg`, `marcia-sobre.jpg`).
   Recomendado: hero em retrato ~560×700px e "sobre" ~520×620px, otimizadas (`.webp`/`.jpg`).
2. No `index.html`, troque os `src`:
   - `assets/img/marcia-hero.svg` → `assets/img/marcia-hero.jpg`
   - `assets/img/marcia-sobre.svg` → `assets/img/marcia-sobre.jpg`
3. Para compartilhamento social ideal, gere uma versão **raster** (1200×630 `.jpg`)
   da imagem Open Graph e atualize as tags `og:image` / `twitter:image` no `<head>`.

> Há também um _fallback_ automático: se uma imagem não carregar, um cartão com
> as iniciais "MM" é exibido no lugar.

## 🔧 Dados do negócio (já preenchidos)

- **WhatsApp:** (11) 98987-1538 — links `https://wa.me/5511989871538`
- **Instagram:** https://www.instagram.com/esteticamarciamartins
- **Endereço:** Rua Estevão Furquim, 400B — Vila São Vicente, São Paulo - SP, 02733-000

Ao publicar em domínio próprio, ajuste a URL `https://www.esteticamarciamartins.com.br/`
nas meta tags, no `canonical`, no `sitemap.xml` e no `robots.txt`.

## ▶️ Como visualizar

Basta abrir o `index.html` no navegador, ou servir localmente:

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

Não há etapa de build — pode ser hospedada em qualquer serviço estático
(Netlify, Vercel, GitHub Pages, etc.).
