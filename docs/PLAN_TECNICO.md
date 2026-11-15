# ScienceLab — Auditoría y plan técnico

## 1. Auditoría del repositorio existente

| Aspecto | Hallazgo |
| --- | --- |
| Producto | El repositorio contiene **Fumómetro / Ritmo**, una PWA de seguimiento personal. No guarda relación con ScienceLab. |
| Framework | React 19 + Vite 7, enrutado con `react-router-dom` 7 (HashRouter). |
| Lenguaje | TypeScript 5.9 estricto (`noUncheckedIndexedAccess`). |
| Componentes | `src/app`, `src/components`, `src/features/<dominio>`, `src/domain` (lógica pura con tests). |
| Dependencias | Tailwind 4 (`@tailwindcss/vite`), zod, idb, recharts, lucide-react, date-fns, Vitest, Playwright. |
| Almacenamiento | IndexedDB local (sin servidor). |
| Diseño | Tema oscuro carbón con acento lima; Inter + Space Grotesk. |

**Decisión:** ScienceLab se construye como **proyecto independiente en `sciencelab/`**, con el mismo stack y las mismas versiones, sin modificar ningún archivo de Fumómetro. Así no se rompe ninguna funcionalidad previa y cada producto se puede compilar y publicar por separado.

## 2. Arquitectura

```
sciencelab/src
├── lib/            lógica pura y verificable (con tests)
│   ├── physics.ts     ondas, sonido, decibeles, espectro EM, lente delgada
│   ├── audio.ts       generador de tonos con Web Audio (volumen seguro)
│   ├── progress.ts    progreso, intentos, errores por tema, repaso
│   └── grading.ts     corrección de cada tipo de pregunta
├── components/     UI reutilizable: Slider, Formula, Exercise (pistas progresivas),
│                   Quiz (6 tipos de pregunta), Hotspots anatómicos, Layout
├── sims/           simuladores: WaveSim, SoundSim, TimbreSim, SpectrumSim, EyeSim,
│                   MediumSim (transversal vs. longitudinal), EMWaveSim
├── diagrams/       diagramas SVG interactivos: oído y ojo
├── content/        los 5 laboratorios (texto, ejercicios y evaluaciones como datos)
└── pages/          Inicio, Laboratorio (7 etapas), Simuladores, Progreso
```

### Tecnologías por necesidad

| Necesidad | Elección | Motivo |
| --- | --- | --- |
| Animación y renderizado de ondas | Canvas 2D + `requestAnimationFrame` | Miles de puntos por cuadro sin coste de DOM; ecuación evaluada en cada cuadro. |
| Gráficas y diagramas | SVG generado en React | Nítido, accesible (títulos, foco por teclado), escalable. |
| Audio | Web Audio API (`OscillatorNode` + `PeriodicWave`) | Lo que se ve es exactamente lo que suena: mismos armónicos en gráfica y audio. |
| Persistencia | `localStorage` versionado y validado con zod | Datos pequeños; sin cuenta ni servidor. Exportar/borrar desde Progreso. |

## 3. Modelos científicos usados

- **Onda armónica:** `y(x,t) = A·sin(k·x − ω·t)`, con `k = 2π/λ`, `ω = 2π·f`, `v = λ·f`, `T = 1/f`. En el simulador solo dos de `v`, `λ`, `f` son independientes: el estudiante elige cuál se calcula.
- **Sonido:** velocidad en aire `v ≈ 331 + 0,6·T(°C)` m/s; valores tabulados para agua (~1480 m/s) y acero (~5900 m/s). Nivel sonoro `L = 10·log₁₀(I/I₀)`, `I₀ = 10⁻¹² W/m²`.
- **Timbre:** síntesis aditiva `Σ aₙ·sin(2π·n·f·t)`. Los perfiles de instrumentos se declaran como **aproximaciones didácticas**, no grabaciones.
- **Espectro EM:** `c = λ·f`, `E = h·f`. Límites entre bandas aproximados (se indica en la interfaz).
- **Ojo:** modelo de **ojo reducido** (una sola lente equivalente, retina a 17 mm, ~59 D relajado), ecuación de lente delgada `1/f = 1/dₒ + 1/dᵢ`, acomodación de hasta +10 D (adulto joven). Trazado paraxial real: el tamaño del círculo de desenfoque se calcula, no se dibuja a ojo.

## 4. Sistema pedagógico

Cada laboratorio tiene 7 etapas: Introducción → Concepto → Visual → Ejemplo cotidiano → Simulación → Ejercicios guiados → Evaluación. Los términos se definen antes de usarse (tarjetas de glosario en línea). Cada fórmula muestra variables, unidades, cuándo usarla, un ejemplo paso a paso y ejercicios similares. Los ejercicios guiados revelan **pistas progresivas**; la solución completa solo aparece después de intentar o agotar las pistas.

## 5. Evaluación y seguimiento

Tipos: selección múltiple, verdadero/falso, asociación, interpretación de gráficos, problemas numéricos (con tolerancia y unidades) e identificación anatómica (clic en el diagrama). Cada pregunta lleva un **tema**; se registran intentos, aciertos, errores por tema y los temas con más errores pasan a «pendientes de repaso».

## 6. Verificación

- Tests unitarios (Vitest) de todas las fórmulas y de la corrección de preguntas.
- Prueba manual en navegador de cada simulador y de cada laboratorio completo, en escritorio y móvil.
