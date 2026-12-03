import { defineConfig } from '@playwright/test';
import base from './playwright.config';

// Misma configuración, pero corre la carpeta ejercicios/
export default defineConfig({ ...base, testDir: './ejercicios' });
