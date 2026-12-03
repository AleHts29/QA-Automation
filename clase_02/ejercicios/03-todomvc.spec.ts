import { test, expect } from '@playwright/test';

// EJERCICIO 3 - Aislamiento con TodoMVC. Cada test crea sus propias tareas.
test.beforeEach(async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');
});

test('3A: crea una tarea', async ({ page }) => {
  // TODO: escribí "Estudiar Playwright" en el campo y presioná Enter
  // TODO: validá que la tarea se ve y que el campo quedó vacío (toHaveValue)

  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Estudiar Playwright');
  await input.press('Enter');


  const tarea = page.getByRole('listitem').filter({ hasText: 'Estudiar Playwright' });
  await expect(tarea).toBeVisible();
  await expect(input).toHaveValue('');
});

test('3B: completa una tarea', async ({ page }) => {
  // TODO: creá una tarea propia (no uses la del 3A)
  // TODO: marcá su checkbox con check() y validá con toBeChecked()

  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Estudiar Playwright');
  await input.press('Enter');

  const tarea = page.getByRole('listitem').filter({ hasText: 'Estudiar Playwright' });
  const checkbox = tarea.getByRole('checkbox');
  await checkbox.check();
  await expect(checkbox).toBeChecked();


});

test('3C: elimina una tarea', async ({ page }) => {
  // TODO: creá una tarea propia
  // TODO: pasá el mouse con hover() y hacé clic en el botón de borrar
  // TODO: validá que no quedan tareas con toHaveCount(0)

  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Estudiar Playwright');
  await input.press('Enter');

  const tarea = page.getByRole('listitem').filter({ hasText: 'Estudiar Playwright' });
  await tarea.hover();
  await tarea.getByRole('button').click();
  await expect(page.getByRole('listitem')).toHaveCount(0);

});
