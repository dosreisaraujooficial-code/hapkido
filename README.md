# 🥋 Instituto Hapkido Defesa e Disciplina

Site moderno e animado para academia de Hapkido, com design profissional combinando tecnologia e artes marciais.

## 📋 Sobre o Projeto

Website institucional desenvolvido para o **Instituto Hapkido Defesa e Disciplina**, focado em apresentar a arte marcial coreana Hapkido e converter visitantes em alunos através de um design impactante e experiência do usuário otimizada.

## ✨ Funcionalidades Implementadas

### ✅ Seções Completas

1. **Hero Section (Tela Inicial)**
   - Tela cheia com imagem de fundo impactante
   - Título animado com efeito fade-in
   - Botão CTA direto para WhatsApp
   - Indicador de scroll animado
   - Efeito parallax ao rolar

2. **Sobre o Hapkido**
   - Layout split (texto + imagem)
   - Animações de entrada ao scroll
   - Imagem com efeito hover e overlay

3. **Técnicas Principais**
   - Grid responsivo com 5 cards
   - Ícones animados (Font Awesome)
   - Efeitos hover com transform e glow
   - Descrição de cada técnica

4. **Vídeo Demonstração**
   - Embed do YouTube responsivo
   - Proporção 16:9 mantida
   - Título centralizado

5. **Planos e Preços**
   - Card destacado com badge
   - Preço de R$ 84,00/mês
   - Lista de benefícios com ícones
   - Botão CTA para WhatsApp
   - Efeitos hover especiais

6. **Horários de Treino**
   - Grid de 3 horários
   - Ícones de calendário animados
   - Rotação 360° ao hover
   - Design limpo e claro

7. **Contato / Rodapé**
   - Informações da academia
   - Botão WhatsApp destacado
   - Ícones de redes sociais
   - Frase motivacional
   - Copyright

### 🎨 Design e Animações

- **Paleta de Cores**: Preto (#0a0a0a), Vermelho (#dc2626), Branco (#ffffff)
- **Tipografia**: Poppins (corpo) + Rajdhani (títulos)
- **Animações Implementadas**:
  - Fade-in ao carregar página
  - Slide-in ao scroll (esquerda/direita/baixo)
  - Hover effects em cards e botões
  - Parallax no hero
  - Rotação de ícones
  - Pulse nos CTAs
  - Smooth scroll entre seções

### 📱 Responsividade

- **Desktop**: Layout completo com grid de múltiplas colunas
- **Tablet**: Ajuste de grid para 2 colunas
- **Mobile**: 
  - Layout em coluna única
  - Elementos grandes e legíveis
  - Fontes otimizadas (clamp)
  - Imagens em destaque
  - Botões touch-friendly
  - Sem elementos espremidos

### 🔗 Integração WhatsApp

Todos os botões CTA direcionam para:
```
https://wa.me/559492842818?text=Olá,%20quero%20começar%20as%20aulas%20de%20Hapkido.
```

## 📂 Estrutura de Arquivos

```
.
├── index.html          # Página principal
├── css/
│   └── style.css       # Estilos completos e responsivos
├── js/
│   └── main.js         # JavaScript para animações
└── README.md           # Documentação
```

## 🚀 Como Usar

1. **Acesse o site**: Abra `index.html` no navegador
2. **Navegação**: Scroll suave entre seções
3. **Conversão**: Clique em "COMEÇAR AGORA" ou "QUERO TREINAR" para contato via WhatsApp

## 🎯 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: 
  - Flexbox e Grid Layout
  - Animações e transições
  - Media queries para responsividade
  - Custom properties (variáveis CSS)
- **JavaScript (Vanilla)**:
  - Intersection Observer API
  - Scroll animations
  - Event listeners
  - Performance optimization
- **Font Awesome 6.4.0**: Ícones vetoriais
- **Google Fonts**: Poppins + Rajdhani

## 🎬 Animações e Efeitos

### Entrada (Page Load)
- Hero: fade-in com delays sequenciais
- Títulos: fade-in from bottom

### Scroll
- Seções: fade-in + slide (esquerda/direita/baixo)
- Threshold: 15% de visibilidade
- Parallax no hero section

### Hover
- Cards: translateY + border glow + shadow
- Botões: scale + shadow intenso
- Ícones: rotate 360° + scale
- Imagens: scale 1.05

### Interatividade
- Smooth scroll ao clicar em links
- Indicador de scroll que desaparece
- Lazy loading de imagens (preparado)

## 📐 Breakpoints Responsivos

```css
@media (max-width: 768px)  /* Tablets */
@media (max-width: 480px)  /* Smartphones */
```

### Ajustes Mobile
- Grid: 1 coluna
- Fontes: clamp() para escala fluida
- Padding reduzido: 60px
- Imagens: 100% width
- CTAs: full-width em cards

## 🎨 Paleta de Cores

```css
--preto: #0a0a0a          /* Fundo principal */
--vermelho: #dc2626        /* Destaque/CTA */
--vermelho-hover: #b91c1c  /* Hover state */
--branco: #ffffff          /* Texto principal */
--cinza-claro: #f5f5f5     /* Texto secundário */
--cinza-medio: #a1a1a1     /* Texto terciário */
--cinza-escuro: #1a1a1a    /* Fundo alternativo */
```

## 🔮 Próximos Passos (Sugestões)

### Melhorias Recomendadas

1. **Imagens Reais**
   - Substituir imagens placeholder do Unsplash
   - Adicionar fotos da academia
   - Fotos de alunos treinando
   - Foto do instrutor

2. **Galeria**
   - Adicionar seção de galeria de fotos
   - Lightbox para visualização
   - Fotos de eventos e treinos

3. **Depoimentos**
   - Seção com feedback de alunos
   - Cards com fotos e citações
   - Carrossel automático

4. **Blog/Notícias**
   - Seção de artigos sobre Hapkido
   - Dicas de defesa pessoal
   - Eventos e competições

5. **Formulário de Contato**
   - Alternativa ao WhatsApp
   - Campos para agendamento
   - Integração com email

6. **SEO**
   - Meta tags otimizadas
   - Schema markup para local business
   - Sitemap XML
   - Open Graph tags

7. **Analytics**
   - Google Analytics
   - Tracking de conversões
   - Heatmaps

8. **Performance**
   - Comprimir imagens
   - Minificar CSS/JS
   - Lazy loading de imagens
   - CDN para assets

## 🌐 Deploy

Para publicar o site:

1. Vá até a aba **Publish** no painel
2. Clique em **Deploy** 
3. Seu site estará online com uma URL pública

## 📞 Informações de Contato

- **WhatsApp**: (94) 9284-2818
- **Horários de Treino**:
  - Segunda e Quarta: 19:00
  - Sexta: 18:00
  - Sábado: 09:00
- **Mensalidade**: R$ 84,00/mês

## 📝 Notas Técnicas

### Performance
- JavaScript otimizado com `requestAnimationFrame`
- Debouncing em scroll events
- Intersection Observer para animações
- CSS transform/opacity para animações (GPU accelerated)

### Acessibilidade
- Estrutura semântica HTML5
- Alt text em imagens (preparado)
- Contraste adequado de cores
- Tamanhos de fonte legíveis
- Áreas de toque adequadas (44px mínimo)

### Compatibilidade
- Chrome/Edge: ✅ 100%
- Firefox: ✅ 100%
- Safari: ✅ 100%
- Mobile browsers: ✅ 100%

## 📄 Licença

© 2026 Instituto Hapkido Defesa e Disciplina. Todos os direitos reservados.

---

**Desenvolvido com foco em conversão e experiência do usuário** 🥋✨