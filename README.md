# ToniLetras | Comunicação Visual

Site institucional desenvolvido para a **ToniLetras Ltda.**, empresa especializada na fabricação própria de letras caixa, fachadas metálicas (aço inox, chapa galvanizada, latão, cobre e acrílico com LED) e serviços de manutenção e reformas.

🔗 **Acesse o projeto online:** [toniletras.vercel.app](https://toniletras.vercel.app/)

---

## ✨ Funcionalidades

- **Design responsivo (Mobile-First):** layout adaptado para desktop, tablet e celular, com menu hambúrguer interativo.
- **Transição dinâmica da logo:** logo em destaque na seção inicial (*Hero*) que aparece automaticamente no cabeçalho fixo ao rolar a página (`IntersectionObserver`).
- **Carrossel de projetos:** exibição em destaque dos trabalhos realizados, incluindo suporte a vídeo de instalação.
- **Galeria filtrável e recolhível:** filtros por categoria (*Todos, Vídeo, Aço Inox, Galvanizado, Latão / Cobre e Acrílico*) que expandem e recolhem sob demanda para manter a navegação leve e rápida.
- **Lightbox com zoom:** visualização ampliada de fotos e vídeos ao clicar em qualquer card da galeria (com fechamento via clique fora ou tecla `Esc`).
- **Orçamento direto pelo WhatsApp:** formulário que monta automaticamente a mensagem com os dados do cliente e abre a conversa no WhatsApp, além de botão flutuante de contato rápido.
- **SEO e prévia de compartilhamento:** meta tags Open Graph (`og:`) configuradas para exibição de imagem e descrição ao compartilhar o link no WhatsApp e redes sociais.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** (estrutura semântica e metadados Open Graph)
- **CSS3** (variáveis CSS, Flexbox, Grid Layout e animações suaves)
- **JavaScript (Vanilla)** (manipulação do DOM, carrossel, filtros dinâmicos, Lightbox, `IntersectionObserver` e integração com a API `wa.me`)
- **Vercel** (hospedagem e deploy contínuo integrado ao GitHub)

---

## 📁 Estrutura do Projeto

```text
toniletras/
├── imagens/
│   ├── Letras/                # Fotos e vídeo dos projetos realizados
│   ├── preview-whatsapp.jpg   # Imagem de prévia (Open Graph 1200x630)
│   ├── toniletras-icon.png    # Favicon (512x512)
│   ├── toniletras-logo.png    # Logo do cabeçalho e rodapé
│   └── toniletras-logo2.png   # Logo em destaque na tela inicial
├── index.html                 # Estrutura principal da página
├── style.css                  # Estilização e responsividade
├── script.js                  # Carrossel, galeria, filtros, lightbox e WhatsApp
└── README.md
