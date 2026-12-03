import { test, expect } from '@playwright/test';

// EJERCICIO 4 - SauceDemo (base de la Pre-entrega 2).
// Datos públicos: la propia página de login los muestra.
const USUARIO = 'standard_user';
const PASSWORD = 'secret_sauce';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
});

test('4A: muestra el formulario de login', async ({ page }) => {
  // TODO: validá que Username y Password se ven (getByPlaceholder)
  // TODO: validá que el botón Login está habilitado (toBeEnabled)

  await expect(page.getByPlaceholder('Username')).toBeVisible();
  await expect(page.getByPlaceholder('Password')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
});

test('4B: inicia sesión con datos válidos', async ({ page }) => {
  // TODO: completá usuario y contraseña, y hacé clic en Login
  // TODO: validá la URL (toHaveURL) y que se ve el texto "Products"
  await page.getByPlaceholder('Username').fill(USUARIO);
  await page.getByPlaceholder('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products')).toBeVisible();

});

test('4C: muestra un error con contraseña incorrecta', async ({ page }) => {
  // TODO: iniciá sesión con una contraseña incorrecta
  // TODO: validá el mensaje de error y que NO se llegó al inventario

  await page.getByPlaceholder('Username').fill(USUARIO);
  await page.getByPlaceholder('Password').fill('clave_incorrecta');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText(/Username and password do not match/)).toBeVisible();
  await expect(page).not.toHaveURL(/inventory\.html/);
});

test('4D: agrega la mochila al carrito', async ({ page }) => {
  // TODO: iniciá sesión de nuevo (este test no depende del 4B)
  // TODO: buscá la tarjeta: getByTestId('inventory-item') + filter "Sauce Labs Backpack"
  // TODO: hacé clic en "Add to cart" y validá "Remove" y el contador en 1
  //       (getByTestId('shopping-cart-badge'))


  await page.getByPlaceholder('Username').fill(USUARIO);
  await page.getByPlaceholder('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  const mochila = page
    .getByTestId('inventory-item')
    .filter({ hasText: 'Sauce Labs Backpack' });
  await mochila.getByRole('button', { name: 'Add to cart' }).click();

  await expect(mochila.getByRole('button', { name: 'Remove' })).toBeVisible();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});
