import sagradaFamilia from '../assets/barcelonaPictures/historia-sagrada-familia.jpg'
import parkGuell from '../assets/barcelonaPictures/park-guell.webp'
import laRambla from '../assets/barcelonaPictures/la-rambla.jpeg'
import casaBatlloMila from '../assets/barcelonaPictures/casa-batllo-mila.webp'
import catedralBarcelona from '../assets/barcelonaPictures/Catedral-de-Barcelona.webp'
import arcDeTriomf from '../assets/barcelonaPictures/arc-triomf.jpg'
import zoo from '../assets/barcelonaPictures/barcelona-zoo.webp'
import palauNacional from '../assets/barcelonaPictures/Magic-Fountain-Barcelona.avif'
import basilica from '../assets/barcelonaPictures/basilica.jpg'
import acuarium from '../assets/barcelonaPictures/AQUARIUM.webp'
import cosmoCaixa from '../assets/barcelonaPictures/CosmoCaixa.webp'
import telefericoMontjuic from '../assets/barcelonaPictures/telefericoMontjuic.avif'
import tibidabo from '../assets/barcelonaPictures/tibidabo.avif'
import campNou from '../assets/barcelonaPictures/camp-nou.webp'


export const barcelona = [
    {
        id: "sagrada-familia",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Bas%C3%ADlica+de+la+Sagrada+Fam%C3%ADlia%2C+Barcelona%2C+Spain",
        name: "Sagrada Familia",
        image: sagradaFamilia,
        description: {
            es: "La Sagrada Familia, obra maestra del arquitecto Antoni Gaudí, es el monumento más emblemático de Barcelona. Esta impresionante basílica sorprende por sus espectaculares torres, sus fachadas llenas de simbolismo y su interior inspirado en la naturaleza, donde la luz atraviesa las coloridas vidrieras creando un ambiente mágico. Es una visita imprescindible para descubrir la esencia del modernismo catalán.",
            en: "The Sagrada Família, a masterpiece by architect Antoni Gaudí, is Barcelona's most iconic landmark. This impressive basilica amazes visitors with its spectacular towers, symbolic façades and nature-inspired interior, where light shines through colorful stained-glass windows, creating a magical atmosphere. It is a must-see attraction for anyone wishing to discover the essence of Catalan Modernism.",
            fr: "La Sagrada Família, chef-d’œuvre de l’architecte Antoni Gaudí, est le monument le plus emblématique de Barcelone. Cette impressionnante basilique émerveille par ses tours spectaculaires, ses façades riches en symboles et son intérieur inspiré de la nature, où la lumière traverse les vitraux colorés, créant une atmosphère magique. Une visite incontournable pour découvrir l’essence du modernisme catalan."
        },
        advanceBooking: true,
        free: false,
        architectureCulture: true,
        parksViewpoints: false,
        kidsFriendly: false,
        websites: [
            {
                name: "Sagrada Familia",
                url: "https://sagradafamilia.org/"
            }
        ]    
    },
    {
        id: "park-guell",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Park+G%C3%BCell%2C+Barcelona%2C+Spain",
        name: "Parque Güell",
        image: parkGuell,
        description: {
            es: "El Parque Güell, diseñado por Antoni Gaudí y declarado Patrimonio Mundial por la UNESCO, es uno de los lugares más singulares de Barcelona. Sus coloridos mosaicos, la famosa salamandra, las formas arquitectónicas inspiradas en la naturaleza y sus impresionantes vistas panorámicas de la ciudad crean un escenario de cuento. Un lugar perfecto para pasear, hacer fotografías y disfrutar en familia.",
            en: "Park Güell, designed by Antoni Gaudí and declared a UNESCO World Heritage Site, is one of Barcelona's most unique attractions. Its colorful mosaics, famous salamander, nature-inspired architecture and breathtaking panoramic views of the city create a fairy-tale setting. It is a perfect place to stroll, take photographs and enjoy time with the whole family.",
            fr: "Le Park Güell, conçu par Antoni Gaudí et inscrit au patrimoine mondial de l’UNESCO, est l’un des lieux les plus singuliers de Barcelone. Ses mosaïques colorées, sa célèbre salamandre, ses formes architecturales inspirées de la nature et ses magnifiques vues panoramiques sur la ville créent un décor féerique. Un endroit idéal pour se promener, prendre des photos et profiter d’un moment en famille."
        },
        advanceBooking: true,
        free: false,
        architectureCulture: true,
        parksViewpoints: true,
        kidsFriendly: true,
        websites: [
            {
                name: "Parque Güell",
                url: "https://parkguell.barcelona/"
            }
        ]
        
    },
    {
        id: "rambla-boqueria",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Mercat+de+la+Boqueria%2C+La+Rambla%2C+Barcelona%2C+Spain",
        name: "La Rambla y el Mercado de la Boquería",
        image: laRambla,
        description: {
            es: "La Rambla, el paseo más emblemático de Barcelona, conecta la plaza de Cataluña con el mar, donde se alza el monumento a Cristóbal Colón. Disfrutad de sus terrazas, edificios históricos y ambiente animado. Durante el recorrido, visitad el famoso mercado de la Boquería, donde encontraréis frutas exóticas, productos locales, tapas y una gran variedad de especialidades gastronómicas.",
            en: "La Rambla, Barcelona's most iconic boulevard, connects Plaça de Catalunya with the seafront, where the Christopher Columbus Monument stands. Enjoy its outdoor cafés, historic buildings and lively atmosphere. Along the way, visit the famous Boqueria Market, where you'll find exotic fruits, local products, tapas and a wide variety of culinary specialties.",
            fr: "La Rambla, la promenade la plus emblématique de Barcelone, relie la place de Catalogne au bord de mer, où se dresse le monument à Christophe Colomb. Profitez de ses terrasses, de ses bâtiments historiques et de son ambiance animée. En chemin, visitez le célèbre marché de la Boquería, où vous trouverez des fruits exotiques, des produits locaux, des tapas et une grande variété de spécialités gastronomiques."
        },
        advanceBooking: false,
        free: true,
        architectureCulture: true,
        parksViewpoints: false,
        kidsFriendly: true,
        websites: [
            {
                name: "la Boquería",
                url: "https://www.boqueria.barcelona/"
            }
        ]        
    },
    {
        id: "casa-batllo-casa-mila",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Casa+Batll%C3%B3%2C+Barcelona%2C+Spain",
        name: "Casa Batlló y Casa Milà (La Pedrera)",
        image: casaBatlloMila,
        description: {
            es: "Situadas en el emblemático paseo de Gracia, la Casa Batlló y la Casa Milà (La Pedrera) son dos obras maestras de Antoni Gaudí, declaradas Patrimonio Mundial por la UNESCO. La primera destaca por su fachada colorida y sus formas inspiradas en la naturaleza, mientras que la segunda sorprende por su fachada ondulante y su espectacular azotea. Ambas se encuentran a unos 7 minutos a pie.",
            en: "Located on the iconic Passeig de Gràcia, Casa Batlló and Casa Milà (La Pedrera) are two masterpieces by Antoni Gaudí, recognized as UNESCO World Heritage Sites. The former stands out for its colorful façade and nature-inspired shapes, while the latter impresses with its undulating façade and spectacular rooftop. The two buildings are approximately a 7-minute walk apart.",
            fr: "Situées sur l’emblématique Passeig de Gràcia, la Casa Batlló et la Casa Milà (La Pedrera) sont deux chefs-d’œuvre d’Antoni Gaudí, inscrits au patrimoine mondial de l’UNESCO. La première se distingue par sa façade colorée et ses formes inspirées de la nature, tandis que la seconde impressionne par sa façade ondulante et son spectaculaire toit-terrasse. Les deux bâtiments se trouvent à environ 7 minutes à pied l’un de l’autre."
        },
        advanceBooking: true,
        free: false,
        architectureCulture: true,
        parksViewpoints: false,
        kidsFriendly: false,
        websites: [
            {
                name: "Casa Batlló",
                url: "https://www.casabatllo.es/"
            },
            {
                name: "Casa Milà",
                url: "https://www.lapedrera.com/"
            }
        ]
    },
    {
        id: "barri-gotic-catedral",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Catedral+de+Barcelona%2C+Barcelona%2C+Spain",
        name: "Barrio Gótico y Catedral de Barcelona",
        image: catedralBarcelona,
        description: {
            es: "Descubrid el corazón histórico de Barcelona, un laberinto de calles medievales, plazas llenas de encanto y edificios centenarios. Comenzad visitando la impresionante Catedral de Barcelona y continuad por la calle del Obispo, pasando bajo su famoso puente neogótico hasta la plaza de San Jaime. Terminad el recorrido en la encantadora plaza de San Felipe Neri. El trayecto dura unos 7 minutos a pie.",
            en: "Discover Barcelona's historic heart, a maze of medieval streets, charming squares and centuries-old buildings. Start by visiting the impressive Barcelona Cathedral, then follow Carrer del Bisbe, passing beneath its famous neo-Gothic bridge towards Plaça de Sant Jaume. Finish your walk in the charming Plaça de Sant Felip Neri. The walking route takes approximately 7 minutes.",
            fr: "Découvrez le cœur historique de Barcelone, un labyrinthe de ruelles médiévales, de places pleines de charme et de bâtiments centenaires. Commencez par visiter l’impressionnante cathédrale de Barcelone, puis empruntez le carrer del Bisbe, en passant sous son célèbre pont néogothique jusqu’à la place Sant Jaume. Terminez votre promenade sur la charmante place Sant Felip Neri. Le trajet dure environ 7 minutes à pied."
        },
        advanceBooking: true,
        free: false,
        architectureCulture: true,
        parksViewpoints: false,
        kidsFriendly: false,
        websites: [
            {
                name: "Catedral de Barcelona",
                url: "https://catedralbcn.org/"
            }
        ]
    },
    {
        id: "ciutadella-arc-triomf",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Parc+de+la+Ciutadella%2C+Barcelona%2C+Spain",
        name: "Parque de la Ciudadela y Arco del Triunfo",
        image: arcDeTriomf,
        description: {
            es: "Comenzad vuestra visita en el Arco del Triunfo, construido para la Exposición Universal de 1888. Desde allí, recorred el paseo de Lluís Companys hasta llegar al Parque de la Ciudadela, a unos 8 minutos a pie. Este precioso parque destaca por su espectacular cascada monumental, su lago, sus esculturas y amplias zonas verdes, ideales para pasear, descansar y disfrutar en familia.",
            en: "Start your visit at the Arc de Triomf, built for the 1888 Universal Exhibition. From there, stroll along Passeig de Lluís Companys to reach Parc de la Ciutadella, approximately 8 minutes away on foot. This beautiful park features a spectacular monumental fountain, a lake, sculptures and spacious green areas, perfect for walking, relaxing and spending time with the family.",
            fr: "Commencez votre visite à l’Arc de Triomf, construit pour l’Exposition universelle de 1888. De là, longez le Passeig de Lluís Companys jusqu’au Parc de la Ciutadella, situé à environ 8 minutes à pied. Ce magnifique parc se distingue par sa cascade monumentale, son lac, ses sculptures et ses vastes espaces verts, idéaux pour se promener, se détendre et profiter d’un moment en famille."
        },
        advanceBooking: false,
        free: true,
        architectureCulture: true,
        parksViewpoints: true,
        kidsFriendly: true,
        websites: [
            {
                name: "Parque de la Ciudadela",
                url: "https://patrimoni.gencat.cat/es/coleccion/la-ciutadella"
            }
        ]
    },
    {
        id: "zoo-barcelona",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Zoo+de+Barcelona%2C+Barcelona%2C+Spain",
        name: "Zoo de Barcelona",
        image: zoo,
        description: {
            es: "Situado en el Parque de la Ciudadela, el Zoo de Barcelona es un destino ideal para disfrutar de un día en familia. Alberga una gran variedad de animales, como jirafas, leones, elefantes, gorilas y reptiles. Además de observar diferentes especies, los visitantes pueden aprender sobre la biodiversidad y la conservación de la naturaleza mientras recorren sus agradables espacios al aire libre.",
            en: "Located in Parc de la Ciutadella, Barcelona Zoo is an ideal destination for a family day out. It is home to a wide variety of animals, including giraffes, lions, elephants, gorillas and reptiles. Besides observing different species, visitors can learn about biodiversity and wildlife conservation while exploring its pleasant outdoor areas.",
            fr: "Situé dans le Parc de la Ciutadella, le Zoo de Barcelone est une destination idéale pour passer une journée en famille. Il abrite une grande variété d’animaux, notamment des girafes, des lions, des éléphants, des gorilles et des reptiles. Les visiteurs peuvent également découvrir la biodiversité et la conservation de la nature tout en profitant de ses agréables espaces en plein air."
        },
        advanceBooking: false,
        free: false,
        architectureCulture: false,
        parksViewpoints: false,
        kidsFriendly: true,
        websites: [
            {
                name: "Zoo de Barcelona",
                url: "https://www.zoobarcelona.cat/"
            }
        ]
    },
    {
        id: "palau-nacional-font-magica",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Museu+Nacional+d%E2%80%99Art+de+Catalunya%2C+Palau+Nacional%2C+Barcelona%2C+Spain",
        name: "Palacio Nacional y Fuente Mágica de Montjuïc",
        image: palauNacional,
        description: {
            es: "El majestuoso Palacio Nacional, construido para la Exposición Internacional de 1929, alberga el Museo Nacional de Arte de Cataluña y ofrece magníficas vistas panorámicas de Barcelona. Tras disfrutar del paisaje, bajad por las escalinatas hasta la Fuente Mágica de Montjuïc, situada a pocos minutos a pie, donde podréis disfrutar de un espectáculo gratuito de agua, luces y música.",
            en: "The majestic Palau Nacional, built for the 1929 International Exhibition, houses the National Art Museum of Catalonia and offers magnificent panoramic views of Barcelona. After enjoying the scenery, walk down the grand stairways to the Magic Fountain of Montjuïc, just a few minutes away, where you can enjoy a free water, light and music show.",
            fr: "Le majestueux Palau Nacional, construit pour l’Exposition internationale de 1929, abrite le Musée national d’art de Catalogne et offre de magnifiques vues panoramiques sur Barcelone. Après avoir admiré le paysage, descendez les grands escaliers jusqu’à la Fontaine magique de Montjuïc, située à quelques minutes à pied, où vous pourrez profiter d’un spectacle gratuit d’eau, de lumières et de musique."
        },
        schedule: {
            url: "https://www.barcelona.cat/es/que-hacer-en-bcn/fuente-magica/horarios-de-la-fuente-magica",
            es: "Consultad previamente los horarios del espectáculo.",
            en: "Check the show schedule in advance.",
            fr: "Consultez les horaires du spectacle à l’avance."
        },
        advanceBooking: false,
        free: true,
        architectureCulture: true,
        parksViewpoints: true,
        kidsFriendly: true,
        websites: [
            {
                name: "Palacio Nacional (MNAC)",
                url: "https://www.museunacional.cat/"
            }
        ]
    },    
    {
        id: "santa-maria-del-mar",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Bas%C3%ADlica+de+Santa+Maria+del+Mar%2C+Barcelona%2C+Spain",
        name: "Basílica de Santa María del Mar",
        image: basilica,
        description: {
            es: "Situada en el encantador barrio del Born, la Basílica de Santa María del Mar es una de las joyas del gótico catalán. Construida en el siglo XIV, sorprende por la elegancia de sus altas columnas, sus hermosas vidrieras y la amplitud de su interior. Conocida popularmente como la Catedral del Mar, está estrechamente vinculada a la historia marítima de Barcelona.",
            en: "Located in the charming El Born neighborhood, the Basilica of Santa Maria del Mar is one of the jewels of Catalan Gothic architecture. Built in the 14th century, it impresses visitors with its elegant tall columns, beautiful stained-glass windows and spacious interior. Popularly known as the Cathedral of the Sea, it is closely linked to Barcelona's maritime history.",
            fr: "Située dans le charmant quartier du Born, la basilique Santa Maria del Mar est l’un des joyaux du gothique catalan. Construite au XIVe siècle, elle impressionne par l’élégance de ses hautes colonnes, ses magnifiques vitraux et l’ampleur de son intérieur. Populairement connue sous le nom de Cathédrale de la mer, elle est étroitement liée à l’histoire maritime de Barcelone."
        },
        advanceBooking: false,
        free: false,
        architectureCulture: true,
        parksViewpoints: false,
        kidsFriendly: false,
        websites: [
            {
                name: "Basílica de Santa María del Mar",
                url: "https://www.santamariadelmar.barcelona/"
            }
        ]
    },
    {
        id: "aquarium-barcelona",
        gps: "https://www.google.com/maps/dir/?api=1&destination=L%E2%80%99Aqu%C3%A0rium+de+Barcelona%2C+Barcelona%2C+Spain",
        name: "Acuario de Barcelona",
        image: acuarium,
        description: {
            es: "Situado en el Port Vell, Acuario de Barcelona ofrece un fascinante viaje al mundo submarino. Su principal atracción es un espectacular túnel transparente de 80 metros que permite observar tiburones, rayas y numerosas especies marinas. Sus acuarios mediterráneos y tropicales, junto con sus espacios educativos e interactivos, convierten la visita en una experiencia inolvidable, especialmente para las familias con niños.",
            en: "Located in Port Vell, Barcelona Aquarium offers a fascinating journey into the underwater world. Its main attraction is a spectacular 80-meter transparent tunnel where visitors can observe sharks, rays and numerous marine species. Its Mediterranean and tropical aquariums, together with educational and interactive areas, make the visit an unforgettable experience, especially for families with children.",
            fr: "Situé dans le Port Vell, L’Aquàrium de Barcelone propose un voyage fascinant dans le monde sous-marin. Son attraction principale est un spectaculaire tunnel transparent de 80 mètres permettant d’observer des requins, des raies et de nombreuses espèces marines. Ses aquariums méditerranéens et tropicaux, ainsi que ses espaces éducatifs et interactifs, offrent une expérience inoubliable, particulièrement aux familles avec enfants."
        },
        advanceBooking: false,
        free: false,
        architectureCulture: false,
        parksViewpoints: false,
        kidsFriendly: true,
        websites: [
            {
                name: "Acuario de Barcelona",
                url: "https://www.aquariumbcn.com/"
            }
        ]
    },
    {
        id: "cosmocaixa",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Museu+de+la+Ci%C3%A8ncia+CosmoCaixa%2C+Barcelona%2C+Spain",
        name: "CosmoCaixa – Museo de la Ciencia",
        image: cosmoCaixa,
        description: {
            es: "CosmoCaixa es un fascinante museo de la ciencia donde grandes y pequeños pueden aprender experimentando. Entre sus principales atractivos destacan el Bosque Inundado, que reproduce un ecosistema de la selva amazónica, el planetario y las numerosas exposiciones interactivas sobre la naturaleza, la física y el universo. Una experiencia educativa y entretenida, ideal para despertar la curiosidad y disfrutar en familia.",
            en: "CosmoCaixa is a fascinating science museum where visitors of all ages can learn through hands-on experiences. Its main attractions include the Flooded Forest, which recreates an Amazon rainforest ecosystem, the planetarium and numerous interactive exhibitions about nature, physics and the universe. An educational and entertaining experience, perfect for inspiring curiosity and spending time with the whole family.",
            fr: "CosmoCaixa est un fascinant musée des sciences où petits et grands peuvent apprendre en expérimentant. Parmi ses principales attractions figurent la Forêt inondée, qui reproduit un écosystème de la forêt amazonienne, le planétarium et de nombreuses expositions interactives consacrées à la nature, à la physique et à l’univers. Une expérience éducative et divertissante, idéale pour éveiller la curiosité et profiter d’un moment en famille."
        },
        advanceBooking: false,
        free: false,
        architectureCulture: true,
        parksViewpoints: false,
        kidsFriendly: true,
        websites: [
            {
                name: "CosmoCaixa",
                url: "https://cosmocaixa.org/"
            }
        ]
    },
    {
        id: "teleferic-castell-montjuic",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Telef%C3%A8ric+de+Montju%C3%AFc%2C+Avinguda+de+Miramar+30%2C+Barcelona%2C+Spain",
        name: "Teleférico y Castillo de Montjuïc",
        image: telefericoMontjuic,
        description: {
            es: "Comenzad vuestra excursión en la estación Parque de Montjuïc del teleférico, situada en la avenida de Miramar, 30, junto a la estación del funicular. Disfrutad de unas espectaculares vistas de Barcelona durante el trayecto hasta el Castillo de Montjuïc. Esta antigua fortaleza militar invita a descubrir la historia de la ciudad y admirar unas magníficas panorámicas del puerto y del Mediterráneo.",
            en: "Start your excursion at the Parc de Montjuïc cable car station, located at Avinguda de Miramar, 30, next to the funicular station. Enjoy spectacular views of Barcelona during the ride to Montjuïc Castle. This former military fortress invites visitors to discover the city's history and admire magnificent panoramic views of the port and the Mediterranean Sea.",
            fr: "Commencez votre excursion à la station Parc de Montjuïc du téléphérique, située au 30, avenue de Miramar, à côté de la station du funiculaire. Profitez de vues spectaculaires sur Barcelone pendant le trajet jusqu’au château de Montjuïc. Cette ancienne forteresse militaire vous invite à découvrir l’histoire de la ville et à admirer de magnifiques panoramas sur le port et la Méditerranée."
        },
        advanceBooking: true,
        free: false,
        architectureCulture: true,
        parksViewpoints: true,
        kidsFriendly: true,
        websites: [
            {
                name: "Teleférico de Montjuïc",
                url: "https://www.telefericdemontjuic.cat/"
            },
            {
                name: "Castillo de Montjuïc",
                url: "https://ajuntament.barcelona.cat/castelldemontjuic/"
            }
        ]
    },
    {
        id: "tibidabo",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Parc+d%E2%80%99Atraccions+Tibidabo%2C+Barcelona%2C+Spain",
        name: "Tibidabo",
        image: tibidabo,
        description: {
            es: "Situado en el punto más alto de la sierra de Collserola, el Tibidabo ofrece unas impresionantes vistas panorámicas de Barcelona. En su cima encontraréis el emblemático Templo Expiatorio del Sagrado Corazón y uno de los parques de atracciones más antiguos de Europa, con su famosa noria y atracciones para todas las edades. Un destino perfecto para disfrutar en familia.",
            en: "Located at the highest point of the Collserola mountain range, Tibidabo offers breathtaking panoramic views of Barcelona. At its summit, you'll find the iconic Temple of the Sacred Heart and one of Europe's oldest amusement parks, featuring its famous Ferris wheel and attractions for all ages. A perfect destination for a family day out.",
            fr: "Situé au point culminant de la chaîne montagneuse de Collserola, le Tibidabo offre des vues panoramiques impressionnantes sur Barcelone. À son sommet se trouvent l’emblématique temple expiatoire du Sacré-Cœur et l’un des plus anciens parcs d’attractions d’Europe, avec sa célèbre grande roue et ses attractions pour tous les âges. Une destination idéale pour profiter d’une journée en famille."
        },
        advanceBooking: true,
        free: false,
        architectureCulture: true,
        parksViewpoints: true,
        kidsFriendly: true,
        websites: [
            {
                name: "Parque de Atracciones del Tibidabo",
                url: "https://tibidabo.cat/"
            },
            {
                name: "Templo del Sagrado Corazón",
                url: "https://tibidabo.salesianos.edu/"
            }
        ]
    },
    {
        id: "camp-nou",
        gps: "https://www.google.com/maps/dir/?api=1&destination=Spotify+Camp+Nou%2C+Barcelona%2C+Spain",
        name: "Spotify Camp Nou y Museo del FC Barcelona",
        image: campNou,
        description: {
            es: "Una visita imprescindible para los amantes del fútbol y los seguidores del FC Barcelona. Descubrid la historia del legendario club, sus trofeos, los momentos más emocionantes de sus grandes jugadores y las experiencias audiovisuales e interactivas del museo. Completad vuestra visita con una experiencia en el emblemático estadio Spotify Camp Nou. Un plan especialmente emocionante para los pequeños aficionados al fútbol.",
            en: "A must-see attraction for football lovers and FC Barcelona fans. Discover the history of the legendary club, its trophies, the most exciting moments of its greatest players and the museum's interactive and audiovisual experiences. Complete your visit with an experience at the iconic Spotify Camp Nou stadium. An especially exciting adventure for young football fans.",
            fr: "Une visite incontournable pour les amateurs de football et les supporters du FC Barcelone. Découvrez l’histoire du club légendaire, ses trophées, les moments les plus marquants de ses grands joueurs et les expériences audiovisuelles et interactives du musée. Complétez votre visite par une expérience dans l’emblématique stade Spotify Camp Nou. Une aventure particulièrement passionnante pour les jeunes amateurs de football."
        },
        advanceBooking: true,
        free: false,
        architectureCulture: true,
        parksViewpoints: false,
        kidsFriendly: true,
        websites: [
            {
                name: "Spotify Camp Nou & Barça Museum",
                url: "https://www.fcbarcelona.com/en/tickets/camp-nou-experience"
            }
        ]
    },
    
]
