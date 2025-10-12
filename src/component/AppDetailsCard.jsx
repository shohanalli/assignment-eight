import { Download, Star, ThumbsUp } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';



const AppDetailsCard = ({app}) => {
    const [installed, setInstalled] = useState(false)

const {id, image, title, companyName, downloads, ratingAvg, reviews, size} = app;


 useEffect(() => {
    const existing = JSON.parse(localStorage.getItem('installation')) || [];
    const isInstalled = existing.some((item) => item.id === id);
    if (isInstalled) setInstalled(true);
  }, [id]);




  const handleInstall = () => {
    setInstalled(true);
    toast.success(`${title} installed successfully!`);
    const existing = JSON.parse(localStorage.getItem('installation')) || [];
    const isAlreadyInstalled = existing.some((item) => item.id === id);
    if (!isAlreadyInstalled) {
      const updated = [...existing, app];
      localStorage.setItem('installation', JSON.stringify(updated));
    }

  };

    return (
        <div>
            <div className='bg-[#F5F5F5] py-10'>
<div className='w-[95%] md:w-[90%] mx-auto'>
<div className="card card-side bg-base-100 shadow-sm">
  <figure>
    <img className="h-full w-full object-contain"
      src={image}
      alt={title}/>
  </figure>
  <div className="card-body">
    <h2 className="card-title text-3xl text-[#001931] py-3">{title}</h2>
    <p className='text-[18px]'>Developed by <span className='text-[#632EE3]'>{companyName}</span></p>
    <div className='flex items-center gap-10'>
        <div className='p-6'>
            <Download color='#00D390'></Download>
            <p className='text-sm text-[#001931]'>Downloads</p>
            <p className='text-3xl font-bold text-[#001931]'>{downloads}M</p>
        </div>
        <div>
            <Star color='#FF8811'/>  
            <p className='text-sm text-[#001931]'>Average Ratings</p>
            <p className='text-3xl font-bold text-[#001931]'>{ratingAvg}</p>
        </div>
        <div>
            <ThumbsUp color="#632ee3" />
            <p className='text-sm text-[#001931]'>Total Reviews</p>
            <p className='text-3xl font-bold text-[#001931]'>{reviews}</p>
        </div>
    </div>
    <div className="card-actions justify-start">
    <div onClick={handleInstall} className= {`${installed ? "bg-[#063d2c]" : "bg-[#00D390]"} flex justify-center text-base px-6 py-3 text-amber-50 rounded-md`} >
    <Link >{installed ? "Installed" : `Install Now (${size} MB)`}</Link>
    <ToastContainer/>
    </div>
    </div>
  </div>
</div>

</div>
</div>

        </div>
    );
};

export default AppDetailsCard;
