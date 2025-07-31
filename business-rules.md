# Regras de Negócios e Padrões do Projeto

## Objetivo
Desenvolver uma landing page profissional para a Imersão Presencial de Marca Pessoal e Comunicação para Tatuadores.

## Tecnologias Utilizadas
- HTML5 para estrutura
- TailwindCSS para estilização
- JavaScript para interatividade
- [Sugestão] Alpine.js para interações simples (opcional)
- [Sugestão] Favicon e SEO básico

## Estrutura de Pastas
```
imersao/
├── public/           # Arquivos estáticos (imagens, favicon, etc)
├── src/
│   ├── styles/       # Arquivos CSS/Tailwind
│   ├── js/           # Scripts JS
│   └── pages/        # HTMLs principais
├── README.md         # Documentação do projeto
└── business-rules.md # Regras de negócios e padrões
```

## Padrões de Organização
- **Separação de responsabilidades:**
  - HTML: Somente estrutura e conteúdo
  - CSS: Somente estilos, preferencialmente via Tailwind
  - JS: Somente scripts e interatividade
- **Nomenclatura clara:**
  - Pastas e arquivos em inglês
  - Funções e variáveis autoexplicativas
- **Reutilização:**
  - Componentes e funções reutilizáveis
- **Acessibilidade:**
  - Imagens com alt
  - Estrutura semântica
- **Performance:**
  - Imagens otimizadas
  - Carregamento eficiente de scripts
- **SEO básico:**
  - Meta tags essenciais
  - Títulos e descrições relevantes

## Fluxo de Trabalho
1. Definir estrutura de pastas
2. Criar layout base (HTML)
3. Adicionar estilos (Tailwind)
4. Implementar interatividade (JS)
5. Testar responsividade e acessibilidade
6. Revisar SEO e performance

## Observações
- Não misturar linguagens em arquivos
- Manter código limpo e comentado
- Atualizar este documento conforme novas regras surgirem
