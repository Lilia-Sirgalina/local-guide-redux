

const catalunya = {
    name: "Plaça de Catalunya",
    url: "https://www.google.com/maps/search/?api=1&query=Plaça+de+Catalunya+Barcelona"
};
const rambla = { name: "La Rambla", url: "https://www.google.com/maps/search/?api=1&query=La+Rambla+Barcelona" };
const reial = { name: "Plaça Reial", url: "https://www.google.com/maps/search/?api=1&query=Plaça+Reial+Barcelona" };
const portVell = { name: "Port Vell", url: "https://www.portvellbcn.cat/" };
const boqueria = {
    name: { es: "Mercado de la Boquería", en: "La Boqueria Market", fr: "Marché de la Boqueria" },
    url: "https://www.boqueria.barcelona/"
};
const columbus = {
    name: { es: "Monumento a Colón", en: "Columbus Monument", fr: "Monument à Christophe Colomb" },
    url: "https://www.google.com/maps/search/?api=1&query=Monumento+a+Colón+Barcelona"
};
const aquarium = {
    name: { es: "Aquàrium de Barcelona", en: "Barcelona Aquarium", fr: "Aquarium de Barcelone" },
    url: "https://www.aquariumbcn.com/"
};
const basilica = {
    name: { es: "Basílica de Santa Maria del Mar", en: "Basilica of Santa Maria del Mar", fr: "Basilique Santa Maria del Mar" },
    url: "https://www.santamariadelmar.barcelona/"
};
const cathedral = {
    name: { es: "Catedral de Barcelona", en: "Barcelona Cathedral", fr: "Cathédrale de Barcelone" },
    url: "https://catedralbcn.org/"
};
const gothicQuarter = {
    name: { es: "Barrio Gótico", en: "Gothic Quarter", fr: "Quartier gothique" },
    url: "https://www.google.com/maps/search/?api=1&query=Barri+Gòtic+Barcelona"
};

export const barcelonaExcursions = [
    {
        id: "bus-turistic",
        name: {
            es: "Descubrid Barcelona en Bus Turístic",
            en: "Discover Barcelona by Tourist Bus",
            fr: "Découvrez Barcelone en bus touristique"
        },
        image: null,
        description: {
            es: "El Barcelona Bus Turístic permite descubrir los lugares más emblemáticos de la ciudad cómodamente y a vuestro propio ritmo.\n\nAmbas rutas tienen parada en la plaza de Cataluña, donde encontraréis un aparcamiento subterráneo para dejar el coche. Os recomendamos elegir una de las dos rutas según vuestros intereses y disfrutar del recorrido sin prisas.",
            en: "Barcelona Bus Turístic lets you explore the city’s most iconic sights in comfort and at your own pace.\n\nBoth routes stop at Plaça de Catalunya, where you can leave your car in the underground car park. We recommend choosing the route that interests you most and taking your time to enjoy the ride.",
            fr: "Le Barcelona Bus Turístic vous permet de découvrir les sites emblématiques de la ville à votre rythme, confortablement installé.\n\nLes deux circuits s’arrêtent à la plaça de Catalunya, où vous pourrez laisser votre voiture dans un parking souterrain. Nous vous conseillons de choisir le circuit qui vous intéresse le plus et de prendre le temps de profiter du trajet."
        },
        routes: [
            {
                name: {
                    es: "Ruta Azul – Modernismo y arquitectura",
                    en: "Blue Route – Modernism and Architecture",
                    fr: "Circuit bleu – Modernisme et architecture"
                },
                url: "https://www.barcelonabusturistic.cat/es/ruta-azul"
            },
            {
                name: {
                    es: "Ruta Roja – Montjuïc y el Mediterráneo",
                    en: "Red Route – Montjuïc and the Mediterranean",
                    fr: "Circuit rouge – Montjuïc et la Méditerranée"
                },
                url: "https://www.barcelonabusturistic.cat/es/ruta-roja"
            }
        ],
        practicalInfo: {
            es: [
                "Un mismo billete permite utilizar las dos rutas.",
                "Podéis subir y bajar tantas veces como queráis durante la validez del billete.",
                "Cada ruta completa dura aproximadamente dos horas, sin contar las visitas.",
                "Los autobuses pasan cada 10–25 minutos, según la temporada.",
                "Disponen de audioguías en varios idiomas.",
                "La compra anticipada del billete es recomendable, aunque no obligatoria."
            ],
            en: [
                "One ticket covers both routes.",
                "You can hop on and off as often as you like while your ticket is valid.",
                "Each full route takes about two hours, excluding sightseeing stops.",
                "Buses run every 10–25 minutes, depending on the season.",
                "Audio guides are available in several languages.",
                "Buying your ticket in advance is recommended but optional."
            ],
            fr: [
                "Un seul billet donne accès aux deux circuits.",
                "Vous pouvez monter et descendre aussi souvent que vous le souhaitez pendant la durée de validité du billet.",
                "Chaque circuit complet dure environ deux heures, hors visites.",
                "Les bus passent toutes les 10 à 25 minutes selon la saison.",
                "Des audioguides sont disponibles en plusieurs langues.",
                "L’achat du billet à l’avance est conseillé, mais facultatif."
            ]
        },
        warning: {
            es: "las entradas a los monumentos no están incluidas en el billete del autobús.",
            en: "admission to monuments is not included in the bus ticket.",
            fr: "les entrées aux monuments ne sont pas comprises dans le billet de bus."
        },
        website: {
            name: {
                es: "Web oficial y compra de billetes",
                en: "Official website and tickets",
                fr: "Site officiel et achat de billets"
            },
            url: "https://www.barcelonabusturistic.cat/es"
        }
    },
    {
        id: "historic-barcelona",
        name: {
            es: "Barcelona histórica: de Las Ramblas al Mediterráneo",
            en: "Historic Barcelona: From Las Ramblas to the Mediterranean",
            fr: "Barcelone historique : des Ramblas à la Méditerranée"
        },
        image: null,
        itinerary: [
            {
                title: { es: "Ruta de la mañana", en: "Morning route", fr: "Itinéraire du matin" },
                content: [
                    catalunya, " → ", rambla, { es: " y ", en: " and ", fr: " et " }, boqueria,
                    " → ", reial, { es: " y ", en: " and ", fr: " et " }, columbus,
                    " → ", portVell, { es: " y ", en: " and ", fr: " et " }, aquarium, "."
                ]
            },
            {
                title: { es: "Pausa para comer", en: "Lunch break", fr: "Pause déjeuner" },
                content: [{
                    es: "Comida en un restaurante del barrio del Born.",
                    en: "Lunch at a restaurant in the El Born neighbourhood.",
                    fr: "Déjeuner dans un restaurant du quartier du Born."
                }]
            },
            {
                title: { es: "Ruta de la tarde", en: "Afternoon route", fr: "Itinéraire de l’après-midi" },
                content: [
                    basilica, " → ", cathedral, { es: " y ", en: " and ", fr: " et " }, gothicQuarter,
                    { es: " → Regreso a ", en: " → Return to ", fr: " → Retour à " }, catalunya, "."
                ]
            }
        ],
        practicalInfo: {
            es: [
                "La mayor parte del recorrido es gratuito.",
                "El recorrido principal a pie es de aproximadamente 5 km.",
                "La entrada al Aquàrium es de pago.",
                "Las visitas turísticas al interior de la catedral y de la basílica pueden ser de pago.",
                "El mercado de la Boquería abre habitualmente de lunes a sábado y permanece cerrado los domingos.",
                "Vigilad vuestras pertenencias en las zonas más concurridas."
            ],
            en: [
                "Most of the route is free to explore.",
                "The main walking route is about 5 km long.",
                "There is an admission fee for the aquarium.",
                "The cathedral and basilica may charge tourists to visit their interiors.",
                "La Boqueria Market is usually open Monday to Saturday and closed on Sundays.",
                "Keep an eye on your belongings in crowded areas."
            ],
            fr: [
                "La majeure partie du parcours est gratuite.",
                "Le parcours principal à pied fait environ 5 km.",
                "L’entrée à l’aquarium est payante.",
                "Les visites touristiques de l’intérieur de la cathédrale et de la basilique peuvent être payantes.",
                "Le marché de la Boqueria est généralement ouvert du lundi au samedi et fermé le dimanche.",
                "Surveillez vos affaires dans les endroits très fréquentés."
            ]
        }
    },
    {
        id: "gaudi-barcelona",
        name: {
            es: "La Barcelona de Gaudí",
            en: "Gaudí’s Barcelona",
            fr: "La Barcelone de Gaudí"
        },
        image: null,
        description: {
            es: "Podéis dejar el coche en alguno de los numerosos aparcamientos situados cerca de la primera o de la última visita de vuestro itinerario.",
            en: "You can leave your car in one of the many car parks near the first or last stop on your itinerary.",
            fr: "Vous pouvez laisser votre voiture dans l’un des nombreux parkings situés près de la première ou de la dernière étape de votre itinéraire."
        },
        itinerary: [
            {
                title: { es: "Ruta de la mañana", en: "Morning route", fr: "Itinéraire du matin" },
                content: [
                    { name: "Casa Batlló", url: "https://www.casabatllo.es/" },
                    " → ",
                    { name: "Casa Milà (La Pedrera)", url: "https://www.lapedrera.com/" },
                    {
                        es: " → Traslado a la Sagrada Família.",
                        en: " → Travel to the Sagrada Família.",
                        fr: " → Trajet jusqu’à la Sagrada Família."
                    }
                ],
                transfer: {
                    es: "Desde la estación de metro Diagonal, tomad la línea L5 en dirección a Vall d’Hebron y bajad en la estación Sagrada Família. También podéis realizar este trayecto en taxi.",
                    en: "From Diagonal metro station, take line L5 towards Vall d’Hebron and get off at Sagrada Família. You can also take a taxi.",
                    fr: "À la station de métro Diagonal, prenez la ligne L5 en direction de Vall d’Hebron et descendez à la station Sagrada Família. Vous pouvez aussi faire ce trajet en taxi."
                }
            },
            {
                title: { es: "Pausa para comer", en: "Lunch break", fr: "Pause déjeuner" },
                content: [{
                    es: "Comida en uno de los numerosos restaurantes situados en los alrededores de la Sagrada Família.",
                    en: "Have lunch at one of the many restaurants near the Sagrada Família.",
                    fr: "Déjeunez dans l’un des nombreux restaurants autour de la Sagrada Família."
                }]
            },
            {
                title: { es: "Ruta de la tarde", en: "Afternoon route", fr: "Itinéraire de l’après-midi" },
                content: [
                    { name: "Sagrada Família", url: "https://sagradafamilia.org/" },
                    " → ",
                    { name: "Park Güell", url: "https://parkguell.barcelona/" },
                    "."
                ],
                transfer: {
                    es: "Recomendamos realizar el traslado desde la Sagrada Família hasta el Park Güell en taxi.",
                    en: "We recommend taking a taxi from the Sagrada Família to Park Güell.",
                    fr: "Nous vous conseillons de prendre un taxi pour aller de la Sagrada Família au Park Güell."
                }
            }
        ],
        practicalInfo: {
            es: [
                "Es muy recomendable reservar con antelación las entradas para todos los monumentos, especialmente la Sagrada Família y el Park Güell.",
                "Organizad los horarios de las reservas dejando suficiente tiempo para los desplazamientos.",
                "Si viajáis con niños, recomendamos visitar el interior de la Casa Batlló y admirar La Pedrera únicamente desde el exterior.",
                "Consultad los horarios de cierre del Park Güell, especialmente durante los meses de invierno.",
                "Todas las visitas turísticas al interior de los monumentos y al Park Güell son de pago."
            ],
            en: [
                "We strongly recommend booking tickets for all four sites in advance, especially the Sagrada Família and Park Güell.",
                "Allow enough time to travel between sites when choosing your entry times.",
                "If you’re travelling with children, we recommend visiting the inside of Casa Batlló and admiring La Pedrera from the outside only.",
                "Check what time Park Güell closes, especially in winter.",
                "Admission fees apply to Park Güell and all tourist visits inside the buildings."
            ],
            fr: [
                "Il est vivement conseillé de réserver vos billets à l’avance pour les quatre sites, en particulier la Sagrada Família et le Park Güell.",
                "Prévoyez suffisamment de temps pour les trajets entre les visites lorsque vous réservez vos créneaux.",
                "Si vous voyagez avec des enfants, nous vous conseillons de visiter l’intérieur de la Casa Batlló et d’admirer La Pedrera uniquement de l’extérieur.",
                "Vérifiez les horaires de fermeture du Park Güell, surtout en hiver.",
                "L’entrée au Park Güell et toutes les visites touristiques à l’intérieur des monuments sont payantes."
            ]
        }
    },
]
