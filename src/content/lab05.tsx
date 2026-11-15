import { Formula } from '@/components/Formula';
import { Callout, Term } from '@/components/ui';
import { SpectrumSim } from '@/sims/SpectrumSim';
import { RefractionSim } from '@/sims/RefractionSim';
import { EyeSim } from '@/sims/EyeSim';
import { AnatomyExplorer } from '@/diagrams/Explorer';
import { Journey, type JourneyStep } from '@/diagrams/Journey';
import { EyeDiagram } from '@/diagrams/EyeDiagram';
import { Block, Compare, Examples, Experiments, KeyIdea, Objectives, Prose } from './kit';
import type { Lab } from './types';

const objectives = [
  'Explicar qué es la luz y ubicar la luz visible en el espectro electromagnético.',
  'Describir reflexión, refracción, absorción y propagación rectilínea con ejemplos.',
  'Nombrar las partes del ojo y su función.',
  'Explicar cómo se forma una imagen en la retina y cómo enfoca el cristalino.',
  'Diferenciar conos y bastones, y la visión con luz y en la oscuridad.',
];

const LIGHT_JOURNEY: JourneyStep[] = [
  { highlight: 'cornea', carrier: 'luz (onda electromagnética)', title: '1. La córnea desvía la luz', text: <p>La luz que viene de un objeto entra por la córnea, transparente y curva. Al pasar del aire a la córnea la luz se frena y se desvía (refracción). La córnea hace cerca de dos tercios del enfoque, y su forma no cambia.</p> },
  { highlight: 'pupila', carrier: 'luz', title: '2. Pasa por la pupila', text: <p>La pupila es la abertura en el centro del iris. Con mucha luz se achica (unos 2 mm); en la oscuridad se agranda (hasta unos 8 mm) para dejar entrar más luz.</p> },
  { highlight: 'iris', carrier: 'luz', title: '3. El iris regula la cantidad de luz', text: <p>El iris es un músculo que actúa como el diafragma de una cámara: controla el tamaño de la pupila de forma automática (reflejo pupilar).</p> },
  { highlight: 'cristalino', carrier: 'luz', title: '4. El cristalino ajusta el foco', text: <p>Es una lente flexible. Para mirar de lejos se aplana; para mirar de cerca, unos músculos lo dejan abombarse y desvía más la luz. Esto se llama <strong>acomodación</strong>.</p> },
  { highlight: 'retina', carrier: 'luz → señal eléctrica', title: '5. La imagen se forma en la retina', text: <p>Los rayos se juntan sobre la retina y forman una imagen pequeña e <strong>invertida</strong> (al revés). Los conos y bastones absorben la luz y la convierten en señales eléctricas.</p> },
  { highlight: 'conos', carrier: 'señal eléctrica', title: '6. Conos: color y detalle', text: <p>Funcionan con buena luz. Hay tres tipos, sensibles a longitudes de onda largas, medias y cortas (rojo, verde, azul). El cerebro compara cuánto se activa cada tipo para formar todos los colores.</p> },
  { highlight: 'bastones', carrier: 'señal eléctrica', title: '7. Bastones: visión con poca luz', text: <p>Son mucho más sensibles, pero hay un solo tipo: no distinguen colores. Por eso de noche vemos en tonos de gris y detectamos mejor el movimiento por el costado del ojo.</p> },
  { highlight: 'nervio-optico', carrier: 'impulsos nerviosos', title: '8. El nervio óptico lleva la información', text: <p>Más de un millón de fibras llevan las señales al cerebro. Donde el nervio sale del ojo no hay receptores: es el <strong>punto ciego</strong>.</p> },
  { highlight: 'punto-ciego', carrier: 'procesamiento cerebral', title: '9. El cerebro arma la imagen', text: <p>La corteza visual, en la parte de atrás del cerebro (lóbulo occipital), combina las señales de los dos ojos, interpreta formas, colores, distancias y movimiento, «da vuelta» la imagen y rellena el punto ciego. <strong>Vemos con el cerebro.</strong></p> },
];

function Intro() {
  return (
    <Prose>
      <p>
        Todo lo que viste en tu vida fue luz: luz que salió del Sol o de una lámpara, rebotó en las cosas y entró por un agujero de pocos milímetros en tu ojo.
        Una lente la enfocó sobre una capa de células del tamaño de una moneda, y tu cerebro convirtió esas señales en caras, colores y palabras.
      </p>
      <p>En este laboratorio vas a entender qué es la luz, cómo se comporta y cómo el ojo la transforma en visión.</p>
      <Objectives items={objectives} question="¿Por qué al entrar a un cine a oscuras al principio no ves nada, y a los minutos empezás a distinguir las butacas, pero sin colores?" />
    </Prose>
  );
}

function Concepto() {
  return (
    <div>
      <Block title="Qué es la luz" step={1}>
        <Prose>
          <p>
            La <strong>luz</strong> es una <strong>onda electromagnética</strong> (Laboratorio 02): campos eléctricos y magnéticos que oscilan y viajan, incluso por el vacío, a unos 300 000 km/s.
            También se la llama <Term def="Energía que viaja en forma de ondas electromagnéticas (o de fotones). No toda radiación es peligrosa: la luz visible y las ondas de radio también son radiación.">radiación electromagnética</Term>.
          </p>
          <p>
            La <strong>luz visible</strong> es la pequeña parte del espectro que nuestros ojos detectan: longitudes de onda entre unos <strong>380 nm (violeta)</strong> y <strong>750 nm (rojo)</strong>
            (1 nm = una milmillonésima de metro). Cada longitud de onda la percibimos como un color: violeta, azul, verde, amarillo, naranja y rojo. La luz blanca es la mezcla de todas.
          </p>
        </Prose>
        <div className="mt-4">
          <Formula
            expression={<>f = c / λ</>}
            read="la frecuencia es la velocidad de la luz dividida la longitud de onda"
            variables={[{ symbol: 'f', name: 'Frecuencia de la luz', unit: 'Hz' }, { symbol: 'c', name: 'Velocidad de la luz ≈ 3 × 10⁸', unit: 'm/s' }, { symbol: 'λ', name: 'Longitud de onda', unit: 'm (cuidado: convertí los nm)' }]}
            when={<p>Para pasar de longitud de onda a frecuencia (o al revés con λ = c / f). Siempre convertí primero los nanómetros a metros: 1 nm = 10⁻⁹ m.</p>}
            example={{
              statement: <p>La luz roja de un puntero láser tiene λ = 650 nm. ¿Cuál es su frecuencia?</p>,
              steps: [<>Convierto: 650 nm = 650 × 10⁻⁹ m = 6,5 × 10⁻⁷ m.</>, <>f = c / λ = 3 × 10⁸ / 6,5 × 10⁻⁷.</>, <>Divido los números: 3 / 6,5 ≈ 0,46. Resto exponentes: 8 − (−7) = 15.</>, <>f ≈ 0,46 × 10¹⁵ = 4,6 × 10¹⁴ Hz.</>],
              result: <>f ≈ 4,6 × 10¹⁴ Hz: 460 billones de oscilaciones por segundo.</>,
            }}
          />
        </div>
      </Block>

      <Block title="Cómo se comporta la luz" step={2}>
        <Prose>
          <ul>
            <li><strong>Propagación rectilínea:</strong> en un mismo medio, la luz viaja en línea recta. Por eso se forman sombras con bordes definidos y no podemos ver «a la vuelta de la esquina».</li>
            <li><strong>Reflexión:</strong> la luz rebota al chocar con una superficie. El ángulo con que llega es igual al ángulo con que sale (medidos desde la <Term def="Línea imaginaria perpendicular (a 90°) a la superficie en el punto donde llega el rayo.">normal</Term>). En un espejo, la reflexión es ordenada y vemos una imagen; en una hoja de papel, es desordenada (difusa) y solo vemos el papel.</li>
            <li><strong>Refracción:</strong> cuando la luz pasa de un medio a otro (aire → agua) cambia de velocidad y se desvía. Por eso una cuchara en un vaso de agua parece quebrada. Cada medio tiene un <Term def="n = c / v: cuántas veces más lenta va la luz en ese medio que en el vacío. Agua: 1,33; vidrio: ~1,5.">índice de refracción</Term> n.</li>
            <li><strong>Absorción:</strong> los materiales absorben parte de la luz y la convierten en calor. Un objeto se ve de un color porque <strong>refleja</strong> esa longitud de onda y absorbe las demás: una manzana roja absorbe casi todo menos el rojo. Una remera negra absorbe casi todo (por eso se calienta más al sol).</li>
          </ul>
        </Prose>
        <div className="mt-4"><RefractionSim /></div>
      </Block>

      <Block title="El ojo humano" step={3}>
        <Prose><p>El ojo funciona como una cámara: tiene lentes que enfocan (córnea y cristalino), un diafragma que regula la luz (iris y pupila) y un sensor (retina). Explorá cada parte:</p></Prose>
        <div className="mt-4"><AnatomyExplorer which="eye" /></div>
      </Block>

      <Block title="Cómo se forma la imagen" step={4}>
        <Prose>
          <p>
            La córnea y el cristalino actúan juntos como una lente <Term def="Lente que junta (hace converger) los rayos de luz en un punto. Es más gruesa en el centro que en los bordes, como una lupa.">convergente</Term>.
            Los rayos que salen de cada punto del objeto se juntan en un punto de la retina. Como los rayos se cruzan al pasar por la lente, la imagen queda <strong>invertida</strong> (arriba ↔ abajo e izquierda ↔ derecha) y mucho más pequeña.
          </p>
          <p>
            Para que la imagen sea nítida, los rayos tienen que juntarse <strong>justo sobre la retina</strong>. Como los objetos cercanos necesitan más desvío que los lejanos, el cristalino cambia su curvatura: esto es la <strong>acomodación</strong>.
            El poder de una lente se mide en <Term def="Unidad de potencia de una lente: 1 / distancia focal en metros. Una lente de 4 D enfoca a 0,25 m. El ojo entero tiene unas 60 D.">dioptrías (D)</Term>.
          </p>
          <ul>
            <li><strong>Miopía:</strong> el ojo es un poco largo; la imagen de lo lejano se forma delante de la retina. Se ve bien de cerca y borroso de lejos.</li>
            <li><strong>Hipermetropía:</strong> el ojo es corto; la imagen se formaría detrás. Cuesta enfocar de cerca.</li>
            <li><strong>Presbicia («vista cansada»):</strong> con la edad el cristalino pierde flexibilidad y ya no acomoda para ver de cerca. Por eso a partir de los 40–45 años se alejan los textos para leer.</li>
          </ul>
        </Prose>
      </Block>

      <Block title="Conos y bastones: ver con luz y en la oscuridad" step={5}>
        <Compare
          headers={['', 'Conos', 'Bastones']}
          rows={[
            ['Cantidad aprox.', '6 millones', '120 millones'],
            ['Dónde abundan', 'En la fóvea (centro de la retina)', 'En la periferia de la retina'],
            ['Funcionan con', 'Buena luz (visión diurna o fotópica)', 'Poca luz (visión nocturna o escotópica)'],
            ['Colores', 'Sí: tres tipos (rojo, verde, azul)', 'No: un solo tipo, vemos en grises'],
            ['Detalle', 'Mucho (leer, reconocer caras)', 'Poco, pero detectan bien el movimiento'],
          ]}
        />
        <Prose>
          <p className="mt-4">
            Al pasar de mucha luz a la oscuridad, la pupila se agranda en segundos, pero los bastones necesitan <strong>20 a 30 minutos</strong> para recuperar toda su sensibilidad
            (<em>adaptación a la oscuridad</em>). Por eso en el cine al principio no ves nada, y después distinguís formas pero casi sin colores.
          </p>
        </Prose>
        <KeyIdea>Luz → córnea → pupila → cristalino → imagen invertida en la retina → conos y bastones → nervio óptico → corteza visual.</KeyIdea>
      </Block>
    </div>
  );
}

function BlindSpotTest() {
  return (
    <div className="panel p-4">
      <p className="text-sm font-semibold text-fg">Experimento real: encontrá tu punto ciego</p>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-fg-muted">
        <li>Tapate el ojo <strong>izquierdo</strong>.</li>
        <li>Con el ojo derecho mirá fijo la <strong>cruz</strong>. No muevas la vista.</li>
        <li>Acercate y alejate despacio de la pantalla (empezá a unos 50 cm).</li>
        <li>A cierta distancia (suele ser entre 25 y 40 cm según el tamaño de la pantalla) el <strong>círculo desaparece</strong>: su imagen cayó en tu punto ciego.</li>
      </ol>
      <div className="mt-4 flex h-28 items-center justify-between rounded-xl bg-[#f4efe6] px-[8%]" aria-label="Cruz a la izquierda y círculo a la derecha para la prueba del punto ciego">
        <span className="text-4xl font-bold text-[#111]">+</span>
        <span className="h-10 w-10 rounded-full bg-[#111]" />
      </div>
      <p className="mt-2 text-xs text-fg-subtle">Fijate que en el lugar del círculo no ves un hueco negro: el cerebro lo «rellena» con el color del fondo.</p>
    </div>
  );
}

function Visual() {
  return (
    <div className="space-y-6">
      <Journey title="Recorrido de la luz: del objeto al cerebro" steps={LIGHT_JOURNEY} render={(h) => <EyeDiagram highlighted={h} />} />
      <BlindSpotTest />
    </div>
  );
}

function Cotidiano() {
  return (
    <Examples
      items={[
        { icon: '🥄', title: 'La cuchara «quebrada»', text: <p>La luz que sale de la parte sumergida se desvía al pasar del agua al aire. Tu cerebro supone que la luz viajó en línea recta y ubica la cuchara en otro lugar.</p> },
        { icon: '🌈', title: 'El arco iris', text: <p>Cada gota de lluvia refracta y refleja la luz del sol. Como cada color se desvía un poco distinto, la luz blanca se separa en sus colores.</p> },
        { icon: '🕶️', title: 'Anteojos de sol', text: <p>Absorben parte de la luz visible y, si están certificados, casi todo el ultravioleta, que puede dañar la córnea y el cristalino.</p> },
        { icon: '📷', title: 'La cámara de fotos', text: <p>Tiene una lente (como córnea y cristalino), un diafragma (como el iris) y un sensor (como la retina). Para enfocar mueve la lente; el ojo, en cambio, cambia su forma.</p> },
        { icon: '👓', title: 'Lentes para leer', text: <p>Una persona de 50 años tiene poca acomodación (≈ 2,5 D). Para leer a 25 cm necesita 4 D: unas lentes de lectura de +1,5 D aportan lo que falta.</p>, numbers: <>Potencia para 25 cm: 1 / 0,25 m = 4 D</> },
        { icon: '🌙', title: 'Mirar estrellas', text: <p>Las estrellas débiles se ven mejor mirando un poco al costado: así su luz cae fuera de la fóvea, donde hay más bastones.</p> },
      ]}
    />
  );
}

function Simulacion() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 font-display text-lg font-semibold text-fg">Simulador del ojo</h3>
        <EyeSim />
      </div>
      <Experiments
        items={[
          <>Con un ojo normal de 20 años, acercá el objeto desde 20 m hasta 5 cm. ¿Qué hace el cristalino? ¿Desde qué distancia ya no puede enfocar?</>,
          <>Cambiá la edad a 50 años y repetí. ¿Dónde queda ahora el punto cercano? Así se explica la presbicia.</>,
          <>Elegí «Miopía» y un objeto muy lejano. ¿Dónde se juntan los rayos? Acercá el objeto: ¿a qué distancia se vuelve nítido?</>,
          <>Con «Enfoco yo», desenfocá a propósito y después cambiá la luz del ambiente. ¿Qué pasa con la mancha en la retina cuando la pupila se achica?</>,
          <>Bajá la luz a «Oscuridad» y mirá la vista previa: ¿por qué desaparecen los colores?</>,
        ]}
      />
      <div>
        <h3 className="mb-2 font-display text-lg font-semibold text-fg">Luz visible en el espectro</h3>
        <SpectrumSim />
      </div>
      <Callout tone="info" title="Sobre el modelo">
        <p>El simulador usa el «ojo reducido», un modelo estándar en óptica que junta córnea y cristalino en una sola lente. Los valores son promedios: cada ojo real es un poco distinto.</p>
      </Callout>
    </div>
  );
}

export const lab05: Lab = {
  id: 'luz',
  number: '05',
  title: 'La luz y el ojo humano',
  tagline: 'Luz visible, reflexión, refracción y cómo ve el ojo',
  color: '#a3e635',
  objectives,
  stages: { intro: Intro, concepto: Concepto, visual: Visual, cotidiano: Cotidiano, simulacion: Simulacion },
  explainPrompt: 'Explicá con tus palabras cómo vemos un objeto: desde la luz que sale de él hasta que el cerebro forma la imagen. Incluí qué pasa al mirar algo de cerca y qué pasa cuando hay poca luz.',
  explainChecklist: ['La luz es una onda electromagnética; vemos de 380 a 750 nm', 'Córnea y cristalino refractan y enfocan la luz', 'La imagen se forma invertida en la retina', 'El cristalino acomoda para ver de cerca', 'Conos (color, luz) vs. bastones (poca luz, sin color)', 'El nervio óptico lleva la señal y el cerebro interpreta'],
  exercises: [
    {
      id: 'l5-e1', topic: 'luz-naturaleza', kind: 'numeric',
      prompt: <p>La luz verde tiene una longitud de onda de 500 nm. ¿Cuál es su frecuencia? Usá c = 3 × 10⁸ m/s. (Podés escribir el resultado como 6e14.)</p>,
      answer: 6e14, unit: 'Hz',
      hints: ['Primero pasá los nanómetros a metros: 1 nm = 10⁻⁹ m.', '500 nm = 5 × 10⁻⁷ m. Ahora usá f = c / λ.', '3 / 5 = 0,6 y los exponentes: 8 − (−7) = 15.'],
      solution: ['λ = 500 nm = 5 × 10⁻⁷ m.', 'f = c / λ = 3 × 10⁸ / 5 × 10⁻⁷.', 'f = 0,6 × 10¹⁵ = 6 × 10¹⁴ Hz.'],
      mistakes: [{ value: 6e5, message: 'Usaste λ = 500 sin convertir a metros. Pasá primero 500 nm a 5 × 10⁻⁷ m.' }, { value: 1.5e-4, message: 'Multiplicaste c por λ. La frecuencia es f = c / λ.' }],
    },
    {
      id: 'l5-e2', topic: 'reflexion-refraccion', kind: 'numeric',
      prompt: <p>El índice de refracción del agua es n = 1,33. ¿A qué velocidad viaja la luz en el agua? Respondé en km/s, sabiendo que c = 300 000 km/s.</p>,
      answer: 225564, unit: 'km/s', tolerance: 0.01,
      hints: ['El índice de refracción indica cuántas veces más lenta es la luz en ese medio: n = c / v.', 'Despejá v = c / n.', '300 000 / 1,33.'],
      solution: ['n = c / v ⇒ v = c / n.', 'v = 300 000 / 1,33 ≈ 225 564 km/s.', 'La luz va un 25 % más lenta en el agua: por eso se desvía al entrar.'],
      mistakes: [{ value: 399000, message: 'Multiplicaste por 1,33. En el agua la luz va más LENTO: hay que dividir.' }],
    },
    {
      id: 'l5-e3', topic: 'reflexion-refraccion', kind: 'choice',
      prompt: <p>Un rayo de luz llega a un espejo formando 35° con la normal. ¿Qué ángulo forma el rayo reflejado con la normal?</p>,
      options: [
        { text: '35°', feedback: '¡Correcto! En la reflexión, el ángulo de incidencia es igual al de reflexión.' },
        { text: '55°', feedback: '55° es el ángulo con la superficie del espejo, no con la normal.' },
        { text: '70°', feedback: 'Ese es el ángulo entre el rayo que llega y el que sale (35° + 35°).' },
      ],
      answer: 0,
      hints: ['La normal es la línea perpendicular al espejo.', 'La ley de reflexión dice que los dos ángulos (medidos desde la normal) son iguales.'],
      solution: ['Ley de reflexión: θ incidencia = θ reflexión.', 'θ reflexión = 35°.'],
    },
    {
      id: 'l5-e4', topic: 'formacion-imagen', kind: 'numeric',
      prompt: <p>Para enfocar un texto a 25 cm, el ojo necesita sumar a su potencia relajada una acomodación igual a 1 / distancia (en metros). ¿Cuántas dioptrías de acomodación hacen falta?</p>,
      answer: 4, unit: 'D',
      hints: ['Pasá la distancia a metros: 25 cm = 0,25 m.', 'Acomodación = 1 / 0,25 m.'],
      solution: ['d = 0,25 m.', 'A = 1 / 0,25 = 4 D.', 'Un adulto joven tiene ~10 D: le sobra. A los 50 años (~2,5 D) no alcanza: presbicia.'],
      mistakes: [{ value: 0.04, message: 'Usaste 25 en lugar de 0,25 m. Las dioptrías se calculan con metros.' }],
    },
    {
      id: 'l5-e5', topic: 'conos-bastones', kind: 'choice',
      prompt: <p>De noche, en una plaza con poca luz, ves los autos estacionados pero no podés decir de qué color son. ¿Por qué?</p>,
      options: [
        { text: 'Porque con poca luz trabajan sobre todo los bastones, que no distinguen colores.', feedback: '¡Exacto! Los conos necesitan más luz; los bastones son sensibles pero de un solo tipo.' },
        { text: 'Porque la pupila se achica de noche.', feedback: 'Al revés: en la oscuridad la pupila se agranda.' },
        { text: 'Porque de noche los autos no tienen color.', feedback: 'El color de la pintura no cambia; cambia lo que tu retina puede detectar.' },
      ],
      answer: 0,
      hints: ['Hay dos tipos de receptores en la retina. ¿Cuál funciona con poca luz?'],
      solution: ['Con poca luz, los conos casi no responden.', 'Los bastones sí, pero hay un solo tipo: no pueden comparar colores.', 'Resultado: visión en grises.'],
    },
  ],
  questions: [
    { id: 'l5-q1', topic: 'luz-naturaleza', kind: 'mcq', prompt: '¿Qué rango aproximado de longitudes de onda puede ver el ojo humano?', options: ['20 Hz a 20 000 Hz', '380 nm a 750 nm', '1 mm a 1 m', '0,01 nm a 10 nm'], answer: 1, explanation: 'La luz visible va de ~380 nm (violeta) a ~750 nm (rojo). 20–20 000 Hz es el rango del oído.' },
    { id: 'l5-q2', topic: 'reflexion-refraccion', kind: 'match', prompt: 'Uní cada fenómeno con su ejemplo.', pairs: [['Reflexión', 'Verte en un espejo'], ['Refracción', 'Una cuchara que parece quebrada en un vaso de agua'], ['Absorción', 'Una remera negra que se calienta al sol'], ['Propagación rectilínea', 'Las sombras con bordes definidos']], explanation: 'Reflexión = rebote; refracción = desvío al cambiar de medio; absorción = la luz se convierte en calor; propagación rectilínea = la luz viaja en línea recta.' },
    { id: 'l5-q3', topic: 'reflexion-refraccion', kind: 'tf', prompt: 'Una manzana se ve roja porque absorbe la luz roja.', answer: false, explanation: 'Falso: se ve roja porque refleja la luz roja y absorbe casi todas las demás.' },
    { id: 'l5-q4', topic: 'anatomia-ojo', kind: 'anatomy', diagram: 'eye', prompt: 'Señalá el cristalino.', answer: 'cristalino', explanation: 'El cristalino es la lente flexible ubicada detrás del iris; cambia de forma para enfocar.' },
    { id: 'l5-q5', topic: 'anatomia-ojo', kind: 'anatomy', diagram: 'eye', prompt: 'Señalá la retina.', answer: 'retina', explanation: 'La retina es la capa del fondo del ojo con los conos y bastones.' },
    { id: 'l5-q6', topic: 'anatomia-ojo', kind: 'anatomy', diagram: 'eye', prompt: 'Señalá la córnea.', answer: 'cornea', explanation: 'La córnea es la cubierta transparente y curva del frente del ojo: hace la mayor parte del enfoque.' },
    { id: 'l5-q7', topic: 'formacion-imagen', kind: 'mcq', prompt: '¿Cómo es la imagen que se forma en la retina?', options: ['Derecha y del mismo tamaño', 'Invertida y más pequeña', 'Derecha y más grande', 'No se forma imagen'], answer: 1, explanation: 'La lente del ojo forma una imagen real, invertida y mucho más pequeña. El cerebro la interpreta al derecho.' },
    { id: 'l5-q8', topic: 'formacion-imagen', kind: 'mcq', prompt: '¿Qué hace el cristalino al mirar un objeto cercano?', options: ['Se aplana', 'Se abomba (más curvo) para desviar más la luz', 'Se mueve hacia atrás', 'Se vuelve opaco'], answer: 1, explanation: 'Acomodación: el cristalino aumenta su curvatura y su potencia para enfocar objetos cercanos sobre la retina.' },
    { id: 'l5-q9', topic: 'conos-bastones', kind: 'match', prompt: 'Uní cada parte de la retina con su descripción.', pairs: [['Conos', 'Ven colores y detalle con buena luz'], ['Bastones', 'Funcionan con muy poca luz, sin distinguir colores'], ['Fóvea', 'Zona central de la retina con muchísimos conos'], ['Punto ciego', 'Lugar sin receptores por donde sale el nervio óptico']], explanation: 'Conos: color, detalle, buena luz (~6 millones, concentrados en la fóvea). Bastones: poca luz, sin color (~120 millones, en la periferia).' },
    { id: 'l5-q10', topic: 'anatomia-ojo', kind: 'tf', prompt: 'En el punto ciego no hay conos ni bastones.', answer: true, explanation: 'Verdadero: es donde sale el nervio óptico. El cerebro rellena esa zona y no lo notamos.' },
    { id: 'l5-q11', topic: 'luz-naturaleza', kind: 'numeric', prompt: 'La luz azul tiene f ≈ 6,5 × 10¹⁴ Hz. ¿Cuál es su longitud de onda en nanómetros? (c = 3 × 10⁸ m/s)', answer: 462, unit: 'nm', tolerance: 0.02, explanation: 'λ = c / f = 3 × 10⁸ / 6,5 × 10¹⁴ ≈ 4,62 × 10⁻⁷ m = 462 nm.' },
  ],
};
