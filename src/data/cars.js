import bmwCar from '../assets/cars/bmw.png'
import toyotaCar from '../assets/cars/toyota.png'
import mercedesCar from '../assets/cars/mercedes.png'
import volkswagenCar from '../assets/cars/volkswagen.png'

export const cars = [
  {
    id: 'bmw-m340i-xdrive',
    name: 'BMW M340i xDrive',
    brand: 'BMW',
    year: 2024,
    price: '$69,900',
    specs: '2024 • 8,100 km • Petrol',
    mileage: '8,100 km',
    fuel: 'Petrol',
    image: bmwCar,
    featured: true,
    description: 'Performance-focused luxury sedan with certified service history and single-owner records.'
  },
  {
    id: 'mercedes-c200-progressive',
    name: 'Mercedes C200 Progressive',
    brand: 'Mercedes-Benz',
    year: 2023,
    price: '$61,300',
    specs: '2023 • 14,200 km • Petrol',
    mileage: '14,200 km',
    fuel: 'Petrol',
    image: mercedesCar,
    featured: true,
    description: 'Well-maintained executive sedan with premium package, full inspection report, and warranty options.'
  },
  {
    id: 'toyota-crown-hybrid',
    name: 'Toyota Crown Hybrid',
    brand: 'Toyota',
    year: 2025,
    price: '$48,750',
    specs: '2025 • 4,800 km • Hybrid',
    mileage: '4,800 km',
    fuel: 'Hybrid',
    image: toyotaCar,
    featured: true,
    description: 'Top-end hybrid luxury sedan offering smooth city comfort, advanced safety, and excellent efficiency.'
  },
  {
    id: 'volkswagen-tiguan-rline',
    name: 'Volkswagen Tiguan R-Line',
    brand: 'Volkswagen',
    year: 2024,
    price: '$44,500',
    specs: '2024 • 10,900 km • Petrol',
    mileage: '10,900 km',
    fuel: 'Petrol',
    image: volkswagenCar,
    featured: false,
    description: 'Sport-styled premium SUV with panoramic sunroof, verified odo, and complete digital documentation.'
  },
  {
    id: 'bmw-3-series-m-sport',
    name: 'BMW 3 Series M Sport',
    brand: 'BMW',
    year: 2024,
    price: '$64,200',
    specs: '2024 • 9,400 km • Petrol',
    mileage: '9,400 km',
    fuel: 'Petrol',
    image: bmwCar,
    featured: true,
    description: 'Driver-focused trim with M Sport kit, low mileage, and RegalRides platinum inspection tag.'
  },
  {
    id: 'mercedes-e-class-amg',
    name: 'Mercedes E-Class AMG',
    brand: 'Mercedes-Benz',
    year: 2023,
    price: '$79,800',
    specs: '2023 • 12,100 km • Petrol',
    mileage: '12,100 km',
    fuel: 'Petrol',
    image: mercedesCar,
    featured: true,
    description: 'High-spec AMG line sedan in pristine condition with transparent ownership and service records.'
  },
  {
    id: 'toyota-crown-platinum',
    name: 'Toyota Crown Platinum',
    brand: 'Toyota',
    year: 2025,
    price: '$52,600',
    specs: '2025 • 5,900 km • Hybrid',
    mileage: '5,900 km',
    fuel: 'Hybrid',
    image: toyotaCar,
    featured: true,
    description: 'Flagship trim with ADAS features, premium interior, and extended warranty support.'
  },
  {
    id: 'bmw-m240i-coupe',
    name: 'BMW M240i Coupe',
    brand: 'BMW',
    year: 2024,
    price: '$72,900',
    specs: '2024 • 11,500 km • Petrol',
    mileage: '11,500 km',
    fuel: 'Petrol',
    image: bmwCar,
    featured: true,
    description: 'Performance coupe with immaculate body condition, premium care package, and showroom finish.'
  }
]

export const getCarById = (carId) => cars.find((car) => car.id === carId)