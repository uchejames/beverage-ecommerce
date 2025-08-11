import { Suspense } from 'react'
import { Search, ShoppingCart, User, Filter, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import Link from 'next/link'
import Image from 'next/image'

const beverages = [
  {
    id: 1,
    name: "Premium Orange Juice",
    brand: "FreshCo",
    price: 4.99,
    originalPrice: 5.99,
    image: "/placeholder.svg?height=300&width=300&text=Orange+Juice",
    category: "Juice",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    volume: "1L",
    expiryDate: "2024-12-15",
    qualityStatus: "passed"
  },
  {
    id: 2,
    name: "Sparkling Water",
    brand: "AquaPure",
    price: 2.49,
    image: "/placeholder.svg?height=300&width=300&text=Sparkling+Water",
    category: "Water",
    rating: 4.6,
    reviews: 89,
    inStock: true,
    volume: "500ml",
    expiryDate: "2025-06-20",
    qualityStatus: "passed"
  },
  {
    id: 3,
    name: "Energy Drink",
    brand: "PowerBoost",
    price: 3.99,
    image: "/placeholder.svg?height=300&width=300&text=Energy+Drink",
    category: "Energy",
    rating: 4.4,
    reviews: 256,
    inStock: true,
    volume: "250ml",
    expiryDate: "2024-11-30",
    qualityStatus: "passed"
  },
  {
    id: 4,
    name: "Green Tea",
    brand: "ZenLeaf",
    price: 3.49,
    originalPrice: 4.49,
    image: "/placeholder.svg?height=300&width=300&text=Green+Tea",
    category: "Tea",
    rating: 4.7,
    reviews: 167,
    inStock: true,
    volume: "500ml",
    expiryDate: "2024-10-25",
    qualityStatus: "passed"
  },
  {
    id: 5,
    name: "Cola Classic",
    brand: "RefreshCo",
    price: 1.99,
    image: "/placeholder.svg?height=300&width=300&text=Cola+Classic",
    category: "Soda",
    rating: 4.3,
    reviews: 342,
    inStock: false,
    volume: "330ml",
    expiryDate: "2024-09-15",
    qualityStatus: "inspection"
  },
  {
    id: 6,
    name: "Coconut Water",
    brand: "TropicalFresh",
    price: 2.99,
    image: "/placeholder.svg?height=300&width=300&text=Coconut+Water",
    category: "Water",
    rating: 4.5,
    reviews: 98,
    inStock: true,
    volume: "330ml",
    expiryDate: "2024-12-01",
    qualityStatus: "passed"
  }
]

const categories = ["All", "Juice", "Water", "Energy", "Tea", "Soda"]

function ProductCard({ product }: { product: typeof beverages[0] }) {
  return (
    <Card className="group hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={300}
            height={300}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.originalPrice && (
            <Badge className="absolute top-2 left-2 bg-red-500">
              Sale
            </Badge>
          )}
          <Badge 
            className={`absolute top-2 right-2 ${
              product.qualityStatus === 'passed' ? 'bg-green-500' : 
              product.qualityStatus === 'inspection' ? 'bg-yellow-500' : 'bg-red-500'
            }`}
          >
            {product.qualityStatus === 'passed' ? 'Quality ✓' : 
             product.qualityStatus === 'inspection' ? 'Inspecting' : 'Failed'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg line-clamp-1">{product.name}</h3>
          <span className="text-sm text-gray-500">{product.volume}</span>
        </div>
        <p className="text-sm text-gray-600 mb-2">{product.brand}</p>
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-sm text-gray-500">({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full" 
          disabled={!product.inStock || product.qualityStatus !== 'passed'}
        >
          {!product.inStock ? 'Out of Stock' : 
           product.qualityStatus !== 'passed' ? 'Quality Check Pending' : 
           'Add to Cart'}
        </Button>
      </CardFooter>
    </Card>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">BD</span>
                </div>
                <span className="text-xl font-bold text-gray-900">BeverageDistro</span>
              </Link>
            </div>
            
            <div className="flex-1 max-w-lg mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="search"
                  placeholder="Search beverages..."
                  className="pl-10 pr-4"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link href="/admin" className="text-gray-600 hover:text-gray-900">
                <Button variant="ghost" size="sm">
                  Admin Panel
                </Button>
              </Link>
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="w-5 h-5" />
                <Badge className="absolute -top-2 -right-2 w-5 h-5 rounded-full p-0 flex items-center justify-center text-xs">
                  3
                </Badge>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Premium Beverages
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Quality-inspected drinks delivered fresh to your door
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Shop Now
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Learn About Quality
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance Banner */}
      <section className="bg-green-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Quality Inspected</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span>Fresh Guarantee</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span>Fast Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Categories:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {beverages.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Products
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">BD</span>
                </div>
                <span className="text-xl font-bold">BeverageDistro</span>
              </div>
              <p className="text-gray-400">
                Premium beverage distribution with quality assurance at every step.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Products</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white">Juices</Link></li>
                <li><Link href="#" className="hover:text-white">Water</Link></li>
                <li><Link href="#" className="hover:text-white">Energy Drinks</Link></li>
                <li><Link href="#" className="hover:text-white">Tea & Coffee</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quality</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white">Inspection Process</Link></li>
                <li><Link href="#" className="hover:text-white">Certifications</Link></li>
                <li><Link href="#" className="hover:text-white">Safety Standards</Link></li>
                <li><Link href="#" className="hover:text-white">Compliance</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white">Contact Us</Link></li>
                <li><Link href="#" className="hover:text-white">Shipping Info</Link></li>
                <li><Link href="#" className="hover:text-white">Returns</Link></li>
                <li><Link href="#" className="hover:text-white">FAQ</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 BeverageDistro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
