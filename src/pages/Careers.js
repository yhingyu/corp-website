import React from "react";

function Careers() {
  return (
    <section className="p-8 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Careers</h2>
      <p className="text-gray-600 mb-6">
        Join a dynamic team that values creativity, collaboration, and growth.
      </p>
      <ul className="space-y-4">
        <li className="border p-4 rounded-xl shadow-sm">
          <h3 className="font-semibold">Software Engineer</h3>
          <p className="text-gray-600">Build scalable systems and products.</p>
        </li>
        <li className="border p-4 rounded-xl shadow-sm">
          <h3 className="font-semibold">Project Manager</h3>
          <p className="text-gray-600">Lead cross-functional teams to success.</p>
        </li>
      </ul>
    </section>
  );
}

export default Careers;
