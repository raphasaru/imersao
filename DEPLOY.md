# Guia de Deploy na Vercel

## Pré-requisitos

1. Conta no GitHub
2. Conta na Vercel (pode usar login do GitHub)
3. Código do projeto commitado em um repositório Git

## Passos para Deploy

### 1. Preparar o Repositório

```bash
# Inicializar git (se ainda não foi feito)
git init

# Adicionar todos os arquivos
git add .

# Fazer commit
git commit -m "feat: landing page Personal Authority completa"

# Adicionar repositório remoto (substitua pela sua URL)
git remote add origin https://github.com/seu-usuario/personal-authority-landing.git

# Fazer push
git push -u origin main
```

### 2. Deploy na Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com sua conta GitHub
3. Clique em "New Project"
4. Selecione o repositório `personal-authority-landing`
5. Configure as seguintes opções:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

### 3. Configurações Automáticas

A Vercel detectará automaticamente que é um projeto Next.js e aplicará as configurações otimizadas.

### 4. Domínio Personalizado (Opcional)

1. No dashboard da Vercel, vá em "Settings" > "Domains"
2. Adicione seu domínio personalizado
3. Configure os DNS conforme instruções da Vercel

## Variáveis de Ambiente

Se necessário, adicione variáveis de ambiente em:
- Vercel Dashboard > Settings > Environment Variables

## Monitoramento

- **Analytics**: Habilitado automaticamente
- **Performance**: Monitorado via Vercel Analytics
- **Logs**: Disponíveis no dashboard da Vercel

## URLs Importantes

- **Preview**: Gerado automaticamente para cada commit
- **Production**: URL principal do projeto
- **Dashboard**: Para monitoramento e configurações

## Comandos Úteis

```bash
# Testar build localmente
npm run build
npm start

# Verificar se está tudo funcionando
npm run lint
```

## Troubleshooting

### Erro de Build
- Verifique se todas as dependências estão no package.json
- Execute `npm run build` localmente para testar

### Erro de Deploy
- Verifique os logs no dashboard da Vercel
- Confirme se o repositório está público ou se a Vercel tem acesso

### Performance
- Imagens otimizadas automaticamente pelo Next.js
- CSS otimizado pelo TailwindCSS
- JavaScript minificado automaticamente