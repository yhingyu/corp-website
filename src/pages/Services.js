import React from "react";

function Services() {
  return (
    <section className="p-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Our Services</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {[
          {
            title: "Consulting",
            description: "Expert advice to help you achieve your business goals.",
          },
          {
            title: "Development",
            description: "Custom software solutions tailored to your needs.",
          },
          {
            title: "Design",
            description: "Creative designs that engage and convert users.",
          },
        ].map((service, index) => (
          <div
            key={index}
            className="border p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
