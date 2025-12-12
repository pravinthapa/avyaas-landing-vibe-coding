export type FacultyCardProps = {
  imageUrl: string;
  name: string;
  designation: string;
  specialization: string;
  experience: string;
  education: string;
  description: string;
};

export const FacultyCard = (props: FacultyCardProps) => {
  return (
    <div className="text-[8.5px] bg-white box-border caret-transparent w-full border border-gray-200 rounded-[13.6px] overflow-hidden hover:shadow-xl transition-shadow md:text-[10px] md:w-[calc(33.33%_-_20px)] md:rounded-2xl">
      <div className="bg-gradient-to-br from-sky-100 to-sky-200 p-8 flex items-center justify-center">
        <img
          alt={props.name}
          src={props.imageUrl}
          className="w-24 h-24 rounded-full border-4 border-white shadow-lg md:w-32 md:h-32"
        />
      </div>
      <div className="p-[17px] md:p-6">
        <h3 className="text-xl font-bold mb-1 md:text-2xl">
          {props.name}
        </h3>
        <div className="text-sky-500 text-sm font-semibold mb-3 md:text-base">
          {props.designation}
        </div>
        <div className="space-y-2 mb-4">
          <div className="flex items-start gap-2">
            <span className="text-xs font-semibold text-gray-500 min-w-[80px] md:text-sm">
              Specialization:
            </span>
            <span className="text-xs text-gray-700 md:text-sm">
              {props.specialization}
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-xs font-semibold text-gray-500 min-w-[80px] md:text-sm">
              Experience:
            </span>
            <span className="text-xs text-gray-700 md:text-sm">
              {props.experience}
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-xs font-semibold text-gray-500 min-w-[80px] md:text-sm">
              Education:
            </span>
            <span className="text-xs text-gray-700 md:text-sm">
              {props.education}
            </span>
          </div>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed md:text-base">
          {props.description}
        </p>
      </div>
    </div>
  );
};
