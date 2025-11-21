"use client"
import React, { useState } from 'react'
import axios from 'axios'; // N'oublie pas d'importer axios
import Swal from "sweetalert2";
import positive from "../../../public/image/positive.jpg"
import negative from "../../../public/image/negative.webp"
import neutre from "../../../public/image/neutre.webp"

function Page() { 
  const [commentaire, setCommentaire] = useState('')
  const [message, setMessage] = useState('') 
  const [result, setResult] = useState(null) 
  const [loading, setLoading] = useState(false) 
  const [status,setStatus]=useState("")

  const handlePredict = async (e) => {
    e.preventDefault();
    setMessage('');
    setResult(null);
    setStatus("");
    setLoading(true);

    try {
      const response = await axios.post("http://127.0.0.1:8000/predict", 
        { commentaire },
        { headers: { "Content-Type": "application/json" } }
      );

      const data = response.data;
      setResult(data);
      
      const starCount = parseInt(data.label);
      let computedStatus = "undefined";

      if (starCount === 5 || starCount=== 4 ) {
          computedStatus = "Positive";
      } 
      else if (starCount=== 3 ) {
          computedStatus = "Neutre";
      } 
      else if (starCount === 1 || starCount === 2 ) {
          computedStatus = "Negative";
      }

      setStatus(computedStatus);

      const dynamicColor = computedStatus === "Positive" ? "#22c55e" : 
                           computedStatus === "Negative" ? "#ef4444" : 
                           "#eab308";

      Swal.fire({
        title: ` ${computedStatus} `,
        
        // 2. On applique la couleur ici (remplace customClass)
        color: dynamicColor, 

        // Le reste de tes options
        text: `(${data.label}) - Score: ${Number(data.score).toFixed(2)}`,
        imageUrl: computedStatus === "Positive" ? positive.src : 
                  computedStatus === "Negative" ? negative.src : 
                  neutre.src,
        imageHeight: 200,
        width: 600,
        padding: "3em",
        background: "#fff",
        backdrop: `rgba(0,0,123,0.4)`
      });

    } catch (err) {
      console.error(err);
      if (err.response) {
        const detail = err.response.data.detail;
        if (Array.isArray(detail)) {
          setMessage(detail.map(d => d.msg).join(", "));
        } else {
          setMessage(detail || "Échec de la prédiction");
        }
      } else {
        setMessage("Erreur réseau ou serveur injoignable");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-full flex-col space-y-7 justify-center px-6 py-12 lg:px-8">
      <div className="mt-10 col-span-full space-y-3">
        <h3 className='text-center font-medium text-2xl text-white'>Analyseur de Sentiment</h3>
        
        <label htmlFor="commentaire" className="block font-medium text-lg text-white">Commentaire :</label>
        <div className="mt-2">
          <textarea 
            id="commentaire"
            value={commentaire} 
            onChange={(e) => setCommentaire(e.target.value)}
            rows="3" 
            className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
            placeholder="Écrivez votre texte ici..."
          />
          <p className="mt-3 text-sm text-gray-400">Écris un petit commentaire pour analyser ton sentiment.</p>
        </div>

        <div className='flex justify-end'>
          <button 
            type="button" 
            onClick={handlePredict}
            disabled={loading || !commentaire}
            className={`flex justify-center rounded-md px-3 py-1.5 text-sm font-semibold text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 
              ${loading || !commentaire ? 'bg-gray-500 cursor-not-allowed' : 'bg-indigo-500 hover:bg-indigo-400'}`}
          >
            {loading ? 'Analyse en cours...' : 'Prédire le sentiment'}
          </button>
        </div>
      </div>

      {message && (
        <div className="p-4 mb-4 text-sm text-red-400 rounded-lg bg-gray-800 border border-red-800" role="alert">
          <span className="font-medium">Erreur :</span> {message}
        </div>
      )}

      {result && (
        <div className="bg-[#161616] border border-indigo-500 p-5 rounded-md col-span-full flex space-x-4 items-start text-white">
          <svg className="w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 11h2v5m-2 0h4m-2.592-8.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
          </svg>
          
          <div>
            <span className="font-medium text-lg text-indigo-400">Résultat de l'analyse :</span>
            <ul className="mt-2 list-disc list-inside space-y-2">
              <li>   
                <strong className='font-medium text-lg'>Sentiment : </strong> 
                <span className={`font-bold ${status === 'Positive' ? 'text-green-400' : status === 'Negative' ? 'text-red-400' : 'text-yellow-400'}`}>
                    {status} 
                </span>
                <span className="text-gray-400 text-sm ml-2">({result.label})</span>
              </li>
              <li>
                <strong className='font-medium text-lg'>Score : </strong> 
                <span className="text-gray-300">{Number(result.score).toFixed(2)}</span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default Page


// Swal.fire({
//   title: "Sweet!",
//   text: "Modal with a custom image.",
//   imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR89tlfRxVccGkRGset6RysrM-biIZAoJ1NeOcW0-CTMi2h3PXyQThk0oTQQyxWGHkK0AA&usqp=CAU",
//   imageWidth: 400,
//   imageHeight: 200,
//   imageAlt: "Custom image"
// });