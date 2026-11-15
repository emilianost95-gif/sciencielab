# ScienceLab

Laboratorio interactivo de ciencias para educación de adultos: ondas, sonido, audición, luz y visión, desde cero.

## Contenido

| Laboratorio | Temas | Simuladores |
| --- | --- | --- |
| 01 · Fundamentos de las ondas | perturbación, energía vs. materia, crestas/valles, A, λ, f, T, `v = λ·f`, `T = 1/f` | Ondas (continua y pulso), partículas del medio |
| 02 · Tipos de ondas | mecánicas/electromagnéticas, transversales/longitudinales, sismos, `c = λ·f`, espectro | Medios (y vacío), onda EM, espectro electromagnético |
| 03 · El sonido y la audición | producción, velocidad, eco, rango audible, infra/ultrasonido, decibeles, anatomía del oído | Osciloscopio con tonos, decibeles, recorrido del sonido |
| 04 · Percepción del sonido | tono, timbre (armónicos, espectro), intensidad vs. volumen percibido | Comparador de sonidos, timbre aditivo, decibeles |
| 05 · La luz y el ojo humano | luz visible, reflexión, refracción, absorción, anatomía del ojo, formación de imagen, conos y bastones | Refracción (Snell), ojo (ojo reducido), espectro, punto ciego |

Cada laboratorio tiene 7 etapas: introducción, explicación, visualización, ejemplos cotidianos, simulación, ejercicios guiados (pistas progresivas, errores típicos detectados, solución bloqueada hasta intentar) y evaluación (selección múltiple, V/F, asociación, gráficos, problemas e identificación anatómica), más una explicación con palabras propias con autoevaluación.

El progreso (etapas, ejercicios, intentos, errores por tema y temas a repasar) se guarda en `localStorage` del navegador; se puede exportar e importar desde «Mi progreso».

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5180
npm run check    # tipos + tests + build
```

Stack: React 19, Vite 7, TypeScript estricto, Tailwind 4, Canvas 2D/SVG, Web Audio API, zod. Ver `docs/PLAN_TECNICO.md` para la auditoría, la arquitectura y los modelos científicos.

El build usa rutas relativas y `HashRouter`, así que `dist/` se puede publicar en cualquier hosting estático.

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: corre los tests, compila y publica en GitHub Pages (https://emilianost95-gif.github.io/sciencielab/). Requiere una vez **Settings → Pages → Source: GitHub Actions**.
