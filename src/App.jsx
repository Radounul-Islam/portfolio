import { useState, useEffect } from "react";
import {
  FaCalendarAlt,
  FaPenNib,
  FaChartLine,
  FaEnvelope,
  FaWhatsapp,
  FaLinkedin,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function App() {
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const services = [
    {
      title: "Social Media Calendar Building",
      icon: <FaCalendarAlt className="text-indigo-600" size={36} />,
      description:
        "Strategic 30-day content plans including post ideas, captions, hashtags, content themes, and growth strategy.",
      samples: [
        {
          title: "Coffee Shop 30-Day Calendar",
          url: "/samples/coffee-calendar.pdf",
        },
        {
          title: "E-commerce Instagram Captions",
          url: "/samples/instagram-captions.pdf",
        },
        {
          title: "Startup Tech Content Themes",
          url: "/samples/tech-content-themes.pdf",
        },
      ],
    },
    {
      title: "Attractive Product Descriptions",
      icon: <FaPenNib className="text-indigo-600" size={36} />,
      description:
        "High-converting, benefit-focused, SEO-optimized descriptions that increase clicks and sales.",
      samples: [
        {
          title: "Wireless Earbuds Description",
          url: "/samples/earbuds-description.pdf",
        },
        {
          title: "Skincare Product Copy (SEO)",
          url: "/samples/skincare-seo.pdf",
        },
        {
          title: "Fashion Product Emotional Copy",
          url: "/samples/fashion-copy.pdf",
        },
      ],
    },
    {
      title: "Business Plan Summary",
      icon: <FaChartLine className="text-indigo-600" size={36} />,
      description:
        "Investor-ready executive summaries with clear problem, solution, market, and revenue model.",
      samples: [
        {
          title: "AI Startup 1-Page Plan",
          url: "/samples/ai-startup-plan.pdf",
        },
        {
          title: "E-commerce Executive Summary",
          url: "/samples/ecommerce-summary.pdf",
        },
        { title: "SaaS Investor-Ready Plan", url: "/samples/saas-plan.pdf" },
      ],
    },
  ];
  return (
    <div className="bg-linear-to-br from-indigo-50 via-white to-purple-50 text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center py-6 px-6 md:px-12 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-indigo-600">Radounul Islam</h1>
        <div className="hidden md:flex gap-8 font-medium">
          <a href="#services" className="hover:text-indigo-600">
            Services
          </a>
          <a href="#contact" className="hover:text-indigo-600">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center py-28 px-6 max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight mb-6"
        >
          AI-Powered Content & Business Growth Solutions
        </motion.h2>
        <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
          Helping businesses grow through strategic content, persuasive
          copywriting, and professional business summaries.
        </p>
        <a
          href="#contact"
          className="bg-indigo-600 text-white px-10 py-4 rounded-2xl shadow-xl hover:bg-indigo-700 transition"
        >
          Work With Me
        </a>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Services
        </h3>
        <div className="grid gap-10 md:grid-cols-3">
          {services.map((service, index) => (
            <div key={index}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition cursor-pointer"
                onClick={() =>
                  setSelectedServiceIndex(
                    selectedServiceIndex === index ? null : index,
                  )
                }
              >
                <div className="flex justify-center mb-6">{service.icon}</div>
                <h4 className="text-xl font-semibold mb-4 text-center">
                  {service.title}
                </h4>
                <p className="text-gray-600 text-center leading-relaxed">
                  {service.description}
                </p>
              </motion.div>

              {/* Mobile Inline Samples */}
              {isMobile && selectedServiceIndex === index && (
                <div className="mt-6 p-6 bg-indigo-100 rounded-3xl">
                  <h4 className="text-xl font-bold mb-4">
                    {service.title} - Sample Work
                  </h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {service.samples.map((sample, i) => (
                      <li key={i}>
                        {sample.title}{" "}
                        <a
                          href={sample.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-indigo-600 px-1 text-white rounded-lg  hover:bg-indigo-700 transition "
                        >
                          ViewPDF
                        </a>{" "}
                        <a
                          href={sample.url}
                          download
                          className="bg-gray-200 text-gray-800 px-1 rounded-lg  hover:bg-gray-300 transition "
                        >
                          Download
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 text-center">
                    <button
                      onClick={() => setSelectedServiceIndex(null)}
                      className="bg-indigo-600 text-white px-4 py-2 rounded-2xl hover:bg-indigo-700 transition"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop Samples Below All Services */}
        {!isMobile && selectedServiceIndex !== null && (
          <div className="mt-16 p-8 bg-indigo-100 rounded-3xl">
            <h4 className="text-2xl font-bold mb-6 text-center">
              {services[selectedServiceIndex].title} - Sample Work
            </h4>
            <ul className="list-disc list-inside space-y-3 max-w-2xl mx-auto text-gray-700">
              {services[selectedServiceIndex].samples.map((sample, i) => (
                <li key={i}>
                  {sample.title}{" "}
                  <a
                    href={sample.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-indigo-600 text-white rounded-lg px-1 hover:bg-indigo-700 transition"
                  >
                    ViewPDF
                  </a>{" "}
                  <a
                    href={sample.url}
                    download
                    className="bg-gray-200 text-gray-800  rounded-lg px-1 hover:bg-gray-300 transition "
                  >
                    Download
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 text-center">
              <button
                onClick={() => setSelectedServiceIndex(null)}
                className="bg-indigo-600 text-white px-6 py-2 rounded-2xl hover:bg-indigo-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-24 text-center bg-indigo-600 text-white px-6"
      >
        <h3 className="text-3xl md:text-4xl font-bold mb-10">
          Let's Work Together
        </h3>
        <div className="flex justify-center gap-8 text-3xl">
          <a
            href="mailto:radoun065@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaEnvelope />
          </a>
          <a
            href="https://wa.me/8801978410037"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp />
          </a>
          <a
            href="https://www.linkedin.com/in/radounul-islam-602a09325/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>
        </div>
      </section>

      <footer className="text-center py-6 bg-indigo-700 text-white">
        © {new Date().getFullYear()} Radounul Islam. All rights reserved.
      </footer>
    </div>
  );
}
