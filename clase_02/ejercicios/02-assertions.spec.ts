import { test, expect } from '@playwright/test';

// EJERCICIO 2 - Assertions. El botón aparece 2 segundos después. No usa internet.
const PAGINA_LENTA = `
  <h1>Checkout</h1>
  <div id="zona"></div>
  <p id="msg" role="status"></p>
  <script>
    setTimeout(() => {
      const boton = document.createElement('button');
      boton.textContent = 'Confirmar';
      boton.onclick = () => { document.querySelector('#msg').textContent = 'Compra confirmada'; };
      document.querySelector('#zona').append(boton);
    }, 2000);
  </script>`;

test('2A: confirma la compra sin mirar una sola vez', async ({ page }) => {
  await page.setContent(PAGINA_LENTA);
  const confirmar = page.getByRole('button', { name: 'Confirmar' });

  // BUG: isVisible() mira un instante, da false y el test queda verde sin hacer nada
  // TODO: sacá el if. Usá expect(...).toBeVisible(), hacé clic
  // y validá el texto "Compra confirmada" (role status)
  // if (await confirmar.isVisible()) {
  //   await confirmar.click();
  // }
  
  // Fix: Usar expect para esperar a que el botón sea visible y luego hacer clic
  await expect(confirmar).toBeVisible();
  await confirmar.click();
  await expect(page.getByRole('status')).toHaveText('Compra confirmada');
});



test('2B: confirma la compra sin espera fija', async ({ page }) => {
  await page.setContent(PAGINA_LENTA);
  // TODO: borrá la espera fija y agregá la assertion que falta al final
  // await page.waitForTimeout(3000);
  // await page.getByRole('button', { name: 'Confirmar' }).click();


  // fix: Usar expect para esperar a que el botón sea visible y luego hacer clic
  await page.getByRole('button', { name: 'Confirmar' }).click();
  await expect(page.getByRole('status')).toHaveText('Compra confirmada');
});
