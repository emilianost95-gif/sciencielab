import { Formula } from '@/components/Formula';
import { Callout, Term } from '@/components/ui';
import { MediumSim } from '@/sims/MediumSim';
import { EMWaveSim } from '@/sims/EMWaveSim';
import { SpectrumSim } from '@/sims/SpectrumSim';
import { Block, Compare, Examples, Experiments, KeyIdea, Objectives, Prose } from './kit';
import type { Lab } from './types';

const objectives = [
  'Diferenciar ondas mecánicas y electromagnéticas por si necesitan o no un medio.',
  'Reconocer ondas transversales y longitudinales por cómo vibran las partículas.',
  'Ubicar en el espectro electromagnético radio, microondas, infrarrojo, luz visible, ultravioleta, rayos X y gamma.',
  'Usar c = λ · f con la velocidad de la luz.',
];

function Intro() {
  return (
    <Prose>
      <p>
        En el espacio no hay aire. Por eso, si una nave explotara cerca de la Tierra, no escucharíamos nada… pero sí veríamos el destello.
        Y la luz del Sol viaja 150 millones de kilómetros por el vacío para llegar a tu ventana.
      </p>
      <p>
        El sonido y la luz son ondas, pero de familias distintas. En este laboratorio vas a aprender a clasificar las ondas según dos preguntas:
        <strong> ¿necesitan un medio para viajar?</strong> y <strong>¿hacia dónde vibra lo que vibra?</strong>
      </p>
      <Objectives items={objectives} question="¿Por qué durante una tormenta vemos el relámpago antes de escuchar el trueno, si se producen al mismo tiempo?" />
    </Prose>
  );
}

function Concepto() {
  return (
    <div>
      <Block title="Ondas mecánicas: necesitan un medio" step={1}>
        <Prose>
          <p>
            Las <strong>ondas mecánicas</strong> son vibraciones de la materia. Necesitan un <strong>medio material</strong> (sólido, líquido o gas) porque la perturbación pasa de
            <Term def="Trozos muy pequeños de materia: átomos o moléculas, o en un modelo simple, pedacitos del medio."> partícula</Term> en partícula, como una fila de fichas de dominó.
            Sin partículas no hay nada que vibre, y la onda no puede existir.
          </p>
          <p>Ejemplos: el sonido, las ondas en una cuerda, las olas del agua y las ondas sísmicas de un terremoto.</p>
        </Prose>
        <KeyIdea>En el vacío no hay partículas: el sonido no puede viajar por el espacio.</KeyIdea>
      </Block>

      <Block title="Transversales y longitudinales" step={2}>
        <Prose>
          <p>Las ondas mecánicas se clasifican según la dirección en que vibran las partículas comparada con la dirección en que avanza la onda:</p>
          <ul>
            <li><strong>Transversales:</strong> las partículas vibran <em>perpendicular</em> (en cruz) a la dirección de avance. Ejemplo: una cuerda que se sacude hacia arriba y abajo mientras la onda avanza hacia el costado.</li>
            <li><strong>Longitudinales:</strong> las partículas vibran <em>en la misma dirección</em> en que avanza la onda, hacia adelante y atrás. Se forman <Term def="Zonas donde las partículas quedan más apretadas que lo normal (más presión).">compresiones</Term> y <Term def="Zonas donde las partículas quedan más separadas que lo normal (menos presión).">rarefacciones</Term>. Ejemplo: el sonido, o un resorte que se empuja en un extremo.</li>
          </ul>
        </Prose>
        <div className="mt-4"><MediumSim /></div>
      </Block>

      <Block title="Ondas sísmicas: las dos clases en un terremoto" step={3}>
        <Prose>
          <p>Un terremoto produce los dos tipos de onda dentro de la Tierra:</p>
          <ul>
            <li><strong>Ondas P (primarias):</strong> longitudinales. Son las más rápidas (unos 6 km/s en la corteza) y pueden atravesar sólidos y líquidos. Llegan primero.</li>
            <li><strong>Ondas S (secundarias):</strong> transversales. Más lentas (unos 3,5 km/s) y <strong>no atraviesan líquidos</strong>. Así se descubrió que el núcleo externo de la Tierra es líquido.</li>
          </ul>
          <p>Por la diferencia de tiempo entre la llegada de las ondas P y S, los sismólogos calculan a qué distancia ocurrió el terremoto.</p>
        </Prose>
      </Block>

      <Block title="Ondas electromagnéticas: viajan por el vacío" step={4}>
        <Prose>
          <p>
            Las <strong>ondas electromagnéticas</strong> no son vibraciones de materia. Son
            <Term def="Un campo es una zona del espacio donde se nota una influencia: por ejemplo, alrededor de un imán hay un campo magnético que atrae clavos, aunque no lo veamos."> campos</Term> eléctricos y magnéticos que oscilan:
            un campo eléctrico que cambia crea un campo magnético, y uno magnético que cambia crea uno eléctrico. Así se sostienen solos y <strong>pueden viajar por el vacío</strong>.
          </p>
          <p>
            Son siempre <strong>transversales</strong>: los campos oscilan perpendiculares a la dirección de avance (y perpendiculares entre sí).
            En el vacío todas viajan a la misma velocidad, la <strong>velocidad de la luz</strong>: c ≈ 300 000 km/s (exactamente 299 792 458 m/s).
            En el aire es casi igual; en el agua o el vidrio es menor.
          </p>
        </Prose>
        <div className="mt-4"><EMWaveSim /></div>
        <div className="mt-4">
          <Formula
            expression={<>c = λ · f</>}
            read="la velocidad de la luz es igual a la longitud de onda por la frecuencia"
            variables={[
              { symbol: 'c', name: 'Velocidad de la luz en el vacío ≈ 3 × 10⁸', unit: 'm/s' },
              { symbol: 'λ', name: 'Longitud de onda', unit: 'm' },
              { symbol: 'f', name: 'Frecuencia', unit: 'Hz' },
            ]}
            when={<p>Es la misma v = λ · f del Laboratorio 01, con la velocidad de la luz. Como c es fija, para las ondas electromagnéticas basta conocer λ o f para calcular la otra: λ = c / f y f = c / λ.</p>}
            example={{
              statement: <p>Una radio FM transmite en 90 MHz (90 millones de hercios). ¿Cuál es la longitud de onda?</p>,
              steps: [
                <>Datos: f = 90 MHz = 90 000 000 Hz = 9 × 10⁷ Hz; c = 3 × 10⁸ m/s.</>,
                <>Despejo: λ = c / f.</>,
                <>λ = 3 × 10⁸ / 9 × 10⁷ = 300 000 000 / 90 000 000.</>,
                <>Divido: ≈ 3,33.</>,
              ],
              result: <>λ ≈ 3,3 m. Las ondas de radio FM miden algo más de 3 metros.</>,
            }}
          />
        </div>
        <Callout tone="idea" title="Notación científica, sin miedo">
          <p>3 × 10⁸ significa 3 seguido de 8 ceros: 300 000 000. Y 10⁻⁹ significa «dividido por mil millones»: 500 nm = 500 × 10⁻⁹ m = 0,000 000 5 m. En las respuestas podés escribir 3e8 o 3×10^8.</p>
        </Callout>
      </Block>

      <Block title="El espectro electromagnético" step={5}>
        <Prose>
          <p>
            Todas las ondas electromagnéticas son «lo mismo» con distinta longitud de onda. Ordenadas de mayor a menor λ (de menor a mayor frecuencia y energía) forman el <strong>espectro electromagnético</strong>:
          </p>
          <ul>
            <li><strong>Radio</strong> (más de 1 m): radio, TV, comunicaciones.</li>
            <li><strong>Microondas</strong> (1 mm a 1 m): hornos, Wi-Fi, celulares, radar.</li>
            <li><strong>Infrarrojo</strong> (750 nm a 1 mm): el calor que irradian los cuerpos, controles remotos.</li>
            <li><strong>Luz visible</strong> (380 a 750 nm): la única parte que vemos, del violeta al rojo.</li>
            <li><strong>Ultravioleta</strong> (10 a 380 nm): quemaduras de sol, desinfección.</li>
            <li><strong>Rayos X</strong> (0,01 a 10 nm): radiografías.</li>
            <li><strong>Rayos gamma</strong> (menos de 0,01 nm): procesos nucleares, radioterapia.</li>
          </ul>
          <p>
            Cuanto mayor es la frecuencia, más energía transporta cada «paquete» de luz (<Term def="La luz llega en paquetes de energía llamados fotones. Cada fotón tiene una energía E = h·f, proporcional a la frecuencia.">fotón</Term>).
            Desde el ultravioleta de alta energía en adelante, la radiación es <strong>ionizante</strong>: puede romper moléculas como el ADN. Por eso los rayos X se usan con protección y el protector solar es importante.
          </p>
        </Prose>
      </Block>
    </div>
  );
}

function Visual() {
  return (
    <div>
      <Block title="Mecánicas vs. electromagnéticas">
        <Compare
          headers={['', 'Ondas mecánicas', 'Ondas electromagnéticas']}
          rows={[
            ['¿Qué oscila?', 'Partículas de materia', 'Campos eléctrico y magnético'],
            ['¿Necesitan medio?', 'Sí (sólido, líquido o gas)', 'No: viajan por el vacío'],
            ['Velocidad típica', 'Sonido en aire: 343 m/s', 'Luz en vacío: 300 000 000 m/s'],
            ['¿Dónde van más rápido?', 'En sólidos (sonido en acero ≈ 5 900 m/s)', 'En el vacío (más lento en agua o vidrio)'],
            ['Tipos', 'Transversales o longitudinales', 'Siempre transversales'],
            ['Ejemplos', 'Sonido, cuerda, olas, sismos', 'Luz, radio, Wi-Fi, rayos X'],
          ]}
        />
      </Block>
      <Block title="Transversal vs. longitudinal">
        <Compare
          headers={['', 'Transversal', 'Longitudinal']}
          rows={[
            ['Vibración de las partículas', 'Perpendicular al avance', 'En la misma dirección que el avance'],
            ['Se observa', 'Crestas y valles', 'Compresiones y rarefacciones'],
            ['Ejemplos', 'Cuerda, ondas S, luz', 'Sonido, resorte empujado, ondas P'],
          ]}
        />
      </Block>
      <Block title="El espectro completo">
        <SpectrumSim />
      </Block>
    </div>
  );
}

function Cotidiano() {
  return (
    <Examples
      items={[
        { icon: '⛈️', title: 'Relámpago y trueno', text: <p>Se producen a la vez, pero la luz llega casi al instante y el sonido tarda unos 3 segundos por kilómetro. Contá los segundos entre el destello y el trueno y dividí por 3: tenés los kilómetros.</p>, numbers: <>9 s × 343 m/s ≈ 3 100 m ≈ 3 km</> },
        { icon: '☀️', title: 'La luz del Sol', text: <p>Viaja por el vacío del espacio. Tarda unos 8 minutos y 20 segundos en llegar: el Sol que ves es el de hace 8 minutos.</p>, numbers: <>t = d / c = 1,5 × 10¹¹ m / 3 × 10⁸ m/s = 500 s</> },
        { icon: '🚂', title: 'El oído en la vía', text: <p>En las películas alguien pega la oreja al riel para oír el tren antes. Es correcto: el sonido viaja unas 17 veces más rápido en el acero que en el aire.</p> },
        { icon: '🌎', title: 'Alerta sísmica', text: <p>Algunos países detectan las ondas P (rápidas, menos destructivas) y mandan alertas segundos antes de que lleguen las ondas S y superficiales, que causan más daño.</p> },
        { icon: '🍲', title: 'El horno de microondas', text: <p>Usa ondas de unos 12 cm (2,45 GHz) que hacen vibrar las moléculas de agua de la comida y así la calientan. La rejilla de la puerta tiene agujeros más chicos que 12 cm para que no salgan.</p> },
        { icon: '🩻', title: 'Radiografía', text: <p>Los rayos X atraviesan los tejidos blandos pero los huesos los absorben más, por eso salen claros en la placa. Son ionizantes: por eso se limita la exposición.</p> },
      ]}
    />
  );
}

function Simulacion() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 font-display text-lg font-semibold text-fg">Partículas de un medio</h3>
        <MediumSim />
      </div>
      <div>
        <h3 className="mb-2 font-display text-lg font-semibold text-fg">Simulador del espectro electromagnético</h3>
        <SpectrumSim />
      </div>
      <Experiments
        items={[
          <>En el simulador de partículas, seguí la partícula roja en cada tipo de onda. ¿En cuál se mueve en la misma dirección en que avanza la onda?</>,
          <>Activá «Quitar el medio». ¿Qué le pasaría a la luz en esa misma situación?</>,
          <>En el espectro, elegí «Radio FM» y después «Radiografía». ¿Cuántas veces mayor es la frecuencia? ¿Y la energía de cada fotón?</>,
          <>Mové el control dentro de la luz visible. ¿Qué color tiene la mayor longitud de onda? ¿Y la mayor frecuencia?</>,
          <>Buscá dónde empieza a ser ionizante. ¿Por qué el Wi-Fi no lo es?</>,
        ]}
      />
    </div>
  );
}

export const lab02: Lab = {
  id: 'tipos',
  number: '02',
  title: 'Tipos de ondas',
  tagline: 'Mecánicas y electromagnéticas, transversales y longitudinales, espectro',
  color: '#a78bfa',
  objectives,
  stages: { intro: Intro, concepto: Concepto, visual: Visual, cotidiano: Cotidiano, simulacion: Simulacion },
  explainPrompt: 'Explicá con tus palabras por qué escuchamos el trueno después de ver el relámpago, usando lo que aprendiste sobre ondas mecánicas y electromagnéticas.',
  explainChecklist: ['El sonido es una onda mecánica y necesita un medio', 'La luz es una onda electromagnética y puede viajar por el vacío', 'La luz es muchísimo más rápida (≈ 300 000 km/s vs. 343 m/s)', 'Diferencia transversal / longitudinal', 'Menciona un ejemplo cotidiano'],
  exercises: [
    {
      id: 'l2-e1', topic: 'velocidad-luz', kind: 'numeric',
      prompt: <p>Ves un relámpago y escuchás el trueno 6 segundos después. El sonido viaja a 343 m/s. ¿A qué distancia cayó el rayo, en metros? (La luz llega prácticamente al instante.)</p>,
      answer: 2058, unit: 'm', tolerance: 0.02,
      hints: ['La luz tarda una fracción de microsegundo: podés considerar que el reloj arranca cuando ves el destello.', 'Para el sonido: distancia = velocidad × tiempo.', '343 m/s × 6 s.'],
      solution: ['El tiempo de la luz es despreciable.', 'd = v · t = 343 m/s × 6 s.', 'd = 2 058 m ≈ 2 km.'],
      mistakes: [{ value: 57.17, message: 'Dividiste 343 por 6. La distancia es velocidad multiplicada por tiempo.' }],
    },
    {
      id: 'l2-e2', topic: 'velocidad-luz', kind: 'numeric',
      prompt: <p>Una emisora de radio AM transmite a 1 000 kHz (1 × 10⁶ Hz). ¿Cuál es su longitud de onda? Usá c = 3 × 10⁸ m/s.</p>,
      answer: 300, unit: 'm',
      hints: ['Es una onda electromagnética: v = c.', 'Despejá λ = c / f.', '3 × 10⁸ / 1 × 10⁶: restá los exponentes (8 − 6).'],
      solution: ['λ = c / f.', 'λ = 3 × 10⁸ / 10⁶ = 3 × 10² m.', 'λ = 300 m.'],
      mistakes: [{ value: 3e14, message: 'Multiplicaste c por f. Para la longitud de onda hay que dividir: λ = c / f.' }, { value: 0.3, message: 'Revisá las unidades: 1 000 kHz son 1 000 000 Hz, no 1 000 Hz.' }],
    },
    {
      id: 'l2-e3', topic: 'transversal-longitudinal', kind: 'choice',
      prompt: <p>En un resorte largo apoyado en el piso, empujás y tirás un extremo hacia adelante y atrás, a lo largo del resorte. ¿Qué tipo de onda se produce?</p>,
      options: [
        { text: 'Transversal mecánica', feedback: 'En una transversal las espiras se moverían de costado. Acá se mueven a lo largo del resorte.' },
        { text: 'Longitudinal mecánica', feedback: '¡Bien! Las espiras vibran en la misma dirección de avance: se forman compresiones y rarefacciones, como en el sonido.' },
        { text: 'Electromagnética', feedback: 'El resorte es materia que vibra: es una onda mecánica.' },
      ],
      answer: 1,
      hints: ['¿Vibra materia o campos?', 'Compará la dirección del movimiento de tu mano con la dirección en que avanza la onda.'],
      solution: ['Vibra materia (las espiras): es mecánica.', 'La vibración es paralela al avance: es longitudinal.'],
    },
    {
      id: 'l2-e4', topic: 'espectro', kind: 'choice',
      prompt: <p>Ordená de MENOR a MAYOR frecuencia: luz visible, rayos X, microondas.</p>,
      options: [
        { text: 'Rayos X, luz visible, microondas', feedback: 'Ese es el orden de menor a mayor longitud de onda. Frecuencia y longitud de onda van al revés.' },
        { text: 'Microondas, luz visible, rayos X', feedback: '¡Correcto! Las microondas tienen λ larga (baja f) y los rayos X λ muy corta (alta f).' },
        { text: 'Luz visible, microondas, rayos X', feedback: 'Las microondas tienen menor frecuencia que la luz visible.' },
      ],
      answer: 1,
      hints: ['Recordá c = λ · f: si λ es grande, f es chica.', 'Las microondas miden centímetros; los rayos X, fracciones de nanómetro.'],
      solution: ['Microondas: λ ~ cm → f ~ 10⁹–10¹¹ Hz.', 'Visible: λ ~ 500 nm → f ~ 6 × 10¹⁴ Hz.', 'Rayos X: λ ~ 0,1 nm → f ~ 10¹⁸ Hz.'],
    },
    {
      id: 'l2-e5', topic: 'sismicas', kind: 'numeric',
      prompt: <p>Las ondas P de un sismo viajan a 6 km/s. Un sismógrafo está a 120 km del epicentro. ¿Cuántos segundos tardan en llegar las ondas P?</p>,
      answer: 20, unit: 's',
      hints: ['Tiempo = distancia / velocidad.', 'Las unidades ya son compatibles (km y km/s).'],
      solution: ['t = d / v = 120 km / 6 km/s.', 't = 20 s.', '(Las ondas S, a ~3,5 km/s, tardarían ~34 s: llegan unos 14 s después.)'],
      mistakes: [{ value: 720, message: 'Multiplicaste distancia por velocidad. El tiempo es distancia dividida velocidad.' }],
    },
  ],
  questions: [
    { id: 'l2-q1', topic: 'mecanicas', kind: 'tf', prompt: 'El sonido puede viajar por el vacío del espacio.', answer: false, explanation: 'Falso. El sonido es una onda mecánica: necesita partículas que vibren. En el vacío no hay.' },
    { id: 'l2-q2', topic: 'electromagneticas', kind: 'tf', prompt: 'La luz es una onda electromagnética y por eso puede viajar por el vacío.', answer: true, explanation: 'Verdadero. Los campos eléctrico y magnético se generan mutuamente y no necesitan materia.' },
    { id: 'l2-q3', topic: 'transversal-longitudinal', kind: 'mcq', prompt: 'En una onda longitudinal, las partículas del medio vibran…', options: ['perpendicular a la dirección de propagación', 'en la misma dirección de propagación', 'en círculos', 'no vibran'], answer: 1, explanation: 'En las longitudinales la vibración es paralela al avance (compresiones y rarefacciones).' },
    { id: 'l2-q4', topic: 'mecanicas', kind: 'match', prompt: 'Uní cada onda con su tipo.', pairs: [['Sonido en el aire', 'Mecánica longitudinal'], ['Onda en una cuerda de guitarra', 'Mecánica transversal'], ['Luz del Sol', 'Electromagnética: viaja por el vacío'], ['Onda sísmica S', 'No puede atravesar el núcleo externo líquido']], explanation: 'El sonido es longitudinal; la cuerda es transversal; la luz es electromagnética; las ondas S (transversales) no atraviesan líquidos.' },
    { id: 'l2-q5', topic: 'espectro', kind: 'mcq', prompt: '¿Cuál de estas ondas electromagnéticas tiene MAYOR energía por fotón?', options: ['Ondas de radio', 'Infrarrojo', 'Luz verde', 'Rayos gamma'], answer: 3, explanation: 'La energía de cada fotón crece con la frecuencia (E = h·f). Los rayos gamma tienen la mayor frecuencia.' },
    { id: 'l2-q6', topic: 'espectro', kind: 'mcq', prompt: '¿Qué parte del espectro usa un control remoto de TV?', options: ['Ultravioleta', 'Infrarrojo', 'Rayos X', 'Microondas'], answer: 1, explanation: 'Los controles remotos usan un LED infrarrojo (~940 nm), invisible para el ojo.' },
    { id: 'l2-q7', topic: 'velocidad-luz', kind: 'numeric', prompt: 'Una onda electromagnética tiene f = 1 × 10¹⁰ Hz. ¿Cuál es su longitud de onda? (c = 3 × 10⁸ m/s)', answer: 0.03, unit: 'm', explanation: 'λ = c / f = 3 × 10⁸ / 10¹⁰ = 3 × 10⁻² m = 0,03 m (3 cm, microondas).' },
    {
      id: 'l2-q8', topic: 'espectro', kind: 'graph',
      prompt: 'Las dos ondas son electromagnéticas y viajan en el vacío. ¿Cuál tiene mayor frecuencia?',
      graph: { type: 'wave', series: [{ label: 'A', amplitude: 1, wavelength: 3, color: '#5ee6ff' }, { label: 'B', amplitude: 0.6, wavelength: 1, color: '#fbbf24' }], xMax: 6, xLabel: 'posición (μm)', yLabel: 'campo E' },
      options: ['A, porque tiene más amplitud', 'B, porque tiene menor longitud de onda', 'Las dos igual, porque viajan a la misma velocidad', 'No se puede saber'], answer: 1,
      explanation: 'Ambas viajan a c. Como c = λ · f, la de menor λ (B) tiene mayor frecuencia. La amplitud no influye en la frecuencia.',
    },
    { id: 'l2-q9', topic: 'sismicas', kind: 'mcq', prompt: '¿Por qué los sismólogos saben que el núcleo externo de la Tierra es líquido?', options: ['Porque las ondas P no lo atraviesan', 'Porque las ondas S no lo atraviesan', 'Porque es muy caliente', 'Porque lo perforaron'], answer: 1, explanation: 'Las ondas S son transversales y no se propagan en líquidos: hay una «zona de sombra» donde no llegan.' },
  ],
};
