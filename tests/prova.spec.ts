import { test, expect } from '@playwright/test';

const MEU_RM   = '241144 - 241158'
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
  await page.goto("https://prova.carvalho.cc");

  await page.getByRole('textbox', {name: 'Número de Matrícula'}).fill(MEU_RM);

  await page.getByRole('textbox', {name: 'Nome Completo'}).fill('Marcos Ferreira Teodoro Alves - Eduardo Borges Travia Filho');

  await page.getByRole('textbox', {name: 'URL do Repositório'}).fill('https://github.com/MarcosFerreira570/prova-template');

  await page.getByRole('button', {name: 'Iniciar Prova', exact: true}).click();

  await page.getByRole('radio', {name: 'Porque acha o botão pelo papel e nome, que não mudam com o CSS'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click(); 

  await page.getByRole('radio', {name: 'Teste de integração'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click(); 

  await page.getByRole('radio', {name: 'Porque toda mudança passa pelos testes antes de chegar à produção'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();
  
  await page.getByRole('radio', {name: 'O código tem um bug: cobra frete em R$ 200,00 exatos'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();
   
  await page.getByRole('radio', {name: 'Um conjunto de casos de teste'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();

  await page.getByRole('radio', {name: 'O custo e o tempo de cada teste'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();
  
  await page.getByRole('radio', {name: 'Testa um trecho de lógica isolado, sem dependências externas'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();
  
  await page.getByRole('radio', {name: 'placeOrder(), que valida, grava no banco e envia e-mail'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();

  await page.getByRole('radio', {name: 'Porque o teste fixa a data e o resultado não muda com o dia'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();

  await page.getByRole('radio', {name: 'Porque o expect repete a checagem até passar ou o tempo acabar'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();

  await page.getByRole('radio', {name: 'Testar pelo comportamento, sem olhar o código por dentro'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();
  
  await page.getByRole('radio', {name: 'Escopo dos testes, critérios de sucesso, dependências e riscos'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();

  await page.getByRole('radio', {name: 'Testes end-to-end'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();

  await page.getByRole('radio', {name: 'Os dois escrevem código, planejam o software e testam'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();
  
  await page.getByRole('radio', {name: 'Teste exploratório'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();
  
  await page.getByRole('radio', {name: 'CTO'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();
  
  await page.getByRole('radio', {name: 'Executa a função que está sendo testada'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();
  
  await page.getByRole('radio', {name: 'Escrever o teste antes do código que vai fazê-lo passar'}).check();

  await page.getByRole('button', {name: 'Próxima', exact: true}).click();

  await page.getByRole('radio', {name: 'Teste de regressão'}).check();

  await page.getByRole('button', {name: 'Enviar', exact: true}).click();


  





  




  

  // Confirmar envio
  // Remover o comentário quando terminar de escrever o código
  // await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
});
