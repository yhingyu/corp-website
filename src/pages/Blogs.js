import React from "react";

function Blogs() {
  return (
    <section className="p-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Blog</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {[
          {
            title: "The Future of AI in Business",
            excerpt: "How artificial intelligence is reshaping industries.",
          },
          {
            title: "Sustainable Growth Strategies",
            excerpt: "Balancing profit with social responsibility.",
          },
        ].map((post, i) => (
          <article
            key={i}
            className="border p-6 rounded-xl bg-white shadow hover:shadow-md"
          >
            <h3 className="font-semibold text-xl mb-2">{post.title}</h3>
            <p className="text-gray-600">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Blogs;
