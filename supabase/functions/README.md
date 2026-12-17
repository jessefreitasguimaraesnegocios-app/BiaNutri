# Supabase Edge Functions

Este diretório contém as Edge Functions do Supabase.

## Função: gemini

Esta função faz a ponte entre o frontend e a API do Gemini, mantendo a API key segura no backend.

### Reconhecimento de fotos

A função `gemini` usa `gemini-3.8-flash` para analisar fotos. Se o modelo estiver indisponível ou sem cota, a função tenta `gemini-3.5-flash-lite` e depois `gemini-3.1-flash-lite`. Uma chave inválida interrompe a tentativa. A função de sugestões de dieta tem configuração separada.

A saída estruturada separa alimentos e bebidas, com calorias em kcal e nutrientes em gramas por porção. A função valida os números antes de somar os itens. O peso e o preparo descritos pelo usuário ajudam a estimar porções. Os valores inferidos de uma foto são estimativas.

Confirme a faixa gratuita e os [limites do projeto](https://aistudio.google.com/rate-limit) antes de usar a chave. A [tabela de preços](https://aistudio.google.com/docs/pricing) distingue projetos gratuitos e pagos. Trocar de modelo não desativa a cobrança de um projeto pago.

A publicação do site na Vercel não atualiza esta função. Após publicar no Supabase, verifique o nome do modelo nos logs da função e teste uma foto sem dados pessoais.

### Configuração

1. **Variáveis de Ambiente no Supabase:**
   - Acesse o dashboard do Supabase
   - Vá em "Edge Functions" > "Settings"
   - Adicione a variável de ambiente: `GEMINI_API_KEY` com o valor da sua chave da API Gemini

2. **Deploy da Function:**
   ```bash
   supabase functions deploy gemini
   ```

### Uso

A função recebe um POST com o seguinte body:
```json
{
  "base64Image": "string (base64 da imagem)",
  "mimeType": "image/jpeg" (opcional, padrão: "image/jpeg"),
  "lang": "pt" | "en" (opcional, padrão: "pt"),
  "userDescription": "string" (opcional)
}
```

E retorna:
```json
{
  "foods": [...],
  "totalCalories": number,
  "totalProtein": number,
  "totalCarbs": number,
  "totalFat": number,
  "totalFiber": number,
  "totalSugar": number,
  "mealDescription": string,
  "mealDescriptionEn": string,
  "mealDescriptionPt": string
}
```
