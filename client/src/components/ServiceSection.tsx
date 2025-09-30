import React from 'react'
import { Button } from './ui/button'

const ServiceSection = () => {
  return (
     <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-balance">Consult top doctors online for any health concern</h2>
          <p className="text-muted-foreground mb-6">
            Private online consultations with verified doctors in all specialists
          </p>
          <Button variant="outline">View All Specialties</Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
          {[
            { name: "Period doubts or Pregnancy", icon: "🤰", color: "bg-pink-50" },
            { name: "Acne, pimple or skin issues", icon: "👩‍⚕️", color: "bg-blue-50" },
            { name: "Performance issues in bed", icon: "💊", color: "bg-red-50" },
            { name: "Cold, cough or fever", icon: "🤧", color: "bg-green-50" },
            { name: "Child not feeling well", icon: "👶", color: "bg-yellow-50" },
            { name: "Depression or anxiety", icon: "🧠", color: "bg-purple-50" },
          ].map((specialty, index) => (
            <div
              key={index}
              className={`${specialty.color} rounded-lg p-4 text-center hover:shadow-md transition-shadow cursor-pointer`}
            >
              <div className="text-3xl mb-2">{specialty.icon}</div>
              <p className="text-sm font-medium text-balance">{specialty.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceSection