const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

function apparel(id, name, group, type, price, description, compression = false) {
  return {
    id, name, group, type, price, description, compression, sizes,
    cat: group + ' · ' + type, icon: '👕',
  }
}

const catalogue = [
  { id: 1, name: 'Adjustable Dumbbell Pair', cat: 'Free Weights', price: 89.99, icon: '🏋',
    description: 'Two adjustable dumbbells with removable plates. Change the load between presses, rows and curls without a full rack.' },
  { id: 2, name: 'Cast Iron Kettlebell 16kg', cat: 'Free Weights', price: 54.5, icon: '●',
    description: 'A single 16 kg kettlebell with a wide handle for one-handed and two-handed movements.' },
  { id: 3, name: 'Resistance Band Set', cat: 'Accessories', price: 19.99, icon: '∞',
    description: 'Three loop bands for warm-ups, lateral walks and bodyweight sessions. Compact enough for a gym bag.' },
  { id: 4, name: 'Pro Yoga Mat 6mm', cat: 'Recovery', price: 29, icon: '▬',
    description: 'A roll-up mat with 6 mm of cushioning for stretching, floor exercises and yoga.' },
  { id: 5, name: 'Weightlifting Gloves', cat: 'Accessories', price: 15.99, icon: '✊',
    description: 'Fingerless gloves with padded palms and adjustable wrist straps for barbell and dumbbell training.' },
  { id: 6, name: 'Stainless Shaker Bottle', cat: 'Hydration', price: 9.99, icon: '♜',
    description: 'A steel shaker with a flip cap for mixing drinks on the go.' },
  { id: 7, name: 'Speed Skipping Rope', cat: 'Cardio', price: 12.5, icon: '〰',
    description: 'Lightweight handles and a slim cable for skipping drills and cardio intervals.' },
  { id: 8, name: 'High-Density Foam Roller', cat: 'Recovery', price: 22, icon: '▣',
    description: 'A textured foam roller with a firm core for a post-workout mobility routine.' },
  { id: 9, name: 'Olympic Barbell 20kg', cat: 'Free Weights', price: 149, icon: '━',
    description: 'A 20 kg Olympic bar for rack and platform work. Weight plates sold separately.' },
  { id: 10, name: 'Ankle & Wrist Weights', cat: 'Accessories', price: 17.5, icon: '◉',
    description: 'A pair of adjustable weighted cuffs with wraparound straps for wrists or ankles.' },
  { id: 11, name: 'Gym Chalk Block x3', cat: 'Accessories', price: 6.99, icon: '▥',
    description: 'Three compact blocks of chalk for grip during pulling exercises.' },
  { id: 12, name: 'Padded Weightlifting Belt', cat: 'Accessories', price: 34.99, icon: '▭',
    description: 'A padded belt with a metal buckle and adjustable fit for lifting sessions.' },
  apparel(13, 'Core Training Tee', 'Men', 'T-shirts', 24, 'Black crew neck with a relaxed fit and a small orange accent. Room through the shoulders for lifting.'),
  apparel(14, 'Pace Running Shorts', 'Men', 'Shorts', 28, 'Light graphite shorts with an elastic waist and a loose leg for running or circuits.'),
  apparel(15, 'Forge Tank', 'Men', 'Tanks', 19, 'Burnt orange sleeveless top with deep armholes and a relaxed cut for upper-body days.'),
  apparel(16, 'Tapered Track Pants', 'Men', 'Joggers', 42, 'Black stretch joggers with a slim ankle and room through the thigh. Made for warm-ups and rest days.'),
  apparel(17, 'Flow Sports Bra', 'Women', 'Sports bras', 25, 'Sage green with a wide underband and a close fit for studio sessions.'),
  apparel(18, 'Stride High-Rise Leggings', 'Women', 'Leggings', 38, 'Full-length wine leggings with a high waistband and soft stretch for squats and mobility work.'),
  apparel(19, 'Air Cropped Tee', 'Women', 'T-shirts', 22, 'A white cropped crew neck with a relaxed sleeve. Pairs with high-rise leggings or shorts.'),
  apparel(20, 'Tempo Run Shorts', 'Women', 'Shorts', 26, 'Black running shorts with contrast piping, a curved hem and a comfortable stretch waistband.'),
  apparel(21, 'Power Compression Tee', 'Men', 'T-shirts', 34, 'Black short sleeve base layer with orange contour seams. A snug fit under a training vest.', true),
  apparel(22, 'Motion Compression Tights', 'Women', 'Leggings', 44, 'Navy tights with a high-rise waist, full-length coverage and a close compression fit.', true),
  apparel(23, 'Flex Compression Shorts', 'Men', 'Shorts', 30, 'Fitted grey training shorts with a wide waistband. Wear alone or under loose running shorts.', true),
  apparel(24, 'Sculpt Compression Top', 'Women', 'Tops', 36, 'Burnt orange long sleeves and a cropped hem with contrasting seams. Close fit for training.', true),
]

// The API returns the same unit price to every screen, including checkout.
const salePercent = { 2: 20, 3: 25, 4: 15, 13: 20, 18: 25, 24: 15 }

export const products = catalogue.map(product => {
  const discount = salePercent[product.id]
  if (!discount) return product
  const cents = Math.round(product.price * 100)
  const price = Math.round(cents * (100 - discount) / 100) / 100
  return { ...product, price, originalPrice: product.price, discount }
})

export default function productsApi(request, response) {
  response.setHeader('Content-Type', 'application/json; charset=utf-8')

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD')
    response.statusCode = 405
    response.end(JSON.stringify({ error: 'Method not allowed' }))
    return
  }

  response.end(request.method === 'HEAD' ? undefined : JSON.stringify(products))
}
