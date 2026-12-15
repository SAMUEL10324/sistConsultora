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
