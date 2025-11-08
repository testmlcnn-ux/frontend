import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext';

const TopDoctors = () => {

  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 dark:text-gray-100 md:mx-10'>
      <h1 className='text-3xl font-medium'>Top Doctors to Book</h1>
      <p className='sm:w-1/3 text-center text-sm text-gray-600 dark:text-gray-400'>Simply browse through our extensive list of trusted doctors.</p>

      <div className='w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
        {doctors && doctors.length > 0 ? doctors.slice(0,10).map((item, index) => (
          <div onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0,0) }} className='border border-blue-200 dark:border-gray-700 bg-white dark:bg-dark-card rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500' key={index}>
            <img className='bg-blue-50 dark:bg-gray-800' src={item.image} alt="" />
            <div className='p-4'>
              <div className='flex items-center gap-2 text-sm text-center text-green-500 dark:text-green-400'>
                <p className='w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full'></p>
                <p className=''>Available</p>
              </div>
              <p className='text-gray-900 dark:text-gray-100 text-lg font-medium'>{item.name}</p>
              <p className='text-gray-600 dark:text-gray-400 text-sm'>{item.speciality}</p>
            </div>
          </div>
        )) : (
          <div className='col-span-full text-center py-8'>
            <p className='text-gray-500 dark:text-gray-400'>No doctors available at the moment. Please check back later.</p>
          </div>
        )}
      </div>
      {doctors && doctors.length > 0 && (
        <button onClick={() => { navigate('/doctors'); scrollTo(0,0) }} className='bg-blue-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-12 py-3 rounded-full mt-10 hover:bg-blue-100 dark:hover:bg-gray-600 transition-colors'>more</button>
      )}
    </div>
  )
}

export default TopDoctors