interface FeaturedGuide {
  slug: string;
  name: string;
  nameZh: string;
  nameEn: string;
  address: string;
  authorityUrl: string;
  about: string;
  observation: string;
  tips: string;
  steps: string[];
  photography: string;
  faq: Array<{ question: string; answer: string }>;
}

export const featuredGuides: FeaturedGuide[] = [
  {
    slug: "plaza-uruguaya",
    name: "Plaza Uruguaya",
    nameZh: "乌拉圭广场",
    nameEn: "Uruguayan Plaza",
    address: "Plaza Uruguaya, México y Eligio Ayala, Asunción, Paraguay",
    authorityUrl: "https://www.asuncion.gov.py/servicios-urbanos/reactivacion-de-la-luminica-de-la-plaza-uruguaya-se-realiza-por-etapas-en-el-marco-de-la-revitalizacion-del-historico-espacio-publico",
    about: "La Municipalidad de Asunción mantiene la Plaza Uruguaya. La antigua Plaza San Francisco tomó su nombre actual en 1885, cuando Uruguay devolvió trofeos de la Guerra de la Triple Alianza. Hoy es un paseo gratuito frente a la antigua estación central del ferrocarril.",
    observation: "El monumento de Artigas ocupa el centro del paseo. Al acercarte desde México, fíjate en cómo los senderos y las copas de los árboles enmarcan el pedestal. Desde Eligio Ayala, el arbolado de la plaza da paso al frente más abierto de la estación.",
    tips: "Dedica unos minutos a la plaza antes de cruzar a la estación. Si vas con niños, usa la esquina de México y Eligio Ayala como punto de encuentro y haz el cruce juntos.",
    steps: ["Entra desde México y Eligio Ayala, frente al edificio ferroviario.", "Sigue el sendero hacia Artigas y rodea el pedestal para leer su inscripción.", "Regresa por el borde de Eligio Ayala y cruza hacia la estación por el paso peatonal."],
    photography: "Para destacar el monumento, colócate en un sendero que llegue al pedestal. Para incluir el contexto ferroviario, gira hacia la estación desde la acera de la plaza y usa el arbolado para encuadrar la fachada.",
    faq: [{ question: "¿La entrada de la plaza da acceso a la estación?", answer: "La estación está al otro lado de Eligio Ayala y tiene su propio acceso. El paseo de la plaza funciona como parada exterior independiente." }],
  },
  {
    slug: "plaza-italia",
    name: "Plaza Italia",
    nameZh: "意大利广场",
    nameEn: "Italy Plaza",
    address: "Plaza Italia, 15 de Agosto y Ygatimí, Asunción, Paraguay",
    authorityUrl: "https://www.asuncion.gov.py/intendencia/plaza-italia-fue-mejorada-para-celebrar-la-semana-de-la-lengua-italiana-en-el-mundo",
    about: "La Municipalidad de Asunción mantiene Plaza Italia y ha trabajado con su comisión vecinal para mejorarla. La antigua Plaza Santo Domingo recibió su nombre actual en 1922, en homenaje a la comunidad italiana de Asunción. El paseo es gratuito y conserva su función de encuentro en el barrio La Encarnación.",
    observation: "El anfiteatro, los juegos y los bancos bajo los árboles muestran tres usos de una sola manzana. Recorre el borde antes de entrar al centro para ver cómo los senderos conectan esos espacios sin cortar el paso entre las calles del barrio.",
    tips: "Si hay una actividad en el anfiteatro, entra por el lado de 15 de Agosto y rodea el recinto por el sendero lateral. Para enlazar con la iglesia de la Encarnación, orienta la salida hacia 14 de Mayo.",
    steps: ["Llega al cruce de 15 de Agosto y Ygatimí y localiza el acceso de la plaza.", "Rodea el jardín hasta el anfiteatro y recorre los senderos junto a los árboles.", "Sal hacia 14 de Mayo y sigue esa calle hasta Haedo para continuar hacia la iglesia."],
    photography: "Encuadra el anfiteatro desde su borde para que se vean las gradas y las copas de los árboles. Si el espacio está ocupado, el acceso por 15 de Agosto permite fotografiar el cartel con el sendero al fondo.",
    faq: [{ question: "¿Puedo combinar Plaza Italia con La Encarnación a pie?", answer: "Sí. Sal hacia 14 de Mayo, sigue hasta Haedo y continúa hacia el frente de la iglesia." }],
  },
  {
    slug: "parque-carlos-antonio-lopez",
    name: "Parque Carlos Antonio López",
    nameZh: "卡洛斯·安东尼奥·洛佩斯公园",
    nameEn: "Carlos Antonio López Park",
    address: "Parque Carlos Antonio López, avenida Carlos Antonio López, Sajonia, Asunción, Paraguay",
    authorityUrl: "https://www.asuncion.gov.py/servicios-urbanos/la-direccion-de-servicios-urbanos-trabaja-sin-pausas-en-la-preservacion-de-los-patrimonios-verdes-de-la-ciudad",
    about: "La Dirección de Servicios Urbanos de la Municipalidad de Asunción mantiene este parque público de Sajonia. El parque se desarrolló en el sector del antiguo Mangrullo a comienzos de los años treinta. Sus senderos y áreas recreativas ocupan alrededor de cuatro hectáreas.",
    observation: "La muralla perimetral marca la transición entre la avenida y el interior arbolado. Una vez dentro, mira cómo los tramos bajo los árboles enlazan los sectores de recreación y los espacios abiertos usados para hacer ejercicio.",
    tips: "Empieza por un tramo corto cerca de la entrada y decide allí si sigues hacia la zona recreativa. Después de llover, revisa el firme antes de elegir una vuelta más larga.",
    steps: ["Identifica el acceso habilitado de la avenida Carlos Antonio López y guarda ese punto en el mapa.", "Sigue un sendero arbolado hasta la zona recreativa. Deja espacio al paso de quienes corren.", "Vuelve por el mismo sendero si te recogen en la avenida."],
    photography: "Encuadra una curva del camino desde el borde del sendero. Para mostrar la relación con el barrio, fotografía la muralla desde la acera de la avenida antes de entrar.",
    faq: [{ question: "¿Qué destino indico al salir del centro de Asunción?", answer: "Indica el parque del barrio Sajonia, sobre avenida Carlos Antonio López. Al llegar, acuerda el punto de recogida en el mismo acceso." }],
  },
  {
    slug: "centro-cultural-juan-de-salazar",
    name: "Centro Cultural de España Juan de Salazar",
    nameZh: "胡安·德·萨拉萨尔西班牙文化中心",
    nameEn: "Juan de Salazar Spanish Cultural Centre",
    address: "Centro Cultural de España Juan de Salazar, Herrera 834, Asunción, Paraguay",
    authorityUrl: "https://www.aecid.es/w/centro-cultural-de-espana-en-asuncion-paraguay",
    about: "La Agencia Española de Cooperación Internacional para el Desarrollo (AECID) gestiona el Salazar. En 2026 el centro cumplió cincuenta años de actividad cultural en Asunción y replanteó la exposición de la colección Josefina y Julián. Además de las muestras temporales, en Herrera 834 están la biblioteca y el auditorio.",
    observation: "Desde Herrera se distinguen las puertas, molduras y líneas de la fachada bajo el color del mural. En las salas, fíjate en la relación entre la cerámica de Julián de la Herrería y el trabajo de conservación de Josefina Plá, y contrasta esa colección con la exposición temporal.",
    tips: "Para una parada corta, elige la muestra temporal o la colección Josefina y Julián antes de salir. Si tu prioridad es una proyección o consultar la biblioteca, revisa el turno de ese espacio.",
    steps: ["Desde Plaza Uruguaya, toma Antequera hacia Herrera y continúa en dirección a Tacuary.", "Entra por Herrera 834 y consulta en recepción qué salas puedes recorrer ese día.", "Dedica una parada a la colección y otra a la exposición temporal. Añade la biblioteca si coincide con su horario."],
    photography: "Toma el frente desde la acera opuesta para incluir el mural y la moldura superior. En una sala, consulta si se permite fotografiar la muestra antes de sacar la cámara.",
    faq: [{ question: "¿La biblioteca tiene el mismo horario que las exposiciones?", answer: "La biblioteca, las salas y el auditorio publican horarios propios. Consulta la agenda del Salazar para organizar la visita según el espacio que te interesa." }],
  },
  {
    slug: "museo-conmebol",
    name: "Museo CONMEBOL",
    nameZh: "南美足联博物馆",
    nameEn: "CONMEBOL Museum",
    address: "Museo CONMEBOL, avenida Sudamericana, Luque 110917, Paraguay",
    authorityUrl: "https://visitparaguay.travel/places/museo-conmebol",
    about: "La Confederación Sudamericana de Fútbol administra este museo de entrada gratuita en Luque. El recorrido parte de la fundación de la confederación en 1916 y pasa del mobiliario de esa época a los trofeos, las camisetas y los archivos de clubes y selecciones.",
    observation: "La rampa de entrada introduce la historia de clubes antes de la sala de selecciones. Compara camisetas, escudos y trofeos para distinguir las competiciones de clubes, como la Libertadores, de los torneos entre selecciones. En las estaciones interactivas, reserva tiempo para una actividad antes de pasar a la siguiente sala.",
    tips: "Si sales de Ñu Guasu, deja margen entre el paseo del parque y tu turno de visita. Guarda la dirección de avenida Sudamericana en el teléfono y pide el museo como destino dentro del complejo.",
    steps: ["Llega por avenida Sudamericana y sigue la señalización al acceso del museo.", "Mira el mobiliario de 1916 y sigue la rampa hasta el sector de clubes.", "Pasa a las salas de selecciones y elige una estación interactiva antes de volver a la explanada."],
    photography: "Desde la explanada, coloca la escultura del balón a un lado del encuadre para que se lea la fachada del museo. Pregunta por las reglas de cada sala antes de fotografiar trofeos o proyecciones.",
    faq: [{ question: "¿Cómo reservo una visita guiada gratuita?", answer: "Abre la agenda del Museo CONMEBOL, elige un turno y completa el formulario de visita. Organiza el tramo desde Ñu Guasu alrededor de esa hora." }],
  },
  {
    slug: "museo-elizardo-aquino",
    name: "Museo y Mausoleo del General Elizardo Aquino",
    nameZh: "埃利萨尔多·阿基诺博物馆与陵墓",
    nameEn: "Elizardo Aquino Museum and Mausoleum",
    address: "Museo y Mausoleo del General Elizardo Aquino, PGM4+G74, Paseo Central, Luque, Paraguay",
    authorityUrl: "https://www.luque.gov.py/lugares-turisticos/",
    about: "La Municipalidad de Luque gestiona el museo y mausoleo del Paseo Central. Inaugurado en 1968, el monumento recuerda al general nacido en Zárate Isla y su participación en la Guerra de la Triple Alianza. La entrada al museo es gratuita y el monumento puede observarse desde la plaza.",
    observation: "Los siete anillos representan episodios de la trayectoria de Aquino, entre ellos su trabajo en la fundición de Ybycuí y las fortificaciones de Humaitá. En el museo, relaciona esas etapas con los retratos y documentos; en el exterior, busca la figura del león y observa cómo se separan los anillos al cambiar de ángulo.",
    tips: "Si quieres visitar el interior en sábado, prioriza la mañana y consulta el horario con la municipalidad. Desde el Museo CONMEBOL, haz el traslado hasta el Paseo Central antes de continuar a pie por el centro.",
    steps: ["Llega al Paseo Central por Mariscal López y Comandante Peralta.", "Acércate por el sendero de la plaza y observa los anillos desde el frente y desde un lado.", "Entra al museo durante su horario de atención y relaciona las piezas expuestas con la secuencia exterior."],
    photography: "Desde el paseo, desplázate de lado hasta que se vea el espacio entre los anillos. Incluye parte de la plaza para dar escala al monumento y mantén libre el acceso al museo.",
    faq: [{ question: "¿Puedo ver el mausoleo si la sala del museo está cerrada?", answer: "Desde el paseo público puedes observar la estructura y sus anillos. Para la colección interior, organiza la visita según el horario municipal." }],
  },
];

export function featuredGuide(slug: string) {
  return featuredGuides.find((guide) => guide.slug === slug);
}
