
import { Footer } from "@/Sections/Footer";
import { Header } from "@/Sections/Header";
import { Mail, Phone, MapPin } from "lucide-react";

export const ContactPage = () => {
  return (
    <div className="relative text-slate-700 text-[8.5px] not-italic normal-nums font-medium accent-auto box-border caret-transparent tracking-[normal] leading-[normal] list-outside list-disc overscroll-x-none overscroll-y-none pointer-events-auto scroll-smooth text-start indent-[0px] normal-case visible border-separate font-averta md:text-[10px]">
      <Header />
      <div className="relative text-[8.5px] bg-gradient-to-b from-sky-50 to-white box-border caret-transparent py-[51px] md:text-[10px] md:py-[70px]">
        <div className="relative text-[8.5px] box-border caret-transparent max-w-[994.5px] w-[90%] mx-auto md:text-[10px] md:max-w-[1170px]">
          <div className="text-center mb-[30px] md:mb-[50px]">
            <h1 className="text-3xl font-bold box-border caret-transparent mb-4 md:text-5xl">
              Get in Touch
            </h1>
            <p className="text-sm text-gray-600 md:text-lg">
              Have questions? We're here to help you succeed
            </p>
          </div>
          <div className="flex flex-wrap gap-8">
            <div className="w-full md:w-[calc(50%-16px)]">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name</label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sky-500"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sky-500"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone Number</label>
                    <input
                      type="tel"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sky-500"
                      placeholder="+977 XXXXXXXXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Subject</label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sky-500"
                      placeholder="What is this about?"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Message</label>
                    <textarea
                      rows={5}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sky-500"
                      placeholder="Tell us more..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-sky-500 text-white font-bold py-3 rounded-lg hover:bg-sky-600 transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
            <div className="w-full md:w-[calc(50%-16px)]">
              <div className="bg-white rounded-2xl p-8 shadow-lg mb-6">
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-sky-100 p-3 rounded-lg">
                      <Mail className="w-6 h-6 text-sky-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-gray-600">support@avyass.com</p>
                      <p className="text-gray-600">info@avyass.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-sky-100 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-sky-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-gray-600">+977 1 XXXXXXX</p>
                      <p className="text-gray-600">+977 98XXXXXXXX</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-sky-100 p-3 rounded-lg">
                      <MapPin className="w-6 h-6 text-sky-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Address</h3>
                      <p className="text-gray-600">Kathmandu, Nepal</p>
                      <p className="text-gray-600">Baneshwor, Ward No. 26</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-4">Office Hours</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
