# Verificação nutricional de 17 de dezembro de 2026

## Escopo

Testamos a função publicada `gemini` com a imagem ilustrativa `public/login-bowl.jpg` e três descrições com pesos diferentes. A instrução especificou os cinco alimentos, sem óleo nem molho, e pediu para ignorar as guarnições. Uma primeira tentativa falhou com HTTP 546. A repetição e os outros dois casos retornaram HTTP 200.

Os pesos são cenários de teste, sem pesagem física do prato. O ensaio mede a concordância com uma tabela quando a composição é informada. Ele não mede a precisão de reconhecer ingredientes ou estimar gramas só pela imagem.

## Comparação com o USDA

Usamos o [FoodData Central, SR Legacy de abril de 2018](https://fdc.nal.usda.gov/download-datasets/). Os pesos em gramas seguem a ordem salmão do Atlântico de criação grelhado, abacate cru, quinoa cozida, tomate vermelho cru e repolho roxo cru. Usamos o tomate vermelho médio como aproximação para tomate-cereja. Os identificadores FDC são 175168, 171705, 168917, 170457 e 169977.

| Pesos (g) | IA (kcal) | USDA (kcal) | Diferença absoluta | Proteína IA / USDA (g) |
| --- | ---: | ---: | ---: | ---: |
| 150 / 60 / 100 / 50 / 40 | 549 | 546,40 | 0,48% | 36,60 / 39,76 |
| 90 / 35 / 150 / 80 / 60 | 450 | 454,40 | 0,97% | 27,00 / 28,75 |
| 125 / 90 / 75 / 65 / 35 | 515 | 514,05 | 0,18% | 33,80 / 33,80 |

| Caso | Carboidratos IA / USDA (g) | Gorduras IA / USDA (g) | Fibras IA / USDA (g) | Açúcares IA / USDA (g) |
| --- | ---: | ---: | ---: | ---: |
| 1 | 31,20 / 31,31 | 30,90 / 29,41 | 8,20 / 8,26 | 4,10 / 4,11 |
| 2 | 42,00 / 42,47 | 19,30 / 19,38 | 8,00 / 8,77 | 5,20 / 5,94 |
| 3 | 28,80 / 28,76 | 30,20 / 30,26 | 9,60 / 9,65 | 4,30 / 4,30 |

## Como repetir o teste de cálculo

Execute `node --test tests/mealPortions.test.mjs` após instalar as dependências. Os testes locais dispensam credenciais e chamadas à IA. Os resultados esperados foram calculados separadamente a partir do CSV do USDA, com os nutrientes 1008, 1003, 1005, 1004, 1079 e 2000.

O cálculo de referência usado nos testes multiplica os valores por 100 g pelo peso comestível dividido por 100 e pela fração consumida. Na interface, a porcentagem consumida é aplicada à estimativa da IA para o gráfico, os totais e o histórico. O arredondamento ocorre na exibição. A concordância com a tabela é esperada por construção. Variações de receita, teor de água, óleo e variedade continuam afetando a composição real.
