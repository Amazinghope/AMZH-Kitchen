
// import Header from "./Header";
const Sidebar = () => {
//   const items = Array.from({ length: 100 }, (_, i) => `Ingredient ${i }`);

  return (
    
    <div className="h-screen w-[23%] bg-white border-r overflow-y-scroll p-4 custom-scrollbar ">
     {/* <Header/> */}
      <h2 className="text-xl font-bold mb-4 text-gray-700">Pantry Essentials</h2>
       <input
            type="text"
            placeholder="Search Recipes...."
            className="p-3 text-center rounded bg-amber-700  mt-4 w-full"
          />
          <button className="p-3 bg-blue-800 text-white rounded ">
            
            Search
          </button>

     
    </div>
  );
};

export default Sidebar;



// import React from 'react'

// const ScrollBar = () => {
//     const items = Array.from({length: 50}, (_, i) => `item ${i + 1}`)
//   return (
//     <div className='h-screen  bg-gray-800 text-white overflow-y-auto p-4'>
//       {items.map((item, index) => (
//         <div key={index} className="mb-2">
//           {item}
//         </div>
//       ))}
//     </div>
//   )
// }

// export default ScrollBar
