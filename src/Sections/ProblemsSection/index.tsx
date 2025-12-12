import { ProblemCard } from "./components/ProblemCard";

export const ProblemsSection = () => {
  return (
    <div className="relative text-[8.5px] bg-[linear-gradient(rgb(255,228,238),rgb(255,241,246)_40.71%,rgb(250,238,245)_87.71%)] box-border caret-transparent py-[51px] md:text-[10px] md:py-[70px] before:accent-auto before:bg-[url('https://image.prepladder.com/content/TRWdpwo3GBFOgWatnqiW1739166635.png')] before:bg-no-repeat before:bg-contain before:box-border before:caret-transparent before:text-slate-700 before:block before:text-[8.5px] before:not-italic before:normal-nums before:font-medium before:h-[161.5px] before:tracking-[normal] before:leading-[normal] before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-[42.5px] before:border-separate before:left-0 before:top-[42.5px] before:font-averta before:md:text-[10px] before:md:h-[190px] before:md:w-[75px] before:md:top-[50px] after:accent-auto after:bg-[url('https://image.prepladder.com/content/hZECc21DvhUArMsnnDav1743664466.png')] after:bg-no-repeat after:bg-contain after:box-border after:caret-transparent after:text-slate-700 after:block after:text-[8.5px] after:not-italic after:normal-nums after:font-medium after:h-[161.5px] after:tracking-[normal] after:leading-[normal] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:translate-y-[-80.75px] after:visible after:w-[52.7px] after:border-separate after:right-0 after:top-[30%] after:font-averta after:md:text-[10px] after:md:h-[190px] after:md:translate-y-[-95px] after:md:w-[62px]">
      <div className="relative text-[8.5px] box-border caret-transparent max-w-[994.5px] w-[90%] mx-auto md:text-[10px] md:max-w-[1170px]">
        <div className="text-[8.5px] box-border caret-transparent mb-[45.05px] md:text-[10px] md:mb-[53px]">
          <div className="text-2xl font-bold box-border caret-transparent max-w-[595px] text-center mx-auto md:text-[40px] md:max-w-[700px]">
            What's Holding You Back in MBBS Prep? Avyaas Fixed It
          </div>
        </div>
        <div className="text-[8.5px] box-border caret-transparent gap-x-[17px] flex flex-wrap gap-y-[17px] md:text-[10px] md:gap-x-5 md:gap-y-5">
          <ProblemCard
            imageUrl="https://c.animaapp.com/miy4x760UuEdC1/assets/83HxsHO7ClyfrBFuNb121739181057.svg"
            imageAlt="image"
            title="Long Lectures Draining Your Energy?"
            description="Dive into 15% shorter video lectures, backed by animations, 3D models, and available in both हिंglish and English for faster, smarter learning."
          />
          <ProblemCard
            imageUrl="https://c.animaapp.com/miy4x760UuEdC1/assets/w2iJBk6LJUbKe7hIHNPT1739260133.svg"
            imageAlt="image"
            title="Struggling to Revise Vast Topics Quickly?"
            description="Focus only on what matters—high-yield Treasures deliver crisp, exam-relevant summary charts to boost recall and retention."
          />
          <ProblemCard
            imageUrl="https://c.animaapp.com/miy4x760UuEdC1/assets/4wWUPWWRgwnABRCNcSKi1739260175.svg"
            imageAlt="image"
            title="Losing Confidence Under Exam Pressure?"
            description="Simulate the real exam with full-length mock tests, identify your weaknesses, and fine-tune your strategy with every attempt."
          />
          <ProblemCard
            imageUrl="https://c.animaapp.com/miy4x760UuEdC1/assets/BoRjf5LwKO0XGr7Vpc8y1739260227.svg"
            imageAlt="image"
            title="Can't Seem to Crack MCQs?"
            description="Practice smarter with expert-curated MCQs and revise on the go with Audio QBank—available in both हिंglish and English."
          />
          <ProblemCard
            imageUrl="https://c.animaapp.com/miy4x760UuEdC1/assets/ei0k0vQysT4Ulz9zpaxl1739260251.svg"
            imageAlt="image"
            title="IBQs Feel Unpredictable and Tricky?"
            description="Master them with clinical visuals and real case-based illustrations that train your eye for every IBQ twist."
          />
          <ProblemCard
            imageUrl="https://c.animaapp.com/miy4x760UuEdC1/assets/3f3aSUansjhn6hqESgao1739260191.svg"
            imageAlt="image"
            title="Unorganized Notes Making Your Revision Harder?"
            description="Master topics faster with visually rich notes, smart flowcharts, tables, and illustrations that simplify even the trickiest concepts."
          />
        </div>
      </div>
    </div>
  );
};
