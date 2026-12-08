// =========================================================================
// DATOS DEL VIAJE: Las Terrenas, Cabrera, Río San Juan y Nagua (Dic 2026)
// Fuente sincronizada con la Guía de Viaje Familiar (PDF)
// =========================================================================

window.CabreraApp = window.CabreraApp || {};

window.CabreraApp.data = {
    tripInfo: {
        titulo: "Ruta Familiar: Las Terrenas, Cabrera y Costa Norte",
        fechas: "11 al 13 de diciembre de 2026",
        grupo: "5 adultos y 1 niña",
        vehiculo: "Hyundai Elantra 2020",
        alojamiento: "Los Cabos Paradise (Calle Félix García, Cabrera)"
    },

    lugares: [
        // Base / Salida
        {
            id: 1,
            nombre: "Salida: Santo Domingo Este",
            lat: 18.481972,
            lng: -69.820139,
            dia: "base",
            categoria: "alojamiento",
            subcategoria: "Alojamiento / Partida",
            horario: "Viernes 9:00 – 9:30 a. m.",
            costo: "Punto de partida",
            comida: "No aplica",
            elantraNivel: "verde",
            elantraNota: "Salida directa hacia la Autovía del Nordeste (RD-7).",
            nota: "Confirmar efectivo o Paso Rápido para los RD$1,800 de peajes totales.",
            icono: "🚗",
            aptoNina: false,
            sinFotos: true,
            fotos: []
        },
        {
            id: 2,
            nombre: "Airbnb: Los Cabos Paradise (Cabrera)",
            lat: 19.6411,
            lng: -69.9009,
            dia: "base",
            categoria: "alojamiento",
            subcategoria: "Alojamiento base",
            horario: "Check-in flexible (viernes en la tarde)",
            costo: "Reservado (11 al 13 de diciembre)",
            comida: "Cocina disponible en el alojamiento y restaurantes cercanos en el pueblo",
            elantraNivel: "verde",
            elantraNota: "Ubicado en la Calle Félix García, zona urbana completamente asfaltada de Cabrera.",
            nota: "Base de operaciones para el sábado y domingo; sin límite de hora de llegada.",
            icono: "🏠",
            aptoNina: true,
            fotoQuery: "Cabrera Maria Trinidad Sanchez Dominican Republic",
            fotos: []
        },

        // Día 1 - Viernes 11 de Diciembre (SDE – Las Terrenas – Cabrera)
        {
            id: 3,
            nombre: "Parador Bellamar (Carretera Samaná Km 1)",
            lat: 18.4728,
            lng: -69.7241,
            dia: "viernes",
            categoria: "paradas",
            subcategoria: "Parada técnica / Desayuno",
            horario: "9:15 – 9:45 a. m.",
            costo: "Gratis (consumo aprox. RD$500–1,500 por persona)",
            comida: "Desayunos, carnes ahumadas, parrilla, café y jugos",
            elantraNivel: "verde",
            elantraNota: "Acceso totalmente asfaltado y parqueo amplio justo al entrar a la autopista.",
            nota: "Parada práctica al arrancar el viaje para desayunar y usar baños limpios.",
            aptoNina: true,
            fotoQuery: "Autovia del Nordeste Samana Dominican Republic",
            fotos: []
        },
        {
            id: 4,
            nombre: "Santuario Nacional Santo Cristo de los Milagros (Bayaguana)",
            lat: 18.7524,
            lng: -69.6093,
            dia: "viernes",
            categoria: "historico",
            subcategoria: "Histórico / Religioso",
            horario: "10:15 – 10:45 a. m. (desvío opcional)",
            costo: "Gratis",
            comida: "Comedores, cafeterías y panaderías locales en el pueblo",
            elantraNivel: "verde",
            elantraNota: "Carretera pavimentada desde la autovía; precaución con reductores al entrar al pueblo.",
            nota: "Templo con más de 400 años de devoción y 17 vitrales del Vía Christi. Desvío de aprox. 15–20 min.",
            aptoNina: true,
            fotoQuery: "Bayaguana iglesia santuario Dominican Republic",
            fotos: []
        },
        {
            id: 5,
            nombre: "Mirador Carretera Las Terrenas y Vista Playa Cosón",
            lat: 19.2950,
            lng: -69.5910,
            dia: "viernes",
            categoria: "paradas",
            subcategoria: "Mirador panorámico",
            horario: "11:15 – 11:40 a. m.",
            costo: "Gratis",
            comida: "No hay restaurantes formales",
            elantraNivel: "verde",
            elantraNota: "Boulevard asfaltado en excelente estado; bajar despacio en las curvas y parquear bien al borde.",
            nota: "Parada fotográfica breve e imperdible con vista panorámica a las montañas y la bahía.",
            aptoNina: true,
            fotoQuery: "Playa Coson Las Terrenas Samana",
            fotos: []
        },
        {
            id: 6,
            nombre: "Playa Cosón",
            lat: 19.3075,
            lng: -69.5955,
            dia: "viernes",
            categoria: "playas",
            subcategoria: "Playa",
            horario: "Opcional / vista panorámica",
            costo: "Gratis",
            comida: "Algunos restaurantes frente al mar",
            elantraNivel: "verde",
            elantraNota: "Acceso manejable en sedán.",
            nota: "Muy fotogénica, pero con oleaje más fuerte; para bañarse con la niña conviene más Las Ballenas o Bonita.",
            aptoNina: false,
            fotoQuery: "Playa Coson Las Terrenas",
            fotos: []
        },
        {
            id: 7,
            nombre: "Playa Las Ballenas",
            lat: 19.3208,
            lng: -69.5515,
            dia: "viernes",
            categoria: "playas",
            subcategoria: "Playa familiar",
            horario: "11:45 a. m. – 4:15 p. m.",
            costo: "Gratis",
            comida: "Varios restaurantes y bares a pocos pasos de la arena",
            elantraNivel: "amarillo",
            elantraNota: "Asfaltado, pero con reductores de velocidad y tráfico de pasolas en la zona urbana.",
            nota: "Opción principal para el bloque largo en familia: aguas tranquilas y poco profundas para la niña.",
            aptoNina: true,
            fotoQuery: "Playa Las Ballenas Las Terrenas",
            fotos: []
        },
        {
            id: 8,
            nombre: "Pueblo de los Pescadores (Las Terrenas)",
            lat: 19.3238,
            lng: -69.5418,
            dia: "viernes",
            categoria: "paradas",
            subcategoria: "Paseo gastronómico",
            horario: "12:30 – 2:00 p. m. (almuerzo)",
            costo: "Gratis caminarlo (pagas consumo)",
            comida: "Pescados, mariscos, comida criolla, pastas, pizzas y postres",
            elantraNivel: "amarillo",
            elantraNota: "Calles pavimentadas; el parqueo en la calle se llena rápido al mediodía.",
            nota: "Justo al lado de Playa Las Ballenas; ambiente ideal para almorzar frente al mar.",
            aptoNina: true,
            fotoQuery: "Pueblo de los Pescadores Las Terrenas",
            fotos: []
        },
        {
            id: 9,
            nombre: "Plaza El Paseo y Casco Multicultural (Las Terrenas)",
            lat: 19.3210,
            lng: -69.5405,
            dia: "viernes",
            categoria: "historico",
            subcategoria: "Histórico y Cultural",
            horario: "2:30 – 3:15 p. m.",
            costo: "Gratis",
            comida: "Panaderías francesas artesanales, creperías y heladerías italianas",
            elantraNivel: "amarillo",
            elantraNota: "Calles asfaltadas con tráfico denso de motos; manejar con calma.",
            nota: "Arquitectura caribeña-colonial, artesanías y el legado multicultural del pueblo.",
            aptoNina: true,
            fotoQuery: "Las Terrenas Samana town",
            fotos: []
        },
        {
            id: 10,
            nombre: "Playa Punta Popy",
            lat: 19.3268,
            lng: -69.5332,
            dia: "viernes",
            categoria: "playas",
            subcategoria: "Playa urbana",
            horario: "Alternativa para la tarde",
            costo: "Gratis",
            comida: "Restaurantes y cafeterías justo cruzando la calle",
            elantraNivel: "verde",
            elantraNota: "Acceso totalmente asfaltado.",
            nota: "Ambiente animado; si se bañan aquí con la niña, evitar las zonas de kitesurf.",
            aptoNina: true,
            fotoQuery: "Punta Popy Las Terrenas",
            fotos: []
        },
        {
            id: 11,
            nombre: "Playa Bonita",
            lat: 19.3129,
            lng: -69.5688,
            dia: "viernes",
            categoria: "playas",
            subcategoria: "Playa escénica",
            horario: "Alternativa para la tarde",
            costo: "Gratis",
            comida: "Hotelitos y restaurantes directamente sobre la arena",
            elantraNivel: "verde",
            elantraNota: "Carretera asfaltada en buen estado y parqueo en la calle junto a los hoteles.",
            nota: "Entorno más tranquilo que el pueblo; el extremo este es bajito y calmado para niños.",
            aptoNina: true,
            fotoQuery: "Playa Bonita Las Terrenas",
            fotos: []
        },
        {
            id: 12,
            nombre: "Santuario de la Virgen de la Piedra (Carretera Nagua–Cabrera)",
            lat: 19.5795,
            lng: -69.8980,
            dia: "viernes",
            categoria: "historico",
            subcategoria: "Religioso / Cultural",
            horario: "5:45 p. m. (o el domingo al bajar)",
            costo: "Gratis (donación voluntaria)",
            comida: "Puestos ocasionales de agua de coco y frutas en la carretera",
            elantraNivel: "amarillo",
            elantraNota: "Acceso directo desde la RD-5; entrar despacio al parqueo porque tiene gravilla y tierra compacta.",
            nota: "Santuario religioso tradicional famoso por la imagen entre rocas y el manantial de agua dulce.",
            aptoNina: true,
            fotoQuery: "Virgen de la Piedra Cabrera Dominican Republic",
            fotos: []
        },

        // Día 2 - Sábado 12 de Diciembre (Cabrera y Río San Juan)
        {
            id: 13,
            nombre: "Laguna Dudú y Cueva de los Taínos",
            lat: 19.5643,
            lng: -69.9082,
            dia: "sabado",
            categoria: "historico",
            subcategoria: "Arqueológico y Natural",
            horario: "9:00 – 11:00 a. m.",
            costo: "Adultos: RD$350–400; niños (3–11): RD$200. Tirolesa aprox. RD$100 (solo 13+). Llevar efectivo.",
            comida: "Restaurante de comida criolla, picadera y bebidas dentro del parque",
            elantraNivel: "verde",
            elantraNota: "Excelente acceso pegado a la carretera principal (RD-5) y parqueo amplio.",
            nota: "Lagunas de agua turquesa, arte rupestre taíno y área de juegos infantiles. Ir temprano.",
            aptoNina: true,
            fotoQuery: "Laguna Dudu Cabrera Dominican Republic",
            fotos: []
        },
        {
            id: 14,
            nombre: "Monumento Natural y Faros de Cabo Francés Viejo",
            lat: 19.6670,
            lng: -69.9364,
            dia: "sabado",
            categoria: "historico",
            subcategoria: "Histórico y Natural",
            horario: "11:15 – 11:45 a. m.",
            costo: "Aprox. RD$100–150 por persona (llevar efectivo)",
            comida: "No venden comida; llevar agua",
            elantraNivel: "amarillo",
            elantraNota: "Desvío interno de tierra/caliche con piedras: ir muy despacio. Evaluar si llovió fuerte.",
            nota: "Acantilados impresionantes frente al Atlántico y faros históricos de más de 150 años.",
            aptoNina: false,
            fotoQuery: "Cabo Frances Viejo Cabrera Dominican Republic",
            fotos: []
        },
        {
            id: 15,
            nombre: "Laguna Gri-Gri y Cueva de las Golondrinas (Río San Juan)",
            lat: 19.6468,
            lng: -70.0778,
            dia: "sabado",
            categoria: "historico",
            subcategoria: "Cultural y Natural",
            horario: "12:15 – 2:00 p. m.",
            costo: "Entrar al muelle es gratis; bote privado RD$1,500–2,500 por bote completo",
            comida: "Restaurantes y puestos locales cerca del muelle y en el pueblo",
            elantraNivel: "verde",
            elantraNota: "Acceso asfaltado sin problemas hasta el área del embarcadero.",
            nota: "Paseo tranquilo en bote por manglares y la Cueva de las Golondrinas; excelente para toda la familia.",
            aptoNina: true,
            fotoQuery: "Laguna Gri Gri Rio San Juan Dominican Republic",
            fotos: []
        },
        {
            id: 16,
            nombre: "Pueblo de Río San Juan y Muelle Pesquero",
            lat: 19.6441,
            lng: -70.0741,
            dia: "sabado",
            categoria: "historico",
            subcategoria: "Histórico y Cultural",
            horario: "2:00 – 2:30 p. m.",
            costo: "Gratis",
            comida: "Comedores, cafeterías y heladerías locales",
            elantraNivel: "verde",
            elantraNota: "Calles urbanas asfaltadas y accesibles.",
            nota: "Pueblo pesquero colorido famoso por su artesanía y el Carnaval Marino (Carnavarengue).",
            aptoNina: true,
            fotoQuery: "Rio San Juan Dominican Republic",
            fotos: []
        },
        {
            id: 17,
            nombre: "Playa Caletón (Río San Juan)",
            lat: 19.6570,
            lng: -70.0709,
            dia: "sabado",
            categoria: "playas",
            subcategoria: "Playa tipo cala",
            horario: "Incluida en el paseo en bote de Laguna Gri-Gri",
            costo: "Gratis",
            comida: "Casetas de pescado frito y mariscos (confirmar precios antes de ordenar)",
            elantraNivel: "rojo",
            elantraNota: "EVITAR EN CARRO: El desvío terrestre de 1 km desde la RD-5 tiene hoyos y piedras. Llegar en el bote desde Laguna Gri-Gri.",
            nota: "Cala pequeña y protegida, muy agradable para bañarse si el mar está en calma.",
            aptoNina: true,
            fotoQuery: "Playa Caleton Rio San Juan",
            fotos: []
        },
        {
            id: 18,
            nombre: "Playa Grande (Río San Juan)",
            lat: 19.6780,
            lng: -70.0290,
            dia: "sabado",
            categoria: "playas",
            subcategoria: "Playa extensa / Almuerzo",
            horario: "2:30 – 3:45 p. m.",
            costo: "Gratis (propina voluntaria a cuidadores del parqueo)",
            comida: "Famosas casetas de pescado frito, mariscos y tostones en la entrada",
            elantraNivel: "verde",
            elantraNota: "Buen acceso desde la RD-5 y parqueo amplio para sedán.",
            nota: "Ideal para almorzar y caminar; NO meter a la niña al agua por oleaje y corrientes fuertes.",
            aptoNina: false,
            fotoQuery: "Playa Grande Rio San Juan Dominican Republic",
            fotos: []
        },
        {
            id: 19,
            nombre: "Balneario El Saltadero (Cabrera)",
            lat: 19.6410,
            lng: -69.9171,
            dia: "sabado",
            categoria: "playas",
            subcategoria: "Cascada y río",
            horario: "4:15 – 5:00 p. m.",
            costo: "Gratis",
            comida: "No cuenta con restaurantes formales",
            elantraNivel: "amarillo",
            elantraNota: "El último tramo es un camino vecinal estrecho e irregular. Manejar despacio o estacionar antes si llovió.",
            nota: "Cascada y poza de agua dulce rodeada de vegetación a pocos minutos del centro de Cabrera.",
            aptoNina: false,
            fotoQuery: "El Saltadero Cabrera Dominican Republic",
            fotos: []
        },
        {
            id: 20,
            nombre: "Parque Central de Cabrera y Parroquia Santa Cruz",
            lat: 19.6425,
            lng: -69.9045,
            dia: "sabado",
            categoria: "historico",
            subcategoria: "Cultural y Cívico",
            horario: "5:30 – 6:30 p. m.",
            costo: "Gratis",
            comida: "Heladerías, cafeterías y restaurantes familiares alrededor del parque",
            elantraNivel: "verde",
            elantraNota: "Calles urbanas totalmente asfaltadas.",
            nota: "Centro cívico e iglesia principal, perfecto para caminar tranquilos en familia.",
            aptoNina: true,
            fotoQuery: "Cabrera park church Dominican Republic",
            fotos: []
        },
        {
            id: 21,
            nombre: "Malecón de Cabrera y Parador Fotográfico",
            lat: 19.6442,
            lng: -69.9022,
            dia: "sabado",
            categoria: "paradas",
            subcategoria: "Paseo costero / Mirador",
            horario: "Atardecer",
            costo: "Gratis",
            comida: "Negocios y comedores locales en las calles cercanas",
            elantraNivel: "verde",
            elantraNota: "Totalmente asfaltado y cómodo.",
            nota: "Paseo frente al mar ideal para cerrar el sábado y tomar la foto de recuerdo del viaje.",
            aptoNina: true,
            fotoQuery: "Malecon Cabrera Dominican Republic",
            fotos: []
        },

        // Día 3 - Domingo 13 de Diciembre (Cabrera – Nagua – SDE)
        {
            id: 22,
            nombre: "Playa Diamante (Cabrera)",
            lat: 19.5805,
            lng: -69.8940,
            dia: "domingo",
            categoria: "playas",
            subcategoria: "Playa familiar",
            horario: "9:30 a. m. – 1:30 p. m.",
            costo: "Gratis (parqueo aprox. RD$100)",
            comida: "Casetas locales los fines de semana (también pueden llevar neverita)",
            elantraNivel: "amarillo",
            elantraNota: "Acceso corto desde la RD-5; entrar despacio en los últimos metros hasta el estacionamiento.",
            nota: "La mejor playa del viaje para tu primita, mamá y tía: bahía cristalina, tranquila y sumamente bajita.",
            aptoNina: true,
            fotoQuery: "Playa Diamante Cabrera Dominican Republic",
            fotos: []
        },
        {
            id: 23,
            nombre: "Playa Arroyo Salado (La Entrada)",
            lat: 19.5000,
            lng: -69.8920,
            dia: "domingo",
            categoria: "playas",
            subcategoria: "Playa y río",
            horario: "Alternativa para el domingo",
            costo: "Gratis (posible cobro en parqueo privado)",
            comida: "Casetas locales los fines de semana; confirmar precios antes de ordenar",
            elantraNivel: "amarillo",
            elantraNota: "Al salir de la carretera puede haber baches o arena suelta; no meter el Elantra hasta la arena blanda.",
            nota: "Combina mar y desembocadura de río; revisar la corriente del canal antes de entrar con la niña.",
            aptoNina: false,
            fotoQuery: "Playa Arroyo Salado Cabrera Dominican Republic",
            fotos: []
        },
        {
            id: 24,
            nombre: "Monumento a María Trinidad Sánchez y Parque Duarte (Nagua)",
            lat: 19.3770,
            lng: -69.8538,
            dia: "domingo",
            categoria: "historico",
            subcategoria: "Histórico y Urbano",
            horario: "2:00 – 2:30 p. m.",
            costo: "Gratis",
            comida: "Dulcerías artesanales locales y famosos quipes/empanadas de Boba en la ruta",
            elantraNivel: "verde",
            elantraNota: "Vías urbanas completamente asfaltadas sin dificultad.",
            nota: "Homenaje a la heroína provincial y descanso cómodo antes de las 2 horas de autopista.",
            aptoNina: true,
            fotoQuery: "Nagua Maria Trinidad Sanchez Dominican Republic",
            fotos: []
        },
        {
            id: 25,
            nombre: "Malecón de Nagua",
            lat: 19.3798,
            lng: -69.8458,
            dia: "domingo",
            categoria: "paradas",
            subcategoria: "Paseo costero",
            horario: "2:30 – 3:00 p. m.",
            costo: "Gratis",
            comida: "Restaurantes, pizzerías, heladerías y supermercados en el casco urbano",
            elantraNivel: "verde",
            elantraNota: "Totalmente asfaltado y de fácil acceso.",
            nota: "Última parada frente al mar antes de conectar con la Autovía del Nordeste rumbo a Santo Domingo Este.",
            aptoNina: true,
            fotoQuery: "Malecon de Nagua Dominican Republic",
            fotos: []
        }
    ],

    // Configuración visual por día
    dayConfig: {
        base: { label: "Base / Salida", color: "#1e1b4b", badgeClass: "bg-indigo-950 text-white" },
        viernes: { label: "Viernes 11", color: "#2563eb", badgeClass: "bg-blue-600 text-white" },
        sabado: { label: "Sábado 12", color: "#059669", badgeClass: "bg-emerald-600 text-white" },
        domingo: { label: "Domingo 13", color: "#d97706", badgeClass: "bg-amber-600 text-white" }
    },

    // Configuración visual por categoría
    catConfig: {
        playas: { label: "Playas y Ríos", icon: "🏖️" },
        historico: { label: "Histórico y Cultural", icon: "🏛️" },
        paradas: { label: "Miradores y Paradas", icon: "📸" },
        alojamiento: { label: "Alojamiento", icon: "🏠" }
    },

    // Configuración semáforo Hyundai Elantra 2020
    elantraConfig: {
        verde: { label: "Elantra 2020: Excelente", shortLabel: "Excelente", icon: "🟢", classes: "bg-emerald-50 text-emerald-800 border-emerald-200" },
        amarillo: { label: "Elantra 2020: Precaución", shortLabel: "Precaución", icon: "🟡", classes: "bg-amber-50 text-amber-800 border-amber-200" },
        rojo: { label: "Elantra 2020: Evitar en carro", shortLabel: "Evitar en carro", icon: "🔴", classes: "bg-red-50 text-red-800 border-red-200" }
    },

    // Secuencia lógica de rutas por día (IDs de lugares)
    rutasPorDia: [
        { day: "viernes", ids: [1, 3, 5, 7, 8, 9, 12, 2] },
        { day: "sabado", ids: [2, 13, 14, 15, 16, 18, 19, 20, 21, 2] },
        { day: "domingo", ids: [2, 22, 23, 24, 25, 1] }
    ],

    // Resumen de peajes (Categoría 1) con estaciones individuales para marcar como pagadas
    peajes: {
        nota: "Se recomienda llevar efectivo en pesos dominicanos o verificar saldo suficiente en Paso Rápido antes de salir de Santo Domingo Este.",
        totalNumero: 1800,
        tramos: [
            {
                titulo: "Viernes ida (SDE → Las Terrenas)",
                colorClass: "text-blue-700",
                estaciones: [
                    { id: "p-v1-marbella", nombre: "Marbella", monto: 100 },
                    { id: "p-v1-guaraguao", nombre: "Guaraguao", monto: 200 },
                    { id: "p-v1-naranjal", nombre: "El Naranjal", monto: 200 },
                    { id: "p-v1-catey", nombre: "El Catey", monto: 400 }
                ]
            },
            {
                titulo: "Viernes tarde (Las Terrenas → Cabrera)",
                colorClass: "text-blue-700",
                estaciones: [
                    { id: "p-v2-catey", nombre: "El Catey", monto: 400 }
                ]
            },
            {
                titulo: "Domingo regreso (Cabrera → SDE)",
                colorClass: "text-amber-700",
                estaciones: [
                    { id: "p-d1-naranjal", nombre: "El Naranjal", monto: 200 },
                    { id: "p-d1-guaraguao", nombre: "Guaraguao", monto: 200 },
                    { id: "p-d1-marbella", nombre: "Marbella", monto: 100 }
                ]
            }
        ]
    },

    // Checklist rápido pre-salida por defecto
    checklistPreSalida: [
        { id: "chk-peajes", texto: "Efectivo (RD$1,800+) o saldo en Paso Rápido para peajes" },
        { id: "chk-efectivo", texto: "Efectivo extra para Laguna Dudú, Cabo Francés, bote Gri-Gri y parqueos" },
        { id: "chk-carro", texto: "Revisar presión de gomas, agua, aceite y goma de repuesto del Elantra 2020" },
        { id: "chk-neverita", texto: "Neverita con hielo, agua potable y meriendas para la niña" },
        { id: "chk-playa", texto: "Protector solar, toallas, trajes de baño y flotador/chaleco para la niña" },
        { id: "chk-docs", texto: "Licencia, matrícula, seguro del vehículo y reserva de Los Cabos Paradise" },
        { id: "chk-tech", texto: "Cargador de carro, power bank y mapas descargados en Google Maps" }
    ],

    // Consejos clave para Hyundai Elantra 2020
    consejosElantra: [
        {
            nivel: "verde",
            icon: "🟢",
            titulo: "Rutas principales excelentes:",
            texto: "La Autovía del Nordeste (RD-7) y el Boulevard Turístico del Atlántico (RD-133) están en óptimas condiciones para sedán.",
            classes: "bg-emerald-50 border-emerald-200"
        },
        {
            nivel: "amarillo",
            icon: "🟡",
            titulo: "Precaución en RD-5 (Nagua–Cabrera):",
            texto: "Hay policías acostados altos y tramos sin iluminación. Se recomienda salir de Las Terrenas a las 4:15–4:30 p. m. para llegar con luz del día. Entrar despacio en Cabo Francés Viejo, El Saltadero y Playa Diamante.",
            classes: "bg-amber-50 border-amber-200"
        },
        {
            nivel: "rojo",
            icon: "🔴",
            titulo: "Evitar en carro:",
            texto: "El desvío terrestre de 1 km hacia Playa Caletón (Río San Juan) presenta hoyos y piedras. Lo ideal es llegar en el paseo en bote desde Laguna Gri-Gri. En Playa Arroyo Salado, no meter el vehículo en la arena blanda.",
            classes: "bg-red-50 border-red-200"
        }
    ]
};
