import { NextResponse } from 'next/server'
import { db } from '@/lib/firebase'
import { collection, doc, writeBatch } from 'firebase/firestore'

const products = [
  {
    id: 'bldc-fan',
    name: 'Neo BLDC Ceiling Fan',
    category: 'bldc',
    tagline: 'Whisper-quiet, energy-smart comfort',
    features: ['BLDC motor — 28W only', 'Remote + app control', 'BEE 5-Star rated', 'Maintenance-free brushless motor', '5-speed settings'],
    energySaving: 'Save 65% Electricity',
    price: 'Starting ₹3,500',
    badge: 'BEE 5-Star',
    badgeType: 'blue',
    color: '#0077CC',
    iconName: 'Wind',
  },
  {
    id: 'bldc-cooler',
    name: 'Arctic BLDC Air Cooler',
    category: 'bldc',
    tagline: 'Powerful cooling, minimal electricity',
    features: ['BLDC inverter motor', 'Humidity control feature', 'Large water tank (55L)', 'Auto-fill option', 'Remote controlled'],
    energySaving: '60% Power Savings',
    price: 'Starting ₹8,000',
    badge: 'Energy Saver',
    badgeType: 'blue',
    color: '#0077CC',
    iconName: 'Wind',
  },
  {
    id: 'bldc-mixer',
    name: 'Nitro BLDC Mixer Grinder',
    category: 'bldc',
    tagline: 'High-power, low-energy kitchen companion',
    features: ['BLDC 500W motor', '3 stainless steel jars', 'Overload protection', 'Low noise operation', '5-year motor warranty'],
    energySaving: '50% Less Power',
    price: 'Starting ₹2,800',
    badge: 'Low Noise',
    badgeType: 'yellow',
    color: '#0EA5E9',
    iconName: 'Zap',
  },
  {
    id: 'solar-ac-indoor',
    name: 'Solar AC — Indoor Unit',
    category: 'solar',
    tagline: 'Stay cool with zero fuel cost',
    features: ['DC-powered compressor', 'Hybrid: solar + grid fallback', '1 Ton & 1.5 Ton available', 'Auto-switch to grid at night', 'MNRE approved'],
    energySaving: '80% Savings',
    price: 'Starting ₹45,000',
    badge: 'MNRE Approved',
    badgeType: 'green',
    color: '#22C55E',
    iconName: 'Sun',
  },
  {
    id: 'solar-fan',
    name: 'Volt Solar Fan',
    category: 'solar',
    tagline: 'Run entirely on sunlight',
    features: ['DC solar fan (separate panel)', 'Works without battery', '24W panel included', 'Variable speed controller', 'Off-grid capable'],
    energySaving: '₹0 Electricity Cost',
    price: 'Starting ₹2,200',
    badge: '100% Solar',
    badgeType: 'green',
    color: '#22C55E',
    iconName: 'Sun',
  },
]

const testimonials = [
  {
    name: 'Ramesh Kulkarni',
    city: 'Nanded, Maharashtra',
    role: 'Home Owner',
    rating: 5,
    text: 'Got BLDC fans installed from Meeto Electric and my electricity bill dropped by almost 60%! The installation team was professional and the work was clean. Highly recommend!',
    initials: 'RK',
    color: '#0077CC',
  },
  {
    name: 'Priya Deshmukh',
    city: 'Latur, Maharashtra',
    role: 'Retail Business Owner',
    rating: 5,
    text: 'Meeto Electric installed a solar air conditioner in our shop. We now run AC all day without worrying about electricity costs. Excellent product and after-sales service.',
    initials: 'PD',
    color: '#22C55E',
  },
  {
    name: 'Sachin Patil',
    city: 'Nanded, Maharashtra',
    role: 'Factory Manager',
    rating: 5,
    text: 'We hired them for our factory electrical AMC contract. Their IoT monitoring system is outstanding — we can see live power consumption from our phone. Truly smart solutions!',
    initials: 'SP',
    color: '#0EA5E9',
  },
]

export async function GET() {
  try {
    const batch = writeBatch(db)

    // Seed Products
    products.forEach((p) => {
      const pRef = doc(collection(db, 'products'), p.id)
      batch.set(pRef, p)
    })

    // Seed Testimonials
    testimonials.forEach((t) => {
      const tId = t.name.toLowerCase().replace(/\s+/g, '-')
      const tRef = doc(collection(db, 'testimonials'), tId)
      batch.set(tRef, t)
    })

    await batch.commit()
    return NextResponse.json({ message: 'Database seeded successfully' })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
