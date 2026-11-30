// Minha academia: marcar os aparelhos e o treino troca sozinho o que não dá para fazer.
const { test, expect, abrir, lerEstado, comecarTreino } = require('./ajuda');

const FOTOS = process.env.FOTOS_ACADEMIA;

test('sem leg press nem extensora: o Legs troca pelos mais parecidos', async ({ page }) => {
  await abrir(page, { quando: '2026-11-30T18:00:00', estado: { proximo: 2 } });
  await expect(page.locator('.hero h2')).toContainText('LEGS A');
  await expect(page.locator('.exercicios-treino')).toContainText('Leg press');
  await page.click('.link-academia');
  const folha = page.locator('.academia-folha');
  await folha.locator('label:has-text("Leg press") input').uncheck();
  await folha.locator('label:has-text("Cadeira extensora") input').uncheck();
  if (FOTOS) await page.screenshot({ path: `${FOTOS}/a_folha.png` });
  await folha.locator('.salvar-academia').click();
  await expect(page.locator('.toast')).toContainText('trocados');
  const lista = page.locator('.exercicios-treino');
  await expect(lista).not.toContainText('Leg press');
  await expect(lista).toContainText('trocado pela sua academia');
  const e = await lerEstado(page);
  expect(e.academia).not.toContain('leg-press');
  expect(e.academia).toContain('halteres');
  if (FOTOS) await page.screenshot({ path: `${FOTOS}/a_lista.png`, fullPage: true });

  // no treino, o cartão já vem trocado
  await comecarTreino(page);
  for (let k = 0; k < 6 && !(await page.locator('.cartao.topo .trocar:has-text("Trocado")').count()); k++) {
    await page.click('.acao.depois');
    await page.waitForTimeout(350);
  }
  await expect(page.locator('.cartao.topo .trocar')).toContainText('Trocado');
});

test('em casa só com halteres, a biblioteca mostra só o que dá para fazer', async ({ page }) => {
  await abrir(page, { quando: '2026-11-30T18:00:00', estado: { academia: ['halteres', 'banco', 'elastico'] } });
  await page.click('.inicio > .botao.secundario[icone="trocar"], .inicio .botao:has-text("Biblioteca com")');
  await expect(page.locator('.filtro-academia input')).toBeChecked();
  const contagem = async () => Number((await page.locator('.contagem').textContent()).match(/\d+/)[0]);
  const so = await contagem();
  await page.locator('.filtro-academia input').uncheck();
  expect(await contagem()).toBeGreaterThan(so);
  await page.keyboard.press('Escape');
  // aeróbico: sem esteira, bicicleta etc., só os esportes
  await page.goto('./');
  await page.evaluate(() => {
    const x = JSON.parse(localStorage.getItem('ppl:estado'));
    x.historico = [{ data: '2026-11-20', treino: 'push_a' }];
    localStorage.setItem('ppl:estado', JSON.stringify(x));
  });
  await page.reload();
  await page.click('.aerobico-atalho');
  await expect(page.locator('.aerobico-linha:has-text("Esteira")')).toHaveCount(0);
  await expect(page.locator('.aerobico-linha:has-text("Basquete")')).toHaveCount(1);
});
