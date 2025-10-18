import React from 'react';

import { Frown } from 'lucide-react'; 

// The main component, displaying the Error Page structure
const ErrorPage = () => {
  // Define content details centrally for easy modification
  const errorDetails = {
    code: '404',
    title: 'Page Not Found',
    message: 'Oops! The page you were looking for doesn\'t exist. It might have been moved or deleted.',
    homeLink: '#', // Use '#' as a placeholder for the actual home route
  };

  return (
    // Outer container: Full screen, gray background, centered content
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 sm:p-6 font-[Inter,sans-serif]">
      
      {/* Error Card Container */}
      <div className="w-full max-w-xl bg-white shadow-2xl rounded-2xl p-8 sm:p-12 text-center 
                      transform hover:scale-[1.01] transition duration-300 ease-in-out 
                      border border-gray-100 ring-2 ring-indigo-100/50">

        {/* Icon (Frown) */}
        {/* Using Frown from lucide-react */}
        <Frown className="w-16 h-16 text-indigo-600 mx-auto mb-6 sm:mb-8 animate-pulse" />

        {/* Error Code */}
        <h1 className="text-8xl sm:text-9xl font-extrabold text-gray-800 tracking-tight leading-none">
          {errorDetails.code}
        </h1>

        {/* Error Title */}
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-4 mb-3">
          {errorDetails.title}
        </h2>

        {/* Error Message */}
        <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
          {errorDetails.message}
        </p>

        {/* Call to Action Button */}
        <a
          href={errorDetails.homeLink}
          className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 
                     transition duration-150 ease-in-out focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50"
          aria-label="Go back to the homepage"
        >
          Go Back Home
        </a>
      </div>

      {/* Subtle Footer Information */}
      <footer className="mt-8 text-sm text-gray-400">
          <p>Please check the URL or report the issue if it persists.</p>
      </footer>
    </div>
  );
};

export default ErrorPage;