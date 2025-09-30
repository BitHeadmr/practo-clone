import React from "react";
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Video, Users, Scissors } from "lucide-react"
const HeroSection = () => {
  return (
    <section className="py-12 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Instant Video Consultation */}
          <Card className="p-6 text-center hover:shadow-lg transition-shadow bg-blue-50 border-blue-100">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Video className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-balance">
              Instant Video Consultation
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Connect within 60 secs
            </p>
            <Button className="w-full">Consult Now</Button>
          </Card>

          {/* Find Doctors Near You */}
          <Card className="p-6 text-center hover:shadow-lg transition-shadow bg-green-50 border-green-100">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-balance">
              Find Doctors Near You
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Confirmed appointments
            </p>
            <Button variant="outline" className="w-full bg-transparent">
              Find Doctors
            </Button>
          </Card>

          {/* Surgeries */}
          <Card className="p-6 text-center hover:shadow-lg transition-shadow bg-purple-50 border-purple-100">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Scissors className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-balance">
              Surgeries
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Safe and trusted surgery centers
            </p>
            <Button variant="outline" className="w-full bg-transparent">
              Learn More
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
