/**
 * Datos centralizados y modulares para SEJ Consultora
 * Cumplimiento RF-4 (RF-4.1 a RF-4.6)
 * Totalmente desacoplado de la lógica de backend
 */

export const consultoraInfo = {
    nombre: "SEJ Consultora",
    eslogan: "Seguridad Económica y Jurídica",
    tituloHero: "Protegemos tu patrimonio con todas las herramientas legales y planificación estratégica.",
    subtituloHero: "En SEJ Consultora, nuestra misión es brindar tranquilidad jurídica y solvencia económica a empresas y particulares mediante un asesoramiento de alto nivel.",
    experienciaAnios: "Más de 20 años de experiencia",

    // RF-4.1: Información general
    mision: "Salvaguardar el patrimonio y la estabilidad jurídica de las organizaciones en un entorno global cambiante.",
    vision: "Ser el referente indiscutible en consultoría de seguridad integral, siendo reconocidos por nuestra capacidad de anticipación ante riesgos sistémicos y regulatorios.",
    historia: "SEJ Consultora nació de la necesidad de unificar dos mundos que a menudo operan por separado: la eficiencia económica y la robustez jurídica. Entendemos que el éxito empresarial no solo depende de los números, sino de la base legal sólida que los sostiene.",
    pilaresMision: [
        "Asesoramiento preventivo personalizado",
        "Red de profesionales interdisciplinarios de élite",
        "Compromiso inquebrantable con resultados medibles"
    ],

    // Herramientas para un futuro seguro
    herramientasFuturo: [
        {
            icono: "documento",
            texto: "Proveer herramientas necesarias e información referente a la situación tributaria, patrimonial y comunicar de manera periódica sobre los movimientos financieros y tributarios para la toma de decisiones."
        },
        {
            icono: "usuarios",
            texto: "Brindar los conocimientos necesarios para que el contribuyente pueda desenvolverse de manera autónoma y evitar errores futuros."
        },
        {
            icono: "idea",
            texto: "Adaptación constante a las nuevas tecnologías y nuevas doctrinas globales acerca de los conocimientos financieros, tributarios, patrimoniales y jurídicos."
        }
    ],

    // Principios funcionales / Valores
    valores: [
        {
            titulo: "Honestidad",
            descripcion: "Actuamos con integridad absoluta, proporcionando evaluaciones realistas incluso cuando la verdad es compleja de afrontar.",
            icono: "shield"
        },
        {
            titulo: "Transparencia",
            descripcion: "Operamos con total claridad y apertura en cada proceso, garantizando información certera, verificable y sin ambigüedades.",
            icono: "eye"
        },
        {
            titulo: "Seguridad",
            descripcion: "Nuestra prioridad es la protección del cliente. Diseñamos estructuras jurídicas y financieras blindadas contra contingencias e imprevistos.",
            icono: "lock"
        }
    ],

    // Beneficios para nuestros clientes
    beneficiosClientes: [
        "Asesoramiento profesional y especializado",
        "Metodología clara y transparente",
        "Procesos estandarizados en todo el país",
        "Información confiable y oportuna",
        "Acompañamiento en todas las etapas",
        "Soluciones adaptadas a cada necesidad"
    ],

    // Métricas clave
    metricas: [
        { valor: "500+", etiqueta: "Casos Ganados" },
        { valor: "150+", etiqueta: "Empresas Auditadas" },
        { valor: "98%", etiqueta: "Satisfacción Cliente" },
        { valor: "25+", etiqueta: "Expertos Senior" }
    ],

    // Testimonios de clientes
    testimonios: [
        {
            cita: "SEJ Consultora transformó nuestra estructura legal, dándonos la seguridad que necesitábamos para expandirnos internacionalmente.",
            autor: "Fernando Rodríguez",
            cargo: "CEO, Logistics Global Group",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=120&h=120&q=80"
        },
        {
            cita: "Su visión económica es impecable. Han detectado ineficiencias que otros ignoraron, ahorrándonos miles de dólares en el primer trimestre.",
            autor: "Elena Martínez",
            cargo: "Directora Financiera, TechInnovate",
            avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fit=crop&w=120&h=120&q=80"
        }
    ],

    // Instituciones / Clientes que confían
    instituciones: [
        { nombre: "GLOBAL BANK", sigla: "GB" },
        { nombre: "ECOENERGY", sigla: "EE" },
        { nombre: "LOGISTRANS", sigla: "LT" },
        { nombre: "PHARMACOOP", sigla: "PC" },
        { nombre: "TECHVENTURE", sigla: "TV" },
        { nombre: "INNOVA LUX", sigla: "IL" },
        { nombre: "AGROCORE", sigla: "AC" },
        { nombre: "AUSTRINTEL CO", sigla: "AI" }
    ]
};

// RF-4.3: Sedes provinciales operativas (Argentina)
export const sedesProvinciales = [
    {
        id: "formosa",
        ciudad: "Formosa",
        esSedeCentral: true,
        nombre: "Sede Central Formosa",
        direccion: "Av. 25 de Mayo 1042, Piso 4",
        codigoPostal: "P3600 Formosa, Argentina",
        telefono: "+54 370 443 8900",
        telefonoSecundario: "+54 9 370 422 1100",
        email: "formosa@sejconsultora.com",
        emailPrivado: "direccion.formosa@sejconsultora.com",
        horario: {
            semana: "Lunes a Jueves: 08:30 - 18:30",
            viernes: "Viernes: 08:30 - 16:00",
            finDeSemana: "Sábados y Domingos: Cerrado (Guardia para urgencias)"
        },
        coordenadas: "-26.1868, -58.1756",
        descripcion: "Sede central de operaciones jurídicas y coordinación del Norte Grande Argentino."
    },
    {
        id: "chaco",
        ciudad: "Chaco",
        esSedeCentral: false,
        nombre: "Sede Operativa Chaco",
        direccion: "Arturo Illia 456, Piso 2, Of. B",
        codigoPostal: "H3500 Resistencia, Chaco, Argentina",
        telefono: "+54 362 445 7820",
        telefonoSecundario: "+54 9 362 489 3322",
        email: "chaco@sejconsultora.com",
        emailPrivado: "consultoria.chaco@sejconsultora.com",
        horario: {
            semana: "Lunes a Jueves: 09:00 - 18:00",
            viernes: "Viernes: 09:00 - 15:30",
            finDeSemana: "Sábados y Domingos: Cerrado"
        },
        coordenadas: "-27.4514, -58.9867",
        descripcion: "Especializada en auditoría contable, tributaria y litigios comerciales para el NEA."
    },
    {
        id: "santiago",
        ciudad: "Santiago del Estero",
        esSedeCentral: false,
        nombre: "Sede Santiago del Estero",
        direccion: "Independencia 789, Planta Alta",
        codigoPostal: "G4200 Santiago del Estero, Argentina",
        telefono: "+54 385 422 6540",
        telefonoSecundario: "+54 9 385 410 7711",
        email: "santiago@sejconsultora.com",
        emailPrivado: "coordinacion.sgo@sejconsultora.com",
        horario: {
            semana: "Lunes a Jueves: 08:30 - 17:30",
            viernes: "Viernes: 08:30 - 14:30",
            finDeSemana: "Sábados y Domingos: Cerrado"
        },
        coordenadas: "-27.7951, -64.2615",
        descripcion: "Centro de consultoría patrimonial y planificación económica para el sector agroindustrial."
    }
];

// RF-4.4: Guía de atención estratégica (Proceso SEJ - 10 pasos)
export const guiaDeAtencion = [
    {
        paso: "PASO 01",
        numero: "1",
        titulo: "Conoce nuestras áreas en la página web.",
        descripcion: "Explora nuestras especialidades jurídicas, económicas y estratégicas para identificar el área acorde a tu necesidad.",
        icono: "monitor",
        badgeColor: "primary",
        iconStyle: "navy-white",
    },
    {
        paso: "PASO 02",
        numero: "2",
        titulo: "Completa el formulario de consulta.",
        descripcion: "Envía los datos preliminares de tu caso a través de nuestro formulario confidencial para iniciar la evaluación.",
        icono: "formulario",
        badgeColor: "accent",
        iconStyle: "navy-gold",
    },
    {
        paso: "PASO 03",
        numero: "3",
        titulo: "Abona la primera consulta de asesoramiento (según el área de interés).",
        descripcion: "Confirma tu primera instancia de asesoramiento profesional según la especialidad seleccionada.",
        icono: "pago",
        badgeColor: "highlight",
        iconStyle: "navy-white",
    },
    {
        paso: "PASO 04",
        numero: "4",
        titulo: "Entrevista y diagnóstico inicial.",
        descripcion: "Mantenemos una reunión inicial para analizar a fondo tu situación técnica y relevar prioridades.",
        icono: "entrevista",
        badgeColor: "accent",
        iconStyle: "gold-white",
    },
    {
        paso: "PASO 05",
        numero: "5",
        titulo: "Derivación al área especializada.",
        descripcion: "Asignamos tu caso al equipo de profesionales senior más idóneo según la materia requerida.",
        icono: "derivacion",
        badgeColor: "primary",
        iconStyle: "navy-white",
    },
    {
        paso: "PASO 06",
        numero: "6",
        titulo: "Elaboración de propuesta o presupuesto.",
        descripcion: "Recibirás un plan de acción transparente con alcances definidos, plazos y honorarios claros.",
        icono: "propuesta",
        badgeColor: "accent",
        iconStyle: "navy-gold",
    },
    {
        paso: "PASO 07",
        numero: "7",
        titulo: "Ejecución del servicio según Manual de Procedimientos.",
        descripcion: "Desarrollamos la estrategia acordada bajo rigurosos protocolos técnicos y estándares internos de calidad.",
        icono: "ejecucion",
        badgeColor: "primary",
        iconStyle: "navy-white",
    },
    {
        paso: "PASO 08",
        numero: "8",
        titulo: "Control del servicio.",
        descripcion: "Supervisamos de manera continua cada etapa en curso para garantizar cumplimiento y precisión.",
        icono: "control",
        badgeColor: "primary",
        iconStyle: "navy-gold",
    },
    {
        paso: "PASO 09",
        numero: "9",
        titulo: "Informe final y resultados.",
        descripcion: "Entregamos un reporte documentado con las conclusiones, acciones ejecutadas y resultados alcanzados.",
        icono: "informe",
        badgeColor: "primary",
        iconStyle: "navy-gold",
    },
    {
        paso: "PASO 10",
        numero: "10",
        titulo: "Seguimiento del cliente.",
        descripcion: "Acompañamos la etapa posterior al cierre para asegurar continuidad, respaldo y tranquilidad a largo plazo.",
        icono: "seguimiento",
        badgeColor: "primary",
        iconStyle: "navy-white",
    },
];

// Metodología de trabajo por área y Manual de Procedimientos
export const metodologiaDeTrabajo = [
    {
        id: "como-trabajamos",
        titulo: "¿Cómo trabajamos en cada área?",
        descripcion:
            "Cada área cuenta con una estructura de funcionamiento claramente definida, que incluye:",
        icono: "settings",
        ilustracion: "clipboard",
        items: [
            "Servicios ofrecidos",
            "Actividades necesarias para su prestación",
            "Profesionales responsables",
            "Documentación requerida",
            "Controles aplicables",
            "Resultados o informes a entregar al cliente",
        ],
    },
    {
        id: "manual-procedimientos",
        titulo: "Manual de Procedimientos",
        descripcion:
            "Cada servicio está respaldado por un Manual de Procedimientos, en el cual se establece, de manera clara y sistemática, el paso a paso para su ejecución.",
        icono: "file",
        ilustracion: "manual",
        items: [
            "Estandariza la prestación de servicios",
            "Define responsabilidades",
            "Establece controles",
            "Garantiza criterios y metodologías comunes en todas las provincias",
        ],
    },
];

// RF-4.5: Catálogo de Servicios y Áreas
export const areasDeServicio = [
    {
        id: "juridica",
        slug: "seguridad-juridica",
        title: "Seguridad Jurídica",
        shortDesc: "Blindamos sus operaciones con estructuras legales sólidas, gestión de contratos y representación mercantil de primer nivel.",
        fullDesc: "Servicios orientados a la protección legal integral de la empresa, prevención de litigios contractuales y defensa corporativa en todas las instancias jurisdiccionales.",
        alcance: "Auditoría de cumplimiento legal (Compliance), blindaje contractual y representación en litigios de alta complejidad.",
        servicios: [
            "Blindaje Contractual Mercantil",
            "Representación en Litigios Complejos",
            "Derecho Societario y Gobierno Corporativo",
            "Defensa y Reestructuración Concursal"
        ],
        iconName: "scale"
    },
    {
        id: "economica",
        slug: "auditoria-economica",
        title: "Auditoría Económica",
        shortDesc: "Análisis exhaustivo de estados financieros, optimización fiscal y detección proactiva de riesgos patrimoniales.",
        fullDesc: "Auditoría forense, optimización tributaria y control preventivo para resguardar la solvencia y maximizar el rendimiento económico del capital empresarial.",
        alcance: "Evaluación pericial económica, balances preventivos, reingeniería fiscal y auditoría de riesgos operativos.",
        servicios: [
            "Auditoría Forense Contable",
            "Planificación y Estrategia Fiscal",
            "Detección Temprana de Ineficiencias",
            "Valoración de Activos y Patrimonios"
        ],
        iconName: "chart-bar"
    },
    {
        id: "estrategica",
        slug: "consultoria-estrategica",
        title: "Consultoría Estratégica",
        shortDesc: "Acompañamos la toma de decisiones críticas con inteligencia de mercado y planes de contingencia personalizados.",
        fullDesc: "Asesoramiento de alto nivel para fusiones, adquisiciones, expansión de unidades de negocio y gestión de crisis institucionales.",
        alcance: "Due diligence comercial, planes de expansión regional e internacional, protocolos familiares y continuidad de negocios.",
        servicios: [
            "Asesoramiento en Fusiones y Adquisiciones",
            "Inteligencia Regulatoria y de Mercado",
            "Planes de Contingencia y Blindaje Patrimonial",
            "Protocolos de Empresas Familiares"
        ],
        iconName: "light-bulb"
    }
];

// RF-4.2: Organigrama Institucional Interactivo
export const organigramaSEJ = {
    niveles: [
        {
            id: "directorio",
            nombre: "Directorio Ejecutivo y Socios Fundadores",
            descripcion: "Máximo órgano de gobierno institucional encargado de la dirección estratégica, ética y toma de decisiones globales.",
            miembros: [
                {
                    nombre: "Dr. Ricardo Alarcón de la Vega",
                    cargo: "Socio Senior y Director General de Seguridad Jurídica",
                    area: "Seguridad Jurídica",
                    sede: "Formosa (Central)",
                    foto: "https://images.unsplash.com/photo-1560250097-0b93528c311a?fit=crop&w=300&h=300&q=80",
                    credenciales: "Doctor en Derecho Mercantil y Económico - 22+ años de trayectoria",
                    rolJerarquico: "Director Ejecutivo"
                },
                {
                    nombre: "Dña. Elena Santillana",
                    cargo: "Socia Directora de Auditoría Económica & Forense",
                    area: "Auditoría Económica",
                    sede: "Chaco",
                    foto: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fit=crop&w=300&h=300&q=80",
                    credenciales: "Magíster en Auditoría Financiera - 18+ años de experiencia",
                    rolJerarquico: "Directora Ejecutiva"
                }
            ]
        },
        {
            id: "mandos_medios",
            nombre: "Directores de Áreas y Sedes Operativas",
            descripcion: "Líderes de práctica profesional responsables de la ejecución metodológica y coordinación técnica regional.",
            miembros: [
                {
                    nombre: "Dr. Carlos Mendoza",
                    cargo: "Director de Práctica Jurídica y Compliance",
                    area: "Seguridad Jurídica",
                    sede: "Formosa",
                    foto: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?fit=crop&w=300&h=300&q=80",
                    credenciales: "Especialista en Protección de Activos y Derecho Societario - 14 años",
                    rolJerarquico: "Mando Directivo"
                },
                {
                    nombre: "Lic. Sofía Valdivia",
                    cargo: "Directora de Estrategia Fiscal y Patrimonial",
                    area: "Auditoría Económica",
                    sede: "Santiago del Estero",
                    foto: "https://images.unsplash.com/photo-1580489944761-15a19d654956?fit=crop&w=300&h=300&q=80",
                    credenciales: "Especialista en Tributación y Finanzas Corporativas - 12 años",
                    rolJerarquico: "Mando Directivo"
                },
                {
                    nombre: "Dr. Jorge De la Torre",
                    cargo: "Director de Litigios Económicos y Arbitraje",
                    area: "Consultoría Estratégica",
                    sede: "Chaco",
                    foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=300&h=300&q=80",
                    credenciales: "Experto en Arbitraje Comercial Internacional - 18 años",
                    rolJerarquico: "Mando Directivo"
                }
            ]
        },
        {
            id: "profesionales",
            nombre: "Profesionales Senior y Consultores de Campo",
            descripcion: "Cuerpo profesional activo en el análisis de casos, peritajes forenses y atención directa al cliente.",
            miembros: [
                {
                    nombre: "Dra. Isabel Ferrán",
                    cargo: "Consultora Senior de Compliance y Ética Corporativa",
                    area: "Seguridad Jurídica",
                    sede: "Formosa",
                    foto: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?fit=crop&w=300&h=300&q=80",
                    credenciales: "Profesional especialista en prevención de delitos empresariales - 14 años",
                    rolJerarquico: "Profesional Senior"
                },
                {
                    nombre: "Lic. Martín Benítez",
                    cargo: "Auditor Forense de Sistemas Financieros",
                    area: "Auditoría Económica",
                    sede: "Chaco",
                    foto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?fit=crop&w=300&h=300&q=80",
                    credenciales: "Perito contable judicial - 11 años",
                    rolJerarquico: "Profesional Senior"
                },
                {
                    nombre: "Dra. Valeria Gómez",
                    cargo: "Consultora en Reestructuración Societaria",
                    area: "Consultoría Estratégica",
                    sede: "Santiago del Estero",
                    foto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?fit=crop&w=300&h=300&q=80",
                    credenciales: "Profesional especialista en M&A y empresas familiares - 10 años",
                    rolJerarquico: "Profesional Senior"
                }
            ]
        }
    ]
};

// Directorio de Profesionales (Páginas 2 y 3 del PDF)
export const profesionalesDirectorio = [
    {
        id: 1,
        slug: "ricardo-alarcon",
        name: "Dr. Ricardo Alarcón de la Vega",
        role: "Socio Senior - Seguridad Económica y Derecho Mercantil",
        category: "Asesoría Legal",
        area: "Seguridad Jurídica",
        sede: "Sede Central - Ciudad de Buenos Aires",
        matricula: "CPACF T° 88 F° 412",
        shortBio: "Especialista en fusiones y adquisiciones con más de 20 años de trayectoria en el sector corporativo.",
        experience: "22+ años",
        rating: "4.9/5.0",
        destacado: true,
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?fit=crop&w=400&h=400&q=80",
        tags: ["Derecho Mercantil", "Fusiones y Adquisiciones", "Blindaje Patrimonial", "Arbitraje Comercial"],
        estadoAprobacion: "aprobado",
        visibilidad: {
            mostrarExperiencia: true,
            mostrarCasosExito: true,
            mostrarPosgrados: true,
            mostrarMetricas: true,
            mostrarDisponibilidad: true
        },
        disponibilidad: "Próxima cita disponible: Lunes, 24 de Mayo",
        idiomas: "Español, Inglés, Alemán",
        estado: "Activo ahora",
        tiempoRespuesta: "Responde en < 2h",
        sobreTitulo: "Liderazgo jurídico centrado en la excelencia y la seguridad patrimonial.",
        sobreTexto: "Con más de 20 años de trayectoria, el Dr. Alarcón se ha consolidado como un referente en la protección de activos corporativos y reestructuración jurídica para grandes grupos económicos. Su enfoque combina la precisión legal con una visión estratégica de mercados globales, asegurando que cada cliente de SEJ consultora opere bajo los más altos estándares de cumplimiento y solvencia fiscal.",
        stats: [
            { valor: "500+", etiqueta: "Casos Ganados" },
            { valor: "120+", etiqueta: "Empresas Asesoradas" },
            { valor: "15", etiqueta: "Publicaciones Legales" }
        ],
        posgrados: [
            { id: 1, titulo: "Doctorado en Derecho Económico", institucion: "Universidad de Navarra", anio: "2006", tipo: "Doctorado" },
            { id: 2, titulo: "Especialización en Fusiones y Adquisiciones", institucion: "Universidad de Buenos Aires (UBA)", anio: "2010", tipo: "Especialización" },
            { id: 3, titulo: "Certificación Internacional en Arbitraje Comercial", institucion: "IAE Business School", anio: "2016", tipo: "Certificación Profesional" }
        ],
        casosExito: [
            {
                id: 1,
                titulo: "Reestructuración y Blindaje Patrimonial Agro-Sur S.A.",
                cliente: "Sector Agroexportador y Logística",
                descripcion: "Diseño y ejecución de una estructura societaria holding integral con blindaje de activos frente a contingencias tributarias y de comercio exterior.",
                resultado: "Protección efectiva del 100% de los activos operativos y reducción de un 28% en exposición a litigios."
            },
            {
                id: 2,
                titulo: "Arbitraje y Resolución de Disputa Accionaria Internacional",
                cliente: "Sector Energético e Industrial",
                descripcion: "Defensa procesal en litigio societario de alta cuantía económica entre accionistas mayoritarios por adquisición de planta.",
                resultado: "Laudo arbitral favorable por U$S 14.5M y continuidad ininterrumpida de las operaciones fabriles."
            },
            {
                id: 3,
                titulo: "Readecuación Contractual y Fusión Transfronteriza",
                cliente: "Grupo Multinacional de Tecnología",
                descripcion: "Coordinación legal en absorción de 3 filiales provinciales con adecuación regulatoria ante organismos de control.",
                resultado: "Integración formal completada en tiempo récord sin sanciones ni pasivos contingentes."
            }
        ],
        trayectoria: [
            {
                periodo: "2015 - PRESENTE",
                cargo: "Socio Senior de Seguridad Jurídica",
                entidad: "SEJ Consultora",
                descripcion: "Líder del departamento de consultoría económica para clientes corporativos de primer orden, supervisando auditorías de cumplimiento y estrategias de blindaje patrimonial."
            },
            {
                periodo: "2008 - 2015",
                cargo: "Director Jurídico Adjunto",
                entidad: "Firma Global Legal",
                descripcion: "Especializado en arbitrajes internacionales y fusiones de alto impacto en el sector energético e industrial."
            },
            {
                periodo: "2003 - 2008",
                cargo: "Consultor de Derecho Mercantil",
                entidad: "Asesores Económicos del Norte",
                descripcion: "Asesoramiento preventivo a PYMES en procesos de expansión nacional y cumplimiento de normativas fiscales."
            }
        ],
        serviciosEspecializados: [
            { titulo: "Litigios Complejos", descripcion: "Defensa jurídica especializada en conflictos de propiedad y derecho societario." },
            { titulo: "Blindaje Patrimonial", descripcion: "Asesoramiento integral para la protección de activos familiares y empresariales." },
            { titulo: "Auditoría Forense", descripcion: "Análisis exhaustivo de flujos económicos para detectar irregularidades financieras." },
            { titulo: "Derecho Concursal", descripcion: "Acompañamiento legal en procesos de insolvencia y reestructuración de deuda." }
        ],
        testimoniosEspecialista: [
            {
                cita: "El Dr. Alarcón transformó nuestra estructura patrimonial familiar en un sistema robusto y seguro. Su conocimiento técnico es incomparable y su trato, absolutamente profesional.",
                autor: "Luis Fernando Ortega",
                cargo: "CEO de Constructora Horizonte"
            },
            {
                cita: "Buscábamos seguridad jurídica para nuestra expansión regional y encontramos en Ricardo no solo un abogado, sino un aliado estratégico que entiende el lenguaje de los negocios.",
                autor: "Marta Jiménez",
                cargo: "Directora Financiera de TechSolutions S.A."
            }
        ]
    },
    {
        id: 2,
        slug: "elena-santillana",
        name: "Dña. Elena Santillana",
        role: "Directora de Auditoría Económica",
        category: "Auditoría y Riesgos",
        area: "Auditoría Económica",
        sede: "Sede Córdoba Centro",
        matricula: "CPCE Córdoba Mat. 14.890",
        shortBio: "Experta en auditoría forense y análisis de riesgos financieros para grandes corporaciones industriales y agropecuarias.",
        experience: "18+ años",
        rating: "4.9/5.0",
        destacado: true,
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fit=crop&w=400&h=400&q=80",
        tags: ["Auditoría Forense", "Control de Riesgo Fiscal", "Peritaje Contable", "Prevención de Fraude"],
        estadoAprobacion: "aprobado",
        visibilidad: {
            mostrarExperiencia: true,
            mostrarCasosExito: true,
            mostrarPosgrados: true,
            mostrarMetricas: true,
            mostrarDisponibilidad: true
        },
        disponibilidad: "Próxima cita disponible: Martes, 25 de Mayo",
        idiomas: "Español, Inglés",
        estado: "Activa ahora",
        tiempoRespuesta: "Responde en < 1h",
        sobreTitulo: "Rigurosidad analítica y precisión contable para salvaguardar su solvencia.",
        sobreTexto: "Elena lidera la práctica de auditoría con un enfoque forense y preventivo inigualable. Ha salvado a decenas de empresas de multas regulatorias y fraudes internos mediante un control exhaustivo de balances y balances cruzados.",
        stats: [
            { valor: "380+", etiqueta: "Auditorías Completadas" },
            { valor: "95+", etiqueta: "Informes Periciales" },
            { valor: "12", etiqueta: "Certificaciones Globales" }
        ],
        posgrados: [
            { id: 1, titulo: "Maestría en Auditoría y Control de Gestión", institucion: "Universidad Nacional de Córdoba", anio: "2011", tipo: "Maestría / Máster" },
            { id: 2, titulo: "Certificación Forense en Detección de Fraude (CFE)", institucion: "ACFE Internacional", anio: "2015", tipo: "Certificación Profesional" }
        ],
        casosExito: [
            {
                id: 1,
                titulo: "Detección de Fuga de Capital y Peritaje Judicial",
                cliente: "Corporación Agroindustrial",
                descripcion: "Auditoría forense sobre 5 ejercicios comerciales, detectando desvíos contables internos y aportando peritaje irrefutable.",
                resultado: "Recuperación de U$S 3.2M y subsanación completa de inconsistencias ante el fisco."
            }
        ],
        trayectoria: [
            {
                periodo: "2016 - PRESENTE",
                cargo: "Directora de Auditoría Económica",
                entidad: "SEJ Consultora",
                descripcion: "Supervisión de planes preventivos y peritajes contables complejos en toda la región norte."
            },
            {
                periodo: "2009 - 2016",
                cargo: "Auditora Senior de Riesgos",
                entidad: "Price & Partners",
                descripcion: "Auditorías financieras a empresas del sector logístico y financiero."
            }
        ],
        serviciosEspecializados: [
            { titulo: "Auditoría Forense Contable", descripcion: "Detección de inconsistencias financieras y peritajes judiciales." },
            { titulo: "Control de Riesgo Fiscal", descripcion: "Blindaje ante inspecciones impositivas y multas." }
        ],
        testimoniosEspecialista: [
            {
                cita: "Elena descubrió una fuga de capital imperceptible en nuestras cuentas que nos ahorró un quebranto multimillonario.",
                autor: "Gustavo Valenzuela",
                cargo: "Presidente Grupo Agroval"
            }
        ]
    },
    {
        id: 3,
        slug: "carlos-mendoza",
        name: "Carlos Mendoza",
        role: "Especialista en Seguridad Jurídica",
        category: "Seguridad y Compliance",
        area: "Seguridad Jurídica",
        sede: "Sede Santa Fe - Rosario",
        matricula: "CPACF T° 74 F° 910",
        shortBio: "Consultor senior enfocado en la protección de activos y cumplimiento normativo en materia regulatoria y societaria.",
        experience: "12+ años",
        rating: "4.8/5.0",
        destacado: true,
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?fit=crop&w=400&h=400&q=80",
        tags: ["Programas de Compliance", "Contratación Mercantil", "Protección de Activos", "Resolución Extrajudicial"],
        estadoAprobacion: "aprobado",
        visibilidad: {
            mostrarExperiencia: true,
            mostrarCasosExito: true,
            mostrarPosgrados: true,
            mostrarMetricas: true,
            mostrarDisponibilidad: true
        },
        disponibilidad: "Próxima cita disponible: Miércoles, 26 de Mayo",
        idiomas: "Español, Portugués",
        estado: "En consulta",
        tiempoRespuesta: "Responde hoy",
        sobreTitulo: "Protección jurídica de vanguardia para la era de la transformación regulatoria.",
        sobreTexto: "Carlos coordina los planes de cumplimiento y mitigación de contingencias legales mercantiles, asesorando a empresas con operaciones en múltiples provincias.",
        stats: [
            { valor: "240+", etiqueta: "Contratos Blindados" },
            { valor: "60+", etiqueta: "Empresas en Compliance" },
            { valor: "100%", etiqueta: "Resolución Extrajudicial" }
        ],
        posgrados: [
            { id: 1, titulo: "Especialización en Derecho de la Empresa", institucion: "Universidad Austral", anio: "2014", tipo: "Especialización" }
        ],
        casosExito: [
            {
                id: 1,
                titulo: "Blindaje de Contratos de Cadena de Suministro",
                cliente: "Distribuidora Mayorista de Alimentos",
                descripcion: "Reestructuración integral de 80 contratos marco con proveedores e hipermercados con cláusulas de indexación y mitigación de litigio.",
                resultado: "Cero juicios comerciales en 4 años y reducción del 35% en demoras de cobro."
            }
        ],
        trayectoria: [
            {
                periodo: "2018 - PRESENTE",
                cargo: "Especialista en Seguridad Jurídica",
                entidad: "SEJ Consultora",
                descripcion: "Redacción y blindaje de acuerdos comerciales de alto valor."
            }
        ],
        serviciosEspecializados: [
            { titulo: "Programas de Compliance", descripcion: "Modelos de prevención penal y regulatoria." },
            { titulo: "Contratación Mercantil", descripcion: "Negociación y redacción de contratos internacionales." }
        ],
        testimoniosEspecialista: [
            {
                cita: "Excelente capacidad para simplificar contratos y evitar disputas antes de que surjan.",
                autor: "Mariana Costa",
                cargo: "COO de Nexo Distribuidora"
            }
        ]
    },
    {
        id: 4,
        slug: "sofia-valdivia",
        name: "Sofía Valdivia",
        role: "Asesora de Estrategia Fiscal",
        category: "Consultoría Económica",
        area: "Auditoría Económica",
        sede: "Sede Central - Ciudad de Buenos Aires",
        matricula: "CPCE CABA T° 312 F° 89",
        shortBio: "Optimizando estructuras tributarias complejas para empresas de alto patrimonio y grupos familiares de inversión.",
        experience: "10+ años",
        rating: "4.9/5.0",
        destacado: false,
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?fit=crop&w=400&h=400&q=80",
        tags: ["Planificación Fiscal", "Holdings y Fideicomisos", "Optimización Tributaria", "Reestructuraciones"],
        estadoAprobacion: "aprobado",
        visibilidad: {
            mostrarExperiencia: true,
            mostrarCasosExito: true,
            mostrarPosgrados: true,
            mostrarMetricas: true,
            mostrarDisponibilidad: true
        },
        disponibilidad: "Próxima cita disponible: Jueves, 27 de Mayo",
        idiomas: "Español, Inglés",
        estado: "Activa ahora",
        tiempoRespuesta: "Responde en < 3h",
        sobreTitulo: "Planificación tributaria inteligente y legalmente inobjetable.",
        sobreTexto: "Especializada en optimización fiscal lícita, estructuración de holdings y transferencias patrimoniales sucesorias seguras.",
        stats: [
            { valor: "180+", etiqueta: "Reestructuraciones Fiscales" },
            { valor: "40+", etiqueta: "Holdings Creados" },
            { valor: "30%", etiqueta: "Ahorro Tributario Promedio" }
        ],
        posgrados: [
            { id: 1, titulo: "Maestría en Tributación y Finanzas Públicas", institucion: "Universidad de San Andrés", anio: "2017", tipo: "Maestría / Máster" }
        ],
        casosExito: [
            {
                id: 1,
                titulo: "Creación de Fideicomiso y Holding Familiar",
                cliente: "Grupo Inmobiliario Familiar",
                descripcion: "Estructuración de vehículos fiduciarios para administración patrimonial y sucesión ordenada con neutralidad impositiva.",
                resultado: "Ahorro del 32% en carga fiscal y protección total frente a contingencias sucesorias."
            }
        ],
        trayectoria: [
            {
                periodo: "2019 - PRESENTE",
                cargo: "Asesora Senior de Estrategia Fiscal",
                entidad: "SEJ Consultora",
                descripcion: "Diseño de modelos de eficiencia tributaria corporativa."
            }
        ],
        serviciosEspecializados: [
            { titulo: "Planificación Tributaria", descripcion: "Optimización fiscal nacional y provincial." },
            { titulo: "Holdings y Fideicomisos", descripcion: "Protección de patrimonios familiares." }
        ],
        testimoniosEspecialista: [
            {
                cita: "Su trabajo nos permitió reordenar el patrimonio de la familia sin un solo conflicto impositivo.",
                autor: "Esteban Rossi",
                cargo: "Director de Grupo Rossi"
            }
        ]
    },
    {
        id: 5,
        slug: "jorge-de-la-torre",
        name: "Jorge De la Torre",
        role: "Consultor de Litigios Económicos",
        category: "Asesoría Legal",
        area: "Consultoría Estratégica",
        sede: "Sede Mendoza Cuyo",
        matricula: "Col. Abogados Mza. T° 55 F° 120",
        shortBio: "Representación experta en disputas comerciales y arbitraje internacional de alta intensidad jurídica.",
        experience: "18+ años",
        rating: "4.9/5.0",
        destacado: true,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=400&h=400&q=80",
        tags: ["Arbitraje Comercial", "Conflictos Societarios", "Litigios Complejos", "Defensa Patrimonial"],
        estadoAprobacion: "aprobado",
        visibilidad: {
            mostrarExperiencia: true,
            mostrarCasosExito: true,
            mostrarPosgrados: true,
            mostrarMetricas: true,
            mostrarDisponibilidad: true
        },
        disponibilidad: "Próxima cita disponible: Viernes, 28 de Mayo",
        idiomas: "Español, Inglés, Francés",
        estado: "Activo ahora",
        tiempoRespuesta: "Responde en < 1h",
        sobreTitulo: "Defensa jurídica tenaz y arbitraje estratégico comercial.",
        sobreTexto: "Jorge cuenta con una tasa de éxito sobresaliente en resolución de contiendas entre socios y demandas contractuales corporativas.",
        stats: [
            { valor: "310+", etiqueta: "Arbitrajes Ganados" },
            { valor: "92%", etiqueta: "Acuerdos Favorables" },
            { valor: "18", etiqueta: "Años en Litigación" }
        ],
        posgrados: [
            { id: 1, titulo: "Especialización en Derecho Procesal Profundizado", institucion: "Universidad Nacional de Cuyo", anio: "2009", tipo: "Especialización" }
        ],
        casosExito: [
            {
                id: 1,
                titulo: "Defensa en Conflicto entre Socios Bodega Exportadora",
                cliente: "Industria Vitivinícola",
                descripcion: "Representación en demanda por disolución societaria forzosa con medidas cautelares sobre marcas y stocks.",
                resultado: "Levantamiento de medidas cautelares y acuerdo extrajudicial satisfactorio."
            }
        ],
        trayectoria: [
            {
                periodo: "2014 - PRESENTE",
                cargo: "Consultor Senior de Litigios",
                entidad: "SEJ Consultora",
                descripcion: "Defensa procesal en litigios de alta cuantía económica."
            }
        ],
        serviciosEspecializados: [
            { titulo: "Arbitraje Comercial", descripcion: "Resolución rápida de disputas mercantiles complejas." },
            { titulo: "Conflictos entre Accionistas", descripcion: "Mediación y litigio societario estratégico." }
        ],
        testimoniosEspecialista: [
            {
                cita: "La firmeza y serenidad de Jorge en el tribunal comercial fue la clave para ganar nuestro caso.",
                autor: "Claudia Peñalver",
                cargo: "Gerente Legal de TransLog"
            }
        ]
    },
    {
        id: 6,
        slug: "isabel-ferran",
        name: "Isabel Ferrán",
        role: "Experta en Compliance y Ética",
        category: "Seguridad y Compliance",
        area: "Seguridad Jurídica",
        sede: "Sede Neuquén Patagonia",
        matricula: "CPACF T° 92 F° 301",
        shortBio: "Diseño e implementación de sistemas integrales de prevención de delitos y ética corporativa certificada.",
        experience: "14+ años",
        rating: "4.9/5.0",
        destacado: false,
        image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?fit=crop&w=400&h=400&q=80",
        tags: ["Compliance Penal", "Manuales de Ética", "Canales de Denuncia", "Prevención de Lavado"],
        estadoAprobacion: "aprobado",
        visibilidad: {
            mostrarExperiencia: true,
            mostrarCasosExito: true,
            mostrarPosgrados: true,
            mostrarMetricas: true,
            mostrarDisponibilidad: true
        },
        disponibilidad: "Próxima cita disponible: Lunes, 31 de Mayo",
        idiomas: "Español, Inglés",
        estado: "Activa ahora",
        tiempoRespuesta: "Responde en < 2h",
        sobreTitulo: "Cultura ética y blindaje anticorrupción para empresas líderes.",
        sobreTexto: "Isabel capacita e implementa manuales operativos y canales de denuncias seguros según normativas internacionales.",
        stats: [
            { valor: "120+", etiqueta: "Programas de Integridad" },
            { valor: "35+", etiqueta: "Capacitaciones a Directorios" },
            { valor: "100%", etiqueta: "Auditorías Aprobadas" }
        ],
        posgrados: [
            { id: 1, titulo: "Certificación Internacional en Compliance (IFCA)", institucion: "Asociación Argentina de Ética y Compliance", anio: "2016", tipo: "Certificación Profesional" }
        ],
        casosExito: [
            {
                id: 1,
                titulo: "Implementación de Programa de Integridad Ley 27.401",
                cliente: "Empresa de Servicios Petroleros",
                descripcion: "Desarrollo de matriz de riesgos, código de ética, protocolo de investigaciones y canal anónimo de denuncias.",
                resultado: "Habilitación y homologación formal para licitaciones públicas de gran porte."
            }
        ],
        trayectoria: [
            {
                periodo: "2017 - PRESENTE",
                cargo: "Líder de Compliance Corporativo",
                entidad: "SEJ Consultora",
                descripcion: "Auditoría de integridad y prevención de riesgos normativos."
            }
        ],
        serviciosEspecializados: [
            { titulo: "Manuales de Conducta y Ética", descripcion: "Modelos de compliance penal y prevención de lavado." },
            { titulo: "Canales de Denuncia Seguros", descripcion: "Sistemas confidenciales de auditoría interna." }
        ],
        testimoniosEspecialista: [
            {
                cita: "Implementó nuestro programa de cumplimiento de forma impecable y con adopción total del personal.",
                autor: "Ignacio Barrenechea",
                cargo: "Director de Recursos Humanos"
            }
        ]
    }
];

export const especialistasDirectorio = profesionalesDirectorio;
