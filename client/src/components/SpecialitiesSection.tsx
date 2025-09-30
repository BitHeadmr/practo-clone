import React from "react";

const SpecialitiesSection = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-balance">
            Book an appointment for an in-clinic consultation
          </h2>
          <p className="text-muted-foreground">
            Find experienced doctors across all specialties
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            {
              title: "Dentist",
              description: "Teething troubles? Schedule a dental checkup",
              image: "/dentist-examining-patient.jpg",
            },
            {
              title: "Gynecologist/Obstetrician",
              description:
                "Explore for women's health, pregnancy and infertility treatments",
              image: "/gynecologist-consultation.png",
            },
            {
              title: "Dietitian/Nutrition",
              description:
                "Get guidance on eating right, weight management and sports nutrition",
              image: "/nutritionist-consultation.png",
            },
            {
              title: "Physiotherapist",
              description:
                "Pulled a muscle? Get it treated by a trained physiotherapist",
              image: "/physiotherapy-session.png",
            },
          ].map((specialty, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={specialty.image || "/placeholder.svg"}
                alt={specialty.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold mb-2">{specialty.title}</h3>
                <p className="text-sm text-muted-foreground text-balance">
                  {specialty.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialitiesSection;
