import { test, expect } from '@playwright/test';

// EJERCICIO 1 - Locators. No usa internet: el HTML está acá abajo.
const CON_TAILWIND = `
  <form>
    <label for="email">Correo electrónico</label>
    <input id="email" class="border rounded">
    <button type="button" class="bg-blue-600"
      onclick="document.querySelector('#msg').textContent='Suscripción confirmada'">Suscribirme</button>
    <p id="msg" role="status"></p>
  </form>`;

// Mismo formulario: cambian las clases y hay un div nuevo.
const CON_BOOTSTRAP = `
  <form>
    <div class="mb-3">
      <label for="email">Correo electrónico</label>
      <input id="email" class="form-control">
    </div>
    <button type="button" class="btn btn-primary"
      onclick="document.querySelector('#msg').textContent='Suscripción confirmada'">Suscribirme</button>
    <p id="msg" role="status"></p>
  </form>`;

const PRODUCTOS = `
  <ul>
    <li><h3>Mochila</h3><button onclick="this.textContent='Quitar'">Agregar</button></li>
    <li><h3>Remera</h3><button onclick="this.textContent='Quitar'">Agregar</button></li>
  </ul>`;




test('1A: se suscribe con el diseño Tailwind', async ({ page }) => {
  await page.setContent(CON_TAILWIND);
  // TODO: cambiá estos dos locators frágiles por getByLabel y getByRole
  // await page.locator('form > input.border').fill('ana@test.com');
  // await page.locator('button.bg-blue-600').click();

  //correcion
  await page.getByLabel('Correo electrónico').fill('ana@test.com');
  await page.getByRole('button', { name: 'Suscribirme' }).click();

  await expect(page.getByRole('status')).toHaveText('Suscripción confirmada');
});

test('1B: se suscribe con el diseño Bootstrap', async ({ page }) => {
  await page.setContent(CON_BOOTSTRAP);
  // TODO: pegá acá las mismas líneas del 1A. ¿Funcionan sin cambios?
  //correcion
  await page.getByLabel('Correo electrónico').fill('ana@test.com');
  await page.getByRole('button', { name: 'Suscribirme' }).click();

  await expect(page.getByRole('status')).toHaveText('Suscripción confirmada');
});




test('1C: agrega solo la mochila', async ({ page }) => {
  await page.setContent(PRODUCTOS);
  // TODO: hay dos botones "Agregar". Buscá la tarjeta con getByRole('listitem')
  // y .filter({ hasText: 'Mochila' }), y hacé clic en el botón de adentro.
  const mochila = page.getByRole('listitem').filter({ hasText: 'Mochila' });
  const remera = page.getByRole('listitem').filter({ hasText: 'Remera' });

   await mochila.getByRole('button', { name: 'Agregar' }).click();



  // TODO: validá que la mochila muestra "Quitar" y la remera sigue en "Agregar"
  await expect(mochila.getByRole('button', { name: 'Quitar' })).toBeVisible();
  await expect(remera.getByRole('button', { name: 'Agregar' })).toBeVisible();

});

