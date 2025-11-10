// import React from 'react';

// const DiscountVideoSection = () => {
//   return (
//     <section className="relative w-full h-screen overflow-hidden">
//       {/* Background Video */}
      

//       {/* Overlay Content */}
//       <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//         <div className="text-center text-white px-4">
//           <h2 className="text-4xl md:text-6xl font-bold mb-4">10% Discount</h2>
//           <p className="text-xl md:text-2xl mb-6">For Registered Users</p>
//           <p className="text-lg md:text-xl">Available to All</p>
//         </div>
//       </div>
//       <video
//         muted
//         loop
//         autoPlay
//         playsInline
//         className="absolute top-0 left-0 w-full h-full object-cover"
//       >
//         {/* Use the public folder path — place your video at public/images/video1.webm */}
//         <source src="/images/video1.webm" type="video/webm" />
//         {/* Fallback for browsers that don't support the video element */}
//         Your browser does not support the video tag.
//       </video>
//     </section>
//   );
// };

// export default DiscountVideoSection;
import React from 'react';

const DiscountVideoSection = () => {
  const handleVideoError = (e) => {
    console.error('Video failed to load:', e.target.error);
    // You can also display a fallback message or image here
  };

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        muted
        loop
        autoPlay
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"  // z-0 ensures it's behind overlay
        onError={handleVideoError}  
        controls  
      >
        
        <source src="/images/video1.webm" type="video/webm" />
       
        <source src="/images/video1.mp4" type="video/mp4" />
        
        Your browser does not support the video tag. Please try a different browser.
      </video>
     

      {/* Overlay Content */}
      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">  // z-10 ensures it's on top
        <div className="text-center text-white px-4">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">10% Discount</h2>
          <p className="text-xl md:text-2xl mb-6">For Registered Users</p>
          <p className="text-lg md:text-xl">Available to All</p>
        </div>
      </div>
    </section>
  );
};

export default DiscountVideoSection;

