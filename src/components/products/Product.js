import jeans from '../../assets/jeans.png'
import babyShirt from '../../assets/baby-shirt.png'
import dress from '../../assets/dress.png'
import hoodie from '../../assets/hoodie.png'
import leatherJacket from '../../assets/leather-jacket.png'
import shirtDress from '../../assets/shirt-dress.png'
import skater from '../../assets/skater.png'
import skirt from '../../assets/skirt.png'
import sleepSuit from '../../assets/sleepsuit.png'
import sweater from '../../assets/sweater.png'
import tshirt from '../../assets/tshirt.png'
import shirt from '../../assets/shirt.png'

const products = [
    {
        id: 1,
        name: 'Sports T-Shirt',
        image: tshirt,
        price: 25.99,
        oldPrice: 35.99,
        onSale: true,
        newArrival: false,
        category: 'Mens'
    },
    {
        id: 2,
        name: 'Jeans',
        image: jeans,
        price: 34.99,
        oldPrice: 45.99,
        onSale: false,
        newArrival: true,
        category: 'Mens'
    },
    {
        id: 3,
        name: 'Beautiful Ladies Dress',
        image: dress,
        price: 25.99,
        oldPrice: 35.99,
        onSale: true,
        newArrival: false,
        category: 'Womens'
    },
    {
        id: 4,
        name: 'Hoodie',
        image: hoodie,
        price: 34.99,
        oldPrice: 45.99,
        onSale: false,
        newArrival: true,
        category: 'Mens'
    },
    {
        id: 5,
        name: 'Leather Jacket',
        image: leatherJacket,
        price: 25.99,
        oldPrice: 35.99,
        onSale: false,
        newArrival: true,
        category: 'Mens'
    },
    {
        id: 6,
        name: 'Shirt - Dress',
        image: shirtDress,
        price: 34.99,
        oldPrice: 45.99,
        onSale: false,
        newArrival: true,
        category: 'Mens'
    },
    {
        id: 7,
        name: 'Shirt',
        image: shirt,
        price: 25.99,
        oldPrice: 35.99,
        onSale: true,
        newArrival: false,
        category: 'Mens'
    },
    {
        id: 8,
        name: 'Skter',
        image: skater,
        price: 34.99,
        oldPrice: 45.99,
        onSale: false,
        newArrival: true,
        category: 'Womens'
    },
    {
        id: 9,
        name: 'Skirt',
        image: skirt,
        price: 25.99,
        oldPrice: 35.99,
        onSale: true,
        newArrival: false,
        category: 'Womenst'
    },
    {
        id: 10,
        name: 'Sleep Suit',
        image: sleepSuit,
        price: 34.99,
        oldPrice: 45.99,
        onSale: false,
        newArrival: true,
        category: 'Kids'
    },
    
    {
        id: 12,
        name: 'Baby Shirt',
        image: babyShirt,
        price: 34.99,
        oldPrice: 45.99,
        onSale: false,
        newArrival: true,
        category: 'Mens'
    },  
]
export default products
