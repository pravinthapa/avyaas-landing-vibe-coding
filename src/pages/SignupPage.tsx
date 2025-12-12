import { Footer } from "@/Sections/Footer";
import { Header } from "@/Sections/Header";
import { Link } from "react-router-dom";


export const SignupPage = () => {
  return (
    <div className="relative text-slate-700 text-[8.5px] not-italic normal-nums font-medium accent-auto box-border caret-transparent tracking-[normal] leading-[normal] list-outside list-disc overscroll-x-none overscroll-y-none pointer-events-auto scroll-smooth text-start indent-[0px] normal-case visible border-separate font-averta md:text-[10px]">
      <Header />
      <div className="relative text-[8.5px] bg-gradient-to-b from-sky-50 to-white box-border caret-transparent py-[51px] min-h-[calc(100vh-200px)] flex items-center md:text-[10px] md:py-[70px]">
        <div className="relative text-[8.5px] box-border caret-transparent max-w-[500px] w-[90%] mx-auto md:text-[10px]">
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold box-border caret-transparent mb-2 md:text-4xl">
                Create Account
              </h1>
              <p className="text-sm text-gray-600 md:text-base">
                Start your NEET PG preparation journey with Avyass
              </p>
            </div>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sky-500"
                  placeholder="Enter your full name"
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
                <label className="block text-sm font-semibold mb-2">Password</label>
                <input
                  type="password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sky-500"
                  placeholder="Create a password"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Confirm Password</label>
                <input
                  type="password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sky-500"
                  placeholder="Confirm your password"
                />
              </div>
              <div className="flex items-start">
                <input type="checkbox" className="mr-2 mt-1" />
                <span className="text-sm text-gray-600">
                  I agree to the{" "}
                  <a href="#" className="text-sky-500 hover:text-sky-600">
                    Terms & Conditions
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-sky-500 hover:text-sky-600">
                    Privacy Policy
                  </a>
                </span>
              </div>
              <button
                type="submit"
                className="w-full bg-sky-500 text-white font-bold py-3 rounded-lg hover:bg-sky-600 transition-colors"
              >
                Create Account
              </button>
            </form>
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link to="/login" className="text-sky-500 font-semibold hover:text-sky-600">
                  Login
                </Link>
              </p>
            </div>
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or sign up with</span>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <img src="https://c.animaapp.com/miy4x760UuEdC1/assets/rjzbzG7n9DCG5Mv01qaf1657021358.svg" alt="Google" className="w-5 h-5 mr-2" />
                  Google
                </button>
                <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <img src="https://c.animaapp.com/miy4x760UuEdC1/assets/rjzbzG7n9DCG5Mv01qaf1657021358.svg" alt="Facebook" className="w-5 h-5 mr-2" />
                  Facebook
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
