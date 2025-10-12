import { Download, Star } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';


const Installation = () => {
  const [installedApps,  setInstalledApps] = useState([]);
  const [short, setShort] = useState('default');
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('installation')) || [];
    setInstalledApps(stored);
  }, []);
const handelRemove=(app)=>{
    const updated = installedApps.filter(item => item.id !== app.id);
    localStorage.setItem("installation", JSON.stringify(updated));
    setInstalledApps(updated);
    toast.success(`${app.title} Uninstalled succesfully !`)
};
const handelSort =(order)=>{
  setShort(order)
  let shorted = [...installedApps];
  if(order === 'high'){
    shorted.sort((a,b)=> Number(b.downloads) - Number(a.downloads))
  }else if(order === 'low'){
shorted.sort((a,b)=> Number(a.downloads) - Number(b.downloads))
  }else{
    shorted = JSON.parse(localStorage.getItem('installation')) || [];
  }
  setInstalledApps(shorted);
}
  return (
    <div className="p-6 w-full md:w-[80%]  mx-auto">
      <h1 className="text-4xl my-5 font-bold text-center text-[#001931]">Your Installed Apps</h1>
    <p className="text-sm my-3 text-[#627382] text-center">Explore All Trending Apps on the Market developed by us</p>
    <div className='flex justify-between py-6'>
<h1 className='text-2xl font-bold text-[#001931]'>{installedApps.length} App Found</h1>
      <select value={short} onChange={(e)=>handelSort(e.target.value)} className="select">
  <option value="default">Sort by size</option>
  <option value="high">High-Low</option>
  <option value="low">Low-High</option>
</select>

    </div>
      {installedApps.length === 0 ? (
        <p className="text-center text-3xl text-[#001931]">No apps installed yet.</p>

      ) : (
        <div className="space-y-4">
          {installedApps.map((app) => (
            <div
              key={app.id}
              className="card card-side bg-base-100 shadow-sm "
            >
              <figure className='p-2 '>
                <img
                  src={app.image}
                  alt={app.title}
                  className="w-28 h-20 object-cover"
                />
              </figure>
              <div className="card-body flex flex-row justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-[#001931]">{app.title}</h2>
                <div className='flex gap-3'>
                  <div className='flex gap-1 items-center justify-between'><Download size={16} color="#00d390" /><p className='text-[14px] text-[#00d390]'>{app.downloads}M</p></div>
                   <div className='flex gap-1 items-center justify-between'><Star size={16} color="#ff8811" /><p className='text-[14px] text-[#ff8811]'>{app.ratingAvg}</p></div>
                   <div><p className='text-[14px] text-[#627382]'>{app.size}</p></div>
                </div>

                </div>
                <div>
                <button
                  className="btn text-[#ffff] bg-[#00D390]"
                  onClick={()=>handelRemove(app)}
                >Uninstall
                </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
            <ToastContainer></ToastContainer>
    </div>
  );
};

export default Installation;




