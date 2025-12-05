import { GraphLineIcon } from "@/components/common/svgIcons";
import { Star } from "lucide-react";

{/* <Star /> */}

const TestimonialCarousel = ({ testimonals } : {testimonals: Testimonial[] | null}) => {
  if (!testimonals) return null;

  return testimonals.map((testimonal) => (
    <div key={testimonal.key} className="border-2 rounded-xl mx-auto p-6 md:p-8 m-6 flex flex-col gap-4 bg-[#19161C] z-10 min-w-full md:min-w-1/3">
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className="text-yellow-500" 
            fill={i < testimonal.rating ? "currentColor" : "none"}
          />
        ))}
      </div>
      <p className="text-black dark:text-white text-sm">"{testimonal.content}"</p>
      <div className="flex border-1 border-[#388CFA33] bg-[#388CFA33] p-4 rounded-lg flex-col">
          <h5 className="text-sm font-semibold">
            <GraphLineIcon className="inline-block mr-2 text-[#16A249]" />
            {testimonal.card.title}
          </h5>
          <span className="text-2xl font-bold text-green-600">{testimonal.card.value} </span>
          <span className="text-sm text-gray-500">{testimonal.card.timeframe}</span>
        </div>
      <div className="flex">
        <img src={testimonal.user.avatar} alt={testimonal.user.name} className="w-12 h-12 rounded-full mr-4" />
        <div>
          <h3 className="text-lg font-semibold">{testimonal.user.name}</h3>
          <p className="text-sm text-gray-500">{testimonal.user.role}</p>
        </div>
      </div>
    </div>
  ));
};

export default TestimonialCarousel;