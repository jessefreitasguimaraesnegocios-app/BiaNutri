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

O visual original usa roxo como cor inicial. O botão B abre as cores clássicas. Os controles de idioma e modo claro ou escuro ficam no cabeçalho. Deslize entre Planos, Início e Jejum. Toque no mascote para ver as interações.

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

## 📄 Documentação

- [Instalação, tema e interação do PWA](PWA_SETUP.md)
- [Imagens e ícones](public/README.md)

- `CHAVES_E_CREDENCIAIS.md` – Chaves Supabase e Mercado Pago
- `PAYMENT_SETUP.md` – Configuração do trial e pagamento
- `DEPLOY_INSTRUCTIONS.md` – Deploy do app
