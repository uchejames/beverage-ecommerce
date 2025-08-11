"use client"

import { useState } from 'react'
import { ArrowLeft, CheckCircle, XCircle, AlertTriangle, Camera, FileText, Clock, Package } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import Image from 'next/image'

const inspectionOrder = {
  id: "ORD-001",
  customer: "John Smith",
  date: "2024-01-15",
  items: [
    {
      id: 1,
      name: "Premium Orange Juice",
      brand: "FreshCo",
      quantity: 2,
      volume: "1L",
      batchNumber: "FJ240115001",
      expiryDate: "2024-12-15",
      image: "/placeholder.svg?height=200&width=200&text=Orange+Juice"
    },
    {
      id: 2,
      name: "Sparkling Water",
      brand: "AquaPure", 
      quantity: 3,
      volume: "500ml",
      batchNumber: "AQ240115002",
      expiryDate: "2025-06-20",
      image: "/placeholder.svg?height=200&width=200&text=Sparkling+Water"
    }
  ]
}

const inspectionChecklist = [
  {
    category: "Packaging Integrity",
    items: [
      "No dents or damage to container",
      "Seal is intact and unbroken", 
      "Label is properly attached",
      "No signs of leakage"
    ]
  },
  {
    category: "Product Information",
    items: [
      "Expiry date is clearly visible",
      "Batch number is legible",
      "Ingredients list is complete",
      "Nutritional information is accurate"
    ]
  },
  {
    category: "Quality Standards",
    items: [
      "Product color appears normal",
      "No visible contamination",
      "Proper storage temperature maintained",
      "Volume/weight matches specification"
    ]
  }
]

export default function QualityInspection() {
  const [currentItemIndex, setCurrentItemIndex] = useState(0)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({})
  const [notes, setNotes] = useState("")
  const [inspectionResult, setInspectionResult] = useState<"pass" | "fail" | null>(null)

  const currentItem = inspectionOrder.items[currentItemIndex]
  const isLastItem = currentItemIndex === inspectionOrder.items.length - 1

  const handleCheckboxChange = (itemKey: string, checked: boolean) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemKey]: checked
    }))
  }

  const handleNextItem = () => {
    if (!isLastItem) {
      setCurrentItemIndex(prev => prev + 1)
      setCheckedItems({})
      setNotes("")
      setInspectionResult(null)
    }
  }

  const handlePreviousItem = () => {
    if (currentItemIndex > 0) {
      setCurrentItemIndex(prev => prev - 1)
      setCheckedItems({})
      setNotes("")
      setInspectionResult(null)
    }
  }

  const handleInspectionComplete = (result: "pass" | "fail") => {
    setInspectionResult(result)
  }

  const allItemsChecked = inspectionChecklist.every(category =>
    category.items.every(item => 
      checkedItems[`${category.category}-${item}`] !== undefined
    )
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/admin">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Admin
                </Button>
              </Link>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Quality Inspection</h1>
                <p className="text-sm text-gray-600">Order {inspectionOrder.id} - {inspectionOrder.customer}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Badge className="bg-blue-100 text-blue-800">
                Item {currentItemIndex + 1} of {inspectionOrder.items.length}
              </Badge>
              <Badge className="bg-gray-100 text-gray-800">
                <Clock className="w-3 h-3 mr-1" />
                {inspectionOrder.date}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Information */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="w-5 h-5 mr-2" />
                  Product Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <Image
                    src={currentItem.image || "/placeholder.svg"}
                    alt={currentItem.name}
                    width={200}
                    height={200}
                    className="mx-auto rounded-lg"
                  />
                </div>
                
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Product Name</Label>
                    <p className="font-semibold">{currentItem.name}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Brand</Label>
                    <p>{currentItem.brand}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Quantity</Label>
                      <p>{currentItem.quantity}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Volume</Label>
                      <p>{currentItem.volume}</p>
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Batch Number</Label>
                    <p className="font-mono text-sm">{currentItem.batchNumber}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Expiry Date</Label>
                    <p className="font-semibold text-green-600">{currentItem.expiryDate}</p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button variant="outline" className="w-full">
                    <Camera className="w-4 h-4 mr-2" />
                    Take Photo
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Inspection Checklist */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Inspection Checklist
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {inspectionChecklist.map((category, categoryIndex) => (
                  <div key={categoryIndex} className="space-y-3">
                    <h3 className="font-semibold text-lg text-gray-900 border-b pb-2">
                      {category.category}
                    </h3>
                    <div className="space-y-3">
                      {category.items.map((item, itemIndex) => {
                        const itemKey = `${category.category}-${item}`
                        const isChecked = checkedItems[itemKey]
                        
                        return (
                          <div key={itemIndex} className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-gray-50">
                            <div className="flex space-x-2 mt-1">
                              <Checkbox
                                id={`${itemKey}-pass`}
                                checked={isChecked === true}
                                onCheckedChange={(checked) => 
                                  handleCheckboxChange(itemKey, checked as boolean)
                                }
                                className="data-[state=checked]:bg-green-500"
                              />
                              <Label htmlFor={`${itemKey}-pass`} className="text-green-600 text-xs">
                                Pass
                              </Label>
                              
                              <Checkbox
                                id={`${itemKey}-fail`}
                                checked={isChecked === false}
                                onCheckedChange={(checked) => 
                                  handleCheckboxChange(itemKey, !checked)
                                }
                                className="data-[state=checked]:bg-red-500"
                              />
                              <Label htmlFor={`${itemKey}-fail`} className="text-red-600 text-xs">
                                Fail
                              </Label>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm">{item}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}

                {/* Notes Section */}
                <div className="space-y-3">
                  <Label htmlFor="notes" className="font-semibold text-lg">
                    Inspector Notes
                  </Label>
                  <Textarea
                    id="notes"
                    placeholder="Add any additional observations or concerns..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
                  {allItemsChecked && (
                    <div className="flex gap-4 flex-1">
                      <Button
                        onClick={() => handleInspectionComplete("pass")}
                        className="flex-1 bg-green-600 hover:bg-green-700"
                        disabled={inspectionResult !== null}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Pass Inspection
                      </Button>
                      <Button
                        onClick={() => handleInspectionComplete("fail")}
                        variant="destructive"
                        className="flex-1"
                        disabled={inspectionResult !== null}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Fail Inspection
                      </Button>
                    </div>
                  )}
                  
                  {!allItemsChecked && (
                    <div className="flex items-center justify-center p-4 bg-yellow-50 rounded-lg">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                      <span className="text-yellow-800">Complete all checklist items to proceed</span>
                    </div>
                  )}
                </div>

                {/* Result Display */}
                {inspectionResult && (
                  <div className={`p-4 rounded-lg ${
                    inspectionResult === "pass" ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
                  }`}>
                    <div className="flex items-center">
                      {inspectionResult === "pass" ? (
                        <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600 mr-2" />
                      )}
                      <span className={`font-semibold ${
                        inspectionResult === "pass" ? "text-green-800" : "text-red-800"
                      }`}>
                        Inspection {inspectionResult === "pass" ? "Passed" : "Failed"}
                      </span>
                    </div>
                  </div>
                )}

                {/* Navigation */}
                <div className="flex justify-between pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={handlePreviousItem}
                    disabled={currentItemIndex === 0}
                  >
                    Previous Item
                  </Button>
                  
                  {!isLastItem ? (
                    <Button
                      onClick={handleNextItem}
                      disabled={!inspectionResult}
                    >
                      Next Item
                    </Button>
                  ) : (
                    <Button
                      disabled={!inspectionResult}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Complete Inspection
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
