import { TestimonialCard } from "./TestimonialCard";

type TestimonialSliderProps = {
  currentSlide: number;
};

export const TestimonialSlider = ({ currentSlide }: TestimonialSliderProps) => {
  const testimonials = [
    {
      videoThumbnailUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/Dp8hZHxH9qtVgKNDiP6j1756117162.png",
      videoThumbnailAlt: "image",
      playIconUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/xQFLNYlVC8KDUUnt79kY1736250248.png",
      doctorImageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      doctorName: "Dr. Sanjay",
      testimonialText: "I used to get more negatives in Avyass GTs, but analyzing them helped me sharpen my approach. That's what gave me the edge in the real exam.",
      rank: "Rank 7",
      exam: "NEET PG '25"
    },
    {
      videoThumbnailUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/7KFR6U8nfLBwS0rg1k8q1756117248.png",
      videoThumbnailAlt: "image",
      playIconUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/xQFLNYlVC8KDUUnt79kY1736250248.png",
      doctorImageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      doctorName: "Dr. Nishid",
      testimonialText: "Avyass's QBank, using bookmarks and highlights to quickly revise weak areas. I gave GTs regularly, emphasizing that consistency is key: Don't fear low scores in GTs. They are learning experiences, not the final result.",
      rank: "Rank 11",
      exam: "NEET PG '25"
    },
    {
      videoThumbnailUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/RCjj1b9ypS2FCXt8k8C71756117398.png",
      videoThumbnailAlt: "image",
      playIconUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/xQFLNYlVC8KDUUnt79kY1736250248.png",
      doctorImageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      doctorName: "Dr. Sahed",
      testimonialText: "Every single Medicine question in NEET PG was from your Medicine notes, Sir. I didn't get a single one wrong. Calling Avyass's QBank aligned with real exam questions",
      rank: "Rank 13",
      exam: "NEET PG '25"
    },
    {
      videoThumbnailUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/gHAqbW1niJLokt6opQRQ1756117483.jpg",
      videoThumbnailAlt: "image",
      playIconUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/xQFLNYlVC8KDUUnt79kY1736250248.png",
      doctorImageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      doctorName: "Dr. Jyotiprakash",
      testimonialText: "Avyass's Rapid Revision and especially video solutions in GTs: A 2-minute video explanation clarified concepts better than pages of text.",
      rank: "Rank 15",
      exam: "NEET PG '25"
    },
    {
      videoThumbnailUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/YmXFyDlrXVVkCg1JORrw1756117524.png",
      videoThumbnailAlt: "image",
      playIconUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/xQFLNYlVC8KDUUnt79kY1736250248.png",
      doctorImageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      doctorName: "Dr. Sakshi",
      testimonialText: "Credits to Dr. Preeti Sharma for Patho & Micro mnemonics, and Dr. Ankit Kumar for simplifying Pharma with Medicine.",
      rank: "Rank 21",
      exam: "NEET PG '25"
    },
    {
      videoThumbnailUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/Thumbnail.webp",
      videoThumbnailAlt: "image",
      playIconUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/xQFLNYlVC8KDUUnt79kY1736250248.png",
      doctorImageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      doctorName: "Dr. Abhinav",
      testimonialText: "One of the good things about Avyass GTs is that they use PYQs to make new questions around the same topic, and that helps you think in the way you actually need to during the exam",
      rank: "Rank 3",
      exam: "INI-CET '25"
    },
    {
      videoThumbnailUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/Thumbnail_(1).webp",
      videoThumbnailAlt: "image",
      playIconUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/xQFLNYlVC8KDUUnt79kY1736250248.png",
      doctorImageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      doctorName: "Dr. Sumeet",
      testimonialText: "So many INI-CET questions came from what was highlighted in the Avyass sessions.",
      rank: "Rank 6",
      exam: "INI-CET '25"
    },
    {
      videoThumbnailUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/Thumbnail_(2).webp",
      videoThumbnailAlt: "image",
      playIconUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/xQFLNYlVC8KDUUnt79kY1736250248.png",
      doctorImageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      doctorName: "Dr. Anjali",
      testimonialText: "GT analysis is extremely important. Avyass's color coding and option-wise explanation helped me understand why other options were wrong, which is crucial in INI-CET, where elimination plays a major role",
      rank: "Rank 16",
      exam: "INI-CET '25"
    },
    {
      videoThumbnailUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/Thumbnail_(3).webp",
      videoThumbnailAlt: "image",
      playIconUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/xQFLNYlVC8KDUUnt79kY1736250248.png",
      doctorImageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      doctorName: "Dr. Soham",
      testimonialText: "That topic-wise PYQ feature helped me a lot in improving my understanding and exam pattern awareness.",
      rank: "Rank 20",
      exam: "INI-CET '25"
    },
    {
      videoThumbnailUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/Thumbnail_(4).webp",
      videoThumbnailAlt: "image",
      playIconUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/xQFLNYlVC8KDUUnt79kY1736250248.png",
      doctorImageUrl: "https://c.animaapp.com/miy4x760UuEdC1/assets/s4GXBHGkfMNQVcBQ4lTA1675405606.png",
      doctorName: "Dr. Manav",
      testimonialText: "After completing my second revision, I took the next Avyass GT, and my score improved",
      rank: "Rank 21",
      exam: "INI-CET '25"
    }
  ];

  return (
    <div className="relative text-[8.5px] box-border caret-transparent overflow-hidden md:text-[10px]">
      <div 
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {testimonials.map((testimonial, index) => (
          <div key={index} className="min-w-full px-2 md:px-4">
            <TestimonialCard {...testimonial} />
          </div>
        ))}
      </div>
    </div>
  );
};
