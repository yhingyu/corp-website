import React from "react";

function Contact() {
  return (
    <section className="p-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <form className="grid gap-4">
        <input className="border p-3 rounded-xl" placeholder="Your Name" />
        <input className="border p-3 rounded-xl" placeholder="Your Email" />
        <textarea
          className="border p-3 rounded-xl"
          placeholder="Your Message"
          rows="4"
        />
        <button className="bg-blue-600 text-white py-3 px-6 rounded-xl hover:bg-blue-700">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;
