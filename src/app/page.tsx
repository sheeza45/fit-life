"use client";

export default function Home() {
  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section
        className="relative h-screen flex flex-col justify-center items-center text-white text-center"
        style={{
          backgroundImage: "url('/fitness.jpg')", // public folder me ek pic add karein (fitness.jpg)
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-6xl font-bold mb-4">Welcome to FitLife</h1>
          <p className="text-lg">
            Your ultimate partner for a healthy lifestyle, workouts, and balanced nutrition.
          </p>
          <button className="mt-6 px-8 py-3 bg-green-500 rounded-lg font-semibold hover:bg-green-400">
            Start Your Journey
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-gray-100 text-center">
        <h2 className="text-4xl font-bold mb-6 text-green-600">About Us</h2>
        <p className="max-w-4xl mx-auto text-lg leading-relaxed">
          At <b>FitLife</b>, we believe fitness is not just about exercise but a complete lifestyle.
          Our platform is designed to provide you with workout routines, diet plans, and expert tips
          to help you achieve your fitness goals. Whether you're a beginner or an athlete, we have
          something for everyone.
        </p>
      </section>

      {/* Programs Section */}
      <section className="py-20 px-6 bg-white text-center">
        <h2 className="text-4xl font-bold mb-12 text-green-600">Our Programs</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="p-6 bg-gray-100 rounded-lg shadow hover:scale-105 transition">
            🧘 <h3 className="font-bold text-xl mt-2">Yoga & Meditation</h3>
            <p>Relax your mind and body with guided yoga sessions.</p>
          </div>
          <div className="p-6 bg-gray-100 rounded-lg shadow hover:scale-105 transition">
            🏋️ <h3 className="font-bold text-xl mt-2">Strength Training</h3>
            <p>Build muscle and stamina with our professional gym routines.</p>
          </div>
          <div className="p-6 bg-gray-100 rounded-lg shadow hover:scale-105 transition">
            🥗 <h3 className="font-bold text-xl mt-2">Diet & Nutrition</h3>
            <p>Customized diet plans to complement your workout goals.</p>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 px-6 bg-gray-50 text-center">
        <h2 className="text-4xl font-bold mb-12 text-green-600">Success Stories</h2>
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <p>
              "I lost 15kg in 6 months with FitLife’s amazing trainers and diet plans. Best decision
              ever!"
            </p>
            <p className="mt-4 font-semibold">– Ali Khan</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <p>
              "FitLife helped me build confidence and strength. The yoga program completely changed
              my lifestyle."
            </p>
            <p className="mt-4 font-semibold">– Ayesha Fatima</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 bg-gray-900 text-white text-center">
        <h2 className="text-4xl font-bold mb-6">Join FitLife Today</h2>
        <p className="max-w-xl mx-auto mb-6">
          Ready to transform your life? Send us your details and our trainers will guide you.
        </p>
        <form className="max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 rounded mb-4 text-black"
          ></textarea>
          <button className="w-full bg-green-500 py-3 font-semibold rounded hover:bg-green-400">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-6 text-center">
        <p>© 2025 FitLife. Designed & Developed by Sheeza Fatima.</p>
      </footer>
    </div>
  );
}
