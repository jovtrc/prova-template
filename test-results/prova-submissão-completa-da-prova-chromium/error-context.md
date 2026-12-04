# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: prova.spec.ts >> submissão completa da prova
- Location: tests\prova.spec.ts:6:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Prova enviada!' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Prova enviada!' }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Prova enviada!' })

```

```yaml
- main:
  - text: Pergunta 19 de 19 Clean Code e SOLID
  - progressbar
  - heading "Qual destas funções viola o princípio da responsabilidade única (o S do SOLID)?" [level=2]
  - group "Opções de resposta":
    - text: Opções de resposta
    - radiogroup "Qual destas funções viola o princípio da responsabilidade única (o S do SOLID)?":
      - radio "placeOrder(), que valida, grava no banco e envia e-mail"
      - text: placeOrder(), que valida, grava no banco e envia e-mail
      - radio "isValidCpf(cpf), que só confere se o CPF é válido"
      - text: isValidCpf(cpf), que só confere se o CPF é válido
      - radio "formatCurrency(cents), que só formata o valor em reais" [checked]
      - text: formatCurrency(cents), que só formata o valor em reais
      - radio "calculateShipping(cep, subtotal), que só calcula o frete"
      - text: calculateShipping(cep, subtotal), que só calcula o frete
  - paragraph: O número de matrícula no header não corresponde ao formulário.
  - button "Anterior"
  - button "Enviar"
- alert
```

# Test source

```ts
  84  | 
  85  |   
  86  |     await page.locator('label').filter({ hasText: 'Teste de acessibilidade' }).click();
  87  | 
  88  |     await page.getByRole('button', { name: 'Próxima' }).click()
  89  |     
  90  |   // 9)
  91  | 
  92  |   
  93  |     await page.locator('label').filter({ hasText: 'Um conjunto de casos de teste' }).click();
  94  | 
  95  |     await page.getByRole('button', { name: 'Próxima' }).click()
  96  | 
  97  |   // 10)
  98  | 
  99  |   
  100 |     await page.locator('label').filter({ hasText: 'Porque cupons com data de validade só podem ser testados manualmente' }).click();
  101 | 
  102 |     await page.getByRole('button', { name: 'Próxima' }).click()
  103 | 
  104 |     // 11)
  105 | 
  106 |   
  107 |     await page.locator('label').filter({ hasText: 'Escrever o teste antes do código que vai fazê-lo passar' }).click();
  108 | 
  109 |     await page.getByRole('button', { name: 'Próxima' }).click()
  110 | 
  111 |   // 12)
  112 | 
  113 |   
  114 |     await page.locator('label').filter({ hasText: 'Simula um usuário real clicando nas telas do navegador, do início ao fim' }).click();
  115 | 
  116 |     await page.getByRole('button', { name: 'Próxima' }).click()
  117 | 
  118 |   // 13)
  119 | 
  120 |   
  121 |     await page.locator('label').filter({ hasText: 'Porque acompanha o comportamento do app depois que ele está em produção' }).click();
  122 | 
  123 |     await page.getByRole('button', { name: 'Próxima' }).click()
  124 | 
  125 |   // 14)
  126 | 
  127 |   
  128 |     await page.locator('label').filter({ hasText: 'Porque acha o botão pelo papel e nome, que não mudam com o CSS' }).click();
  129 | 
  130 |     await page.getByRole('button', { name: 'Próxima' }).click()
  131 | 
  132 | 
  133 |   // 15)
  134 | 
  135 |   
  136 |     await page.locator('label').filter({ hasText: 'Prepara os dados de entrada do teste' }).click();
  137 | 
  138 |     await page.getByRole('button', { name: 'Próxima' }).click()
  139 | 
  140 |   // 16)
  141 | 
  142 |   
  143 |     await page.locator('label').filter({ hasText: 'A facilidade de achar a causa de uma falha' }).click();
  144 | 
  145 |     await page.getByRole('button', { name: 'Próxima' }).click()
  146 | 
  147 |   // 17)
  148 | 
  149 |   
  150 |     await page.locator('label').filter({ hasText: 'Os dois escrevem código, planejam o software e testam' }).click();
  151 | 
  152 |     await page.getByRole('button', { name: 'Próxima' }).click()
  153 | 
  154 |      // 18)
  155 | 
  156 |   
  157 |     await page.locator('label').filter({ hasText: 'Teste de regressão' }).click();
  158 | 
  159 |     await page.getByRole('button', { name: 'Próxima' }).click()
  160 | 
  161 |      // 19)
  162 | 
  163 |   
  164 |     await page.locator('label').filter({ hasText: 'formatCurrency(cents), que só formata o valor em reais' }).click();
  165 | 
  166 | 
  167 | 
  168 |         await page.waitForTimeout(5000);
  169 | 
  170 | 
  171 |     await page.getByRole('button', { name: 'Enviar' }).click()
  172 | 
  173 | 
  174 | 
  175 | 
  176 | 
  177 | 
  178 | 
  179 | 
  180 | 
  181 | 
  182 |   // Confirmar envio
  183 |   // Remover o comentário quando terminar de escrever o código
> 184 |    await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
      |                                                                        ^ Error: expect(locator).toBeVisible() failed
  185 | });
  186 | 
```