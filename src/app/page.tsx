export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <h1 className="text-5xl font-extrabold mb-4">
          Build with Next.js 15 🚀
        </h1>
        <p className="text-lg max-w-2xl mb-6">
          A modern framework for building fast, scalable, and delightful web apps with React.
        </p>
        <div className="flex gap-4">
          <a
            href="#get-started"
            className="px-5 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition"
          >
            Get Started
          </a>
          <a
            href="#learn-more"
            className="px-5 py-3 border border-white text-white rounded-lg font-medium hover:bg-white hover:text-blue-600 transition"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-2">⚡ Fast Refresh</h3>
          <p className="text-gray-600">
            Experience instant feedback and lightning fast builds while developing.
          </p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-2">📦 Full-stack</h3>
          <p className="text-gray-600">
            Build APIs, pages, and components all inside a single project.
          </p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-2">🌍 SEO Ready</h3>
          <p className="text-gray-600">
            Optimized for search engines out of the box with metadata and best practices.
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-100 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to start building?</h2>
        <p className="text-gray-600 mb-6">
          Explore the docs and create something amazing with Next.js 15.
        </p>
        <a
          href="#start"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Start Now
        </a>
      </section>
    </main>
  );
}
