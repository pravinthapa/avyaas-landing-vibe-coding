import { FacultyCard } from "@/Sections/FacultySection/components/FacultyCard";
import { Footer } from "@/Sections/Footer";
import { Header } from "@/Sections/Header";


export const FacultyPage = () => {
  const facultyMembers = [
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      name: "Dr. Rajesh Sharma",
      designation: "Professor of Medicine",
      specialization: "Internal Medicine & Cardiology",
      experience: "15+ Years",
      education: "MBBS, MD (Medicine), DM (Cardiology)",
      description: "Expert in clinical medicine with a passion for teaching complex concepts in simple ways."
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      name: "Dr. Priya Thapa",
      designation: "Associate Professor",
      specialization: "Pathology & Microbiology",
      experience: "12+ Years",
      education: "MBBS, MD (Pathology)",
      description: "Known for her innovative mnemonics and visual teaching methods in pathology."
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      name: "Dr. Ankit Kumar",
      designation: "Senior Faculty",
      specialization: "Pharmacology",
      experience: "10+ Years",
      education: "MBBS, MD (Pharmacology)",
      description: "Simplifies pharmacology with clinical correlations and real-world applications."
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      name: "Dr. Suman Adhikari",
      designation: "Professor of Surgery",
      specialization: "General Surgery",
      experience: "18+ Years",
      education: "MBBS, MS (General Surgery)",
      description: "Brings extensive surgical experience to help students master surgical concepts."
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      name: "Dr. Preeti Sharma",
      designation: "Assistant Professor",
      specialization: "Anatomy",
      experience: "8+ Years",
      education: "MBBS, MS (Anatomy)",
      description: "Expert in visual anatomy teaching with 3D models and clinical correlations."
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      name: "Dr. Ramesh Poudel",
      designation: "Senior Consultant",
      specialization: "Pediatrics",
      experience: "14+ Years",
      education: "MBBS, MD (Pediatrics)",
      description: "Passionate about pediatric medicine and helping students understand child health."
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      name: "Dr. Kavita Rai",
      designation: "Associate Professor",
      specialization: "Obstetrics & Gynecology",
      experience: "11+ Years",
      education: "MBBS, MD (OBG)",
      description: "Specializes in women's health with a focus on high-yield exam topics."
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      name: "Dr. Bikash Shrestha",
      designation: "Senior Faculty",
      specialization: "Radiology",
      experience: "9+ Years",
      education: "MBBS, MD (Radiology)",
      description: "Expert in image-based questions and radiological interpretation for NEET PG."
    },
    {
      imageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      name: "Dr. Nisha Karki",
      designation: "Assistant Professor",
      specialization: "Psychiatry",
      experience: "7+ Years",
      education: "MBBS, MD (Psychiatry)",
      description: "Makes psychiatry interesting with case-based learning and clinical scenarios."
    }
  ];

  return (
    <div className="relative text-slate-700 text-[8.5px] not-italic normal-nums font-medium accent-auto box-border caret-transparent tracking-[normal] leading-[normal] list-outside list-disc overscroll-x-none overscroll-y-none pointer-events-auto scroll-smooth text-start indent-[0px] normal-case visible border-separate font-averta md:text-[10px]">
      <Header />
      <div className="relative text-[8.5px] bg-gradient-to-b from-sky-50 to-white box-border caret-transparent py-[51px] md:text-[10px] md:py-[70px]">
        <div className="relative text-[8.5px] box-border caret-transparent max-w-[994.5px] w-[90%] mx-auto md:text-[10px] md:max-w-[1170px]">
          <div className="text-center mb-[30px] md:mb-[50px]">
            <h1 className="text-3xl font-bold box-border caret-transparent mb-4 md:text-5xl">
              Meet Our Expert Faculty
            </h1>
            <p className="text-sm text-gray-600 md:text-lg">
              Learn from Nepal's top medical educators with years of teaching experience
            </p>
          </div>
          <div className="text-[8.5px] box-border caret-transparent gap-x-[17px] flex flex-wrap gap-y-[17px] md:text-[10px] md:gap-x-5 md:gap-y-5">
            {facultyMembers.map((faculty, index) => (
              <FacultyCard key={index} {...faculty} />
            ))}
          </div>
          <div className="bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl p-8 text-white text-center mt-[50px]">
            <h2 className="text-2xl font-bold mb-4 md:text-3xl">
              Want to Learn from the Best?
            </h2>
            <p className="text-lg mb-6">
              Join thousands of students who have achieved their dreams with our expert faculty
            </p>
            <button className="bg-white text-sky-500 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              Start Learning Today
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
