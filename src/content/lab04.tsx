import { Callout, Term } from '@/components/ui';
import { Graph } from '@/components/Quiz';
import { SoundSim } from '@/sims/SoundSim';
import { TimbreSim } from '@/sims/TimbreSim';
import { DecibelSim } from '@/sims/DecibelSim';
import { Block, Compare, Examples, Experiments, Figure, KeyIdea, Objectives, Prose } from './kit';
import type { Lab } from './types';

const objectives = [
  'Relacionar el tono (grave/agudo) con la frecuencia.',
  'Explicar el timbre con la forma de onda y los armónicos.',
  'Relacionar la intensidad con la amplitud y la energía, y distinguirla del volumen percibido.',
  'Interpretar gráficos de ondas y espectros para decidir qué cualidad cambia.',
];

function Intro() {
  return (
    <Prose>
      <p>
        Si un piano y una guitarra tocan la misma nota, con la misma fuerza, igual sabés cuál es cuál con los ojos cerrados.
        Y si alguien sube el volumen de la radio, la canción sigue siendo la misma, solo que más fuerte.
      </p>
      <p>
        Nuestro oído describe cada sonido con tres cualidades: <strong>tono</strong> (grave o agudo), <strong>intensidad</strong> (fuerte o débil) y
        <strong> timbre</strong> (el «color» que distingue un instrumento de otro). Cada una corresponde a una propiedad física distinta de la onda.
      </p>
      <Objectives items={objectives} question="Si dos sonidos tienen la misma frecuencia y la misma amplitud, ¿qué tiene que ser diferente para que suenen distinto?" />
    </Prose>
  );
}

function Concepto() {
  return (
    <div>
      <Block title="Tono: depende de la frecuencia" step={1}>
        <Prose>
          <p>
            El <strong>tono</strong> (o altura) es la cualidad que nos permite decir si un sonido es <strong>grave</strong> o <strong>agudo</strong>.
            Depende de la <strong>frecuencia</strong>: a más frecuencia, más agudo.
          </p>
          <ul>
            <li>Graves: una tuba, un trueno lejano, una voz masculina grave (≈ 85–180 Hz).</li>
            <li>Agudos: un silbato, un pájaro, una voz infantil (≈ 250–400 Hz y armónicos mucho más arriba).</li>
          </ul>
          <p>
            El oído compara frecuencias por <strong>proporciones</strong>, no por diferencias: si duplicás la frecuencia, el sonido sube una
            <Term def="Distancia entre una nota y la misma nota más aguda: la frecuencia se duplica. Por ejemplo, La4 = 440 Hz y La5 = 880 Hz."> octava</Term>
            {' '}y suena como «la misma nota, más aguda». De 100 a 200 Hz se oye el mismo salto que de 1 000 a 2 000 Hz.
          </p>
        </Prose>
        <Figure caption="Misma amplitud, distinta frecuencia: B tiene el doble de oscilaciones en el mismo tiempo, y suena una octava más aguda.">
          <Graph spec={{ type: 'wave', series: [{ label: 'A: 220 Hz (grave)', amplitude: 1, wavelength: 4.545, color: '#5ee6ff' }, { label: 'B: 440 Hz (agudo)', amplitude: 1, wavelength: 2.273, color: '#fbbf24' }], xMax: 10, xLabel: 'tiempo (ms)', yLabel: 'presión' }} />
        </Figure>
        <Callout tone="warn" title="Error frecuente">
          <p>Confundir «agudo» con «fuerte» y «grave» con «suave». Un sonido puede ser grave y muy fuerte (un bombo) o agudo y muy suave (un mosquito).</p>
        </Callout>
      </Block>

      <Block title="Intensidad: depende de la amplitud" step={2}>
        <Prose>
          <p>
            La <strong>intensidad física</strong> es la energía que transporta la onda por segundo y por metro cuadrado (W/m²). Depende de la <strong>amplitud</strong>
            (cuánto varía la presión): es proporcional a su <strong>cuadrado</strong>. Si la amplitud se duplica, la intensidad se multiplica por 4 (+6 dB).
          </p>
          <p>
            El <strong>volumen percibido</strong> (lo que en música se llama «sonoridad») es la sensación que eso produce. No crece igual que la intensidad:
          </p>
          <ul>
            <li>Para que un sonido parezca «el doble de fuerte» hace falta unas <strong>10 veces más intensidad</strong> (+10 dB).</li>
            <li>Depende de la frecuencia: el oído es más sensible entre 2 000 y 5 000 Hz. Un tono de 50 Hz necesita mucha más intensidad para parecer igual de fuerte que uno de 3 000 Hz.</li>
            <li>La intensidad también baja con la distancia: al alejarte al doble de una fuente, la intensidad cae a la cuarta parte (−6 dB), porque la energía se reparte en una superficie 4 veces mayor.</li>
          </ul>
        </Prose>
        <KeyIdea>Intensidad = magnitud física que se mide (W/m², dB). Volumen = sensación del oyente. Están relacionados, pero no son lo mismo.</KeyIdea>
        <Figure caption="Misma frecuencia (mismo tono), distinta amplitud: A es más intenso que B.">
          <Graph spec={{ type: 'wave', series: [{ label: 'A: amplitud 1', amplitude: 1, wavelength: 2.5, color: '#5ee6ff' }, { label: 'B: amplitud 0,4', amplitude: 0.4, wavelength: 2.5, color: '#fbbf24' }], xMax: 10, xLabel: 'tiempo (ms)', yLabel: 'presión' }} />
        </Figure>
      </Block>

      <Block title="Timbre: depende de la forma de onda" step={3}>
        <Prose>
          <p>
            Un instrumento real no produce una sola frecuencia. Al tocar una nota de 220 Hz, la cuerda vibra a la vez en 220 Hz (la
            <Term def="La frecuencia más baja de un sonido. Es la que define qué nota escuchamos."> fundamental</Term>) y también en 440, 660, 880 Hz… Esas frecuencias múltiplos se llaman
            <Term def="Frecuencias que son múltiplos enteros de la fundamental: 2f, 3f, 4f… Su mezcla da el timbre."> armónicos</Term>.
          </p>
          <p>
            Cada instrumento mezcla los armónicos en proporciones distintas. Esa mezcla, llamada <strong>composición espectral</strong>, cambia la <strong>forma de la onda</strong>
            (más suave, más puntiaguda, más cuadrada) aunque la frecuencia fundamental, y por lo tanto la nota, sea la misma. Eso es el <strong>timbre</strong>.
          </p>
          <p>Además del espectro, el timbre depende de cómo empieza y termina el sonido (el «ataque»: una cuerda pulsada suena distinta de una frotada con arco).</p>
        </Prose>
        <div className="mt-4">
          <Compare
            headers={['Cualidad', 'Propiedad física', 'Se ve en el gráfico como…', 'Ejemplo']}
            rows={[
              ['Tono', 'Frecuencia', 'Ciclos más juntos o más separados', 'Do grave vs. Do agudo'],
              ['Intensidad', 'Amplitud (energía)', 'Ondas más altas o más bajas', 'Susurrar vs. gritar'],
              ['Timbre', 'Armónicos (forma de onda)', 'Forma del ciclo: lisa, aserrada, cuadrada', 'Flauta vs. violín en la misma nota'],
            ]}
          />
        </div>
      </Block>
    </div>
  );
}

function Visual() {
  return (
    <div className="space-y-6">
      <Prose><p>Elegí distintos instrumentos y mirá cómo cambian la forma de onda y el espectro. Fijate que la fundamental (la primera barra) no se mueve: por eso todos tocan la misma nota.</p></Prose>
      <TimbreSim />
      <Figure caption="Dos espectros de la misma nota (200 Hz). Las barras son la amplitud de cada armónico; las dos tienen la fundamental en 200 Hz, pero distinta mezcla.">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-sm font-semibold text-fg">Tipo flauta</p>
            <Graph spec={{ type: 'bars', bars: [{ label: '200', value: 1 }, { label: '400', value: 0.35 }, { label: '600', value: 0.12 }, { label: '800', value: 0.05 }], yLabel: 'amplitud' }} />
          </div>
          <div>
            <p className="mb-1 text-sm font-semibold text-fg">Tipo clarinete</p>
            <Graph spec={{ type: 'bars', bars: [{ label: '200', value: 1 }, { label: '400', value: 0.02 }, { label: '600', value: 0.33 }, { label: '800', value: 0.02 }, { label: '1000', value: 0.2 }], yLabel: 'amplitud' }} />
          </div>
        </div>
      </Figure>
    </div>
  );
}

function Cotidiano() {
  return (
    <Examples
      items={[
        { icon: '📞', title: 'Reconocer una voz por teléfono', text: <p>Aunque dos personas digan la misma frase en el mismo tono, cada garganta y boca refuerza armónicos distintos. Por eso reconocés a alguien con un «hola».</p> },
        { icon: '🎹', title: 'Las teclas del piano', text: <p>De izquierda a derecha, la frecuencia sube: el La más grave tiene 27,5 Hz y el Do más agudo unos 4 186 Hz. Cada 12 teclas (una octava), la frecuencia se duplica.</p> },
        { icon: '🎚️', title: 'Subir el volumen', text: <p>Aumenta la amplitud de la onda que sale del parlante. La nota y el instrumento no cambian: cambia la intensidad.</p> },
        { icon: '🎈', title: 'La voz con helio', text: <p>El sonido viaja más rápido en el helio, eso cambia qué armónicos refuerza la boca. Las cuerdas vocales vibran casi igual, pero cambia el timbre: suena «de dibujito».</p> },
        { icon: '🚑', title: 'La sirena que pasa', text: <p>Al acercarse suena más aguda y al alejarse más grave (efecto Doppler): las ondas llegan más juntas o más separadas. La frecuencia percibida cambia el tono.</p> },
        { icon: '🎤', title: 'Afinar una guitarra', text: <p>Al tensar la cuerda aumenta la velocidad de la onda en ella, y con la misma longitud de cuerda la frecuencia sube: el tono se hace más agudo.</p> },
      ]}
    />
  );
}

function Simulacion() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 font-display text-lg font-semibold text-fg">Comparador de sonidos</h3>
        <SoundSim initial={[{ f: 220, amp: 0.8, timbre: 'flauta' }, { f: 220, amp: 0.8, timbre: 'violin' }]} />
      </div>
      <div>
        <h3 className="mb-2 font-display text-lg font-semibold text-fg">Intensidad y decibeles</h3>
        <DecibelSim />
      </div>
      <Experiments
        items={[
          <>A y B empiezan con la misma frecuencia y amplitud, pero distinto timbre. Escuchalos: ¿suenan a la misma nota? ¿Qué cambia en el gráfico?</>,
          <>Poné los dos con timbre «Tono puro» y cambiá solo la frecuencia de B. ¿Qué cualidad cambia?</>,
          <>Volvé a la misma frecuencia y cambiá solo la amplitud. ¿Qué cualidad cambia? ¿Cuántos dB de diferencia hay con amplitud 0,4 frente a 0,8?</>,
          <>En el laboratorio de timbre, armá «Mi timbre» solo con armónicos impares (1, 3, 5, 7). ¿A qué forma se parece? ¿Y a qué instrumento?</>,
          <>En la escala de decibeles, ¿cuántas veces más intenso es un concierto (110 dB) que una conversación (60 dB)?</>,
        ]}
      />
    </div>
  );
}

const waveA = { amplitude: 1, wavelength: 2, color: '#5ee6ff' };

export const lab04: Lab = {
  id: 'percepcion',
  number: '04',
  title: 'Percepción del sonido',
  tagline: 'Tono, timbre e intensidad: qué oímos y por qué',
  color: '#fb7199',
  objectives,
  stages: { intro: Intro, concepto: Concepto, visual: Visual, cotidiano: Cotidiano, simulacion: Simulacion },
  explainPrompt: 'Explicá con tus palabras por qué una flauta y un violín que tocan la misma nota, con la misma fuerza, suenan distinto. Mencioná también qué propiedad cambia si la nota es más aguda y si suena más fuerte.',
  explainChecklist: ['Tono ↔ frecuencia (más frecuencia, más agudo)', 'Intensidad ↔ amplitud y energía', 'Timbre ↔ forma de onda y armónicos', 'La fundamental define la nota', 'Diferencia entre intensidad física y volumen percibido'],
  exercises: [
    {
      id: 'l4-e1', topic: 'tono', kind: 'numeric',
      prompt: <p>Una nota tiene 330 Hz. ¿Qué frecuencia tiene la misma nota una octava más aguda?</p>,
      answer: 660, unit: 'Hz',
      hints: ['Subir una octava no es sumar una cantidad fija.', 'Una octava arriba = el doble de frecuencia.'],
      solution: ['Una octava arriba ⇒ f × 2.', '330 × 2 = 660 Hz.'],
      mistakes: [{ value: 165, message: '165 Hz es una octava más GRAVE (la mitad). Más agudo es más frecuencia.' }],
    },
    {
      id: 'l4-e2', topic: 'timbre', kind: 'numeric',
      prompt: <p>Una cuerda vibra con una fundamental de 200 Hz. ¿Cuál es la frecuencia de su tercer armónico?</p>,
      answer: 600, unit: 'Hz',
      hints: ['Los armónicos son múltiplos enteros de la fundamental.', 'El primer armónico es la fundamental (1 × f). El tercero es 3 × f.'],
      solution: ['Armónico n = n × f₁.', '3 × 200 Hz = 600 Hz.'],
      mistakes: [{ value: 800, message: 'Ese es el cuarto armónico. Recordá que el primero es la fundamental (200 Hz).' }, { value: 400, message: 'Ese es el segundo armónico (2 × 200).' }],
    },
    {
      id: 'l4-e3', topic: 'intensidad-percibida', kind: 'numeric',
      prompt: <p>Un parlante duplica la amplitud de la onda que produce. ¿Por cuánto se multiplica la intensidad?</p>,
      answer: 4, unit: 'veces',
      hints: ['La intensidad no es proporcional a la amplitud, sino a su cuadrado.', 'Si la amplitud es 2 veces mayor: 2² = ?'],
      solution: ['I ∝ A².', 'A × 2 ⇒ I × 2² = I × 4.', '(En decibeles: 10 · log₁₀(4) ≈ +6 dB.)'],
      mistakes: [{ value: 2, message: 'La intensidad crece con el cuadrado de la amplitud, no en la misma proporción.' }],
    },
    {
      id: 'l4-e4', topic: 'intensidad-percibida', kind: 'choice',
      prompt: <p>Con la regla práctica del oído, ¿cuántos decibeles hay que agregar para que un sonido parezca el doble de fuerte?</p>,
      options: [
        { text: '+3 dB', feedback: '+3 dB duplica la intensidad física, pero el oído apenas nota la diferencia.' },
        { text: '+10 dB', feedback: '¡Bien! Para el oído, +10 dB (10 veces la intensidad) se percibe aproximadamente como el doble de fuerte.' },
        { text: '+100 dB', feedback: 'Eso sería 10 000 millones de veces más intensidad.' },
      ],
      answer: 1,
      hints: ['Hay que distinguir intensidad física (lo que se mide) de sensación (lo que se percibe).', 'La sensación crece mucho más lento que la intensidad.'],
      solution: ['Duplicar la intensidad física = +3 dB (poco perceptible).', 'Para que se perciba el doble de fuerte: ~+10 dB (10 × intensidad).'],
    },
    {
      id: 'l4-e5', topic: 'timbre', kind: 'choice',
      prompt: <p>Dos sonidos tienen la misma frecuencia fundamental y la misma amplitud, pero sus formas de onda son distintas. ¿En qué se diferencian para el oído?</p>,
      options: [
        { text: 'En el tono', feedback: 'El tono depende de la frecuencia fundamental, que es la misma.' },
        { text: 'En la intensidad', feedback: 'Tienen la misma amplitud.' },
        { text: 'En el timbre', feedback: '¡Exacto! La forma de onda refleja la mezcla de armónicos: eso es el timbre.' },
      ],
      answer: 2,
      hints: ['Repasá la tabla: tono ↔ frecuencia, intensidad ↔ amplitud, ¿forma de onda ↔ ?'],
      solution: ['Misma frecuencia ⇒ mismo tono.', 'Misma amplitud ⇒ intensidad similar.', 'Distinta forma (armónicos) ⇒ distinto timbre.'],
    },
  ],
  questions: [
    { id: 'l4-q1', topic: 'tono', kind: 'mcq', prompt: 'El tono de un sonido depende principalmente de…', options: ['su amplitud', 'su frecuencia', 'su velocidad', 'el medio por el que viaja'], answer: 1, explanation: 'A mayor frecuencia, sonido más agudo.' },
    {
      id: 'l4-q2', topic: 'tono', kind: 'graph',
      prompt: 'Las dos ondas se muestran en el mismo intervalo de tiempo. ¿Cuál suena más aguda?',
      graph: { type: 'wave', series: [{ label: 'A', amplitude: 1, wavelength: 4, color: '#5ee6ff' }, { label: 'B', amplitude: 0.5, wavelength: 1.5, color: '#fbbf24' }], xMax: 6, xLabel: 'tiempo (ms)', yLabel: 'presión' },
      options: ['A, porque tiene más amplitud', 'B, porque tiene más ciclos en el mismo tiempo', 'Suenan igual', 'A, porque sus ciclos son más largos'], answer: 1,
      explanation: 'B tiene período más corto → mayor frecuencia → más aguda. La amplitud define la intensidad, no el tono.',
    },
    {
      id: 'l4-q3', topic: 'intensidad-percibida', kind: 'graph',
      prompt: 'A y B tienen la misma frecuencia. ¿Qué diferencia vas a percibir?',
      graph: { type: 'wave', series: [{ label: 'A', ...waveA }, { label: 'B', ...waveA, amplitude: 0.35, color: '#fbbf24' }], xMax: 6, xLabel: 'tiempo (ms)', yLabel: 'presión' },
      options: ['A suena más agudo', 'A suena más fuerte', 'Tienen distinto timbre', 'Ninguna'], answer: 1,
      explanation: 'Misma frecuencia y forma; A tiene más amplitud, por lo tanto más intensidad: suena más fuerte.',
    },
    { id: 'l4-q4', topic: 'timbre', kind: 'match', prompt: 'Uní cada cualidad del sonido con su propiedad física.', pairs: [['Tono', 'Frecuencia'], ['Intensidad', 'Amplitud'], ['Timbre', 'Armónicos / forma de onda']], explanation: 'Tono ↔ frecuencia; intensidad ↔ amplitud; timbre ↔ composición de armónicos.' },
    { id: 'l4-q5', topic: 'timbre', kind: 'tf', prompt: 'Un piano y una guitarra que tocan el mismo La (440 Hz) tienen la misma frecuencia fundamental.', answer: true, explanation: 'Verdadero. Tocan la misma nota (misma fundamental); se distinguen por el timbre.' },
    {
      id: 'l4-q6', topic: 'timbre', kind: 'graph',
      prompt: 'Este es el espectro de una nota. ¿Cuál es la frecuencia de la nota que escuchamos?',
      graph: { type: 'bars', bars: [{ label: '150 Hz', value: 1 }, { label: '300 Hz', value: 0.6 }, { label: '450 Hz', value: 0.45 }, { label: '600 Hz', value: 0.2 }], yLabel: 'amplitud de cada armónico' },
      options: ['150 Hz', '300 Hz', '600 Hz', '1 500 Hz (la suma)'], answer: 0,
      explanation: 'La nota la define la fundamental: la frecuencia más baja (150 Hz). Las demás son armónicos (2f, 3f, 4f).',
    },
    { id: 'l4-q7', topic: 'intensidad-percibida', kind: 'tf', prompt: 'Si un sonido tiene el doble de intensidad física, lo percibimos el doble de fuerte.', answer: false, explanation: 'Falso. El doble de intensidad son +3 dB, apenas perceptible. Para sentirlo el doble de fuerte hacen falta ~+10 dB.' },
    { id: 'l4-q8', topic: 'tono', kind: 'numeric', prompt: 'Un La tiene 440 Hz. ¿Qué frecuencia tiene el La una octava más grave?', answer: 220, unit: 'Hz', explanation: 'Una octava abajo = la mitad de la frecuencia: 440 / 2 = 220 Hz.' },
    { id: 'l4-q9', topic: 'intensidad-percibida', kind: 'mcq', prompt: 'Te alejás al doble de distancia de un parlante (en campo abierto). La intensidad que te llega…', options: ['se reduce a la mitad', 'se reduce a la cuarta parte', 'no cambia', 'se duplica'], answer: 1, explanation: 'La energía se reparte en una esfera cuya superficie crece con el cuadrado de la distancia: a doble distancia, 1/4 de intensidad (−6 dB).' },
  ],
};
