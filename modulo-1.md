# Modúlo 1: Fundamentos y Configuración Profesional

## 1. Conceptos Claves

La configuración inicial define la estabilidad. No es solo "donde corre el test", es cómo se recupera de fallos y cómo nos informa de ellos.

* _baseURL_: No es una navegación automática. Es un prefijo. Permite portabilidad entre entornos (Dev, Staging, Prod).

* _Trace Viewer_: La "Caja Negra" del test. Se abre con npx playwright show-trace path/to/trace.zip.

* _dotenv_: Para manejar secretos. Nunca se suben los .env al repositorio. (se puede subir en su lugar `.env.example` para dar una plantilla de las variables de entornos necesarias para el proyecto)

## 2. Configuración Recomendada ( `playwright.config.ts` )

```typescript
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0, // Reintentos solo en CI
  reporter: [
    ['html'], 
    ['blob', { fileName: `report-${process.env.SHARD_INDEX || 1}.zip` }] // Corregido: extensión .zip obligatoria
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
    trace: 'on-first-retry', // Solo genera rastro si falla
    actionTimeout: 10000,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

## 3. Anti-patrón vs Buena práctica

* ✖️ **Mal:** Escribir `page.goto('https://staging.com/login')` en el test.
* ✅ **Bien:** Usar `page.goto('/login')` confiando en él `baseURL`.
* ✖️ **Mal:** Intentar abrir el archivo de la carpeta `blob-report/` con el comando `show-trace`.
* ✅ **Bien:** Abrir el archivo `trace.zip` que reside dentro de la carpeta `test-results/`.