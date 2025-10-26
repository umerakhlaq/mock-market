import { Users, Target, Rocket, Star, Award, Globe, Shield, Heart } from "lucide-react";
import Footer from "../components/Footer";

export default function About() {
  const stats = [
    { number: "10K+", label: "Happy Customers" },
    { number: "500+", label: "Products" },
    { number: "50+", label: "Brands" },
    { number: "24/7", label: "Support" }
  ];

  const values = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Trust & Quality",
      description: "Every product is carefully selected and verified for quality assurance."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Reach",
      description: "Serving customers worldwide with fast and reliable shipping options."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Customer First",
      description: "Your satisfaction is our top priority in every decision we make."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Excellence",
      description: "Committed to delivering exceptional service and premium products."
    }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image: "👩‍💼",
      description: "Passionate about creating exceptional shopping experiences."
    },
    {
      name: "Mike Chen",
      role: "Head of Products",
      image: "👨‍💻",
      description: "Curates the best products from around the world."
    },
    {
      name: "Emily Davis",
      role: "Customer Success",
      image: "👩‍🎨",
      description: "Ensures every customer feels valued and supported."
    },
    {
      name: "Alex Rodriguez",
      role: "Tech Lead",
      image: "👨‍🔧",
      description: "Builds the technology that makes shopping seamless."
    }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 min-h-screen text-gray-800">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-xl animate-pulse animation-delay-2000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto text-center py-24 px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
            About FakeStore
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed font-light">
            Welcome to your trusted destination for quality products and exceptional shopping experiences. 
            We're redefining e-commerce with innovation, trust, and customer-centric values.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission, Vision, Values Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Mission */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="flex items-center justify-center bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl w-20 h-20 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Target className="text-white w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Our Mission
            </h2>
            <p className="text-gray-600 text-center leading-relaxed">
              To revolutionize online shopping by delivering exceptional quality products, 
              outstanding customer service, and creating memorable shopping experiences 
              that exceed expectations.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="flex items-center justify-center bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl w-20 h-20 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Rocket className="text-white w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Our Vision
            </h2>
            <p className="text-gray-600 text-center leading-relaxed">
              To become the world's most trusted e-commerce platform, known for innovation, 
              reliability, and creating meaningful connections between customers and quality products.
            </p>
          </div>

          {/* Team */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="flex items-center justify-center bg-gradient-to-r from-green-500 to-green-600 rounded-2xl w-20 h-20 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Users className="text-white w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Our Team
            </h2>
            <p className="text-gray-600 text-center leading-relaxed">
              A diverse team of passionate innovators, tech experts, and customer advocates 
              working together to build something extraordinary for our global community.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group text-center"
            >
              <div className="flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <div className="text-white">
                  {value.icon}
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gradient-to-r from-gray-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate people behind FakeStore's success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {member.image}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium inline-block mb-3">
                  {member.role}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-6">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-4 rounded-2xl">
              <Star className="w-12 h-12 text-yellow-300" fill="currentColor" />
            </div>
          </div>
          <h2 className="text-4xl font-bold mb-6">
            Join Thousands of Happy Customers
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience the difference that quality products and exceptional service can make. 
            Start your shopping journey with us today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
              Start Shopping Now
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300">
              Contact Our Team
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}