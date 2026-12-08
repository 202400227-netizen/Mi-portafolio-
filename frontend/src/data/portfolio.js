// Todos los textos del portafolio viven aquí.
// Si quieres cambiar algo de la página, casi siempre es en este archivo
// y no en los componentes.

export const profile = {
  firstName: 'Karlo Manuel',
  lastName: 'Chab Ruiz',
  fullName: 'Karlo Manuel Chab Ruiz',
  age: 21,
  pitch:
    'Agarro una idea o una necesidad y la convierto en software que funciona, de la pantalla a la base de datos.',
  location: 'Cancún, Quintana Roo',
  available: 'Disponible para trabajo remoto o presencial',
  email: 'ruizmanue95@gmail.com',
  phone: '998 491 0538',
  whatsapp: '529984910538', // con lada de país (52) para el link de WhatsApp
  whatsappMessage: 'Hola Karlo, vi tu portafolio y me gustaría platicar contigo.', // mensaje que ya sale escrito
  photo: '/foto.jpg',
}

export const navLinks = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#stack', label: 'Tecnologías' },
  { href: '#estudios', label: 'Estudios' },
  { href: '#contacto', label: 'Contacto' },
]

export const about = {
  paragraphs: [
    'Soy de Cancún, tengo 21 años y llevo un tiempo haciendo proyectos freelance completos: la interfaz, el servidor y la base de datos. Hice la tienda en línea de una refaccionaria de mototaxis y el sistema escolar de una primaria, y con los dos aprendí que lo primero es entender qué necesita la persona. Así el sistema sí resuelve el problema y no nada más se ve bonito.',
    'Uso inteligencia artificial en mi día a día para programar, encontrar errores y aprender más rápido. Ahora estoy aprendiendo Python, y este portafolio tiene su propio backend hecho con FastAPI. Busco trabajo formal, remoto o presencial en Cancún, en turno matutino con salida a la 1:00 PM (hora de Cancún), porque por las tardes estudio la ingeniería de forma presencial.',
  ],
  // Foto de la sección (está en public/fotos)
  photo: { src: '/fotos/xcaret.jpg' },
  likes: [
    { title: 'Viajar', text: 'Conocer lugares nuevos, empezando por los de aquí de Quintana Roo.' },
    { title: 'Videojuegos', text: 'Para relajarme, y siempre termino fijándome en cómo están hechos.' },
    { title: 'El espacio', text: 'Estudiar astronomía: cómo se formaron la Tierra y el sistema solar, las estrellas y los agujeros negros.' },
    { title: 'Resolver problemas', text: 'Ver un problema del día a día y pensar cómo resolverlo con tecnología.' },
  ],
  lookingFor: [
    'Una empresa seria, con proyectos de tecnología de verdad',
    'Buen trato con el personal y un equipo donde se pueda preguntar',
    'Un lugar donde pueda aportar desde el primer día',
    'Crecer a largo plazo y aprender de gente con más experiencia',
  ],
  workStyle: [
    { title: 'Pregunto antes de suponer', text: 'Prefiero aclarar una duda a tiempo que rehacer una semana de trabajo.' },
    { title: 'Código que se entiende', text: 'Uso nombres claros y dejo comentarios para que el siguiente no sufra.' },
    { title: 'Aprendo rápido', text: 'No me da pena decir "no sé": lo investigo y lo resuelvo.' },
  ],
  facts: [
    { value: '2', label: 'proyectos completos a la medida' },
    { value: 'TSU', label: 'titulado, UPQROO' },
    { value: 'Matutino', label: 'remoto o presencial, salida 1:00 PM hora de Cancún' },
  ],
}

// "shots" son las capturas de cada proyecto (están en public/proyectos).
// Cada captura sale como una pestaña en la ventanita del navegador.
// "bg" es el color que rellena los lados si la captura no llena el cuadro.
export const projects = [
  {
    id: 'refaccionaria-arias',
    kind: 'Tienda en línea',
    title: 'Refaccionaria Arias',
    description:
      'Tienda en línea para una refaccionaria de mototaxis: catálogo de refacciones, sección de motocarros, sucursales, buscador, cuentas de usuario, carrito de compras y chat de atención. La hice completa, desde el frontend hasta la base de datos.',
    tags: ['Catálogo y carrito', 'Buscador', 'Cuentas de usuario', 'Base de datos', 'API REST', 'Chat de atención' , 'Dahboard de administración' , 'tiket de soporte' , 'Notificaciones por correo' , 'pago en linea con mercado pago'],
    shots: [
      { src: '/proyectos/refaccionaria-inicio.jpg', label: 'Refaccionaria Arias', bg: '#ffffff' },
    ],
  },
  {
    id: 'primaria-la-corregidora',
    kind: 'Sistema de gestión escolar',
    title: 'Primaria La Corregidora',
    description:
      'Sitio web de una primaria pública (quiénes somos, visión y misión, calendario y contacto) más un sistema privado con acceso por rol: padres de familia, docentes, administración y dirección. Cada quien entra solo a su módulo.',
    tags: ['Sitio público', 'Acceso por roles', '4 módulos', 'Base de datos', 'API REST', 'Notificaciones por correo', 'Control de asistencia', 'Control de calificaciones', 'avisador a los padres','Dashboard de administración'],
    shots: [
      { src: '/proyectos/corregidora-inicio.jpg', label: 'Sitio público', bg: 'linear-gradient(90deg, #1a2960, #233981)' },
      { src: '/proyectos/corregidora-acceso.jpg', label: 'Acceso al sistema', bg: 'linear-gradient(90deg, #0f1b45, #192e72)' },
    ],
  },
]

export const skills = [
  {
    group: 'Front-end',
    items: [{ name: 'HTML5' }, { name: 'CSS3' }, { name: 'JavaScript' }, { name: 'React' }, { name: 'Bootstrap' }],
  },
  {
    group: 'Back-end',
    items: [{ name: 'Python', isNew: true }, { name: 'PHP' }, { name: 'Node.js' }, { name: 'Express' }],
  },
  {
    group: 'Bases de datos',
    items: [{ name: 'MySQL' }, { name: 'SQL Server' }, { name: 'SQLite' }],
  },
  {
    group: 'Herramientas',
    items: [{ name: 'Git y GitHub' }, { name: 'XAMPP' }, { name: 'Consumo de APIs' }, { name: 'IA generativa' }],
  },
]

export const aiUses = [
  { title: 'Programar', text: 'Escribo y reviso código con asistentes de IA, y entiendo lo que entrego.' },
  { title: 'Depurar', text: 'Encuentro errores y pruebo soluciones mucho más rápido.' },
  { title: 'Aprender', text: 'Documento y aprendo tecnologías nuevas, como Python.' },
]

export const education = [
  {
    title: 'Ingeniería',
    school: 'Universidad Politécnica de Quintana Roo',
    status: 'En curso · me falta 1 año',
    current: true,
    progress: 72, // porcentaje aproximado de la barra, ajústalo a tu avance real
  },
  {
    title: 'Técnico Superior Universitario (TSU)',
    school: 'Universidad Politécnica de Quintana Roo',
    status: 'Terminado y titulado',
  },
]

export const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'Básico' },
]

// Cancún usa la hora del sureste: 1:00 PM aquí son las 12:00 PM en Ciudad de México
export const schedule =
  'Remoto o presencial, en turno matutino con salida a la 1:00 PM hora de Cancún (12:00 PM en Ciudad de México). Aunque la empresa esté en otra zona horaria, mi salida siempre es a la 1:00 PM de aquí, porque de 2:00 PM a 8:20 PM estoy en clases presenciales.'
