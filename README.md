# BiaNutri

App de calorias e análise nutricional com trial, paywall e Mercado Pago.

## 🚀 Tecnologias

- **Frontend**: React 19 + Vite
- **UI**: Tailwind CSS
- **3D**: React Three Fiber
- **Backend**: Supabase (Auth, Edge Functions)
- **IA**: Google Gemini API
- **Pagamento**: Mercado Pago (Checkout Pro + Webhook)

## 📋 Pré-requisitos

- Node.js 20.19+ ou 22.12+
- Conta Supabase e Mercado Pago

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone https://github.com/jessefreitasguimaraesnegocios-app/BiaNutri.git
cd BiaNutri
```

2. Instale as dependências:
```bash
npm ci
```

3. Configure o `.env` (veja `CHAVES_E_CREDENCIAIS.md`):
```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-anon-key
```

## 🏃 Executar localmente

```bash
npm run dev
```

O app estará em `http://localhost:3000`

## 🔑 Funcionalidades

- 📸 Análise de imagens de alimentos (Gemini)
- 📊 Informações nutricionais, histórico, meta de calorias
- 💧 Rastreamento de água
- 🧮 Calculadora BMR/TDEE
- ⏱️ Trial de 12 horas + paywall (Mercado Pago)
- ⏲️ Jejum com protocolos, temporizador e histórico
- 🎨 Temas claro e escuro, com interface em português e inglês

## Aparência e controles

O BiaNutri abre no tema claro com detalhes em framboesa e mantém as preferências salvas. O estilo Original usa sua própria paleta. Abra **Preferências** pelo ícone de ajustes no cabeçalho. Escolha o idioma, o tema claro ou escuro e a cor de destaque. Em **Personalizar**, escolha qualquer cor. **Última cor** recupera a última cor personalizada da conta neste navegador, mesmo após usar uma cor pronta. Nos navegadores compatíveis, esse menu também permite desligar a vibração.

Em **Preferências**, abra **Estilo dos botões** para ver as nove prévias. **Original** recupera o visual anterior ao Liquid Glass. Começa em roxo e guarda sua própria cor. Nesse estilo, toque no ícone **B** para abrir o menu. A escolha fica salva para a conta neste navegador. **Liquid Glass** continua sendo o padrão.

Na tela inicial, arraste para girar o mascote em 3D ou toque para trocar de personagem. O catálogo inclui 20 miniaturas modeladas com Three.js e o panda GLB. Sem WebGL 2, o app exibe o ícone estático de reserva. Pelo teclado, use Enter ou espaço.

Use as abas ou deslize entre **Planos**, **Início** e **Jejum**. A aba Planos fica oculta para assinantes ativos e administradores. No Início, você pode abrir a câmera, carregar uma foto ou consultar seus dados. O rodapé reúne restrições, calendário e plano do dia.

## Precisão nutricional

A foto fornece uma estimativa. Se souber o peso, informe-o antes da análise. Nos resultados, ajuste a porcentagem consumida de cada alimento. Os itens com consumo de 0% ficam fora do histórico.

Veja o [relatório dos testes de precisão](PRECISAO_NUTRICIONAL.md) e a [configuração da análise de fotos](supabase/functions/README.md).

## Verificação da interface

Execute os comandos antes de publicar mudanças na interface.

```bash
node --test tests/mealPortions.test.mjs
npx tsc --noEmit --incremental false
npm run build
```

- Confira o login, o telefone, o início, a calculadora, os planos e o jejum nos dois temas. Em telas estreitas, verifique se a rolagem permite alcançar os últimos controles acima do rodapé.
- Alterne o protocolo e a seleção da calculadora. Confira o destaque da opção ativa e o foco por teclado.
- Teste a vibração ligada e desligada em um aparelho compatível. Com o movimento reduzido, os botões devem manter a seleção visível sem o efeito de pressão.

## 📄 Documentação

- [Instalação, tema e interação do PWA](PWA_SETUP.md)
- [Imagens e ícones](public/README.md)

- `CHAVES_E_CREDENCIAIS.md` – Chaves Supabase e Mercado Pago
- `PAYMENT_SETUP.md` – Configuração do trial e pagamento
- `DEPLOY_INSTRUCTIONS.md` – Deploy do app
