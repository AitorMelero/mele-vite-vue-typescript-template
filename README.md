# mele-vite-vue-typescript-template

Plantilla de aplicación con Vite, Vue 3, TypeScript, Vue Router y Pinia. Incluye ESLint, Prettier y Vitest con cobertura.

## Requisitos

- Node.js `24.15.0` (fijado en `.nvmrc`).
- pnpm `11.29.1` (fijado en `packageManager` de `package.json`).

## Instalación

Con nvm y Corepack:

```bash
nvm install      # instala la versión de .nvmrc
nvm use
corepack enable  # activa pnpm con la versión de packageManager
pnpm install
pnpm dev
```

## Scripts

| Script                               | Descripción                                        |
| ------------------------------------ | -------------------------------------------------- |
| `pnpm dev`                           | Servidor de desarrollo de Vite                     |
| `pnpm build`                         | Comprueba tipos (`vue-tsc`) y genera `dist/`       |
| `pnpm preview`                       | Sirve el build generado                            |
| `pnpm format:check` / `format:fix`   | Comprueba / aplica Prettier                        |
| `pnpm lint:js:check` / `lint:js:fix` | Comprueba / corrige con ESLint                     |
| `pnpm test`                          | Ejecuta Vitest una vez                             |
| `pnpm test:coverage`                 | Vitest con cobertura (v8)                          |
| `pnpm test:ui`                       | Vitest con interfaz web                            |
| `pnpm check`                         | `format:check` + `lint:js:check` + `test:coverage` |

## CI

El workflow `.github/workflows/check.yml` ejecuta `pnpm check` en cada pull request y en los pushes a `main`.

## Estructura

```
src/
├── main.ts            # Crea la app y registra pinia y router
├── App.vue            # Componente raíz (<RouterView />)
├── env.d.ts           # Tipos de Vite
├── router/index.ts    # Definición de rutas
├── stores/
│   ├── index.ts       # Instancia de pinia
│   └── counter.ts     # Store de ejemplo
└── views/
    ├── HomeView.vue   # Vista de ejemplo
    └── HomeView.spec.ts
```

El alias `@` apunta a `src/`.

## Vue Router

- Las rutas se declaran en `src/router/index.ts`:

    ```ts
    routes: [
        { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
        { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue') },
    ];
    ```

- Las vistas viven en `src/views/` y se cargan de forma diferida con `() => import(...)`.
- `App.vue` pinta la vista activa con `<RouterView />`. Para navegar usa `<RouterLink to="/about">` o `useRouter().push(...)`.

## Pinia

- Los stores viven en `src/stores/` y usan la sintaxis _setup_ (`defineStore('id', () => { ... })`), como `counter.ts`.
- Se usan desde cualquier componente: `const counter = useCounterStore()`.
- En los tests de componentes que usen un store hay que activar una instancia: `setActivePinia(createPinia())` (ver `HomeView.spec.ts`).

## Prescindir de Router o Pinia

Tras cada cambio, comprueba que todo sigue pasando:

```bash
pnpm check && pnpm build
```

### Sin Vue Router

1. `pnpm remove vue-router`
2. Borra `src/router/`.
3. En `src/main.ts`, elimina `import router from './router';` y `.use(router)`.
4. En `src/App.vue`, sustituye `<RouterView />` por `<HomeView />` e impórtalo (`import HomeView from '@/views/HomeView.vue'`).

### Sin Pinia

1. `pnpm remove pinia`
2. Borra `src/stores/`.
3. En `src/main.ts`, elimina `import { pinia } from './stores';` y `.use(pinia)`.
4. En `src/views/HomeView.vue`, sustituye el store por estado local (`const count = ref(0)`, `const double = computed(() => count.value * 2)`) y ajusta el botón.
5. En `src/views/HomeView.spec.ts`, elimina el `beforeEach` con `setActivePinia` y sus imports.

## Agentes

Las reglas para agentes de código están en [`CLAUDE.md`](./CLAUDE.md). La plantilla no incluye skills de agentes propias.
