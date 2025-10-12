import React from "react";
import { Download } from "lucide-react";
import { Star } from "lucide-react";
import { Link } from "react-router";
const AppCards = ({ app }) => {
  const { title, downloads, ratingAvg, image, id, companyName
 } = app;
  return (
        <Link to={`/apps/${id}`}>
    <div>
        <div className="card bg-base-100 shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer w-full max-w-sm mx-auto">
        <figure className="h-48 w-full overflow-hidden">
          <img className="h-full w-full object-cover"
            src={image}
            alt={companyName}
          />
        </figure>

        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <div className="card-actions justify-between">
        <div className=" px-3 py-1 text-sm">
        <div className="bg-[#F1F5E8] text-[#00D390] flex p-1 gap-2">
        <Download size={16}/>
           {downloads}M
        </div>
        </div>
        <div className=" px-3 py-1 text-sm">
    <div className="bg-[#FFF0E1] text-[#FF8811] flex p-1 gap-2">
       <Star size={16}/>
         {ratingAvg}
    </div>

        </div>
          </div>
        </div>
      </div>

    </div>
    </Link>
  );
};

export default AppCards;
