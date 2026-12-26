# Imagens e ícones do BiaNutri

## Imagens de acesso

- `login-bowl.jpg` ilustra a escolha entre Google e e-mail.
- `phone-juices.jpg` aparece na etapa de telefone.
- `icon-192.png` também representa o mascote quando o navegador não consegue criar um contexto WebGL 2.

Ao substituir as fotos, mantenha o assunto centralizado, com margens escuras para o recorte responsivo de `components/LoginModal.css`. O símbolo de folhas fica em `components/BrandMark.tsx` e é compartilhado pelo acesso e pelo cabeçalho.

## Ícones Necessários

O manifesto usa os dois primeiros arquivos. Ao exportar novos ícones, siga estas dimensões.

1. **icon-192.png** - 192x192 pixels
2. **icon-512.png** - 512x512 pixels
3. **apple-touch-icon.png** - 180x180 pixels (opcional, mas recomendado para iOS)

## Como Criar os Ícones

### Opção 1: Gerador Online (Recomendado)

1. Acesse: https://realfavicongenerator.net/ ou https://www.pwabuilder.com/imageGenerator
2. Faça upload de uma imagem quadrada (mínimo 512x512px)
3. Baixe os ícones gerados
4. Coloque `icon-192.png` e `icon-512.png` nesta pasta

### Opção 2: Criar Manualmente

Use uma ferramenta de edição de imagem (Photoshop, GIMP, Figma, etc.):

1. Crie uma imagem quadrada com o logo/ícone do BiaNutri
2. Exporte em PNG com:
   - `icon-192.png` - 192x192px
   - `icon-512.png` - 512x512px
   - `apple-touch-icon.png` - 180x180px (opcional)

## Dicas

- Use o fundo escuro `#0c0b09` e o dourado `#e8c48a` como referências de cor
- Mantenha o design simples e reconhecível em tamanhos pequenos
- Use fundo transparente ou sólido (evite gradientes complexos)
- Teste os ícones em diferentes dispositivos após o deploy

## Verificação

Após adicionar os ícones, execute:
```bash
npm run build
```

Os ícones serão incluídos automaticamente no build do PWA.

## Ícones 3D

Os PNGs em `icons/fluent` vêm de [Microsoft Fluent UI Emoji](https://github.com/microsoft/fluentui-emoji) e incluem a [licença MIT](icons/fluent/LICENSE). Os ícones de ajustes e calculadora em `icons/3dicons` vêm de [3dicons](https://github.com/realvjy/3dicons) de Vijay Verma, sob CC0. O componente `Icon3D` usa arquivos locais para funcionar sem internet após o cache do PWA.
