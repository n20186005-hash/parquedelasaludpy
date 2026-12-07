export const centreStay = "Si vas a recorrer el casco histórico a pie, elige alojamiento cerca de Palma o de Plaza Uruguaya. Así podrás volver al hotel entre la visita de la mañana y el recorrido de la tarde.";
export const northStay = "Para combinar el paseo con otros lugares del norte de la ciudad, busca alojamiento en el eje Aviadores del Chaco. Guarda el acceso exacto del lugar para pedir el traslado sin confundirlo con otro parque o recinto.";

const outdoor = {
  hours: "Haz el recorrido exterior con luz de día y sigue la señalización de acceso en el lugar.",
  tickets: "El recorrido propuesto transcurre por espacios públicos, sin entrada para el paseo exterior.",
  tip: "Lleva agua y organiza el regreso antes de iniciar el tramo exterior. Usa los cruces habilitados para cambiar de acera.",
};
const cultural = {
  hours: "Organiza la llegada alrededor del horario de salas o de la programación del recinto.",
  tickets: "Consulta en la programación del recinto el acceso correspondiente a la exposición, función o visita guiada que elegiste.",
  tip: "Empieza por la sala o actividad que motivó tu visita; deja los exteriores y la siguiente parada para después.",
};

export const visitPlanning = {
  "palacio-de-lopez": { ...outdoor, tickets: "La vista desde la acera pública es libre. Para recorrer el interior, consulta la convocatoria de la Presidencia.", tip: "Llega por Paraguayo Independiente y usa la acera de la Manzana de la Rivera para ver el frente completo." },
  "panteon-de-los-heroes": { ...cultural, tip: "Empieza en la plaza. Durante una ceremonia puedes seguir a pie por Palma y regresar después al pórtico." },
  "calle-palma": { ...outdoor, tip: "Camina una cuadra por vez y levanta la vista al llegar a cada esquina. Busca los balcones por encima de las marquesinas." },
  "catedral-metropolitana": { ...cultural, hours: "La visita interior sigue el horario de culto de la Catedral.", tip: "Deja la visita interior para un momento entre celebraciones. Mientras tanto, puedes mirar ambas torres desde la plaza." },
  cabildo: { ...cultural, tickets: "Entrada libre y gratuita, incluidas las visitas mediadas organizadas por El Cabildo.", source: "https://cabildoccr.gov.py/publicacion/el-cabildo-extiende-su-hoorario-de-atencion-891", tip: "Empieza por la galería exterior y reserva tiempo para la exposición de la planta que te interesa." },
  "manzana-de-la-rivera": { ...cultural, tip: "Entra por Ayolas y toma el patio como punto de orientación antes de elegir las salas." },
  costanera: { ...outdoor, tip: "Comienza del lado del Puerto y fija el regreso antes de que se agote la luz. Mantente en la franja peatonal." },
  "mercado-cuatro": { ...outdoor, hours: "Visita durante la jornada comercial, preferentemente por la mañana.", tip: "Acuerda un punto de encuentro sobre Eusebio Ayala antes de recorrer los pasillos laterales." },
  "museo-del-barro": { ...cultural, hours: "Martes a sábado, 14:00–20:00.", tickets: "Martes a jueves: G. 50.000. Viernes y sábados: entrada gratuita.", tip: "Llega al comienzo de la tarde si quieres recorrer las salas de arte indígena, popular y contemporáneo.", source: "https://www.museodelbarro.org/contacto/como-llegar" },
  "teatro-municipal": { ...cultural, tip: "Consulta en la cartelera la hora de apertura de sala para llegar con margen y reconocer el acceso de tu localidad." },
  "iglesia-encarnacion": { ...cultural, hours: "La parroquia organiza el acceso interior en torno a las celebraciones.", tip: "Mira primero los laterales de ladrillo desde Haedo y entra después del oficio." },
  "museo-de-las-memorias": { ...cultural, tip: "Da prioridad al recorrido de memoria y deja margen para leer los testimonios antes de seguir por Chile." },
  "museo-de-arte-sacro": { ...cultural, tip: "Observa primero una talla completa y después detente en el color y los detalles de las manos." },
  "estacion-central": { ...cultural, tip: "Empieza en Plaza Uruguaya para ver el frente completo y cruza hacia la estación por el paso señalado." },
  "museo-barbero": { ...cultural, tip: "Compara las fichas de procedencia junto a dos vitrinas antes de pasar a otra colección." },
  "museo-bellas-artes": { ...cultural, tickets: "La Secretaría Nacional de Cultura ofrece entrada gratuita al museo.", source: "https://cultura.gov.py/museos/museo-nacional-de-bellas-artes/", tip: "Elige dos obras de distintas salas y compara la fecha, la técnica y el soporte." },
  "cementerio-recoleta": { ...outdoor, hours: "Usa el acceso habilitado del cementerio durante su horario de atención.", tip: "Recorre primero la avenida central y deja libre el paso de las comitivas. Conserva el portón de Mariscal López como referencia." },
  "plazas-del-congreso": { ...outdoor, tip: "Enlaza a pie la Catedral y El Cabildo desde la explanada. Durante actos oficiales, continúa por los pasos públicos señalizados." },
  "parque-caballero": { ...outdoor, tip: "Recorre el parque antes de entrar a la casa. Si tu interés principal es el museo, organiza el paseo alrededor de su horario." },
  "cerro-lambare": { ...outdoor, tip: "Acuerda dónde te recoge el vehículo antes de subir. Reserva la última parte de la visita para la vista del río desde la explanada." },
  "mercado-de-abasto": { ...outdoor, hours: "Organiza la visita durante la actividad matinal del mercado.", tip: "Elige un pabellón desde el acceso principal y evita las zonas señalizadas de carga y descarga." },
  "puente-heroes-del-chaco": { ...outdoor, tickets: "La observación desde un punto público de la ribera es libre.", tip: "Para hacer fotos, elige un punto público en tierra. Si cruzas en auto, recorre el puente sin detenerte." },
  "barrio-chacarita": { ...outdoor, tip: "Elige un recorrido barrial por calles públicas y deja espacio para el paso de los vecinos en los tramos estrechos." },
  "cine-canisa": { ...cultural, tip: "Combina la fachada con la plaza Carancho. Si hay una función, regresa por la misma esquina de Teniente Mendoza." },
  "escalinata-antequera": { ...outdoor, tip: "Sube hasta el primer descanso y decide allí si continúas. Si evitas escaleras, haz la parada desde la acera del acceso." },
  "loma-san-jeronimo": { ...outdoor, tip: "Entra por el lado del Puerto y conserva una escalera como referencia para el regreso. Deja libre el acceso a las viviendas." },
  "puerto-de-asuncion": { ...outdoor, tip: "Camina por las áreas abiertas del frente portuario y sigue hacia la Costanera por los pasos públicos." },
  "plaza-uruguaya": {"hours": "Para recorrer la plaza, elige la mañana o la tarde con luz.", "tickets": "El acceso a la plaza es gratuito.", "tip": "Combina el paseo interior con la fachada de la estación: son dos paradas seguidas que se aprecian desde lados distintos de Eligio Ayala."},
  "plaza-italia": {"hours": "Organiza el paseo durante el día. Las actividades culturales tienen su propia programación.", "tickets": "El paseo por la plaza es gratuito.", "tip": "Usa el anfiteatro como referencia antes de escoger un banco a la sombra o continuar hacia La Encarnación."},
  "parque-carlos-antonio-lopez": {"hours": "Planea el paseo con luz natural y sigue el horario indicado en el acceso.", "tickets": "El acceso al parque público es gratuito.", "tip": "Usa el sendero cercano al acceso para un paseo corto y alarga el recorrido hacia las zonas deportivas si dispones de más tiempo."},
  "centro-cultural-juan-de-salazar": {"hours": "Exposiciones y museo: martes a sábado, 10:00–21:00 según AECID. La biblioteca tiene un horario propio.", "tickets": "El centro ofrece acceso gratuito. Consulta la ficha de cada actividad para saber si hace falta inscripción.", "tip": "Si dispones de poco tiempo, elige entre la exposición temporal y la colección antes de reservar una segunda parada en el centro histórico."},
} as const;
