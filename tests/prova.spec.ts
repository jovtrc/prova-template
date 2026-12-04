import { test, expect } from '@playwright/test';

const MEU_RM   = '241142 241507'
const BASE_URL = 'https://prova.carvalho.cc';

test('submissão completa da prova', async ({ browser }) => {
  const context = await browser.newContext({
    extraHTTPHeaders: { 'x-exam-student-id': MEU_RM },
  });
  const page = await context.newPage();

  await page.goto(BASE_URL);

  // Dry-run banner should NOT appear
  await expect(page.locator('#dry-run-banner')).not.toBeVisible();

  // escreva o teste a partir daqui
  

 await page.getByRole('textbox', { name: 'Número da Matrícula' }).fill("241142 241507");
 await page.getByRole('textbox', { name: 'Nome Completo' }).fill('beatriz Alves e Gustavo Bastos');
 await page.getByRole('textbox', { name: 'URL do Repositório' }).fill('https://github.com/Eubiass/prova-template');
 await page.getByRole('button', { name: 'Iniciar Prova' }).click();

 await page.getByRole('radio', { name: 'Teste exploratorio' }).click();
 await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'O código tem um bug: cobra frete em R$ 200,00 exatos' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Escopo dos testes, critérios de sucesso, dependências e riscos' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Teste unitário' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'O custo e o tempo de cada teste' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Porque toda mudança passa pelos testes antes de chegar à produção' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Porque um seletor CSS não consegue clicar em botões' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Testes unitários' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'CTO' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Escrever os testes só depois que o sistema está pronto' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Testa um trecho de lógica isolado, sem dependências externas' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Executa a função que está sendo testada' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Teste exploratório' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Porque toBeVisible confere uma única vez, logo que a linha é executada' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Rodar os testes com o navegador sem janela (headless)' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'O documento com o escopo, os riscos e as dependências' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Os dois escrevem código, planejam o software e testam' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Porque o Vitest não consegue criar objetos Date' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'placeOrder(), que valida, grava no banco e envia e-mail' }).click();
  await page.getByRole('button', { name: 'Enviar' }).click();
  
  // Confirmar envio
  await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
});
