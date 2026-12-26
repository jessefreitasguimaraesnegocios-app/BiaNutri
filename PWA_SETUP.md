# 🚀 Configuração PWA - BiaNutri

O app BiaNutri agora está configurado como Progressive Web App (PWA) e pode ser instalado como um app nativo!

## ✅ O que foi configurado

1. ✅ **vite-plugin-pwa** instalado e configurado
2. ✅ **Service Worker** configurado automaticamente
3. ✅ **Manifest.json** gerado automaticamente
4. ✅ **Meta tags PWA** adicionadas no index.html
5. ✅ **Cache de API** configurado (Gemini e Supabase)
6. ✅ **Suporte iOS e Android** configurado

## 📦 Instalação

### 1. Instalar dependências

```bash
npm install
```

### 2. Adicionar Ícones

O projeto inclui os dois ícones PNG do manifesto. Para substituí-los, siga as [orientações de imagens e ícones](public/README.md).

1. Crie uma imagem quadrada do logo do BiaNutri (mínimo 512x512px)
2. Coloque na pasta `public/`:
   - `icon-192.png` (192x192px)
   - `icon-512.png` (512x512px)
   - `apple-touch-icon.png` (180x180px) - opcional

**Geradores online recomendados:**
- https://realfavicongenerator.net/
- https://www.pwabuilder.com/imageGenerator

### 3. Build e Deploy

```bash
npm run build
```

O Service Worker e o manifest serão gerados automaticamente na pasta `dist/`.

## 🧪 Testar Localmente

### 1. Build e Preview

```bash
npm run build
npm run preview
```

### 2. Testar PWA no Chrome/Edge

1. Abra `http://localhost:4173` (ou a porta do preview)
2. Abra DevTools (F12)
3. Vá em **Application** > **Service Workers**
4. Verifique se o Service Worker está registrado
5. Vá em **Application** > **Manifest**
6. Verifique se o manifest está correto
7. Clique no ícone de instalação na barra de endereços

### 3. Testar no Mobile

#### Android (Chrome)
1. Acesse o app no navegador
2. Menu (3 pontos) > **Adicionar à tela inicial**
3. O app será instalado como um app nativo

#### iOS (Safari)
1. Acesse o app no Safari
2. Compartilhar (ícone de compartilhar) > **Adicionar à Tela de Início**
3. O app será instalado como um app nativo

## 🌐 Deploy na Vercel

O PWA funciona automaticamente na Vercel! Não precisa de configuração adicional.

1. Faça commit das mudanças
2. Push para o repositório
3. A Vercel fará o build automaticamente
4. O Service Worker será servido automaticamente

**Importante:** Certifique-se de que os ícones estão na pasta `public/` antes do deploy!

## 📱 Funcionalidades PWA

- ✅ **Instalável** - Usuários podem instalar como app nativo
- ✅ **Offline** - Service Worker cacheia recursos
- ✅ **Atualização automática** - Service Worker atualiza automaticamente
- ✅ **Ícone na tela inicial** - Aparece como app instalado
- ✅ **Tela cheia** - Abre em modo standalone (sem barra do navegador)
- ✅ **Cache de API** - Cacheia chamadas à API Gemini e Supabase

## 🔧 Configurações

### Tema e áreas seguras

O manifesto em `vite.config.ts` usa `#fff9f6` para `theme_color` e `background_color`. O HTML começa com a mesma cor. Ao alternar o tema, `App.tsx` atualiza a meta tag `theme-color` para `#fff9f6` no modo claro e `#211922` no escuro.

O cabeçalho e o rodapé usam as margens seguras do aparelho. Os estilos em `glass.css` combinam fundos translúcidos, bordas e desfoque quando disponível. As cores de destaque vêm de `COLOR_PALETTES` em `constants.ts`.

A página e a área segura sob o rodapé usam a mesma cor de fundo. A linha de gestos pertence ao Android. Uma instalação antiga pode manter a cor anterior até a [atualização do manifesto pelo navegador](https://web.dev/learn/pwa/update). Compare a versão instalada com a página no navegador antes de fazer qualquer alteração nos dados locais.

### Resposta ao toque

`interaction.ts` trata cliques do usuário em botões ativos. A animação dura 240 ms e respeita `prefers-reduced-motion`. A vibração é independente da animação. Quando disponível e habilitada, o app solicita um pulso de 12 ms com `navigator.vibrate`. O aparelho pode ignorar a solicitação.

O navegador guarda o idioma em `bn-lang`, o tema em `bn-theme` e a preferência de vibração em `bn-haptics`. A cor de destaque é salva por usuário. Para testar, abra o menu **Preferências**, altere a preferência e reabra o app no mesmo navegador.

### Cache
O cache está configurado para:
- **Gemini API**: 24 horas, máximo 10 entradas
- **Supabase API**: 24 horas, máximo 50 entradas

Para ajustar, edite `vite.config.ts` > `workbox.runtimeCaching`.

## 🐛 Troubleshooting

### Service Worker não registra
- Verifique se está usando HTTPS (ou localhost)
- Limpe o cache do navegador
- Verifique o console para erros

### Ícones não aparecem
- Certifique-se de que os arquivos estão em `public/`
- Verifique se os nomes estão corretos: `icon-192.png` e `icon-512.png`
- Faça um novo build após adicionar os ícones

### App não instala
- Verifique se o manifest está válido (DevTools > Application > Manifest)
- Certifique-se de que está usando HTTPS em produção
- Verifique se o Service Worker está registrado

## 📚 Recursos

- [Documentação vite-plugin-pwa](https://vite-pwa-org.netlify.app/)
- [PWA Builder](https://www.pwabuilder.com/)
- [MDN - Progressive Web Apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)

### Testar o convite de instalação

O script `public/install.js` guarda o evento de instalação antes do login. Teste a versão de produção por HTTPS ou localhost em um perfil sem o BiaNutri instalado.

- No Chrome com instalação disponível, toque em **Instalar** e confirme no diálogo do navegador. Abra o app pela tela inicial e confira que o convite não reaparece.
- Sem o evento nativo, toque em **Como instalar** e confira as instruções do dispositivo. No iPhone ou iPad, use **Compartilhar → Adicionar à Tela de Início** no Safari.
- Se a solicitação nativa falhar, o convite deve mostrar as instruções manuais.
