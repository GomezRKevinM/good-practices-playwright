import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Cargar variables de entorno desde .env
dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,               // Paralelismo total para velocidad
  forbidOnly: !!process.env.CI,      // Falla en CI si olvidas un test.only
  retries: process.env.CI ? 2 : 0,   // Reintentos solo en CI para evitar flakiness
  workers: process.env.CI ? 4 : undefined,
  
  reporter: [
    ['html'],                        // Reporte legible por humanos
    ['list'],                        // Feedback rápido en consola
    ['blob', { fileName: `report-${process.env.SHARD_INDEX || 1}.zip` }] // Para Sharding en CI
  ],

  use: {
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com/',
    trace: 'on-first-retry',         // Genera traza solo si el test falla (ahorra espacio)
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10000,            // Tiempo límite para cada click/type
    testIdAttribute: 'data-test',             // Facilita la selección de elementos en los tests
    headless: true,                 // Ejecutar en modo headless para CI, puedes cambiarlo a false para desarrollo local
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 13 Pro Max']}
    }
  ],
});