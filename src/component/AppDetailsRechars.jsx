import React from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';



const AppDetailsRechars = ({app}) => {

    const {title, ratings, description} = app ;
     return (
    <div className="p-6 bg-[#F5F5F5] rounded-lg">
      <h2 className="text-2xl font-semibold mb-5 text-center">
        {title} 
      </h2>

      <div className="flex justify-center">
        <ResponsiveContainer width="90%" height={300}>
          <BarChart
            data={ratings}
            layout="vertical" 
            margin={{ top: 20, right: 30, left: 50, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" dataKey="count" /> 
            <YAxis type="category" dataKey="name" /> 
            <Tooltip />
            <Legend/>
            <Bar dataKey="count" fill="#FF8811" barSize={15} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className='w-[95%] md:w-[90%] mx-auto py-10'>
        <h1 className='text-xl font-bold py-4'>Description</h1>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default AppDetailsRechars;