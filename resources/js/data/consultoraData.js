/**
 * Datos centralizados y modulares para SEJ Consultora
 * Cumplimiento RF-4 (RF-4.1 a RF-4.6)
 * Totalmente desacoplado de la lógica de backend
 */

export const consultoraInfo = {
    nombre: "SEJ Consultora",
    eslogan: "Seguridad Económica y Jurídica",
    tituloHero: "Protegemos su patrimonio con rigor legal y visión estratégica.",
    subtituloHero: "En SEJ Consultora, nuestra misión es brindar tranquilidad jurídica y solvencia económica a empresas y particulares mediante un asesoramiento de alto nivel.",
    experienciaAnios: "Más de 20 años de experiencia",
    
    // RF-4.1: Información general
    mision: "Salvaguardar el patrimonio y la estabilidad jurídica de las organizaciones en un entorno global cambiante.",
    vision: "Ser el referente indiscutible en consultoría de seguridad integral, siendo reconocidos por nuestra capacidad de anticipación ante riesgos sistémicos y regulatorios.",
    historia: "SEJ Consultora nació de la necesidad de unificar dos mundos que a menudo operan por separado: la eficiencia económica y la robustez jurídica. Entendemos que el éxito empresarial no solo depende de los números, sino de la base legal sólida que los sostiene.",
    pilaresMision: [
        "Asesoramiento preventivo personalizado",
        "Red de especialistas interdisciplinarios de élite",
        "Compromiso inquebrantable con resultados medibles"
    ],

    // Principios funcionales / Valores
    valores: [
        {
            titulo: "Honestidad",
            descripcion: "Actuamos con transparencia absoluta, proporcionando evaluaciones realistas incluso cuando la verdad es compleja de afrontar.",
            icono: "shield"
        },
        {
            titulo: "Excelencia",
            descripcion: "No nos conformamos con el cumplimiento mínimo. Buscamos la optimización constante de procesos y resultados jurídicos y económicos.",
            icono: "sparkles"
        },
        {
            titulo: "Seguridad",
            descripcion: "Nuestra prioridad es la protección del cliente. Diseñamos estructuras jurídicas y financieras blindadas contra contingencias e imprevistos.",
            icono: "lock"
        }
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

// RF-4.4: Guía de atención estratégica (Paso a paso)
export const guiaDeAtencion = [
    {
        paso: "PASO 01",
        numero: "1",
        titulo: "Primer Contacto",
        descripcion: "Inicie el contacto a través de nuestro formulario o teléfono directo para una evaluación preliminar de su situación.",
        detalle: "Nuestro equipo de admisiones recepciona su requerimiento y realiza un triaje confidencial en menos de 24 horas."
    },
    {
        paso: "PASO 02",
        numero: "2",
        titulo: "Análisis de Caso",
        descripcion: "Nuestros analistas revisarán su situación técnica y seleccionarán al especialista senior más idóneo.",
        detalle: "Se elabora un diagnóstico de viabilidad jurídica y económica previa a cualquier compromiso formal."
    },
    {
        paso: "PASO 03",
        numero: "3",
        titulo: "Consulta Agendada",
        descripcion: "Recibirá una propuesta de reunión presencial o telemática para definir la estrategia de blindaje a seguir.",
        detalle: "Sesión ejecutiva con el socio responsable donde se entrega el plan de acción y presupuesto cerrado."
    }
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
            id: "especialistas",
            nombre: "Especialistas Senior y Consultores de Campo",
            descripcion: "Cuerpo profesional activo en el análisis de casos, peritajes forenses y atención directa al cliente.",
            miembros: [
                {
                    nombre: "Dra. Isabel Ferrán",
                    cargo: "Consultora Senior de Compliance y Ética Corporativa",
                    area: "Seguridad Jurídica",
                    sede: "Formosa",
                    foto: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?fit=crop&w=300&h=300&q=80",
                    credenciales: "Especialista en prevención de delitos empresariales - 14 años",
                    rolJerarquico: "Especialista Senior"
                },
                {
                    nombre: "Lic. Martín Benítez",
                    cargo: "Auditor Forense de Sistemas Financieros",
                    area: "Auditoría Económica",
                    sede: "Chaco",
                    foto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?fit=crop&w=300&h=300&q=80",
                    credenciales: "Perito contable judicial - 11 años",
                    rolJerarquico: "Especialista Senior"
                },
                {
                    nombre: "Dra. Valeria Gómez",
                    cargo: "Consultora en Reestructuración Societaria",
                    area: "Consultoría Estratégica",
                    sede: "Santiago del Estero",
                    foto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?fit=crop&w=300&h=300&q=80",
                    credenciales: "Especialista en M&A y empresas familiares - 10 años",
                    rolJerarquico: "Especialista Senior"
                }
            ]
        }
    ]
};

// Directorio de Especialistas (Páginas 2 y 3 del PDF)
export const especialistasDirectorio = [
    {
        id: 1,
        slug: "ricardo-alarcon",
        name: "Dr. Ricardo Alarcón de la Vega",
        role: "Socio Senior - Seguridad Económica y Derecho Mercantil",
        category: "Asesoría Legal",
        area: "Seguridad Jurídica",
        shortBio: "Especialista en fusiones y adquisiciones con más de 20 años de trayectoria en el sector corporativo.",
        experience: "22+ años",
        rating: "4.9/5.0",
        destacado: true,
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?fit=crop&w=400&h=400&q=80",
        
        // Datos detallados para la vista/modal de la Página 3 del PDF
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
            },
            {
                periodo: "FORMACIÓN",
                cargo: "Doctorado en Derecho Económico",
                entidad: "Universidad de Navarra",
                descripcion: "Tesis doctoral premiada sobre protección jurídica de patrimonios transfronterizos."
            }
        ],
        serviciosEspecializados: [
            {
                titulo: "Litigios Complejos",
                descripcion: "Defensa jurídica especializada en conflictos de propiedad y derecho societario."
            },
            {
                titulo: "Blindaje Patrimonial",
                descripcion: "Asesoramiento integral para la protección de activos familiares y empresariales."
            },
            {
                titulo: "Auditoría Forense",
                descripcion: "Análisis exhaustivo de flujos económicos para detectar irregularidades financieras."
            },
            {
                titulo: "Derecho Concursal",
                descripcion: "Acompañamiento legal en procesos de insolvencia y reestructuración de deuda."
            }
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
        shortBio: "Experta en auditoría forense y análisis de riesgos financieros para grandes corporaciones industriales y agropecuarias.",
        experience: "18+ años",
        rating: "4.9/5.0",
        destacado: true,
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fit=crop&w=400&h=400&q=80",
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
        shortBio: "Consultor senior enfocado en la protección de activos y cumplimiento normativo en materia regulatoria y societaria.",
        experience: "12+ años",
        rating: "4.8/5.0",
        destacado: true,
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?fit=crop&w=400&h=400&q=80",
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
        shortBio: "Optimizando estructuras tributarias complejas para empresas de alto patrimonio y grupos familiares de inversión.",
        experience: "10+ años",
        rating: "4.9/5.0",
        destacado: false,
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?fit=crop&w=400&h=400&q=80",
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
        shortBio: "Representación experta en disputas comerciales y arbitraje internacional de alta intensidad jurídica.",
        experience: "18+ años",
        rating: "4.9/5.0",
        destacado: true,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=400&h=400&q=80",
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
        shortBio: "Diseño e implementación de sistemas integrales de prevención de delitos y ética corporativa certificada.",
        experience: "14+ años",
        rating: "4.9/5.0",
        destacado: false,
        image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?fit=crop&w=400&h=400&q=80",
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
