"use client"
import React, { useState } from 'react'
import Swal from "sweetalert2";

function page() {
  
  
  const predictionAlert=()=>{
    
    Swal.fire({
      title: "Custom width, padding, color, background.",
      width: 600,
    padding: "3em",
    color: "#716add",
    background: "#fff url(https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQSIcbqNLIZ0RhifNuzfi8Y9qmRWW_aLguv7wby-fkhHN3lofJm)",
    backdrop: `
      rgba(0,0,123,0.4)
      left top
      no-repeat
    `
  });
}

return (
    <div className="flex min-h-full flex-col space-y-7 justify-center px-6 py-12 lg:px-8">
        <div className="mt-10 col-span-full space-y-3">
        <h3 className='text-center font-medium text-2xl '>Analyseur de Sentiment  </h3>
          <label htmlFor="commentaire" className="block  font-medium text-lg text-white">Commentaire :</label>
          <div className="mt-2">
            <textarea id="commentaire" name="commentaire" rows="3" className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"></textarea>
            <p className="mt-3 text-sm/6 text-gray-400">Ecrit un petit commentaire à propos ton sentiment.</p>
          </div>
          <div className='flex justify-end'>
            <button type="submit" 
            onClick={predictionAlert}
            className="flex justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Prédire le sentiment</button>
          </div>
        </div>


    <div className="bg-[#161616] border border-indigo-500 p-5 rounded-md col-span-full space-y-3    bg-[#161616] flex p-4 mb-4 text-sm text-fg-brand-strong rounded-base bg-brand-softer border border-brand-subtle" role="alert">
      <svg className="w-5 h-5 me-2 mt-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 11h2v5m-2 0h4m-2.592-8.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>
      <span className="sr-only">Info</span>
      <div>
        <span className="font-medium text-lg">Resultat :</span>
          <ul className="mt-2 list-disc list-inside space-y-1">
            <li>   
                <strong className='font-medium text-lg'>Sentiment: </strong> 
            </li>
            <li>
                <strong className='font-medium text-lg'>Score: </strong> 
            </li>
        </ul>
      </div>
      </div>
    </div>
  )
}

export default page


// Swal.fire({
//   title: "Sweet!",
//   text: "Modal with a custom image.",
//   imageUrl: "https://unsplash.it/400/200",
//   imageWidth: 400,
//   imageHeight: 200,
//   imageAlt: "Custom image"
// });