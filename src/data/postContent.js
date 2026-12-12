// JSONPlaceholder devuelve títulos y contenidos en latín de relleno (lorem ipsum).
// Para que la demo se entienda, cada post de la API se muestra con un texto en español
// según su id. El id y el autor (userId) siguen viniendo de la API.
// Cada usuario tiene un tema: 1 programación, 2 cocina, 3 viajes, 4 productividad,
// 5 salud, 6 finanzas, 7 fotografía, 8 lectura, 9 jardinería y 10 música.
const POST_CONTENT = {
  1: {
    title: 'Cinco consejos para empezar a programar en JavaScript',
    body: 'Practica todos los días aunque sea media hora, lee código de otras personas, usa la consola del navegador para experimentar y no copies sin entender. Lo más importante: construye proyectos pequeños que te motiven.',
  },
  2: {
    title: 'Por qué aprendí Git antes que cualquier framework',
    body: 'Git me salvó más de una vez de perder horas de trabajo. Saber hacer commits claros, crear ramas y revertir cambios es una habilidad que usas en cualquier proyecto, sin importar la tecnología.',
  },
  3: {
    title: 'Flexbox o Grid: cuándo usar cada uno',
    body: 'Uso Flexbox para alinear elementos en una sola dirección, como una barra de navegación. Grid me sirve cuando necesito filas y columnas a la vez, como una galería. Combinarlos es lo más común.',
  },
  4: {
    title: 'Mi primera aplicación con React',
    body: 'Al principio me costó entender el estado y las props, pero cuando lo vi como datos que bajan de los componentes padres a los hijos todo cobró sentido. Empecé con una lista de tareas y desde entonces no dejo de crear componentes.',
  },
  5: {
    title: 'Cómo consumir una API con fetch y axios',
    body: 'Ambos hacen peticiones HTTP. Fetch viene incluido en el navegador y hay que convertir la respuesta a JSON. Axios es una librería que ya entrega los datos listos y maneja mejor los errores.',
  },
  6: {
    title: 'Errores comunes al usar useEffect',
    body: 'Olvidar el arreglo de dependencias puede provocar peticiones infinitas, y poner dependencias de más vuelve a ejecutar el efecto sin necesidad. Pregúntate siempre: ¿cuándo debe correr este código?',
  },
  7: {
    title: 'La importancia de un buen README',
    body: 'Un README explica qué hace tu proyecto, cómo instalarlo y cómo usarlo. Es lo primero que ve un reclutador o un compañero de equipo, así que vale la pena dedicarle unos minutos.',
  },
  8: {
    title: 'Desplegar en Netlify en menos de cinco minutos',
    body: 'Conectas tu repositorio de GitHub, indicas el comando de build y la carpeta de salida, y listo. Cada vez que haces push, Netlify publica la nueva versión automáticamente.',
  },
  9: {
    title: 'Accesibilidad web: pequeños cambios, gran impacto',
    body: 'Usar etiquetas semánticas, textos alternativos en las imágenes y buen contraste de colores ayuda a que más personas puedan usar tu sitio, incluidas las que navegan con lector de pantalla.',
  },
  10: {
    title: 'Lo que aprendí en mi primer bootcamp',
    body: 'Además de HTML, CSS y JavaScript, aprendí a investigar, a pedir ayuda y a no rendirme cuando algo no funciona. La constancia vale más que el talento.',
  },
  11: {
    title: 'Pupusas caseras: el secreto está en la masa',
    body: 'La masa debe quedar suave y húmeda, sin pegarse a las manos. Agrega el agua poco a poco y déjala reposar unos minutos antes de rellenar. El curtido queda mejor si lo preparas un día antes.',
  },
  12: {
    title: 'Cómo preparar un buen café en casa',
    body: 'Usa café recién molido, agua a unos 92 °C y una proporción de 1 a 15. Una prensa francesa o un colador de tela dan resultados excelentes sin gastar mucho.',
  },
  13: {
    title: 'Ideas de almuerzos para llevar al trabajo',
    body: 'Arroz con pollo y vegetales, ensalada de pasta o wraps de atún son opciones fáciles que se preparan la noche anterior y aguantan bien hasta el mediodía.',
  },
  14: {
    title: 'Pan de banano para aprovechar la fruta madura',
    body: 'Los bananos muy maduros son perfectos para este pan: aportan dulzor y humedad. Solo necesitas harina, huevos, azúcar, mantequilla y una pizca de canela.',
  },
  15: {
    title: 'Cinco errores al cocinar arroz',
    body: 'Lavarlo poco, usar demasiada agua, destapar la olla a cada rato, revolverlo mientras se cocina y no dejarlo reposar al final. Evítalos y tendrás un arroz suelto y en su punto.',
  },
  16: {
    title: 'Sopa de frijoles para los días de lluvia',
    body: 'Cocina los frijoles con cebolla, ajo y chile dulce hasta que estén suaves. Agrega un poco de costilla o huevo y sírvela con tortillas recién hechas.',
  },
  17: {
    title: 'Cómo organizar tu cocina para cocinar más rápido',
    body: 'Ten a mano lo que más usas, guarda las especias en un solo lugar y prepara todos los ingredientes antes de encender la estufa. Ahorrarás tiempo y estrés.',
  },
  18: {
    title: 'Postres fáciles sin horno',
    body: 'Una gelatina con frutas, un pie de limón de refrigeradora o unas trufas de chocolate son perfectos cuando no tienes horno o hace mucho calor.',
  },
  19: {
    title: 'Cocinar con ingredientes de temporada',
    body: 'Las frutas y verduras de temporada son más baratas, tienen mejor sabor y suelen ser más frescas. Visitar el mercado local es la mejor forma de saber qué hay disponible.',
  },
  20: {
    title: 'Mi receta favorita de salsa casera',
    body: 'Asa tomates, cebolla y chile en un comal, licúalos con cilantro, sal y un toque de limón. Dura varios días en la refrigeradora y combina con casi todo.',
  },
  21: {
    title: 'Cómo planificar un viaje con poco presupuesto',
    body: 'Define un presupuesto diario, compra los boletos con anticipación y busca hospedajes con cocina para no comer siempre fuera. Viajar en temporada baja también ayuda mucho.',
  },
  22: {
    title: 'Qué llevar en la mochila para un fin de semana',
    body: 'Dos mudas de ropa, un abrigo ligero, cargador, botella de agua reutilizable y un pequeño botiquín. Viajar ligero te da libertad para moverte sin complicaciones.',
  },
  23: {
    title: 'Tres playas que tienes que conocer',
    body: 'El Tunco por sus atardeceres, El Cuco por su tranquilidad y Las Flores por sus olas para surfear. Cada una ofrece una experiencia distinta frente al Pacífico.',
  },
  24: {
    title: 'Consejos para tu primer viaje en avión',
    body: 'Llega al aeropuerto con tiempo, revisa las reglas de equipaje de tu aerolínea y lleva los líquidos en envases pequeños. Ten tus documentos siempre a la mano.',
  },
  25: {
    title: 'Viajar sin compañía: lo que aprendí',
    body: 'Aprendí a confiar en mí, a conversar con desconocidos y a disfrutar mi propia compañía. Eso sí, siempre comparto mi itinerario con alguien de confianza.',
  },
  26: {
    title: 'Rutas de montaña para principiantes',
    body: 'Empieza con senderos cortos y bien señalizados, lleva calzado adecuado y suficiente agua. Salir temprano te permite evitar el calor y disfrutar mejor del paisaje.',
  },
  27: {
    title: 'Cómo ahorrar en comida cuando viajas',
    body: 'Desayuna en el hospedaje, come donde comen los locales y lleva snacks en la mochila. Los mercados son más baratos y una gran forma de conocer la cultura del lugar.',
  },
  28: {
    title: 'Aplicaciones que uso cuando viajo',
    body: 'Un mapa que funcione sin conexión, una app para convertir monedas, otra para traducir y una para guardar mis reservas. Con eso resuelvo casi cualquier imprevisto.',
  },
  29: {
    title: 'Los pueblos más bonitos de la Ruta de las Flores',
    body: 'Juayúa, Apaneca, Ataco y Nahuizalco tienen calles empedradas, murales coloridos, café de altura y una feria gastronómica que vale la pena visitar los fines de semana.',
  },
  30: {
    title: 'Viajar de forma responsable',
    body: 'Respeta las costumbres locales, no dejes basura, compra a pequeños comerciantes y evita actividades que maltraten animales. Así el lugar seguirá siendo hermoso para otros.',
  },
  31: {
    title: 'Mi rutina para trabajar desde casa',
    body: 'Me levanto a la misma hora, me cambio de ropa como si fuera a la oficina y trabajo siempre en el mismo espacio. Separar el lugar de trabajo del de descanso cambió mi productividad.',
  },
  32: {
    title: 'La técnica Pomodoro explicada',
    body: 'Trabajas 25 minutos sin distracciones y descansas 5. Después de cuatro ciclos tomas un descanso más largo. Es sencilla, pero ayuda mucho a mantener la concentración.',
  },
  33: {
    title: 'Cómo organizar tus tareas de la semana',
    body: 'Cada domingo anoto mis pendientes, los ordeno por prioridad y los reparto entre los días. Dejo espacio libre para imprevistos y reviso la lista cada mañana.',
  },
  34: {
    title: 'Herramientas para equipos remotos',
    body: 'Un chat para la comunicación rápida, videollamadas para las reuniones, un tablero para seguir las tareas y documentos compartidos. Lo importante es que todo el equipo las use igual.',
  },
  35: {
    title: 'Decir que no también es productivo',
    body: 'Aceptarlo todo te deja sin tiempo para lo importante. Aprender a decir «no» o «ahora no» protege tu energía y te permite cumplir mejor tus compromisos.',
  },
  36: {
    title: 'Cómo evitar las distracciones del celular',
    body: 'Silencio las notificaciones, dejo el teléfono en otra habitación mientras trabajo y reviso los mensajes en horarios fijos. Al principio cuesta, luego se vuelve costumbre.',
  },
  37: {
    title: 'Reuniones más cortas y efectivas',
    body: 'Define un objetivo, comparte la agenda antes y termina con acuerdos claros. Si algo se puede resolver con un mensaje, probablemente no necesita una reunión.',
  },
  38: {
    title: 'El valor de tomar descansos',
    body: 'Pararse, estirarse o caminar unos minutos ayuda a despejar la mente. Los descansos no son tiempo perdido: son parte de trabajar bien.',
  },
  39: {
    title: 'Cómo aprender algo nuevo cada mes',
    body: 'Elijo un tema pequeño, busco un curso o tutorial y le dedico 20 minutos al día. Al final del mes hago un mini proyecto para poner en práctica lo aprendido.',
  },
  40: {
    title: 'Un escritorio cómodo con poco dinero',
    body: 'Una silla cómoda, buena iluminación, el monitor a la altura de los ojos y algunas plantas. No hace falta gastar mucho para trabajar a gusto.',
  },
  41: {
    title: 'Cómo empezar a hacer ejercicio sin gimnasio',
    body: 'Sentadillas, flexiones, planchas y saltos son suficientes para empezar. Con 20 minutos tres veces por semana ya notarás cambios en tu energía.',
  },
  42: {
    title: 'La importancia de tomar suficiente agua',
    body: 'El agua ayuda a la concentración, a la digestión y al rendimiento físico. Llevar una botella contigo es la forma más sencilla de recordar que debes beber.',
  },
  43: {
    title: 'Dormir bien también es entrenar',
    body: 'Durante el sueño el cuerpo se recupera y los músculos se reparan. Intenta dormir entre siete y ocho horas y evita las pantallas antes de acostarte.',
  },
  44: {
    title: 'Estiramientos para quienes pasan horas sentados',
    body: 'Estira el cuello, los hombros y la espalda cada hora. Unos minutos bastan para reducir la tensión y prevenir dolores por mala postura.',
  },
  45: {
    title: 'Caminar: el ejercicio más subestimado',
    body: 'Una caminata diaria de 30 minutos mejora el ánimo, el corazón y la digestión. Además, es gratis y la puedes hacer en cualquier lugar.',
  },
  46: {
    title: 'Meriendas saludables para el día a día',
    body: 'Fruta picada, yogur natural, un puñado de nueces o zanahorias con hummus. Son prácticas, llenan y te ayudan a evitar los antojos de comida rápida.',
  },
  47: {
    title: 'Cómo mantener la motivación para entrenar',
    body: 'Ponte metas pequeñas, registra tu progreso y busca a alguien con quien entrenar. Celebrar los avances, por pequeños que sean, ayuda a no abandonar.',
  },
  48: {
    title: 'Mi primera carrera de 5 kilómetros',
    body: 'Entrené durante ocho semanas alternando caminar y trotar. El día de la carrera no hice un gran tiempo, pero crucé la meta y fue una de las mejores sensaciones de mi vida.',
  },
  49: {
    title: 'Salud mental: pedir ayuda está bien',
    body: 'Hablar con alguien de confianza o con un profesional no es señal de debilidad. Cuidar la mente es tan importante como cuidar el cuerpo.',
  },
  50: {
    title: 'Rutina de 15 minutos para las mañanas',
    body: 'Cinco minutos de movilidad, cinco de ejercicios de fuerza y cinco de respiración. Es poco tiempo y te deja con energía para empezar el día.',
  },
  51: {
    title: 'Cómo hacer tu primer presupuesto',
    body: 'Anota tus ingresos y todos tus gastos del mes. Sepáralos en necesarios y prescindibles, y define cuánto quieres ahorrar antes de gastar en lo demás.',
  },
  52: {
    title: 'La regla del 50/30/20',
    body: 'Destina el 50 % de tus ingresos a necesidades, el 30 % a gustos y el 20 % a ahorro o al pago de deudas. Es una guía sencilla para ordenar tus finanzas.',
  },
  53: {
    title: 'Por qué necesitas un fondo de emergencia',
    body: 'Un fondo con tres a seis meses de gastos te protege ante imprevistos, como una enfermedad o la pérdida del empleo, sin tener que endeudarte.',
  },
  54: {
    title: 'Errores comunes con las tarjetas de crédito',
    body: 'Pagar solo el mínimo, usarla para gastos diarios sin control y retirar efectivo con ella. La tarjeta es útil si pagas el total cada mes.',
  },
  55: {
    title: 'Pequeños gastos que se vuelven grandes',
    body: 'Un café diario, suscripciones que no usas o pedir comida a domicilio con frecuencia. Revisa tus gastos hormiga durante un mes y te sorprenderá cuánto suman.',
  },
  56: {
    title: 'Cómo ahorrar para una meta específica',
    body: 'Define cuánto necesitas y para cuándo, divide el monto entre los meses que faltan y aparta ese dinero apenas recibas tu salario.',
  },
  57: {
    title: 'Comprar con lista ahorra dinero',
    body: 'Ir al supermercado con una lista y el estómago lleno evita las compras impulsivas. También ayuda comparar precios y preferir las marcas propias.',
  },
  58: {
    title: 'Qué es el interés compuesto',
    body: 'Es ganar intereses sobre los intereses que ya generaste. Mientras antes empieces a ahorrar o invertir, más crece tu dinero con el tiempo.',
  },
  59: {
    title: 'Cómo hablar de dinero en pareja',
    body: 'Compartan sus metas, sean honestos con sus deudas y acuerden cómo dividirán los gastos. Hablar de dinero a tiempo evita muchos conflictos.',
  },
  60: {
    title: 'Ingresos extra con tus habilidades',
    body: 'Dar clases, diseñar, programar o vender lo que cocinas puede convertirse en un ingreso adicional. Empieza con tus conocidos y pide recomendaciones.',
  },
  61: {
    title: 'Fotografía con el celular: cinco trucos',
    body: 'Limpia el lente, activa la cuadrícula, toca la pantalla para enfocar, aprovecha la luz natural y evita el zoom digital. Tus fotos mejorarán al instante.',
  },
  62: {
    title: 'La regla de los tercios',
    body: 'Divide la imagen en nueve partes iguales y coloca el sujeto principal en las intersecciones. Así la composición se ve más equilibrada y atractiva.',
  },
  63: {
    title: 'Qué es la hora dorada',
    body: 'Es el momento justo después del amanecer o antes del atardecer, cuando la luz es cálida y suave. Es ideal para retratos y paisajes.',
  },
  64: {
    title: 'Cómo fotografiar comida',
    body: 'Usa la luz de una ventana, busca un fondo sencillo y prueba a fotografiar desde arriba o a 45 grados. Detalles como una servilleta o hierbas frescas ayudan.',
  },
  65: {
    title: 'Retratos naturales sin estudio',
    body: 'Conversa con la persona para que se relaje, busca sombra para evitar la luz dura y enfoca siempre en los ojos. Las mejores fotos suelen salir entre poses.',
  },
  66: {
    title: 'Edición básica desde el celular',
    body: 'Ajusta la exposición, el contraste y la temperatura de color. Recorta para mejorar la composición y no abuses de los filtros: menos es más.',
  },
  67: {
    title: 'Fotografía de calle: respeto ante todo',
    body: 'Captura momentos cotidianos con discreción y, si alguien se incomoda, borra la foto. La buena fotografía de calle cuenta historias sin invadir.',
  },
  68: {
    title: 'Qué cámara comprar para empezar',
    body: 'No necesitas el equipo más caro. Una cámara usada con un lente fijo de 50 mm es una excelente opción para aprender los fundamentos.',
  },
  69: {
    title: 'Cómo organizar tus fotos',
    body: 'Crea carpetas por año y por evento, elimina las fotos repetidas y haz copias de seguridad en la nube y en un disco externo. Tus recuerdos lo valen.',
  },
  70: {
    title: 'Fotografiar paisajes de montaña',
    body: 'Sal temprano, lleva un trípode ligero y busca un elemento en primer plano, como una roca o un árbol, para dar profundidad a la imagen.',
  },
  71: {
    title: 'Cómo crear el hábito de la lectura',
    body: 'Empieza con diez páginas al día, lleva siempre un libro contigo y elige temas que te interesen. No pasa nada si dejas un libro que no te atrapa.',
  },
  72: {
    title: 'Cinco libros que cambiaron mi forma de pensar',
    body: 'Hábitos atómicos, El hombre en busca de sentido, Sapiens, El principito y Cien años de soledad. Cada uno me enseñó algo distinto sobre la vida, la historia y las personas.',
  },
  73: {
    title: 'Libros físicos o digitales',
    body: 'Los físicos me gustan porque descanso de las pantallas. Los digitales son prácticos para viajar. Al final, lo importante es leer.',
  },
  74: {
    title: 'Por qué unirte a un club de lectura',
    body: 'Comentar un libro con otras personas te hace ver detalles que pasaste por alto. Además, tener una fecha de reunión te motiva a terminarlo.',
  },
  75: {
    title: 'Leer también es aprender a programar',
    body: 'La documentación oficial es la mejor fuente, pero los libros dan contexto y buenas prácticas. Leer el código de otras personas también es una forma de lectura.',
  },
  76: {
    title: 'Cómo tomar notas de lo que lees',
    body: 'Subrayo las ideas principales y, al terminar cada capítulo, escribo un resumen con mis palabras. Así recuerdo mucho más lo que leí.',
  },
  77: {
    title: 'La biblioteca, ese lugar olvidado',
    body: 'Las bibliotecas públicas ofrecen libros gratis, espacios tranquilos para estudiar y actividades culturales. Vale la pena volver a visitarlas.',
  },
  78: {
    title: 'Poesía para quienes creen que no les gusta',
    body: 'Empieza con poemas cortos y autores contemporáneos. La poesía no tiene que ser complicada: a veces dice en pocas líneas lo que sentimos.',
  },
  79: {
    title: 'Leer con los niños',
    body: 'Leer en voz alta antes de dormir fortalece el vínculo familiar y despierta la imaginación. Deja que ellos elijan el cuento de vez en cuando.',
  },
  80: {
    title: 'Mis metas de lectura para el próximo año',
    body: 'Quiero leer un libro al mes, alternar entre novelas y libros de aprendizaje y descubrir autores latinoamericanos que todavía no conozco.',
  },
  81: {
    title: 'Plantas fáciles para principiantes',
    body: 'El pothos, la sansevieria y la sábila resisten bien los descuidos, necesitan poca agua y se adaptan a interiores con poca luz.',
  },
  82: {
    title: 'Cómo saber cuándo regar tus plantas',
    body: 'Mete el dedo en la tierra: si los primeros dos centímetros están secos, es momento de regar. El exceso de agua mata más plantas que la sequía.',
  },
  83: {
    title: 'Un huerto en el balcón',
    body: 'Tomates cherry, cilantro, albahaca y chile crecen bien en macetas. Solo necesitas un lugar con al menos seis horas de sol al día.',
  },
  84: {
    title: 'Compost casero paso a paso',
    body: 'Mezcla restos de frutas y verduras con hojas secas, mantén la mezcla húmeda y revuélvela cada semana. En unos meses tendrás abono natural.',
  },
  85: {
    title: 'Plantas que refrescan tu casa',
    body: 'La palma areca, el helecho y la cinta son populares en interiores. Además de decorar, aportan frescura y hacen más agradable cualquier espacio.',
  },
  86: {
    title: 'Errores comunes al trasplantar',
    body: 'Usar una maceta demasiado grande, dañar las raíces o trasplantar en pleno calor. Hazlo por la tarde y riega bien después.',
  },
  87: {
    title: 'Cómo cuidar tus plantas en la época seca',
    body: 'Riega temprano o al atardecer, cubre la tierra con hojas secas para conservar la humedad y agrupa las macetas para que se protejan entre sí.',
  },
  88: {
    title: 'Hierbas aromáticas para la cocina',
    body: 'Tener hierbabuena, romero y orégano frescos cambia el sabor de tus comidas. Corta las hojas de arriba para que la planta crezca más frondosa.',
  },
  89: {
    title: 'Suculentas: pocos cuidados, mucha belleza',
    body: 'Necesitan luz, tierra con buen drenaje y poco riego. Puedes reproducirlas fácilmente con una hoja sana colocada sobre tierra seca.',
  },
  90: {
    title: 'Por qué la jardinería reduce el estrés',
    body: 'Tocar la tierra, ver crecer una planta y cuidar algo vivo te conecta con el presente. Es una pausa necesaria en un día lleno de pantallas.',
  },
  91: {
    title: 'Cómo empezar a tocar guitarra',
    body: 'Aprende primero los acordes básicos, como Do, Sol, Re y Mi menor. Practica los cambios entre ellos lentamente y luego toca canciones sencillas que te gusten.',
  },
  92: {
    title: 'Música para concentrarse',
    body: 'La música instrumental, el lo-fi y la música clásica ayudan a muchas personas a enfocarse. Lo ideal es que no tenga letra para que no te distraiga.',
  },
  93: {
    title: 'La historia de la cumbia',
    body: 'Nació en la costa de Colombia y se extendió por toda Latinoamérica. Cada país la adaptó con su propio estilo y hoy suena en casi cualquier fiesta.',
  },
  94: {
    title: 'Aprender teoría musical sin aburrirse',
    body: 'Relaciona cada concepto con una canción que conozcas. Entender escalas y acordes es más fácil cuando los escuchas y los tocas al mismo tiempo.',
  },
  95: {
    title: 'Cómo armar tu propia lista de reproducción',
    body: 'Piensa en el momento: entrenar, estudiar o viajar. Ordena las canciones por energía y mezcla clásicos con descubrimientos recientes.',
  },
  96: {
    title: 'Mi primer concierto en vivo',
    body: 'Escuchar a la banda en vivo, cantar con miles de personas y sentir la música en el pecho es algo que ninguna grabación puede igualar.',
  },
  97: {
    title: 'Instrumentos fáciles para aprender en casa',
    body: 'El ukelele, el teclado y la armónica son económicos y fáciles para empezar. En pocas semanas puedes tocar tus primeras canciones.',
  },
  98: {
    title: 'Cuidar tus oídos también es importante',
    body: 'Escuchar música a volumen alto por mucho tiempo daña la audición. Sigue la regla 60/60: no más del 60 % del volumen durante 60 minutos seguidos.',
  },
  99: {
    title: 'Cómo componer tu primera canción',
    body: 'Empieza con una idea o una frase que te guste, busca una progresión de tres acordes y escribe sobre algo que hayas vivido. Lo importante es terminarla.',
  },
  100: {
    title: 'La música como lenguaje universal',
    body: 'Aunque no entiendas la letra, una melodía puede hacerte sentir alegría o nostalgia. Por eso la música une a personas de culturas muy distintas.',
  },
}

export function withSpanishContent(post) {
  const content = POST_CONTENT[post.id]
  return content ? { ...post, ...content } : post
}
