import lidlImg from '../assets/supermarketPictures/lidl.webp'
import carrefourImg from '../assets/supermarketPictures/carrefour.webp'
import mercadonaImg from '../assets/supermarketPictures/mercadona.webp'
import esclatImg from '../assets/supermarketPictures/esclat.webp'

export const supermarkets = [
    {
        id: "carrefour",
        name: "Carrefour",
        image: carrefourImg,
        description: {
            es: "Este es un gran supermercado donde podéis comprar todo lo necesario: alimentación, droguería, artículos para el cuidado del bebé, textil, equipamiento deportivo y productos de cosmética. En el mismo edificio también podéis encontrar panadería con productos recién horneados, comida preparada y sushi. Se encuentra a 8 km y a unos 15 minutos en coche.",
            en: "This is a large supermarket where you can buy everything you need: groceries, household and cleaning products, baby care items, clothing, sports equipment, and cosmetics. In the same building, you can also find a bakery with freshly baked goods, ready-made meals, and sushi. It is located 8 km away and about a 15-minute drive.",
            fr: "Il s’agit d’un grand supermarché où vous pouvez acheter tout ce dont vous avez besoin : produits alimentaires, droguerie, articles pour le soin du bébé, textile, équipements sportifs et produits cosmétiques. Dans le même bâtiment, vous trouverez également une boulangerie avec des produits fraîchement cuits, des plats préparés et des sushis. Il se trouve à 8 km, soit environ 15 minutes en voiture.",
        },        
        gps: "https://www.google.com/maps/dir/?api=1&destination=Carrefour%2C+Santa+Susanna%2C+Spain"
    },
    {
        id: "lidl",
        name: "Lidl",
        image: lidlImg,
        description: {
            es: "Lidl es un supermercado práctico y económico donde podéis hacer la compra diaria con comodidad. Ofrece alimentos frescos, frutas y verduras, pan recién horneado y productos de limpieza, además de promociones semanales y artículos para el hogar. Se encuentra a 8,3 km, a unos 13 minutos en coche.",
            en: "Lidl is a practical and affordable supermarket where you can do your daily shopping conveniently. It offers fresh food, fruits and vegetables, freshly baked bread, and cleaning products, as well as weekly promotions and home goods. It is located 8.3 km away, about a 13-minute drive.",
            fr: "Lidl est un supermarché pratique et économique où vous pouvez faire vos courses quotidiennes en toute simplicité. Il propose des produits frais, fruits et légumes, du pain fraîchement cuit et des produits de nettoyage, ainsi que des promotions hebdomadaires et des articles pour la maison. Il se trouve à 8,3 km, soit environ 13 minutes en voiture.",
        },
        gps: "https://www.google.com/maps/dir/?api=1&destination=Lidl%2C+Santa+Susanna%2C+Spain"
    },
    {
        id: "mercadona",
        name: "Mercadona",
        image: mercadonaImg,
        description: {
            es: "Mercadona es un supermercado moderno y bien organizado donde podéis hacer la compra diaria con comodidad. Ofrece productos frescos, frutas y verduras, panadería, platos preparados y artículos de limpieza y hogar, además de marcas propias de calidad. Se encuentra a 7 km, a unos 14 minutos en coche.",
            en: "Mercadona is a modern and well-organized supermarket where you can do your daily shopping comfortably. It offers fresh products, fruits and vegetables, a bakery, ready-made meals, and household items, as well as quality private-label brands. It is located 7 km away, about a 14-minute drive.",
            fr: "Mercadona est un supermarché moderne et bien organisé où vous pouvez faire vos courses quotidiennes en toute simplicité. Il propose des produits frais, fruits et légumes, une boulangerie, des plats préparés et des articles pour la maison, ainsi que des marques propres de qualité. Il se trouve à 7 km, soit environ 14 minutes en voiture.",
        },
        gps: "https://www.google.com/maps/dir/?api=1&destination=Mercadona%2C+Malgrat+de+Mar%2C+Spain"
    },
    {
        id: "esclat",
        name: "Esclat",
        image: esclatImg,
        description: {
            es: "Esclat es un amplio y moderno supermercado situado en Palafolls, a 14 minutos en coche de nuestro alojamiento. Destaca por su variedad de productos frescos y de proximidad. Encontraréis carnicería, pescadería, frutería, panadería, una amplia selección de vinos y productos para el hogar y las mascotas. Dispone de aparcamiento, puntos de recarga para vehículos eléctricos y una gasolinera EsclatOil.",
            en: "Esclat is a spacious and modern supermarket located in Palafolls, a 14-minute drive from our accommodation. It stands out for its variety of fresh and locally sourced products. You will find a butcher's counter, fish counter, fruit and vegetables, bakery, a wide selection of wines, household and pet products. It also offers parking, electric vehicle charging stations and an EsclatOil petrol station.",
            fr: "Esclat est un supermarché spacieux et moderne situé à Palafolls, à 14 minutes en voiture de notre hébergement. Il se distingue par sa variété de produits frais et locaux. Vous y trouverez une boucherie, une poissonnerie, des fruits et légumes, une boulangerie, un large choix de vins et des articles pour la maison et les animaux. Il dispose également d'un parking, de bornes de recharge électrique et d'une station-service EsclatOil."
        },
        gps: "https://www.google.com/maps/dir/?api=1&destination=Esclat%2C+Palafolls%2C+Spain"
    },    
]
