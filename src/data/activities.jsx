import marinelandPalafolls from '../assets/activNaturePictures/Exhibiciones.webp'
import waterWorld from '../assets/activNaturePictures/actividades.webp'
import activNatura from '../assets/activNaturePictures/Arboles.webp'
import omnoPark from '../assets/activNaturePictures/Zona-kids.webp'
import karting from '../assets/activNaturePictures/karting-club.webp'
import bowling from '../assets/activNaturePictures/bowling.webp'


export const activities = [
    {
        id: "marineland",
        name: "Marineland Catalunya",
        image: marinelandPalafolls,
        description: {
            es: "Situado en Palafolls, a tan solo 14 minutos en coche de nuestro alojamiento, Marineland combina un parque acuático y un zoológico marino. Podéis disfrutar de emocionantes toboganes, piscinas, zonas de juegos acuáticos para los más pequeños y fascinantes exhibiciones de delfines y leones marinos. Un lugar ideal para pasar un día refrescante y divertido en familia durante vuestras vacaciones.",
            en: "Located in Palafolls, just a 14-minute drive from our accommodation, Marineland combines a water park and a marine zoo. You can enjoy exciting water slides, swimming pools, water play areas for younger children and fascinating dolphin and sea lion presentations. An ideal place to spend a refreshing and fun-filled day with the whole family during your holidays.",
            fr: "Situé à Palafolls, à seulement 14 minutes en voiture de notre hébergement, Marineland combine un parc aquatique et un parc zoologique marin. Vous pourrez profiter de toboggans aquatiques sensationnels, de piscines, d'espaces de jeux aquatiques pour les plus petits et de fascinants spectacles de dauphins et d'otaries. Un endroit idéal pour passer une journée rafraîchissante et divertissante en famille pendant vos vacances."
        },
        recommended: true,
        website: "https://www.marineland.es/catalunya/",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Marineland+Catalunya%2C+Palafolls%2C+Spain"
    },
    {
        id: "activ-natura",
        name: "Activ Natura",
        image: activNatura,
        description: {
            es: "Situado en Santa Susanna, a tan solo 9 minutos en coche de nuestro alojamiento, Activ Natura es un parque de aventuras rodeado de naturaleza. Podéis disfrutar de circuitos entre árboles, tirolinas, puentes colgantes, juegos de láser combat, escape games al aire libre y fútbol golf. Una excelente opción para compartir experiencias emocionantes en familia o con amigos. Os recomendamos reservar con antelación.",
            en: "Located in Santa Susanna, just a 9-minute drive from our accommodation, Activ Natura is an adventure park surrounded by nature. You can enjoy treetop adventure courses, zip lines, suspension bridges, laser tag, outdoor escape games and football golf. An excellent opportunity to share exciting experiences with family or friends. We recommend booking in advance.",
            fr: "Situé à Santa Susanna, à seulement 9 minutes en voiture de notre hébergement, Activ Natura est un parc d'aventure en pleine nature. Vous pourrez profiter de parcours dans les arbres, de tyroliennes, de ponts suspendus, de laser game, de jeux d'évasion en plein air et de footgolf. Une excellente occasion de vivre des expériences passionnantes en famille ou entre amis. Nous vous recommandons de réserver à l'avance."
        },
        recommended: true,
        website: "https://www.activnatura.com/",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Activ+Natura%2C+Santa+Susanna%2C+Spain"
    },
    {
        id: "omno-park",
        name: "Omno Park",
        image: omnoPark,
        description: {
            es: "Situado en Lloret de Mar, Omno Park es un parque de ocio y aventura al aire libre con actividades para todas las edades. Los más pequeños pueden disfrutar de hinchables, piscinas, juegos de agua y parques de bolas, mientras que los mayores encontrarán circuitos entre árboles, tirolinas, láser tag, minigolf y triciclos de derrape. Un lugar perfecto para divertiros en familia rodeados de naturaleza.",
            en: "Located in Lloret de Mar, Omno Park is an outdoor leisure and adventure park offering activities for all ages. Younger children can enjoy inflatables, swimming pools, water games and ball pits, while older visitors will find treetop adventure courses, zip lines, laser tag, mini golf and drift trikes. A perfect place to have fun with the whole family surrounded by nature.",
            fr: "Situé à Lloret de Mar, Omno Park est un parc de loisirs et d'aventure en plein air proposant des activités pour tous les âges. Les plus petits pourront profiter de structures gonflables, de piscines, de jeux d'eau et de piscines à balles, tandis que les plus grands découvriront des parcours dans les arbres, des tyroliennes, du laser game, du minigolf et des tricycles de drift. Un endroit idéal pour s'amuser en famille au cœur de la nature."
        },
        recommended: false,
        website: "https://omnopark.com/",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Omno+Park%2C+Lloret+de+Mar%2C+Spain"
    },
    {
        id: "water-world",
        name: "Water World",
        image: waterWorld,
        description: {
            es: "Situado en Lloret de Mar, Water World es uno de los parques acuáticos más grandes de la Costa Brava. Podéis disfrutar de espectaculares toboganes, piscinas de olas, rápidos y emocionantes atracciones para los más atrevidos. El parque también dispone de zonas infantiles, piscinas familiares y amplios espacios verdes donde descansar. Una excelente opción para pasar un día lleno de diversión en familia.",
            en: "Located in Lloret de Mar, Water World is one of the largest water parks on the Costa Brava. You can enjoy spectacular water slides, wave pools, rapids and thrilling attractions for the more adventurous. The park also features children's play areas, family pools and spacious green areas where you can relax. An excellent choice for a fun-filled family day out.",
            fr: "Situé à Lloret de Mar, Water World est l'un des plus grands parcs aquatiques de la Costa Brava. Vous pourrez profiter de toboggans spectaculaires, de piscines à vagues, de rapides et d'attractions à sensations fortes. Le parc dispose également d'espaces de jeux pour enfants, de piscines familiales et de vastes espaces verts pour vous détendre. Une excellente option pour passer une journée divertissante en famille."
        },
        recommended: false,
        website: "https://waterworld.es/",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Water+World%2C+Lloret+de+Mar%2C+Spain"
    },        
    {
        id: "karting-blanes",
        name: "Karting Club Blanes",
        image: karting,
        description: {
            es: "Situado en Blanes, este karting es una excelente opción para los amantes de la velocidad y la competición. Dispone de dos circuitos y diferentes tipos de karts adaptados a la edad y experiencia de cada conductor. Los niños pueden conducir desde los 5 años en el circuito infantil. También encontraréis un bar con terraza desde donde podréis disfrutar de las carreras.",
            en: "Located in Blanes, this karting centre is an excellent choice for speed and racing enthusiasts. It features two tracks and different types of karts suited to each driver's age and experience. Children aged 5 and over can drive on the dedicated children's track. There is also a bar with a terrace where you can relax and watch the races.",
            fr: "Situé à Blanes, ce karting est une excellente option pour les amateurs de vitesse et de compétition. Il dispose de deux circuits et de différents types de karts adaptés à l'âge et à l'expérience de chaque pilote. Les enfants peuvent conduire dès 5 ans sur le circuit réservé aux plus petits. Vous trouverez également un bar avec terrasse pour profiter des courses."
        },
        recommended: false,
        website: "https://www.kartingblanes.com/",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Karting+Club+Blanes%2C+Blanes%2C+Spain"
    },
    {
        id: "bowling-center-blanes",
        name: "Bowling Center Blanes",
        image: bowling,
        description: {
            es: "Situado en Blanes, Bowling Center es un centro de ocio ideal para disfrutar en familia o con amigos. Dispone de 12 pistas de bolos, una zona recreativa con billar, futbolín y air hockey, además de un parque infantil de más de 400 m² con hinchables, toboganes, camas elásticas y piscina de bolas. También cuenta con una cafetería. Una excelente alternativa para los días de lluvia.",
            en: "Located in Blanes, Bowling Center is a leisure centre perfect for spending time with family or friends. It features 12 bowling lanes, an arcade area with pool tables, table football and air hockey, as well as a children's indoor playground of over 400 m² with inflatables, slides, trampolines and a ball pit. There is also a café. An excellent alternative for rainy days.",
            fr: "Situé à Blanes, Bowling Center est un centre de loisirs idéal pour passer du temps en famille ou entre amis. Il dispose de 12 pistes de bowling, d'un espace de jeux avec billard, baby-foot et air hockey, ainsi que d'une aire de jeux intérieure de plus de 400 m² avec structures gonflables, toboggans, trampolines et piscine à balles. Une cafétéria est également disponible. Une excellente alternative pour les jours de pluie."
        },
        recommended: false,
        website: "https://www.bowlingcenterblanes.com/es",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Bowling+Center+Blanes%2C+Blanes%2C+Spain"
    },
];
