import React from 'react';

const Services = () => {
  const services = [
    {
      title: "Web Development",
      description: "Custom web solutions for your business"
    },
    {
      title: "Mobile Apps",
      description: "iOS and Android application development"
    },
    {
      title: "Consulting",
      description: "Expert business and technology consulting"
    }
  ];

  return (
    <section className="services">
      <h2>Our Services</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;