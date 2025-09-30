import React from 'react'
import { Card } from './ui/card'
import { Quote, Star } from 'lucide-react'

const TestinonialSection = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-balance">What our users have to say</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 text-center">
            <Quote className="w-8 h-8 text-primary mx-auto mb-4" />
            <p className="text-lg mb-6 text-balance leading-relaxed">
              "Very helpful. Far easier than doing same things on computer. Allows quick and easy search with speedy
              booking. Even maintains history of doctors visited."
            </p>
            <div className="flex items-center justify-center space-x-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="flex items-center justify-center space-x-2">
              <img src="/happy-patient-testimonial.jpg" alt="Amit Sharma" className="w-10 h-10 rounded-full" />
              <span className="font-medium">Amit Sharma</span>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default TestinonialSection