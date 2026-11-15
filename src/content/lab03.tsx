import { Formula } from '@/components/Formula';
import { Callout, Term } from '@/components/ui';
import { MediumSim } from '@/sims/MediumSim';
import { SoundSim } from '@/sims/SoundSim';
import { DecibelSim } from '@/sims/DecibelSim';
import { AnatomyExplorer } from '@/diagrams/Explorer';
import { Journey, type JourneyStep } from '@/diagrams/Journey';
import { EarDiagram } from '@/diagrams/EarDiagram';
import { Block, Compare, Examples, Experiments, KeyIdea, Objectives, Prose } from './kit';
import type { Lab } from './types';

const objectives = [
  'Explicar qué es el sonido, cómo se produce y por qué necesita un medio.',
  'Calcular distancias con la velocidad del sonido (incluido el eco).',
  'Conocer el rango de audición humana, los infrasonidos y los ultrasonidos.',
  'Interpretar la escala de decibeles.',
  'Nombrar las partes del oído y describir el recorrido del sonido hasta el cerebro.',
];

export const SOUND_JOURNEY: JourneyStep[] = [
  { highlight: 'pabellon', carrier: 'onda de presión en el aire', title: '1. El pabellón recoge el sonido', text: <p>Las compresiones y rarefacciones del aire llegan a la oreja, que por su forma de embudo las concentra y las dirige hacia adentro. Sus pliegues también ayudan a saber si el sonido viene de adelante, atrás, arriba o abajo.</p> },
  { highlight: 'conducto', carrier: 'onda de presión en el aire', title: '2. Viaja por el conducto auditivo', text: <p>Un tubo de unos 2,5 cm lleva la onda hasta el tímpano. Por su largo, resuena y refuerza los sonidos entre 2 000 y 5 000 Hz, justo donde están muchos sonidos del habla.</p> },
  { highlight: 'timpano', carrier: 'vibración de una membrana', title: '3. El tímpano vibra', text: <p>La presión del aire empuja y tira de esta membrana, que vibra con la misma frecuencia que el sonido: si el sonido es de 440 Hz, el tímpano vibra 440 veces por segundo.</p> },
  { highlight: 'martillo', carrier: 'vibración de huesos', title: '4. Martillo', text: <p>Pegado al tímpano, el martillo recibe la vibración. Empieza la cadena de huesecillos del oído medio.</p> },
  { highlight: 'yunque', carrier: 'vibración de huesos', title: '5. Yunque', text: <p>Los huesecillos funcionan como un sistema de palancas que concentra la fuerza.</p> },
  { highlight: 'estribo', carrier: 'vibración de huesos', title: '6. Estribo y ventana oval', text: <p>El estribo empuja la ventana oval, una membrana unas 17 veces más chica que el tímpano. Al concentrar la fuerza en menos superficie, la presión aumenta unas 20 veces. Hace falta porque mover líquido cuesta mucho más que mover aire.</p> },
  { highlight: 'coclea', carrier: 'onda en un líquido', title: '7. La cóclea convierte vibración en electricidad', text: <p>La vibración se transforma en ondas en el líquido de la cóclea. Adentro, unas <strong>16 000 células ciliadas</strong> se doblan con el movimiento y generan señales eléctricas. Cada zona responde a una frecuencia: la base, a los agudos; el centro (ápice), a los graves.</p> },
  { highlight: 'nervio', carrier: 'señal eléctrica (impulsos nerviosos)', title: '8. El nervio auditivo lleva la señal', text: <p>Las señales eléctricas viajan por el nervio auditivo hacia el cerebro. Ya no hay «sonido»: hay impulsos nerviosos que codifican frecuencia, intensidad y momento.</p> },
  { highlight: 'cerebro', carrier: 'procesamiento cerebral', title: '9. El cerebro interpreta', text: <p>La corteza auditiva, en el lóbulo temporal, interpreta las señales: reconoce si es una voz conocida, música o un peligro, y compara lo que llega a cada oído para saber de dónde viene. <strong>Oímos con el cerebro</strong>: el oído solo traduce.</p> },
];

function Intro() {
  return (
    <Prose>
      <p>
        Apoyá suavemente los dedos en tu garganta y decí «aaaa». Vas a sentir un cosquilleo: tus cuerdas vocales están vibrando.
        Esa vibración empuja el aire, el aire empuja al aire de al lado… y en una fracción de segundo llega a los oídos de otra persona, que la convierte en electricidad para que su cerebro entienda una palabra.
      </p>
      <p>En este laboratorio vas a seguir ese viaje completo: del objeto que vibra hasta el cerebro.</p>
      <Objectives items={objectives} question="Si el oído solo recibe aire que se mueve, ¿cómo hace el cerebro para distinguir la voz de tu mamá de la de un desconocido?" />
    </Prose>
  );
}

function Concepto() {
  return (
    <div>
      <Block title="Qué es el sonido y cómo se produce" step={1}>
        <Prose>
          <p>
            El <strong>sonido</strong> es una <strong>onda mecánica longitudinal</strong>: una sucesión de compresiones y rarefacciones que viaja por un medio (aire, agua, sólidos).
            Siempre empieza con algo que <strong>vibra</strong>: las cuerdas vocales, la cuerda de una guitarra, el parche de un tambor o la membrana de un parlante.
          </p>
          <p>
            Cuando el objeto avanza, aprieta el aire de adelante (compresión, un poquito más de <Term def="Fuerza que el aire hace sobre una superficie. El sonido son variaciones muy pequeñas de presión por encima y por debajo de la presión normal.">presión</Term>);
            cuando retrocede, lo deja más separado (rarefacción, un poquito menos de presión). El aire no viaja hasta tu oído: cada porción va y viene, y lo que viaja es la perturbación.
          </p>
        </Prose>
        <div className="mt-4"><MediumSim initial="longitudinal" /></div>
      </Block>

      <Block title="Propagación y velocidad del sonido" step={2}>
        <Prose>
          <p>El sonido viaja más rápido cuanto más «rígido» es el medio, por eso va más rápido en sólidos que en líquidos, y en líquidos más que en gases:</p>
        </Prose>
        <div className="mt-3">
          <Compare headers={['Medio', 'Velocidad del sonido', 'Comparado con el aire']} rows={[['Aire a 20 °C', '343 m/s', '1×'], ['Agua', '≈ 1 480–1 500 m/s', '≈ 4,4×'], ['Madera', '≈ 3 800 m/s', '≈ 11×'], ['Acero', '≈ 5 900 m/s', '≈ 17×'], ['Vacío', 'no se propaga', '—']]} />
        </div>
        <Prose>
          <p className="mt-4">En el aire también depende de la temperatura: con más calor las moléculas se mueven más rápido y transmiten antes la perturbación. Una fórmula práctica es <strong>v ≈ 331 + 0,6 · T</strong> (T en °C).</p>
        </Prose>
        <div className="mt-4">
          <Formula
            expression={<>d = v · t</>}
            read="la distancia es igual a la velocidad por el tiempo"
            variables={[{ symbol: 'd', name: 'Distancia recorrida por el sonido', unit: 'm' }, { symbol: 'v', name: 'Velocidad del sonido en ese medio', unit: 'm/s' }, { symbol: 't', name: 'Tiempo que tarda', unit: 's' }]}
            when={
              <>
                <p>Para calcular a qué distancia está una fuente de sonido o cuánto tarda en llegar. Con el <strong>eco</strong> (sonido que rebota y vuelve) el sonido hace el camino <strong>dos veces</strong>: ida y vuelta.</p>
                <p>Para el eco: distancia a la pared = v · t / 2.</p>
              </>
            }
            example={{
              statement: <p>Gritás frente a una montaña y escuchás el eco 4 segundos después. El aire está a 20 °C. ¿A qué distancia está la montaña?</p>,
              steps: [<>Datos: v = 343 m/s; t = 4 s (ida y vuelta).</>, <>Distancia total recorrida: d = v · t = 343 × 4 = 1 372 m.</>, <>Eso es ida y vuelta: la montaña está a la mitad.</>, <>1 372 / 2 = 686 m.</>],
              result: <>La montaña está a unos 686 m.</>,
            }}
          />
        </div>
      </Block>

      <Block title="Frecuencia, amplitud e intensidad del sonido" step={3}>
        <Prose>
          <ul>
            <li><strong>Frecuencia (Hz):</strong> cuántas vibraciones por segundo. Determina si el sonido es <strong>grave</strong> (baja frecuencia) o <strong>agudo</strong> (alta frecuencia).</li>
            <li><strong>Amplitud:</strong> cuánto varía la presión respecto de la normal. Determina la <strong>intensidad</strong>: más amplitud, más energía, sonido más fuerte.</li>
            <li><strong>Intensidad (W/m²):</strong> cuánta energía por segundo atraviesa cada metro cuadrado. Es proporcional al <em>cuadrado</em> de la amplitud: amplitud doble → intensidad cuádruple.</li>
          </ul>
        </Prose>
      </Block>

      <Block title="Rango de audición, infrasonidos y ultrasonidos" step={4}>
        <Prose>
          <p>Un oído humano joven y sano oye aproximadamente entre <strong>20 Hz y 20 000 Hz</strong> (20 kHz). Con la edad se pierden primero los agudos.</p>
          <ul>
            <li><strong>Infrasonidos:</strong> menos de 20 Hz. No los oímos, aunque a veces se sienten como vibración. Los usan elefantes y ballenas para comunicarse a kilómetros; los producen volcanes y terremotos.</li>
            <li><strong>Ultrasonidos:</strong> más de 20 000 Hz. Los usan murciélagos y delfines para orientarse (ecolocalización), y la medicina en las ecografías.</li>
          </ul>
        </Prose>
      </Block>

      <Block title="Los decibeles" step={5}>
        <Prose>
          <p>
            El oído percibe intensidades enormemente distintas: el sonido más fuerte que soporta tiene un billón de veces (10¹²) la intensidad del más débil que detecta.
            Para manejar esos números se usa una escala <Term def="Escala en la que cada paso multiplica en vez de sumar. En los decibeles, cada +10 multiplica la intensidad por 10.">logarítmica</Term>: el <strong>decibel (dB)</strong>.
          </p>
        </Prose>
        <div className="mt-4">
          <Formula
            expression={<>L = 10 · log₁₀(I / I₀)</>}
            read="el nivel en decibeles es diez veces el logaritmo de la intensidad dividida la intensidad de referencia"
            variables={[{ symbol: 'L', name: 'Nivel de intensidad sonora', unit: 'dB' }, { symbol: 'I', name: 'Intensidad del sonido', unit: 'W/m²' }, { symbol: 'I₀', name: 'Umbral de audición (10⁻¹² W/m²)', unit: 'W/m²' }]}
            when={
              <>
                <p>Para pasar de intensidad física a decibeles. En la práctica alcanza con dos reglas:</p>
                <ul><li><strong>+10 dB</strong> = intensidad <strong>× 10</strong>.</li><li><strong>+20 dB</strong> = × 100; <strong>+30 dB</strong> = × 1 000.</li><li>+3 dB ≈ el doble de intensidad.</li></ul>
              </>
            }
            example={{
              statement: <p>Una conversación tiene 60 dB y un camión que pasa, 90 dB. ¿Cuántas veces más intenso es el camión?</p>,
              steps: [<>Diferencia: 90 − 60 = 30 dB.</>, <>Cada 10 dB es × 10: hay tres saltos de 10.</>, <>10 × 10 × 10 = 1 000.</>],
              result: <>El camión es 1 000 veces más intenso (aunque lo percibimos «solo» unas 8 veces más fuerte).</>,
            }}
          />
        </div>
        <Callout tone="warn" title="Cuidá tus oídos">
          <p>La exposición prolongada a más de 85 dB (tránsito muy intenso, auriculares a todo volumen) puede dañar para siempre las células ciliadas, que no se regeneran.</p>
        </Callout>
      </Block>

      <Block title="El oído: un traductor de tres partes" step={6}>
        <Prose>
          <ul>
            <li><strong>Oído externo</strong> (pabellón y conducto): recoge y conduce el sonido por el aire.</li>
            <li><strong>Oído medio</strong> (tímpano, martillo, yunque y estribo): transforma la onda del aire en vibración mecánica y la amplifica.</li>
            <li><strong>Oído interno</strong> (cóclea): transforma la vibración en señales eléctricas que el nervio auditivo lleva al cerebro.</li>
          </ul>
        </Prose>
        <div className="mt-4"><AnatomyExplorer which="ear" /></div>
      </Block>
    </div>
  );
}

function Visual() {
  return (
    <div className="space-y-6">
      <Prose><p>Seguí el viaje del sonido paso a paso. Fijate cómo cambia la forma en que viaja la energía: presión en el aire, vibración de huesos, ondas en un líquido y finalmente electricidad.</p></Prose>
      <Journey title="Recorrido del sonido: del aire al cerebro" steps={SOUND_JOURNEY} render={(h) => <EarDiagram highlighted={h} showTonotopy={h === 'coclea'} />} />
      <KeyIdea>Aire → tímpano → huesecillos → líquido de la cóclea → señal eléctrica → nervio auditivo → corteza auditiva.</KeyIdea>
      <DecibelSim />
    </div>
  );
}

function Cotidiano() {
  return (
    <Examples
      items={[
        { icon: '🎸', title: 'Una guitarra', text: <p>La cuerda vibra, pero mueve muy poco aire. La caja de madera vibra con ella y empuja mucho más aire: por eso suena fuerte. Sin caja, una guitarra eléctrica casi no se oye.</p> },
        { icon: '🏔️', title: 'El eco', text: <p>Para distinguir el eco del grito original deben pasar al menos ~0,1 s, o sea que la pared debe estar a más de unos 17 m.</p>, numbers: <>d = 343 m/s × 0,1 s / 2 ≈ 17 m</> },
        { icon: '🤰', title: 'La ecografía', text: <p>Usa ultrasonidos de 2 a 15 MHz que rebotan en los tejidos. Midiendo cuánto tardan los ecos, la máquina arma la imagen. No usa radiación ionizante.</p> },
        { icon: '🦇', title: 'Los murciélagos', text: <p>Emiten chillidos de 20 a 100 kHz (ultrasonido) y escuchan el eco para «ver» insectos en la oscuridad.</p> },
        { icon: '✈️', title: 'Oídos tapados en el avión', text: <p>Al cambiar la presión, el tímpano queda empujado hacia un lado. Tragar o bostezar abre la trompa de Eustaquio e iguala la presión.</p> },
        { icon: '🎧', title: 'Auriculares', text: <p>A todo volumen pueden superar los 100 dB. La regla «60/60»: no más del 60 % de volumen durante más de 60 minutos seguidos.</p> },
      ]}
    />
  );
}

function Simulacion() {
  return (
    <div>
      <Prose><p>Este osciloscopio muestra la presión del aire en función del tiempo, con la escala real en milisegundos. Podés escuchar cada sonido con un tono de prueba.</p></Prose>
      <div className="mt-4"><SoundSim showTimbre={false} initial={[{ f: 110, amp: 0.8, timbre: 'pura' }, { f: 440, amp: 0.8, timbre: 'pura' }]} /></div>
      <Experiments
        items={[
          <>Con la ventana de 10 ms, contá cuántos ciclos completos tiene el sonido A (110 Hz). ¿Coincide con f × 0,01 s?</>,
          <>Llevá B al doble de la frecuencia de A. ¿Qué pasa con su período? ¿Y con su longitud de onda en el aire?</>,
          <>Bajá la amplitud de B a la mitad. ¿Cambia su período? ¿Cuántos dB menos tiene?</>,
          <>Probá 15 000 Hz y 18 000 Hz con volumen bajo. ¿Los oís? (Es normal no oírlos a partir de cierta edad.)</>,
          <>Cambiá la temperatura del aire a 0 °C y a 35 °C. ¿Qué pasa con la longitud de onda de un mismo tono?</>,
        ]}
      />
    </div>
  );
}

export const lab03: Lab = {
  id: 'sonido',
  number: '03',
  title: 'El sonido y la audición',
  tagline: 'Vibración, velocidad, decibeles y el viaje del sonido por el oído',
  color: '#fbbf24',
  objectives,
  stages: { intro: Intro, concepto: Concepto, visual: Visual, cotidiano: Cotidiano, simulacion: Simulacion },
  explainPrompt: 'Contá con tus palabras el viaje de una palabra desde la boca de una persona hasta que tu cerebro la entiende.',
  explainChecklist: ['Empieza con una vibración (cuerdas vocales)', 'Viaja por el aire como onda longitudinal de presión', 'Tímpano y huesecillos vibran y amplifican', 'La cóclea transforma la vibración en señal eléctrica', 'El nervio auditivo la lleva al cerebro, que la interpreta'],
  exercises: [
    {
      id: 'l3-e1', topic: 'velocidad-sonido', kind: 'numeric',
      prompt: <p>Un barco emite un pulso de sonar hacia el fondo del mar y recibe el eco 2 segundos después. En el agua de mar el sonido viaja a 1 500 m/s. ¿Qué profundidad tiene el mar ahí?</p>,
      answer: 1500, unit: 'm',
      hints: ['Es un eco: el sonido baja y vuelve a subir.', 'Calculá la distancia total con d = v · t, y después pensá qué parte de esa distancia es la profundidad.', '1 500 × 2 = 3 000 m es ida y vuelta.'],
      solution: ['Distancia total: 1 500 m/s × 2 s = 3 000 m.', 'Es ida y vuelta: profundidad = 3 000 / 2.', 'Profundidad = 1 500 m.'],
      mistakes: [{ value: 3000, message: 'Esa es la distancia total que recorrió el sonido (ida y vuelta). La profundidad es la mitad.' }, { value: 750, message: 'Dividiste dos veces. d = v · t = 3 000 m es ida y vuelta: la profundidad es 1 500 m.' }],
    },
    {
      id: 'l3-e2', topic: 'velocidad-sonido', kind: 'numeric',
      prompt: <p>La nota La de afinación tiene 440 Hz. Con el sonido a 343 m/s, ¿cuál es su longitud de onda en el aire? (Redondeá a dos decimales.)</p>,
      answer: 0.78, unit: 'm', tolerance: 0.02,
      hints: ['Es la fórmula del Laboratorio 01, v = λ · f.', 'λ = v / f.', '343 ÷ 440.'],
      solution: ['λ = v / f = 343 / 440.', 'λ ≈ 0,78 m: unos 78 cm entre compresiones.'],
    },
    {
      id: 'l3-e3', topic: 'rango-audicion', kind: 'choice',
      prompt: <p>Un silbato para perros produce 25 000 Hz. ¿Por qué el perro lo oye y vos no?</p>,
      options: [
        { text: 'Porque es demasiado débil para los humanos.', feedback: 'No se trata de intensidad: aunque fuera muy fuerte, no lo oiríamos.' },
        { text: 'Porque es un ultrasonido: supera los 20 000 Hz que puede oír un humano.', feedback: '¡Correcto! Los perros oyen hasta ~45 000 Hz.' },
        { text: 'Porque es un infrasonido.', feedback: 'Los infrasonidos son menores a 20 Hz. 25 000 Hz es muy agudo.' },
      ],
      answer: 1,
      hints: ['Compará 25 000 Hz con el rango humano.', '¿Cómo se llaman los sonidos por encima de 20 000 Hz?'],
      solution: ['El rango humano es ~20 a 20 000 Hz.', '25 000 Hz está por encima: es ultrasonido.', 'El oído del perro llega a frecuencias más altas.'],
    },
    {
      id: 'l3-e4', topic: 'decibeles', kind: 'numeric',
      prompt: <p>Un lavarropas produce 70 dB y una aspiradora 80 dB. ¿Cuántas veces más intensa es la aspiradora?</p>,
      answer: 10, unit: 'veces',
      hints: ['Calculá la diferencia en decibeles.', 'Cada +10 dB multiplica la intensidad por 10.'],
      solution: ['Diferencia: 80 − 70 = 10 dB.', '+10 dB ⇒ × 10.', 'La aspiradora es 10 veces más intensa.'],
      mistakes: [{ value: 1.14, message: 'No es una proporción entre 80 y 70: los decibeles son logarítmicos. Fijate en la diferencia (10 dB).' }, { value: 2, message: 'El doble es aproximadamente lo que se percibe, pero la intensidad física se multiplica por 10.' }],
    },
    {
      id: 'l3-e5', topic: 'recorrido-sonido', kind: 'choice',
      prompt: <p>¿En qué parte del oído la vibración se convierte en señal eléctrica?</p>,
      options: [
        { text: 'En el tímpano', feedback: 'El tímpano vibra, pero no produce señales eléctricas.' },
        { text: 'En los huesecillos', feedback: 'Los huesecillos transmiten y amplifican la vibración mecánica.' },
        { text: 'En la cóclea, gracias a las células ciliadas', feedback: '¡Exacto! Las células ciliadas se doblan con el movimiento del líquido y generan impulsos nerviosos.' },
        { text: 'En el pabellón auricular', feedback: 'El pabellón solo recoge el sonido.' },
      ],
      answer: 2,
      hints: ['Hasta el estribo, todo es vibración mecánica.', 'Buscá la estructura del oído interno llena de líquido.'],
      solution: ['Externo y medio: el sonido sigue siendo vibración.', 'En la cóclea, las células ciliadas convierten el movimiento en electricidad.'],
    },
  ],
  questions: [
    { id: 'l3-q1', topic: 'sonido-naturaleza', kind: 'mcq', prompt: 'El sonido es una onda…', options: ['electromagnética transversal', 'mecánica longitudinal', 'mecánica transversal en el aire', 'que no transporta energía'], answer: 1, explanation: 'En el aire el sonido es una onda mecánica longitudinal: compresiones y rarefacciones.' },
    { id: 'l3-q2', topic: 'velocidad-sonido', kind: 'tf', prompt: 'El sonido viaja más rápido en el acero que en el aire.', answer: true, explanation: 'Verdadero: unos 5 900 m/s en acero frente a 343 m/s en aire.' },
    { id: 'l3-q3', topic: 'velocidad-sonido', kind: 'numeric', prompt: 'Escuchás el eco de un aplauso 0,5 s después, frente a una pared. Con v = 340 m/s, ¿a qué distancia está la pared?', answer: 85, unit: 'm', explanation: 'd = v · t / 2 = 340 × 0,5 / 2 = 85 m. El sonido va y vuelve.' },
    { id: 'l3-q4', topic: 'rango-audicion', kind: 'match', prompt: 'Uní cada sonido con su clasificación.', pairs: [['10 Hz', 'Infrasonido'], ['1 000 Hz', 'Audible para humanos'], ['50 000 Hz', 'Ultrasonido']], explanation: 'Infrasonido < 20 Hz < audible < 20 000 Hz < ultrasonido.' },
    { id: 'l3-q5', topic: 'decibeles', kind: 'mcq', prompt: 'Un sonido de 100 dB comparado con uno de 80 dB tiene una intensidad…', options: ['1,25 veces mayor', '20 veces mayor', '100 veces mayor', '2 veces mayor'], answer: 2, explanation: '+20 dB son dos saltos de × 10: × 100.' },
    { id: 'l3-q6', topic: 'anatomia-oido', kind: 'anatomy', diagram: 'ear', prompt: 'Señalá el tímpano.', answer: 'timpano', explanation: 'El tímpano es la membrana que separa el conducto auditivo del oído medio.' },
    { id: 'l3-q7', topic: 'anatomia-oido', kind: 'anatomy', diagram: 'ear', prompt: 'Señalá la cóclea.', answer: 'coclea', explanation: 'La cóclea es el tubo en espiral del oído interno, lleno de líquido y con células ciliadas.' },
    { id: 'l3-q8', topic: 'anatomia-oido', kind: 'anatomy', diagram: 'ear', prompt: 'Señalá el estribo, el hueso más pequeño del cuerpo.', answer: 'estribo', explanation: 'El estribo es el último huesecillo: empuja la ventana oval de la cóclea.' },
    { id: 'l3-q9', topic: 'recorrido-sonido', kind: 'mcq', prompt: '¿Cuál es el orden correcto del recorrido del sonido?', options: ['Tímpano → conducto → cóclea → huesecillos → nervio', 'Pabellón → conducto → tímpano → huesecillos → cóclea → nervio auditivo → cerebro', 'Pabellón → cóclea → tímpano → nervio → cerebro', 'Conducto → huesecillos → tímpano → cerebro → cóclea'], answer: 1, explanation: 'Externo (pabellón, conducto) → medio (tímpano, huesecillos) → interno (cóclea) → nervio → corteza auditiva.' },
    { id: 'l3-q10', topic: 'recorrido-sonido', kind: 'tf', prompt: 'El sonido «se entiende» en el oído; el cerebro solo lo recibe.', answer: false, explanation: 'Falso. El oído traduce la vibración en señales; la interpretación (qué es, de dónde viene) ocurre en la corteza auditiva del cerebro.' },
  ],
};
