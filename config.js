/* ===========================================================
   CONFIGURACIÓN EDITABLE — Patagonia Experience · Rent a car
   Todo lo que el cliente tiene que completar está acá.
   =========================================================== */
window.PX_CFG = {
  EMAIL_DESTINO: "[EMAIL_DESTINO]",        // email del negocio que recibe las reservas
  NUMERO_WHATSAPP: "[NUMERO_WHATSAPP]",    // formato internacional sin + ni espacios, ej: 5492944000000
  EMAIL_ENDPOINT: "https://formsubmit.co/ajax/", // servicio de envío de emails (ver README)

  // Lugares de retiro / devolución
  LUGARES: ["Aeropuerto de Bariloche (BRC)", "Hotel / alojamiento", "Oficina [PLACEHOLDER: dirección]"],

  // Horarios disponibles
  HORA_INICIO: 8, HORA_FIN: 20,

  // Días NO disponibles (para todos los autos). Formato AAAA-MM-DD.
  // Se pueden poner días sueltos o rangos { desde, hasta }.
  BLOQUEADOS: [
    "2026-12-24", "2026-12-25",
    { desde: "2026-12-31", hasta: "2027-01-03" },
    { desde: "2027-01-15", hasta: "2027-01-18" }
  ],

  // Autos. categoria: "small" (autos chicos) | "van" (trafic) | "4x4"
  // Para cambiar una foto: reemplazá el archivo en assets/cars/ o cambiá "foto".
  // Un auto puede tener sus propios días bloqueados en "bloqueados".
  AUTOS: [
    { id: "c1", nombre: "[PLACEHOLDER] Compacto A", categoria: "small", desc: "Económico y fácil de manejar para la ciudad y las rutas de lago.", pasajeros: 4, equipaje: "2 valijas chicas", caja: "Manual", foto: "assets/cars/car-01.svg" },
    { id: "c2", nombre: "[PLACEHOLDER] Compacto B", categoria: "small", desc: "Bajo consumo, ideal para parejas y viajes cortos.", pasajeros: 4, equipaje: "2 valijas chicas", caja: "Manual", foto: "assets/cars/car-02.svg" },
    { id: "c3", nombre: "[PLACEHOLDER] Compacto C", categoria: "small", desc: "Un poco más de espacio, con aire acondicionado.", pasajeros: 5, equipaje: "2 valijas medianas", caja: "Automática", foto: "assets/cars/car-03.svg" },
    { id: "c4", nombre: "[PLACEHOLDER] Compacto D", categoria: "small", desc: "Cómodo para familias chicas con equipaje liviano.", pasajeros: 5, equipaje: "3 valijas chicas", caja: "Manual", foto: "assets/cars/car-04.svg" },
    { id: "t1", nombre: "[PLACEHOLDER] Trafic A", categoria: "van", desc: "Para grupos y familias grandes. Espacio de sobra para todos.", pasajeros: 9, equipaje: "6 valijas", caja: "Manual", foto: "assets/cars/car-05.svg" },
    { id: "t2", nombre: "[PLACEHOLDER] Trafic B", categoria: "van", desc: "Viajá con todo el grupo junto, con asientos cómodos.", pasajeros: 9, equipaje: "6 valijas", caja: "Manual", foto: "assets/cars/car-06.svg" },
    { id: "x1", nombre: "[PLACEHOLDER] Camioneta 4x4 A", categoria: "4x4", desc: "Para caminos de ripio y nieve. Tracción en las cuatro ruedas.", pasajeros: 5, equipaje: "4 valijas", caja: "Manual", foto: "assets/cars/car-07.svg" },
    { id: "x2", nombre: "[PLACEHOLDER] Camioneta 4x4 B", categoria: "4x4", desc: "Confort y tracción para toda la Patagonia.", pasajeros: 5, equipaje: "4 valijas", caja: "Automática", foto: "assets/cars/car-08.svg" },
    { id: "x3", nombre: "[PLACEHOLDER] SUV 4x4 C", categoria: "4x4", desc: "Altura libre y seguridad para el invierno en los cerros.", pasajeros: 5, equipaje: "4 valijas", caja: "Automática", foto: "assets/cars/car-09.svg", bloqueados: [{ desde: "2027-01-05", hasta: "2027-01-09" }] },
    { id: "x4", nombre: "[PLACEHOLDER] Pick-up 4x4 D", categoria: "4x4", desc: "Caja amplia para equipo de ski, bicis y aventura.", pasajeros: 5, equipaje: "Caja de carga", caja: "Manual", foto: "assets/cars/car-10.svg" }
  ]
};
