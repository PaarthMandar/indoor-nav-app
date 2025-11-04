import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaSearch, FaMicrophone, FaLayerGroup, FaAndroid, FaApple, FaNodeJs, FaFire, FaVrCardboard, FaMap, FaUniversity, FaHospital, FaShoppingCart, FaPlane, FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { SiGooglemaps } from 'react-icons/si';

function App() {
  return (
    <div className="min-h-screen bg-black">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 bg-black bg-opacity-80 backdrop-blur-md z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-center space-x-6">
            <a href="#hero" className="text-white hover:text-blue-400 transition duration-300">Home</a>
            <a href="#introduction" className="text-white hover:text-blue-400 transition duration-300">Introduction</a>
            <a href="#problem" className="text-white hover:text-blue-400 transition duration-300">Problem</a>
            <a href="#objectives" className="text-white hover:text-blue-400 transition duration-300">Objectives</a>
            <a href="#solution" className="text-white hover:text-blue-400 transition duration-300">Solution</a>
            <a href="#features" className="text-white hover:text-blue-400 transition duration-300">Features</a>
            <a href="#architecture" className="text-white hover:text-blue-400 transition duration-300">Architecture</a>
            <a href="#technology" className="text-white hover:text-blue-400 transition duration-300">Technology</a>
            <a href="#usecases" className="text-white hover:text-blue-400 transition duration-300">Use Cases</a>
            <a href="#team" className="text-white hover:text-blue-400 transition duration-300">Team</a>
            <a href="#future" className="text-white hover:text-blue-400 transition duration-300">Future</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 to-cyan-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="absolute inset-0">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center z-10 px-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4">Indoor Navigation App</h1>
          <p className="text-xl md:text-2xl mb-8">Smart Indoor Navigation for Malls, Hospitals, and Universities.</p>
          <div className="flex flex-col items-center space-y-4">
            <button className="bg-black border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition duration-300 shadow-lg">Get Started</button>
            <button className="bg-black border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition duration-300">Learn More</button>
          </div>
        </motion.div>
      </section>

      {/* Introduction Section */}
      <section id="introduction" className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-white mb-8">What is Indoor Navigation?</h2>
            <div className="flex flex-col md:flex-row items-center justify-center">
              <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                <p className="text-lg text-white leading-relaxed">
                  Indoor navigation technology uses advanced sensors, GPS alternatives, and mapping algorithms to guide users within buildings.
                  It addresses the limitations of traditional GPS systems that struggle indoors, providing accurate, real-time directions
                  for complex environments like shopping malls, hospitals, and university campuses.
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center">
                <FaMap className="text-8xl text-blue-500" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Statement */}
      <section id="problem" className="py-20 px-4 md:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center text-white mb-12"
          >
            The Problem
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: FaMapMarkerAlt, text: "Difficulty finding specific rooms or stores" },
              { icon: FaSearch, text: "Time-consuming searches in large buildings" },
              { icon: FaMicrophone, text: "Accessibility challenges for visually impaired" },
              { icon: FaLayerGroup, text: "Confusion with multi-floor layouts" },
              { icon: FaVrCardboard, text: "Lack of real-time updates on crowd or events" }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300"
              >
                <item.icon className="text-4xl text-blue-500 mb-4" />
                <p className="text-white">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section id="objectives" className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center text-white mb-12"
          >
            Our Objectives
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: FaMapMarkerAlt, title: "Accuracy", desc: "Precise location tracking" },
              { icon: FaVrCardboard, title: "Accessibility", desc: "Inclusive navigation for all" },
              { icon: FaSearch, title: "Time Saving", desc: "Quick route finding" },
              { icon: FaMicrophone, title: "User Experience", desc: "Intuitive interface" }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 text-center backdrop-blur-sm bg-opacity-80"
              >
                <item.icon className="text-5xl text-blue-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-white">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Proposed Solution */}
      <section id="solution" className="py-20 px-4 md:px-8 bg-gradient-to-r from-blue-100 to-cyan-100">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-white mb-8">Our Solution</h2>
            <p className="text-lg text-white mb-12 max-w-3xl mx-auto">
              Our Indoor Navigation App combines cutting-edge technologies like Bluetooth beacons, Wi-Fi positioning,
              and augmented reality to provide seamless navigation within buildings. Users can search for destinations,
              receive turn-by-turn directions, and access real-time information about their surroundings.
            </p>
            <div className="bg-gray-900 p-8 rounded-2xl shadow-xl max-w-md mx-auto">
              <div className="bg-gray-800 h-64 rounded-lg flex items-center justify-center">
                <span className="text-white">Mobile App Mockup</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center text-white mb-12"
          >
            Key Features
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: FaMapMarkerAlt, title: "Real-time Tracking", desc: "Live location updates" },
              { icon: FaMicrophone, title: "Voice Assistance", desc: "Hands-free navigation" },
              { icon: FaLayerGroup, title: "Multi-floor Navigation", desc: "Seamless floor transitions" },
              { icon: FaSearch, title: "Search Rooms/Stores", desc: "Quick destination lookup" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 text-center"
              >
                <item.icon className="text-4xl text-blue-500 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-white">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* System Architecture */}
      <section id="architecture" className="py-20 px-4 md:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center text-white mb-12"
          >
            System Architecture
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-gray-900 p-8 rounded-2xl shadow-xl"
          >
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <FaMapMarkerAlt className="text-white text-2xl" />
                </div>
                <p className="font-semibold">Indoor Sensors</p>
              </div>
              <div className="text-2xl text-gray-400">→</div>
              <div className="text-center">
                <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <FaNodeJs className="text-white text-2xl" />
                </div>
                <p className="font-semibold">Data Processing</p>
              </div>
              <div className="text-2xl text-gray-400">→</div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <FaAndroid className="text-white text-2xl" />
                </div>
                <p className="font-semibold">App</p>
              </div>
              <div className="text-2xl text-gray-400">→</div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <FaMap className="text-white text-2xl" />
                </div>
                <p className="font-semibold">User Navigation</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technology Stack */}
      <section id="technology" className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center text-white mb-12"
          >
            Technology Stack
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              { icon: FaAndroid, name: "Android" },
              { icon: FaApple, name: "iOS" },
              { icon: FaFire, name: "Firebase" },
              { icon: FaNodeJs, name: "Node.js" },
              { icon: SiGooglemaps, name: "Google Maps" }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 text-center"
              >
                <item.icon className="text-4xl text-blue-500 mb-2 mx-auto" />
                <p className="font-semibold text-white">{item.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="usecases" className="py-20 px-4 md:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center text-white mb-12"
          >
            Use Cases
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: FaUniversity, title: "Universities", desc: "Navigate campus buildings" },
              { icon: FaHospital, title: "Hospitals", desc: "Find departments quickly" },
              { icon: FaShoppingCart, title: "Malls", desc: "Locate stores and services" },
              { icon: FaPlane, title: "Airports", desc: "Navigate terminals efficiently" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 text-center"
              >
                <item.icon className="text-4xl text-blue-500 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-white">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center text-white mb-12"
          >
            Our Team
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Dishan", id: "ID: 12345", role: "Lead Developer" },
              { name: "Paarth Mandar", id: "ID: 12346", role: "UI/UX Designer" },
              { name: "Sankalp", id: "ID: 12347", role: "Backend Engineer" },
              { name: "RaghavKrishna", id: "ID: 12348", role: "Project Manager" }
            ].map((member, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">{member.name[0]}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-white text-sm mb-2">{member.id}</p>
                <p className="text-blue-600 font-medium">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conclusion & Future Scope */}
      <section id="future" className="py-20 px-4 md:px-8 bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold mb-8"
          >
            Future Scope
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "AI-based routes",
              "AR Navigation",
              "IoT Integration",
              "Multilingual Support"
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white bg-opacity-20 backdrop-blur-sm p-6 rounded-xl"
              >
                <p className="text-lg font-semibold">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Indoor Navigation App</h3>
              <p className="text-gray-400">Revolutionizing indoor navigation for a smarter world.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <p className="text-gray-400 mb-2">Email: info@indoor-nav.com</p>
              <p className="text-gray-400">Phone: +1 (123) 456-7890</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <FaGithub className="text-2xl hover:text-blue-400 cursor-pointer" />
                <FaLinkedin className="text-2xl hover:text-blue-400 cursor-pointer" />
                <FaTwitter className="text-2xl hover:text-blue-400 cursor-pointer" />
                <FaEnvelope className="text-2xl hover:text-blue-400 cursor-pointer" />
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400">&copy; 2023 Indoor Navigation App. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
