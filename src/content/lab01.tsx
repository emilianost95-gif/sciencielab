import { Formula } from '@/components/Formula';
import { Callout, Term } from '@/components/ui';
import { WaveSim } from '@/sims/WaveSim';
import { MediumSim } from '@/sims/MediumSim';
import { Block, Examples, Experiments, Figure, KeyIdea, Objectives, Prose } from './kit';
import { FrequencyCompareFigure, PeriodFigure, WaveAnatomyFigure } from './figures';
import type { Lab } from './types';

const objectives = [
  'Explicar qué es una onda y qué transporta (y qué no).',
  'Reconocer crestas, valles, amplitud y longitud de onda en un dibujo.',
  'Diferenciar frecuencia y período, y pasar de uno al otro.',
  'Usar v = λ · f para calcular velocidad, longitud de onda o frecuencia.',
];

function Intro() {
  return (
    <Prose>
      <p>
        Pensá en «la ola» de un estadio. Cada persona solo se para y se vuelve a sentar en su lugar, pero algo recorre todo el estadio a gran velocidad.
        ¿Qué es eso que viaja, si nadie se mueve de su asiento?
      </p>
      <p>
        Eso que viaja es una <strong>onda</strong>. Las ondas están en todas partes: el sonido de una voz, la luz del Sol, la señal del celular,
        las olas del mar y los terremotos. En este laboratorio vas a aprender, desde cero, qué tienen todas en común y cómo se miden.
      </p>
      <Objectives items={objectives} question="Si tirás una piedra a un estanque, ¿la hoja que flota lejos viaja hasta la orilla con las ondas?" />
    </Prose>
  );
}

function Concepto() {
  return (
    <div>
      <Block title="Qué es una onda" step={1}>
        <Prose>
          <p>
            Todo empieza con una <Term def="Un cambio o alteración en un lugar: un golpe, una sacudida, una vibración. Por ejemplo, mover de golpe la punta de una cuerda.">perturbación</Term>.
            Si sacudís una vez la punta de una cuerda, ese trozo se mueve y «tira» del trozo de al lado, que a su vez tira del siguiente. Así la perturbación se
            <Term def="Avanzar de un lugar a otro, pasando de punto en punto."> propaga</Term> a lo largo de la cuerda.
          </p>
          <p>
            Una <strong>onda</strong> es una perturbación que se propaga y <strong>transporta energía</strong> de un lugar a otro.
            Muchas ondas necesitan un <Term def="La sustancia por la que viaja la onda: el agua, el aire, una cuerda, la tierra.">medio</Term> para viajar; otras, como la luz, no (lo verás en el Laboratorio 02).
          </p>
        </Prose>
        <KeyIdea>Una onda transporta energía, pero no transporta materia. Lo que viaja es la perturbación, no las partículas.</KeyIdea>
        <Prose>
          <p>
            Por eso en el estadio nadie cambia de asiento, y por eso una hoja en el estanque sube y baja casi en el mismo lugar cuando pasan las ondas.
            La energía, en cambio, sí llega lejos: una ola puede romper contra las rocas con la energía que recibió del viento a cientos de kilómetros.
          </p>
        </Prose>
        <div className="mt-4"><MediumSim allowVacuum={false} /></div>
      </Block>

      <Block title="Las partes de una onda" step={2}>
        <Prose>
          <ul>
            <li><strong>Posición de equilibrio:</strong> dónde estaría cada punto si no hubiera onda (la cuerda quieta).</li>
            <li><strong>Cresta:</strong> el punto más alto de la onda. <strong>Valle:</strong> el punto más bajo.</li>
            <li><strong>Amplitud (A):</strong> la distancia desde la posición de equilibrio hasta una cresta (o hasta un valle). Indica cuánta energía lleva la onda: más amplitud, más energía. Se mide en metros (m).</li>
            <li><strong>Longitud de onda (λ):</strong> la distancia entre dos crestas seguidas (o entre dos valles seguidos). Se escribe con la letra griega λ, «lambda». Se mide en metros (m).</li>
          </ul>
        </Prose>
      </Block>

      <Block title="Frecuencia y período: el ritmo de la onda" step={3}>
        <Prose>
          <p>
            Ahora mirá un solo punto de la cuerda. Sube, baja y vuelve a donde empezó: eso es una <Term def="Un ciclo completo del movimiento: subir, bajar y volver al punto de partida.">oscilación</Term>.
          </p>
          <ul>
            <li><strong>Frecuencia (f):</strong> cuántas oscilaciones completas hay en un segundo. Se mide en <strong>hercios (Hz)</strong>: 1 Hz = 1 oscilación por segundo.</li>
            <li><strong>Período (T):</strong> cuánto tiempo tarda una oscilación completa. Se mide en <strong>segundos (s)</strong>.</li>
          </ul>
          <p>Son dos formas de decir lo mismo al revés: si en 1 segundo hay 4 oscilaciones (f = 4 Hz), cada una dura un cuarto de segundo (T = 0,25 s).</p>
        </Prose>
        <div className="mt-4">
          <Formula
            expression={<>T = 1 / f</>}
            read="el período es igual a uno dividido la frecuencia"
            variables={[
              { symbol: 'T', name: 'Período: tiempo de una oscilación', unit: 's (segundos)' },
              { symbol: 'f', name: 'Frecuencia: oscilaciones por segundo', unit: 'Hz (hercios) = 1/s' },
            ]}
            when={<p>Cuando conocés la frecuencia y querés el período, o al revés (f = 1 / T). Sirve para cualquier cosa que se repite: ondas, péndulos, el latido del corazón.</p>}
            example={{
              statement: <p>Una boya en el mar hace <strong>0,2 oscilaciones por segundo</strong> (f = 0,2 Hz). ¿Cuánto tarda cada oscilación?</p>,
              steps: [<>Escribo la fórmula: T = 1 / f.</>, <>Reemplazo: T = 1 / 0,2 Hz.</>, <>Divido: 1 ÷ 0,2 = 5.</>, <>La unidad: 1/Hz = segundos.</>],
              result: <>T = 5 s. La boya tarda 5 segundos en subir, bajar y volver.</>,
            }}
          />
        </div>
      </Block>

      <Block title="Velocidad de propagación" step={4}>
        <Prose>
          <p>
            La <strong>velocidad de propagación (v)</strong> indica qué tan rápido avanza la onda (la perturbación), en metros por segundo (m/s).
            Depende del <strong>medio</strong>: una cuerda más tensa, o un material más rígido, transmite la onda más rápido.
          </p>
          <p>
            Hay una relación muy simple: en cada oscilación (un período T), la onda avanza exactamente una longitud de onda λ.
            Como velocidad = distancia ÷ tiempo, v = λ / T. Y como 1/T = f, queda la ecuación fundamental de las ondas:
          </p>
        </Prose>
        <div className="mt-4">
          <Formula
            expression={<>v = λ · f</>}
            read="la velocidad es igual a la longitud de onda por la frecuencia"
            variables={[
              { symbol: 'v', name: 'Velocidad de propagación', unit: 'm/s' },
              { symbol: 'λ', name: 'Longitud de onda', unit: 'm (metros)' },
              { symbol: 'f', name: 'Frecuencia', unit: 'Hz = 1/s' },
            ]}
            when={
              <>
                <p>Cuando conocés dos de las tres cantidades y querés la tercera. Despejando:</p>
                <ul>
                  <li>v = λ · f (multiplicar)</li>
                  <li>λ = v / f (dividir la velocidad por la frecuencia)</li>
                  <li>f = v / λ (dividir la velocidad por la longitud de onda)</li>
                </ul>
                <p>Verificá unidades: m × 1/s = m/s ✓.</p>
              </>
            }
            example={{
              statement: <p>En una cuerda, las ondas tienen λ = 0,5 m y f = 6 Hz. ¿A qué velocidad viajan?</p>,
              steps: [<>Identifico los datos: λ = 0,5 m; f = 6 Hz. Busco v.</>, <>Elijo la fórmula: v = λ · f.</>, <>Reemplazo: v = 0,5 m × 6 Hz.</>, <>Calculo: 0,5 × 6 = 3. Unidades: m × 1/s = m/s.</>],
              result: <>v = 3 m/s.</>,
            }}
          />
        </div>
        <Callout tone="warn" title="Error frecuente">
          <p>
            Creer que si aumentás la frecuencia la onda va más rápido. <strong>En un mismo medio, la velocidad no cambia</strong>: si f aumenta, λ disminuye en la misma proporción para que λ · f siga igual. Lo probás en el simulador.
          </p>
        </Callout>
      </Block>
    </div>
  );
}

function Visual() {
  return (
    <div>
      <Block title="Una onda congelada en el tiempo">
        <Prose><p>Como una foto: muestra cómo está toda la cuerda en un instante. Acá se miden la amplitud y la longitud de onda (distancias).</p></Prose>
        <Figure caption="El eje horizontal es posición (metros). La amplitud se mide desde la línea de equilibrio, no desde el valle: de valle a cresta hay 2A.">
          <WaveAnatomyFigure />
        </Figure>
      </Block>
      <Block title="Un punto a lo largo del tiempo">
        <Prose><p>Ahora el eje horizontal es <strong>tiempo</strong>. Es como filmar un solo punto de la cuerda. Acá se mide el período.</p></Prose>
        <Figure caption="Cuidado: los dos gráficos se parecen, pero en uno la distancia entre crestas es λ (metros) y en el otro es T (segundos). Mirá siempre qué dice el eje.">
          <PeriodFigure />
        </Figure>
      </Block>
      <Block title="Más frecuencia, menor longitud de onda">
        <Figure caption="En la misma cuerda (misma velocidad), si duplicás la frecuencia, λ se reduce a la mitad: 2 m × 1 Hz = 1 m × 2 Hz = 2 m/s.">
          <FrequencyCompareFigure />
        </Figure>
      </Block>
    </div>
  );
}

function Cotidiano() {
  return (
    <Examples
      items={[
        { icon: '🏟️', title: 'La ola del estadio', text: <p>Nadie se desplaza, pero la ola da la vuelta. Cada persona es una «partícula» que solo sube y baja: lo que viaja es la perturbación.</p> },
        { icon: '🪨', title: 'Una piedra en el estanque', text: <p>Se forman círculos que se agrandan. Una hoja flotando sube y baja cuando pasan, pero no viaja con ellos hacia la orilla.</p> },
        { icon: '🌊', title: 'Las olas del mar', text: <p>Las olas del océano abierto pueden tener un período de unos 8 segundos y una longitud de onda de unos 100 metros.</p>, numbers: <>v = λ / T = 100 m / 8 s ≈ 12,5 m/s (unos 45 km/h)</> },
        { icon: '🪢', title: 'Una soga atada a un poste', text: <p>Si movés la mano más rápido (más frecuencia), aparecen más ondas en la soga y más juntas (menor λ). Si la tensás más, las ondas viajan más rápido.</p> },
        { icon: '📻', title: 'La radio FM', text: <p>Una emisora en «100,1» transmite ondas de 100,1 millones de hercios. Son ondas electromagnéticas que viajan a la velocidad de la luz.</p>, numbers: <>λ = v / f = 300 000 000 / 100 100 000 ≈ 3 m</> },
        { icon: '❤️', title: 'El ritmo cardíaco', text: <p>No es una onda que viaja por el aire, pero sí algo periódico: 60 latidos por minuto es 1 latido por segundo, o sea f = 1 Hz y T = 1 s.</p> },
      ]}
    />
  );
}

function Simulacion() {
  return (
    <div>
      <Prose><p>Este simulador calcula la forma de la onda con la ecuación y = A · sen(k·x − ω·t) en cada cuadro. Los números que ves son los reales de la cuerda modelada.</p></Prose>
      <div className="mt-4"><WaveSim /></div>
      <Experiments
        items={[
          <>Con «Calcular λ» elegido (la velocidad la fija el medio), duplicá la frecuencia. ¿Qué pasa con λ? ¿Y con v?</>,
          <>Cambiá solo la amplitud. ¿Cambia la velocidad con que avanzan las crestas? ¿Cambia λ?</>,
          <>Mirá el punto rojo durante varios segundos. ¿Se desplaza hacia la derecha? Medí cuánto tarda en volver arriba y compará con el período T.</>,
          <>Pasá a «Un solo pulso» y sacudí la cuerda. Seguí el pulso: ¿cuánto tarda en recorrer los 8 m? Comprobá con t = distancia / v.</>,
          <>Elegí «Calcular v», poné λ = 2 m y f = 1,5 Hz. Predecí v antes de mirar el resultado.</>,
        ]}
      />
    </div>
  );
}

export const lab01: Lab = {
  id: 'ondas',
  number: '01',
  title: 'Fundamentos de las ondas',
  tagline: 'Perturbación, energía, amplitud, λ, f, T y v = λ·f',
  color: '#5ee6ff',
  objectives,
  stages: { intro: Intro, concepto: Concepto, visual: Visual, cotidiano: Cotidiano, simulacion: Simulacion },
  explainPrompt: 'Explicá con tus palabras qué es una onda y qué relación hay entre su velocidad, su longitud de onda y su frecuencia. Usá un ejemplo cotidiano.',
  explainChecklist: ['Es una perturbación que se propaga', 'Transporta energía, no materia', 'Nombra amplitud, λ y frecuencia', 'v = λ · f, y en un mismo medio v no cambia', 'Incluye un ejemplo de la vida diaria'],
  exercises: [
    {
      id: 'l1-e1', topic: 'frecuencia-periodo', kind: 'numeric',
      prompt: <p>Un péndulo de reloj hace una oscilación completa cada 2 segundos (T = 2 s). ¿Cuál es su frecuencia?</p>,
      answer: 0.5, unit: 'Hz',
      hints: ['La frecuencia es la inversa del período.', 'Usá f = 1 / T.', 'f = 1 / 2 s. ¿Cuánto es 1 dividido 2?'],
      solution: ['Datos: T = 2 s. Busco f.', 'f = 1 / T = 1 / 2 s.', 'f = 0,5 Hz: media oscilación por segundo.'],
      mistakes: [{ value: 2, message: 'Ese es el período, no la frecuencia. La frecuencia es cuántas oscilaciones por segundo: si cada una dura 2 s, en 1 s alcanza a hacer solo media.' }],
    },
    {
      id: 'l1-e2', topic: 'velocidad-onda', kind: 'numeric',
      prompt: <p>Una onda en una cuerda tiene longitud de onda λ = 1,5 m y frecuencia f = 4 Hz. ¿A qué velocidad se propaga?</p>,
      answer: 6, unit: 'm/s',
      hints: ['Tenés λ y f, y buscás v.', 'La relación es v = λ · f.', 'Multiplicá 1,5 × 4.'],
      solution: ['Datos: λ = 1,5 m; f = 4 Hz.', 'v = λ · f = 1,5 m × 4 Hz.', 'v = 6 m/s.'],
      mistakes: [{ value: 0.375, message: 'Dividiste λ por f. La velocidad se obtiene multiplicando: v = λ · f.' }, { value: 2.6667, message: 'Dividiste f por λ. Para la velocidad hay que multiplicar λ por f.' }],
    },
    {
      id: 'l1-e3', topic: 'longitud-onda', kind: 'numeric',
      prompt: <p>El sonido viaja en el aire a 340 m/s. Una nota tiene frecuencia 170 Hz. ¿Cuál es su longitud de onda?</p>,
      answer: 2, unit: 'm',
      hints: ['Buscás λ. Despejá de v = λ · f.', 'λ = v / f.', '340 ÷ 170 = ?'],
      solution: ['Datos: v = 340 m/s; f = 170 Hz.', 'Despejo: λ = v / f.', 'λ = 340 / 170 = 2 m.'],
      mistakes: [{ value: 57800, message: 'Multiplicaste v por f. Para obtener λ hay que dividir: λ = v / f.' }, { value: 0.5, message: 'Dividiste al revés (f / v). Es λ = v / f.' }],
    },
    {
      id: 'l1-e4', topic: 'velocidad-onda', kind: 'choice',
      prompt: <p>En la misma cuerda (misma tensión), duplicás la frecuencia con que movés la mano. ¿Qué pasa?</p>,
      options: [
        { text: 'La onda viaja el doble de rápido.', feedback: 'No: la velocidad la fija el medio (la cuerda y su tensión). Mover más rápido la mano no cambia eso.' },
        { text: 'La longitud de onda se reduce a la mitad y la velocidad no cambia.', feedback: '¡Exacto! Como v = λ · f es fija, si f se duplica, λ se reduce a la mitad.' },
        { text: 'La amplitud se duplica.', feedback: 'La amplitud depende de cuánto movés la mano hacia arriba y abajo, no de cuántas veces por segundo.' },
        { text: 'La longitud de onda se duplica.', feedback: 'Al revés: si λ y f se duplicaran, v se cuadruplicaría. Probalo en el simulador con «Calcular λ».' },
      ],
      answer: 1,
      hints: ['¿Qué determina la velocidad de una onda: la mano o el medio?', 'Si v no cambia y v = λ · f, cuando f sube, ¿qué tiene que pasar con λ?'],
      solution: ['La velocidad depende solo del medio: v se mantiene.', 'v = λ · f ⇒ si f se duplica, λ debe reducirse a la mitad.'],
    },
    {
      id: 'l1-e5', topic: 'frecuencia-periodo', kind: 'numeric',
      prompt: <p>Una boya sube y baja 12 veces en 1 minuto. ¿Cuál es el período de las olas, en segundos?</p>,
      answer: 5, unit: 's',
      hints: ['Primero pasá todo a segundos: 1 minuto = 60 s.', 'El período es el tiempo de una oscilación: tiempo total ÷ cantidad de oscilaciones.', '60 s ÷ 12.'],
      solution: ['1 min = 60 s.', 'T = 60 s / 12 oscilaciones = 5 s.', '(La frecuencia sería f = 1/5 = 0,2 Hz.)'],
      mistakes: [{ value: 0.2, message: 'Ese valor es la frecuencia (en Hz). Te piden el período: el tiempo de cada oscilación.' }, { value: 12, message: 'Eso es la cantidad de oscilaciones por minuto. El período es cuánto dura cada una.' }],
    },
    {
      id: 'l1-e6', topic: 'energia-materia', kind: 'choice',
      prompt: <p>Un corcho flota en una pileta. Alguien golpea el agua en un extremo y se forman ondas. ¿Qué hace el corcho?</p>,
      options: [
        { text: 'Viaja con las ondas hasta el otro extremo.', feedback: 'Es la idea intuitiva, pero no: la onda transporta energía, no materia.' },
        { text: 'Sube y baja casi en el mismo lugar.', feedback: '¡Correcto! El agua (y el corcho) oscila; lo que avanza es la perturbación.' },
        { text: 'Se hunde.', feedback: 'No hay razón para que se hunda: sigue flotando y oscila.' },
      ],
      answer: 1,
      hints: ['Recordá la ola del estadio: ¿la gente cambia de asiento?'],
      solution: ['Las partículas del medio oscilan alrededor de su posición.', 'La energía viaja; la materia no. El corcho sube y baja.'],
    },
  ],
  questions: [
    { id: 'l1-q1', topic: 'onda-definicion', kind: 'mcq', prompt: '¿Qué es una onda?', options: ['Un objeto que se mueve rápido', 'Una perturbación que se propaga transportando energía', 'Agua en movimiento', 'Materia que viaja de un lugar a otro'], answer: 1, explanation: 'Una onda es una perturbación que se propaga y transporta energía, sin transportar materia.' },
    { id: 'l1-q2', topic: 'energia-materia', kind: 'tf', prompt: 'Cuando una onda pasa por una cuerda, los trozos de cuerda viajan junto con la onda hasta el otro extremo.', answer: false, explanation: 'Falso. Cada trozo oscila alrededor de su posición; lo que viaja es la perturbación (energía).' },
    { id: 'l1-q3', topic: 'cresta-valle', kind: 'match', prompt: 'Uní cada concepto con su definición.', pairs: [['Cresta', 'Punto más alto de la onda'], ['Valle', 'Punto más bajo de la onda'], ['Amplitud', 'Distancia del equilibrio a la cresta'], ['Longitud de onda', 'Distancia entre dos crestas seguidas'], ['Período', 'Tiempo de una oscilación completa']], explanation: 'Amplitud y longitud de onda son distancias (m); el período es un tiempo (s).' },
    {
      id: 'l1-q4', topic: 'longitud-onda', kind: 'graph',
      prompt: 'El gráfico muestra una onda en una cuerda en un instante. ¿Cuál es su longitud de onda?',
      graph: { type: 'wave', series: [{ label: 'onda', amplitude: 0.3, wavelength: 2, color: '#5ee6ff' }], xMax: 6, xLabel: 'posición (m)', yLabel: 'altura (m)' },
      options: ['0,3 m', '1 m', '2 m', '6 m'], answer: 2,
      explanation: 'De una cresta a la siguiente hay 2 m en el eje de posición. 0,3 m es la amplitud.',
    },
    {
      id: 'l1-q5', topic: 'cresta-valle', kind: 'graph',
      prompt: '¿Cuál es la amplitud de esta onda?',
      graph: { type: 'wave', series: [{ label: 'onda', amplitude: 0.5, wavelength: 3, color: '#5ee6ff' }], xMax: 6, xLabel: 'posición (m)', yLabel: 'altura (m)' },
      options: ['0,5 m', '1 m', '3 m', '1,5 m'], answer: 0,
      explanation: 'La amplitud se mide desde la línea de equilibrio (0) hasta la cresta: 0,5 m. De valle a cresta habría 1 m (2A).',
    },
    { id: 'l1-q6', topic: 'frecuencia-periodo', kind: 'numeric', prompt: 'Una onda tiene una frecuencia de 4 Hz. ¿Cuál es su período?', answer: 0.25, unit: 's', explanation: 'T = 1 / f = 1 / 4 = 0,25 s.' },
    { id: 'l1-q7', topic: 'velocidad-onda', kind: 'numeric', prompt: 'Ondas en un lago tienen λ = 3 m y f = 0,5 Hz. ¿Cuál es su velocidad?', answer: 1.5, unit: 'm/s', explanation: 'v = λ · f = 3 m × 0,5 Hz = 1,5 m/s.' },
    { id: 'l1-q8', topic: 'longitud-onda', kind: 'numeric', prompt: 'Una onda viaja a 12 m/s con frecuencia 3 Hz. ¿Cuál es su longitud de onda?', answer: 4, unit: 'm', explanation: 'λ = v / f = 12 / 3 = 4 m.' },
    { id: 'l1-q9', topic: 'velocidad-onda', kind: 'tf', prompt: 'En un mismo medio, si aumenta la frecuencia de una onda, su longitud de onda disminuye.', answer: true, explanation: 'Verdadero. La velocidad la fija el medio; como v = λ · f es constante, más f implica menos λ.' },
    { id: 'l1-q10', topic: 'frecuencia-periodo', kind: 'mcq', prompt: '¿En qué unidad se mide la frecuencia?', options: ['Metros (m)', 'Segundos (s)', 'Hercios (Hz)', 'Metros por segundo (m/s)'], answer: 2, explanation: 'La frecuencia se mide en hercios: 1 Hz = 1 oscilación por segundo.' },
  ],
};
