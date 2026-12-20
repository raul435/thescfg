/* TSCFG English / Spanish switch.
   The pages are written in English. When a visitor picks Español, this file swaps
   each piece of English text for its Spanish version below, and remembers the choice.
   To change a translation, edit the Spanish text on the right. When English text on a
   page changes, add the new English sentence here with its Spanish version
   (text that has no entry here simply stays in English). */
(function () {
  'use strict';

  var ES = {
    // Page titles
    "The Southern California Footballing Group | Elite Soccer Training": "The Southern California Footballing Group | Entrenamiento de fútbol de élite",
    "Boys Academy | The Southern California Footballing Group": "Academia Juvenil | The Southern California Footballing Group",
    "Men's Program | The Southern California Footballing Group": "Programa Varonil | The Southern California Footballing Group",
    "Goalkeepers | The Southern California Footballing Group": "Porteros | The Southern California Footballing Group",
    "Memberships | The Southern California Footballing Group": "Membresías | The Southern California Footballing Group",
    "Register | The Southern California Footballing Group": "Inscripción | The Southern California Footballing Group",
    "Terms & Conditions | The Southern California Footballing Group": "Términos y Condiciones | The Southern California Footballing Group",

    // Holiday banner (assets/js/holiday.js, until Jan 7, 2027)
    "🎄 Happy Holidays from The Coachella Valley's Club!": "🎄 ¡Felices Fiestas de parte del Club del Valle de Coachella!",
    "Tryouts Wed, Jan 6 · Register now →": "Pruebas: miércoles 6 de enero · Inscríbete ahora →",

    // Top bar, menu and footer (every page)
    "Programs ▾": "Programas ▾",
    "Men's Program": "Programa Varonil",
    "Boys Academy": "Academia Juvenil",
    "Goalkeepers": "Porteros",
    "TSCFG logo": "Logotipo de TSCFG",
    "Matches": "Partidos",
    "Programs": "Programas",
    "Memberships": "Membresías",
    "News": "Noticias",
    "The Club": "El Club",
    "Register now": "Inscríbete ahora",
    "Ready to join?": "¿Listo para unirte?",
    "Register today, or follow us on Instagram to start your journey.": "Inscríbete hoy o síguenos en Instagram para comenzar tu camino.",
    "Support the club": "Apoya al club",
    "Interested in becoming an official sponsor of TSCFG?": "¿Te interesa ser patrocinador oficial de TSCFG?",
    "Become a sponsor · tscfg.egp@gmail.com": "Hazte patrocinador · tscfg.egp@gmail.com",
    "The Southern California Footballing Group. Professional formation for the grassroots level.": "The Southern California Footballing Group. Formación profesional desde las bases.",
    "History": "Historia",
    "Schedule": "Calendario",
    "Men's": "Varonil",
    "Academy": "Academia",
    "Connect": "Síguenos",
    "Admin login": "Acceso de administrador",
    "© 2026 The Southern California Footballing Group (TSCFG) · Est. 2025": "© 2026 The Southern California Footballing Group (TSCFG) · Fundado en 2025",
    "© 2026 The Southern California Footballing Group (TSCFG)": "© 2026 The Southern California Footballing Group (TSCFG)",

    // Home page
    "Southern California's football group": "El grupo de fútbol del Sur de California",
    "Developing the next generation": "Formando a la próxima generación",
    "Grassroots football, long-term formation and goalkeeper excellence — from first touch to adult competition.": "Fútbol de base, formación a largo plazo y excelencia en la portería, desde el primer toque hasta la competencia adulta.",
    "Explore programs": "Ver programas",
    "Match Center": "Centro de partidos",
    "Loading upcoming matches…": "Cargando próximos partidos…",
    "No upcoming matches right now. Check back soon.": "No hay próximos partidos por ahora. Vuelve pronto.",
    "Matches are unavailable right now.": "Los partidos no están disponibles por ahora.",
    "Find your place": "Encuentra tu lugar",
    "Our programs": "Nuestros programas",
    "Intensive training sessions for players 16 years and older looking to elevate their game.": "Entrenamientos intensivos para jugadores de 16 años en adelante que buscan elevar su nivel.",
    "Learn more →": "Más información →",
    "Ages 12–15": "12 a 15 años",
    "Boys Academy": "Academia Juvenil",
    "Grassroots formation focusing on the fundamentals of the game.": "Formación de base enfocada en los fundamentos del juego.",
    "GK Excellence": "Excelencia en portería",
    "Specialized training to master the box. Technique, positioning, and mental strength.": "Entrenamiento especializado para dominar el área: técnica, colocación y fortaleza mental.",
    "Club photos": "Fotos del club",
    "On the pitch": "En la cancha",
    "Club gallery": "Galería del club",
    "TSCFG first team group photo on the training pitch at night": "Foto de grupo del primer equipo de TSCFG en la cancha de entrenamiento de noche",
    "Goalkeeper coach working with a young keeper in front of the goal": "Entrenador de porteros trabajando con un portero joven frente a la portería",
    "Academy player taking a throw-in": "Jugador de la academia haciendo un saque de banda",
    "Academy players lining up in training, one wearing sunglasses, next to the goalkeeper": "Jugadores de la academia formados en el entrenamiento, uno con lentes de sol, junto al portero",
    "Two academy players jogging together at evening training": "Dos jugadores de la academia trotando juntos en el entrenamiento de la tarde",
    "Academy player in the club shirt looking over his shoulder during training": "Jugador de la academia con la camiseta del club mirando por encima del hombro durante el entrenamiento",
    "Academy goalkeeper in a blue bib adjusting his gloves": "Portero de la academia con peto azul ajustándose los guantes",
    "Academy player running across the pitch under the trees": "Jugador de la academia corriendo por la cancha bajo los árboles",
    "The TSCFG training ground on a sunny morning": "La cancha de entrenamiento de TSCFG en una mañana soleada",
    "Previous photo": "Foto anterior",
    "Next photo": "Foto siguiente",
    "Choose photo": "Elegir foto",
    "Join the club": "Únete al club",
    "Pick a track, register in minutes. Every membership includes certified coaching and a place in the TSCFG community.": "Elige un programa e inscríbete en minutos. Cada membresía incluye entrenadores certificados y un lugar en la comunidad TSCFG.",
    "Boys": "Juvenil",
    "Developing the fundamentals of football for young athletes.": "Desarrollamos los fundamentos del fútbol en atletas jóvenes.",
    "Certified Coaching Staff": "Cuerpo técnico certificado",
    "Training Sessions per Week": "Entrenamientos cada semana",
    "Player Performance Tracking": "Seguimiento del rendimiento del jugador",
    "Official Academy Kit": "Uniforme oficial de la academia",
    "Select Boys": "Elegir Juvenil",
    "Performance": "Alto rendimiento",
    "Men's": "Varonil",
    "High-intensity training and professional exposure for male athletes.": "Entrenamiento de alta intensidad y exposición profesional para atletas varones.",
    "Pro Scouting": "Visorías profesionales",
    "Strength & Conditioning": "Fuerza y acondicionamiento",
    "Competitive Match Schedule": "Calendario de partidos competitivos",
    "Select Men's": "Elegir Varonil",
    "Specialized": "Especializado",
    "Master the box with performance-level training specifically for the modern goalkeeper.": "Domina el área con entrenamiento de alto rendimiento diseñado para el portero moderno.",
    "GK-Specific Technique": "Técnica específica de portero",
    "Distribution & Positioning": "Distribución y colocación",
    "Mental Conditioning": "Preparación mental",
    "Select Goalkeepers": "Elegir Porteros",
    "Latest news": "Últimas noticias",
    "Loading news…": "Cargando noticias…",
    "No news yet.": "Aún no hay noticias.",
    "News is unavailable right now.": "Las noticias no están disponibles por ahora.",
    "News update": "Noticia",
    "TSCFG Tryouts: Wednesday, January 6": "Pruebas TSCFG: miércoles 6 de enero",
    "Every spot is up for grabs. Come show us what you've got at Big League Dreams, Cathedral City. Academy (ages 12–15) at 6:30 PM, Goalkeepers at 7:30 PM, First Team at 8:30 PM.": "Todos los puestos están en juego. Ven a demostrar lo que tienes en Big League Dreams, Cathedral City. Academia (12 a 15 años) a las 6:30 PM, Porteros a las 7:30 PM y Primer Equipo a las 8:30 PM.",
    "Register now": "Regístrate ahora",
    "TSCFG players and coaches posing together on the training field at night": "Jugadores y entrenadores de TSCFG posando juntos en el campo de entrenamiento de noche",
    "Players holding a plank during conditioning at training": "Jugadores haciendo plancha durante la preparación física",
    "Young goalkeeper walking back to goal during a training session": "Joven portero regresando a la portería durante un entrenamiento",
    "Players watch a teammate dribble during a training drill": "Jugadores observan a un compañero conducir el balón en un ejercicio",
    "Academy players running a passing drill at sunset": "Jugadores de la academia en un ejercicio de pases al atardecer",
    "Academy players stretching together before training": "Jugadores de la academia estirando juntos antes del entrenamiento",
    "Players doing core work along the touchline at dusk": "Jugadores haciendo trabajo de abdomen junto a la banda al anochecer",
    "The club": "El club",
    "Built on formation, character and community": "Construido sobre formación, carácter y comunidad",
    "We are a grassroots to adult football club in Southern California dedicated to long-term player formation. We discover talent, build character, give exposure and create a strong community through the beautiful game.": "Somos un club de fútbol del Sur de California, desde las categorías de base hasta adultos, dedicado a la formación de jugadores a largo plazo. Descubrimos talento, forjamos carácter, damos exposición y creamos una comunidad fuerte a través del deporte más bonito del mundo.",
    "Established": "Fundado",
    "Dedication": "Dedicación",
    "Based": "Nuestra casa",
    "Our owner is dedicated to the growth of football in Southern California. With years of experience as a player and coach along with a passion for the grassroots level, TSCFG is driven by the community, for the community, with a vision of worldwide success.": "Nuestro dueño está dedicado al crecimiento del fútbol en el Sur de California. Con años de experiencia como jugador y entrenador, y con pasión por el fútbol de base, TSCFG trabaja por y para la comunidad, con una visión de éxito a nivel mundial.",
    "“Football is more than just a game; it's a tool for character building and community strength. At TSCFG, we strive to provide the best environment for our players to thrive both on and off the pitch.”": "“El fútbol es más que un juego; es una herramienta para forjar el carácter y fortalecer a la comunidad. En TSCFG nos esforzamos por dar a nuestros jugadores el mejor ambiente para crecer dentro y fuera de la cancha.”",
    "— The Owner, TSCFG": "— El dueño, TSCFG",
    "The owner of TSCFG": "El dueño de TSCFG",

    // Match cards (built from the admin data)
    "Men's · Upcoming": "Varonil · Próximo",
    "Women's · Upcoming": "Femenil · Próximo",
    "Academy · Upcoming": "Academia · Próximo",
    "Goalkeepers · Upcoming": "Porteros · Próximo",
    "JAN": "ENE", "APR": "ABR", "AUG": "AGO", "DEC": "DIC",

    // Program pages (shared)
    "Ages:": "Edades:",
    "Success Stories & Spotlight": "Historias de éxito y destacados",
    "Date:": "Fecha:",
    "Time:": "Hora:",
    "Location:": "Lugar:",

    // Academy page
    "Grassroots Formation": "Formación de base",
    "Grassroots": "Fútbol base",
    "Our Boys Academy is the foundation of long-term success. We focus on individual technique, tactical understanding, and the physical conditioning necessary for high-level competition. Our environment fosters discipline, teamwork, and a passion for the beautiful game.": "Nuestra Academia Juvenil es la base del éxito a largo plazo. Nos enfocamos en la técnica individual, la comprensión táctica y la preparación física necesaria para competir a alto nivel. Nuestro ambiente fomenta la disciplina, el trabajo en equipo y la pasión por el fútbol.",
    "Academy Membership Details": "Detalles de la membresía de la academia",
    "Our Academy membership provides a pathway for young athletes to transition from grassroots to performance competitive football.": "La membresía de la academia ofrece a los atletas jóvenes un camino para pasar del fútbol de base al fútbol competitivo de alto rendimiento.",
    "12 - 15 (Boys)": "12 a 15 años (varonil)",
    "Inquire About Academy": "Pide informes de la academia",
    "Boys Academy player taking a throw-in": "Jugador de la Academia Juvenil haciendo un saque de banda",
    "Academy Events": "Eventos de la academia",
    "Academy Event": "Evento de la academia",
    "No upcoming events scheduled.": "No hay próximos eventos programados.",
    "\"I started in the 12 program and the fundamentals I learned here helped me make my varsity high school team as a freshman.\"": "\"Empecé en la categoría de 12 años y los fundamentos que aprendí aquí me ayudaron a entrar al equipo varsity de mi preparatoria desde primer año.\"",
    "Status: HS Varsity Player (2026)": "Estatus: Jugador varsity de preparatoria (2026)",
    "\"The academy isn't just about soccer, it's about discipline. I've become a better student and athlete thanks to TSCFG.\"": "\"La academia no es solo fútbol, es disciplina. Gracias a TSCFG soy mejor estudiante y mejor atleta.\"",
    "Status: Academy Standout": "Estatus: Destacado de la academia",
    "Academy Media": "Fotos y videos de la academia",
    "Take a look at our training sessions and the progress of our young athletes.": "Echa un vistazo a nuestros entrenamientos y al progreso de nuestros atletas jóvenes.",
    "Boys Academy player preparing a throw-in": "Jugador de la Academia Juvenil preparando un saque de banda",
    "Academy Focus": "Enfoque de la academia",
    "Academy Gallery": "Galería de la academia",

    // Men's page
    "TSCFG men's first team, players and coaches, on the training pitch at night": "Primer equipo varonil de TSCFG, jugadores y entrenadores, en la cancha de entrenamiento de noche",
    "Men's Performance Program": "Programa Varonil de Alto Rendimiento",
    "Professional Formation": "Formación profesional",
    "The Men's Performance Program at TSCFG is dedicated to developing top-tier talent for professional and collegiate levels. Our intensive curriculum focuses on technical precision, tactical intelligence, and the physical dominance necessary to succeed in the modern game.": "El Programa Varonil de Alto Rendimiento de TSCFG se dedica a desarrollar talento de primer nivel para el fútbol profesional y universitario. Nuestro programa intensivo se enfoca en la precisión técnica, la inteligencia táctica y el dominio físico necesarios para triunfar en el fútbol moderno.",
    "Men's Program Details": "Detalles del Programa Varonil",
    "Our program offers a professional pathway for players 16 years and older looking to elevate their game and gain exposure to scouts and professional trials.": "Nuestro programa ofrece un camino profesional para jugadores de 16 años en adelante que buscan elevar su nivel y darse a conocer ante visores y en pruebas profesionales.",
    "16+ (Performance Selection)": "16 años en adelante (selección de alto rendimiento)",
    "Inquire About Program": "Pide informes del programa",
    "TSCFG first team group photo": "Foto de grupo del primer equipo de TSCFG",
    "Upcoming Men's Matches": "Próximos partidos varoniles",
    "No upcoming matches scheduled.": "No hay próximos partidos programados.",
    "\"Signed with LA Galaxy II after two seasons with TSCFG. The coaching staff here is world-class and pushed me to my limits.\"": "\"Firmé con LA Galaxy II después de dos temporadas con TSCFG. El cuerpo técnico aquí es de clase mundial y me llevó al límite.\"",
    "Status: Professional (2025)": "Estatus: Profesional (2025)",
    "Andrew Marquez · Goalkeeper": "Andrew Marquez · Portero",
    "\"My experience at TSCFG was life-changing. During my time with the club, I gained an invaluable understanding of the role fundamentals play at the professional level as well as the necessity of maintaining a determined and positive mindset. Coach Uriel is incredibly welcoming and committed to his players’ development. His commitment helps them build discipline and persistence. I am grateful for the opportunity TSCFG has given me as well as the exceptional preparation provided for my career.\"": "\"Mi experiencia en TSCFG me cambió la vida. Durante mi tiempo en el club, aprendí algo invaluable: el papel que juegan los fundamentos a nivel profesional y la necesidad de mantener una mentalidad decidida y positiva. El coach Uriel es increíblemente acogedor y está comprometido con el desarrollo de sus jugadores. Su compromiso les ayuda a forjar disciplina y constancia. Estoy agradecido por la oportunidad que TSCFG me ha dado y por la excelente preparación que recibí para mi carrera.\"",
    "Status: Professional": "Estatus: Profesional",
    "Apple Pay": "Apple Pay",
    "\"TSCFG provided the exposure I needed to get scouted. I'm now playing collegiate soccer on a full scholarship.\"": "\"TSCFG me dio la exposición que necesitaba para que me vieran los visores. Ahora juego fútbol universitario con beca completa.\"",
    "Status: Collegiate Athlete (2026)": "Estatus: Atleta universitario (2026)",
    "Program Media": "Fotos y videos del programa",
    "Watch our performance squad in action and see the high standards we maintain in every training session.": "Mira a nuestro equipo de alto rendimiento en acción y el alto nivel que mantenemos en cada entrenamiento.",
    "TSCFG first team players and coaches": "Jugadores y entrenadores del primer equipo de TSCFG",
    "Training Ground": "Cancha de entrenamiento",
    "Men Gallery": "Galería varonil",
    "Men's Match": "Partido varonil",
    "Goalkeeper Event": "Evento de porteros",

    // Goalkeepers page
    "Goalkeeper Excellence": "Excelencia en la portería",
    "Specialized GK Training": "Entrenamiento especializado de porteros",
    "The modern goalkeeper needs more than just shot-stopping. Our program focuses on distribution, communication, positioning, and mental resilience.": "El portero moderno necesita mucho más que atajar tiros. Nuestro programa se enfoca en la distribución, la comunicación, la colocación y la fortaleza mental.",
    "GK Membership Details": "Detalles de la membresía de porteros",
    "Our Goalkeeper Membership includes 2 specialized sessions per week, access to GK-specific camps, and personalized performance tracking.": "Nuestra membresía de porteros incluye 2 sesiones especializadas por semana, acceso a campamentos exclusivos para porteros y seguimiento personalizado del rendimiento.",
    "8 and up (Groups separated by skill/age)": "8 años en adelante (grupos por nivel y edad)",
    "Inquire About Membership": "Pide informes de la membresía",
    "TSCFG goalkeeper training with coach": "Portero de TSCFG entrenando con su entrenador",
    "Goalkeeper Events": "Eventos de porteros",
    "Diego \"The Wall\"": "Diego \"La Muralla\"",
    "\"The specialized GK training at TSCFG transformed my game. My distribution and confidence in the air improved drastically.\"": "\"El entrenamiento especializado de porteros en TSCFG transformó mi juego. Mi distribución y mi confianza en el juego aéreo mejoraron muchísimo.\"",
    "Status: All-League Keeper (2025)": "Estatus: Portero del equipo ideal de la liga (2025)",
    "Training Media": "Fotos y videos de entrenamiento",
    "Watch our keepers in action and see the level of intensity we bring to every session.": "Mira a nuestros porteros en acción y la intensidad que llevamos a cada sesión.",
    "Goalkeeper and coach setting up a drill": "Portero y entrenador preparando un ejercicio",
    "Goalkeeper training in front of the goal": "Portero entrenando frente a la portería",
    "GK Gallery": "Galería de porteros",

    // Memberships page
    "Join the Club": "Únete al Club",
    "Explore our membership options and become part of Southern California's premier footballing group.": "Conoce nuestras membresías y forma parte del mejor grupo de fútbol del Sur de California.",
    "Become a Sponsor": "Hazte patrocinador",
    "Support grassroots football and gain exposure for your brand by becoming an official sponsor of TSCFG.": "Apoya el fútbol de base y da a conocer tu marca como patrocinador oficial de TSCFG.",
    "Inquire About Sponsorship": "Pide informes de patrocinio",
    "Sponsor or donate": "Patrocina o dona",

    // Support the Club page
    "Support the Club | The Southern California Footballing Group": "Apoya al Club | The Southern California Footballing Group",
    "Support the Club": "Apoya al Club",
    "Every gift helps our players train, travel and compete. Pick whichever way is easiest for you.": "Cada donativo ayuda a nuestros jugadores a entrenar, viajar y competir. Elige la forma que te sea más fácil.",
    "Ways to give": "Formas de donar",
    "Fastest": "La más rápida",
    "Digital transfer": "Transferencia digital",
    "Send from your phone in seconds.": "Envía desde tu celular en segundos.",
    "By mail": "Por correo",
    "Check": "Cheque",
    "Make your check payable to the name below and mail it to our address.": "Haz tu cheque a nombre de quien aparece abajo y envíalo por correo a nuestra dirección.",
    "Pay to": "A nombre de",
    "Mail to": "Enviar a",
    "Memo": "Concepto",
    "Money order": "Money order (giro postal)",
    "Buy a money order at any post office, bank or store, make it payable to the name below and mail it to our address.": "Compra un money order en cualquier oficina de correos, banco o tienda, hazlo a nombre de quien aparece abajo y envíalo por correo a nuestra dirección.",
    "Crypto": "Cripto",
    "Cryptocurrency": "Criptomonedas",
    "Send only the coin listed to its matching address. Sending a different coin to an address can lose the gift for good.": "Envía solo la moneda indicada a su dirección correspondiente. Si envías una moneda distinta, el donativo se puede perder para siempre.",
    "After you give, email us at": "Después de donar, escríbenos a",
    "so we can thank you.": "para darte las gracias.",
    "Email us about sponsorship": "Escríbenos sobre patrocinios",
    "Copy": "Copiar",

    // Registration page
    "Membership Registration": "Inscripción de membresía",
    "Fill out the form below to join the TSCFG family. Our team will contact you soon with the next steps.": "Llena el siguiente formulario para unirte a la familia TSCFG. Nuestro equipo se pondrá en contacto contigo pronto con los siguientes pasos.",
    "Select Membership": "Elige tu membresía",
    "-- Choose an option --": "-- Elige una opción --",
    "Sponsor": "Patrocinador",
    "Full Name": "Nombre completo",
    "First and Last Name": "Nombre y apellido",
    "Date of Birth": "Fecha de nacimiento",
    "Phone Number": "Número de teléfono",
    "Email Address": "Correo electrónico",
    "your@email.com": "tu@correo.com",
    "I agree to the": "Acepto los",
    "TSCFG Terms and Conditions": "Términos y Condiciones de TSCFG",
    "and understand that this registration is subject to review and availability.": "y entiendo que esta inscripción está sujeta a revisión y disponibilidad.",
    "Submit Registration": "Enviar inscripción",
    "Registration Received!": "¡Inscripción recibida!",
    "Thank you for your interest in TSCFG. We have received your information and a representative will contact you within 24-48 hours via email or phone.": "Gracias por tu interés en TSCFG. Recibimos tu información y un representante se comunicará contigo en un plazo de 24 a 48 horas por correo electrónico o por teléfono.",
    "Back to Home": "Volver al inicio",

    // Terms page
    "Terms & Conditions": "Términos y Condiciones",
    "Effective Date: June 2025": "Fecha de entrada en vigor: junio de 2025",
    "1. Membership": "1. Membresía",
    "Participation in THE SOUTHERN CALIFORNIA FOOTBALLING GROUP is voluntary and subject to acceptance by club management. The club reserves the right to suspend or remove any participant whose behavior negatively impacts the club, its players, staff, or reputation.": "La participación en THE SOUTHERN CALIFORNIA FOOTBALLING GROUP es voluntaria y está sujeta a la aceptación de la dirección del club. El club se reserva el derecho de suspender o dar de baja a cualquier participante cuyo comportamiento afecte negativamente al club, a sus jugadores, a su personal o a su reputación.",
    "2. Fees and Payments": "2. Cuotas y pagos",
    "All fees must be paid by the stated due date unless otherwise agreed in writing. Fees are generally non-refundable except in cases approved by club management.": "Todas las cuotas deben pagarse en la fecha de vencimiento indicada, salvo que se acuerde otra cosa por escrito. Por lo general, las cuotas no son reembolsables, excepto en los casos aprobados por la dirección del club.",
    "3. Player Conduct": "3. Conducta de los jugadores",
    "All players are expected to:": "Se espera que todos los jugadores:",
    "Show respect to teammates, coaches, opponents, officials, and spectators.": "Muestren respeto a sus compañeros, entrenadores, rivales, árbitros y espectadores.",
    "Follow instructions from club staff.": "Sigan las indicaciones del personal del club.",
    "Refrain from abusive language, bullying, discrimination, or misconduct.": "Se abstengan de usar lenguaje ofensivo, acosar, discriminar o tener mala conducta.",
    "Represent the club in a positive manner both in person and online.": "Representen al club de manera positiva, tanto en persona como en internet.",
    "4. Attendance": "4. Asistencia",
    "Players should attend scheduled training sessions and matches whenever possible. If a player cannot attend, they should notify a coach or club representative as soon as practical.": "Los jugadores deben asistir a los entrenamientos y partidos programados siempre que sea posible. Si un jugador no puede asistir, debe avisar a un entrenador o representante del club lo antes posible.",
    "5. Health and Safety": "5. Salud y seguridad",
    "Players and parents/guardians are responsible for informing the club of any relevant medical conditions, injuries, or allergies. Participation is at the player’s own risk, and appropriate safety equipment must be worn when required.": "Los jugadores y sus padres o tutores son responsables de informar al club sobre cualquier condición médica, lesión o alergia relevante. La participación es bajo el propio riesgo del jugador, y se debe usar el equipo de protección adecuado cuando se requiera.",
    "6. Photography and Media": "6. Fotografía y medios",
    "The club may take photographs and videos during training sessions, matches, and events for promotional, educational, and social media purposes unless written notice is provided requesting otherwise.": "El club puede tomar fotografías y videos durante entrenamientos, partidos y eventos con fines promocionales, educativos y para redes sociales, salvo que se entregue un aviso por escrito solicitando lo contrario.",
    "7. Liability": "7. Responsabilidad",
    "THE SOUTHERN CALIFORNIA FOOTBALLING GROUP is not responsible for loss, theft, or damage to personal property. Participation in football activities involves inherent risks, and players participate at their own risk to the extent permitted by law.": "THE SOUTHERN CALIFORNIA FOOTBALLING GROUP no se hace responsable por la pérdida, el robo o el daño de pertenencias personales. Participar en actividades de fútbol conlleva riesgos inherentes, y los jugadores participan bajo su propio riesgo en la medida permitida por la ley.",
    "8. Cancellations and Schedule Changes": "8. Cancelaciones y cambios de horario",
    "Training sessions, matches, and events may be modified, postponed, or cancelled due to weather, facility availability, safety concerns, or other circumstances beyond the club’s control.": "Los entrenamientos, partidos y eventos pueden modificarse, posponerse o cancelarse por el clima, la disponibilidad de las instalaciones, motivos de seguridad u otras circunstancias fuera del control del club.",
    "9. Agreement": "9. Aceptación",
    "By registering with or participating in THE SOUTHERN CALIFORNIA FOOTBALLING GROUP activities, players and/or their parents or guardians acknowledge that they have read, understood, and agree to these Terms & Conditions.": "Al inscribirse o participar en las actividades de THE SOUTHERN CALIFORNIA FOOTBALLING GROUP, los jugadores y/o sus padres o tutores reconocen que han leído, entendido y aceptado estos Términos y Condiciones.",
    "Ready to join the family?": "¿Listo para unirte a la familia?",
    "Return to Registration": "Volver a la inscripción"
  };

  // Text that is built with numbers in it.
  var PATTERNS = [
    [/^(\d+) of (\d+)$/, '$1 de $2'],
    [/^Show photo (\d+)$/, 'Mostrar foto $1']
  ];

  var ATTRS = ['alt', 'aria-label', 'placeholder', 'title'];
  var KEY = 'tscfg-lang';
  var html = document.documentElement;
  var origText = new WeakMap();   // text node -> original English
  var origAttr = new WeakMap();   // element -> { attr: original English }
  var origTitle = document.title;
  var lang = 'en';

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function toEs(en) {
    var k = norm(en);
    if (!k) return null;
    if (Object.prototype.hasOwnProperty.call(ES, k)) return ES[k];
    for (var i = 0; i < PATTERNS.length; i++) {
      if (PATTERNS[i][0].test(k)) return k.replace(PATTERNS[i][0], PATTERNS[i][1]);
    }
    return null;
  }
  function skip(el) {
    return !el || el.closest('script, style, noscript, [translate="no"], .lang-toggle');
  }

  function doText(node) {
    if (skip(node.parentElement)) return;
    if (!origText.has(node)) origText.set(node, node.data);
    var en = origText.get(node);
    if (lang === 'en') { if (node.data !== en) node.data = en; return; }
    var es = toEs(en);
    if (es === null) return;
    var lead = en.match(/^\s*/)[0], trail = en.match(/\s*$/)[0];
    node.data = lead + es + trail;
  }
  function doAttrs(el) {
    if (skip(el)) return;
    var saved = origAttr.get(el);
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      if (!saved) { saved = {}; origAttr.set(el, saved); }
      if (!(a in saved)) saved[a] = el.getAttribute(a);
      var v = lang === 'en' ? saved[a] : (toEs(saved[a]) || saved[a]);
      if (el.getAttribute(a) !== v) el.setAttribute(a, v);
    }
  }
  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    doAttrs(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    var n;
    while ((n = tw.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
  }

  // The button: shows the language you can switch to, written in that language.
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lang-toggle';
  btn.innerHTML = '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2.5 12h19M12 2.5c2.6 2.7 3.9 5.9 3.9 9.5s-1.3 6.8-3.9 9.5M12 2.5C9.4 5.2 8.1 8.4 8.1 12s1.3 6.8 3.9 9.5" fill="none" stroke="currentColor" stroke-width="2"/></svg><span></span>';
  var label = btn.querySelector('span');

  function render() {
    if (lang === 'es') { label.textContent = 'English'; label.lang = 'en'; btn.title = 'View this site in English'; }
    else { label.textContent = 'Español'; label.lang = 'es'; btn.title = 'Ver este sitio en español'; }
  }

  function apply(next) {
    lang = next;
    html.lang = lang;
    document.title = lang === 'es' ? (toEs(origTitle) || origTitle) : origTitle;
    walk(document.body);
    render();
  }

  btn.addEventListener('click', function () {
    var next = lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem(KEY, next); } catch (e) {}
    apply(next);
  });

  function placeButton() {
    var links = document.querySelector('.nav .nav-links');
    if (links) {
      var reg = links.querySelector('.pill');
      links.insertBefore(btn, reg || null);
    } else {
      var bar = document.querySelector('.nav .container');
      if (bar) bar.appendChild(btn);
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  // A link like tscfg.com/?lang=es opens the site in Spanish (handy for sharing).
  var q = /[?&]lang=(es|en)\b/.exec(location.search);
  if (q) { saved = q[1]; try { localStorage.setItem(KEY, saved); } catch (e) {} }
  placeButton();
  apply(saved === 'es' ? 'es' : 'en');
  html.classList.remove('lang-loading');

  // Matches, news and galleries load after the page: translate them as they arrive.
  new MutationObserver(function (list) {
    if (lang !== 'es') return;
    list.forEach(function (m) { m.addedNodes.forEach(walk); });
  }).observe(document.body, { childList: true, subtree: true });
})();
