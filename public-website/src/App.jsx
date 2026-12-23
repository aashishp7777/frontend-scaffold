import React, { useState } from "react";

import {
  Header,
  Footer,
  Button,
  Input,
  Modal,
  StickyCallButton,
} from "@web/shared-ui";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [message, setMessage] = useState("");

  const navigationLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  const businessDetails = {
    brand: "Guildford",
    abn: "",
    address: "",
    phone: "",
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setMessage(`Thank you, ${name}! Form validation successful.`);

    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <Header brand={businessDetails.brand} links={navigationLinks} />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="home"
          className="bg-blue-50 px-6 py-20 text-center scroll-mt-24"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            Welcome to Guildford
          </h1>

          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            Responsive shared UI components built with React and Tailwind CSS.
          </p>

          <div className="mt-6">
            <Button
              onClick={() => {
                setMessage("Welcome to our website!");
                setIsModalOpen(true);
              }}
            >
              Get Started
            </Button>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="max-w-5xl mx-auto px-6 py-12 scroll-mt-24"
        >
          <h2 className="text-3xl font-bold mb-4">About Us</h2>

          <p className="text-gray-600">
            This website demonstrates reusable and responsive common layout
            components.
          </p>
        </section>

        {/* Button Demo */}
        <section
          id="services"
          className="max-w-5xl mx-auto px-6 py-12 scroll-mt-24"
        >
          <h2 className="text-2xl font-bold mb-6">Button Components</h2>

          <div className="flex flex-wrap gap-4">
            <Button variant="primary">Primary</Button>

            <Button variant="secondary">Secondary</Button>

            <Button variant="outline">Outline</Button>

            <Button variant="danger">Danger</Button>
          </div>
        </section>

        {/* Contact Form */}
        <section
          id="contact"
          className="max-w-xl mx-auto px-6 py-12 scroll-mt-24"
        >
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Contact Us</h2>

            <form onSubmit={handleSubmit}>
              <Input
                label="Full Name"
                name="name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <Input
                label="Email Address"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Button type="submit" className="w-full">
                Submit
              </Button>
            </form>
          </div>
        </section>
      </main>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Guildford"
      >
        <p className="text-gray-600">{message}</p>
      </Modal>

      {/* Footer */}
      <Footer {...businessDetails} links={navigationLinks} />

      {/* Sticky Call Button */}
      <StickyCallButton phone={businessDetails.phone} />
    </div>
  );
}

export default App;
