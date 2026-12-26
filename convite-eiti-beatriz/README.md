# 💍 Beatriz & Eiti — Convite de Casamento Interativo

Site de convite de casamento interativo desenvolvido para **Beatriz & Eiti (11 • 10 • 2027)** em Arapongas, Paraná. O projeto simula uma carta física com animação de abertura e um livro de 3 páginas navegáveis, totalmente responsivo para celular e desktop.

---

## ✨ Funcionalidades

- **Carta animada de abertura:** Envelope com fecho dourado pulsante e animação 3D que revela o convite ao clicar.
- **Livro interativo (3 páginas):**
  - **Página esquerda (Cronograma e Dicas):** Linha do tempo do evento (16:30 às 03:00), aviso importante, mapa no Google Maps, indicações de hospedagem e salões de beleza.
  - **Página central (Nossa História e Galeria):** História do casal dividida em capítulos e galeria multimídia.
  - **Página direita (Celebre Conosco):** Menu interativo com confirmação de presença, lista de presentes, Pix, envio de recados e mural.
- **Galeria de fotos e vídeos:**
  - Suporte a imagens e vídeos `.mp4` (com miniatura usando `#t=0.1` e player integrado).
  - Visualização ampliada em modal com moldura adaptativa e navegação por setas ou teclado (`←`, `→`, `Esc`).
  - Janela deslizante exibindo 4 miniaturas por vez em uma única fileira.
- **Música de fundo inteligente:** Controle de play/pause com *audio ducking* — o volume da música reduz suavemente quando um vídeo é reproduzido e volta ao normal ao pausar ou terminar.
- **Confirmação de Presença (RSVP):** Modal com QR Code e botão direto para o WhatsApp com mensagem pré-formatada.
- **Presente em Pix:** Modal com QR Code e código **Pix Copia e Cola** com botão de cópia rápida e feedback visual.
- **Mural de Recados integrado ao Google Sheets:** Formulário de envio (`POST`) e listagem automática das mensagens (`GET`) via Google Apps Script.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**
- **CSS3** (layout responsivo com `@media`, animações 3D e variáveis CSS)
- **JavaScript (Vanilla)** (manipulação do DOM, modais, galeria, áudio e `fetch` API)
- **Google Fonts** (`Cormorant Garamond`, `Great Vibes` e `Montserrat`)
- **Tailwind CSS** (via CDN)
- **Google Apps Script + Google Sheets** (backend gratuito para o Mural de Recados)
- **GitHub Pages** (hospedagem estática)

---

## 📂 Estrutura de Arquivos

```text
/
├── index.html              # Estrutura principal do convite e modais
├── css/
│   └── style.css           # Estilos, animações, responsividade e tema visual
├── js/
│   └── main.js             # Lógica do livro, galeria, música, modais e API
└── assets/
    ├── flowers/            # Elementos florais da capa
    ├── images/             # Fotos, vídeos (.mp4), ícones e QR Code Pix
    └── music/              # Música de fundo (Amor_Tranquilo.mp3)