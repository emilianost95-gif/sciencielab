/** Temas evaluables. Cada pregunta y ejercicio se etiqueta con uno de estos ids. */
export const TOPICS: Record<string, { label: string; lab: string }> = {
  'onda-definicion': { label: 'Qué es una onda', lab: 'ondas' },
  'energia-materia': { label: 'Energía vs. materia transportada', lab: 'ondas' },
  'cresta-valle': { label: 'Crestas, valles y amplitud', lab: 'ondas' },
  'longitud-onda': { label: 'Longitud de onda', lab: 'ondas' },
  'frecuencia-periodo': { label: 'Frecuencia y período (T = 1/f)', lab: 'ondas' },
  'velocidad-onda': { label: 'Velocidad de propagación (v = λ·f)', lab: 'ondas' },

  'mecanicas': { label: 'Ondas mecánicas y medio material', lab: 'tipos' },
  'transversal-longitudinal': { label: 'Ondas transversales y longitudinales', lab: 'tipos' },
  'sismicas': { label: 'Ondas sísmicas', lab: 'tipos' },
  'electromagneticas': { label: 'Ondas electromagnéticas', lab: 'tipos' },
  'velocidad-luz': { label: 'Velocidad de la luz', lab: 'tipos' },
  'espectro': { label: 'Espectro electromagnético', lab: 'tipos' },

  'sonido-naturaleza': { label: 'Qué es el sonido y cómo se produce', lab: 'sonido' },
  'velocidad-sonido': { label: 'Velocidad del sonido y eco', lab: 'sonido' },
  'rango-audicion': { label: 'Rango de audición, infra y ultrasonido', lab: 'sonido' },
  'decibeles': { label: 'Decibeles e intensidad', lab: 'sonido' },
  'anatomia-oido': { label: 'Anatomía del oído', lab: 'sonido' },
  'recorrido-sonido': { label: 'Recorrido del sonido hasta el cerebro', lab: 'sonido' },

  'tono': { label: 'Tono y frecuencia', lab: 'percepcion' },
  'timbre': { label: 'Timbre y armónicos', lab: 'percepcion' },
  'intensidad-percibida': { label: 'Intensidad física y volumen percibido', lab: 'percepcion' },

  'luz-naturaleza': { label: 'Qué es la luz y luz visible', lab: 'luz' },
  'reflexion-refraccion': { label: 'Reflexión, refracción y absorción', lab: 'luz' },
  'anatomia-ojo': { label: 'Anatomía del ojo', lab: 'luz' },
  'formacion-imagen': { label: 'Formación de la imagen y enfoque', lab: 'luz' },
  'conos-bastones': { label: 'Conos, bastones y visión con poca luz', lab: 'luz' },
};

export const topicLabel = (id: string) => TOPICS[id]?.label ?? id;
