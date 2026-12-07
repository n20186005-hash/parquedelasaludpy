export const visitDetails: Partial<Record<string, { manager: string; transport: string; source: string; related: string }>> = {
  "plaza-uruguaya": {
    manager: "Municipalidad de Asunción",
    transport: "Llega a la esquina de México y Eligio Ayala, frente a la estación. Si viajas en ómnibus, elige una parada próxima a la estación y termina el trayecto a pie por Eligio Ayala.",
    source: "https://www.bacn.gov.py/leyes-paraguayas/10220/ley-n-1855-modifica-el-art-culo-2-de-la-ley-n-806-del-19-de-mayo-de-1926",
    related: "estacion-central",
  },
  "plaza-italia": {
    manager: "Municipalidad de Asunción",
    transport: "Para taxi o aplicación, marca 15 de Agosto y Ygatimí. Desde la iglesia de la Encarnación, baja por 14 de Mayo hasta la manzana de la plaza y regresa por el mismo eje.",
    source: "https://www.asuncion.gov.py/intendencia/plaza-italia-fue-mejorada-para-celebrar-la-semana-de-la-lengua-italiana-en-el-mundo",
    related: "iglesia-encarnacion",
  },
  "parque-carlos-antonio-lopez": {
    manager: "Municipalidad de Asunción · Dirección de Servicios Urbanos",
    transport: "Desde el centro solicita el traslado hasta el parque de Sajonia por la avenida Carlos Antonio López. Al llegar, guarda el acceso donde quieras pedir el vehículo de regreso.",
    source: "https://www.asuncion.gov.py/servicios-urbanos/mas-luz-mas-seguridad-y-mas-vida-para-el-parque-carlos-antonio-lopez",
    related: "plaza-italia",
  },
  "centro-cultural-juan-de-salazar": {
    manager: "Agencia Española de Cooperación Internacional para el Desarrollo (AECID)",
    transport: "Desde Plaza Uruguaya toma Antequera hasta Herrera y continúa hacia Tacuary. En taxi, indica Herrera 834 para llegar al acceso del centro.",
    source: "https://www.aecid.es/w/centro-cultural-de-espana-en-asuncion-paraguay",
    related: "plaza-uruguaya",
  },
};
