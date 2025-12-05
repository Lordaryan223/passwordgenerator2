import { useState, useCallback, useEffect, useRef   } from 'react'

import './App.css'

function App() {
  const [length,setLength]=useState(8);
  const[numberAllowed,setNumberAllowed]=useState(false);
  const[symbolAllowed,setSymbolAllowed]=useState(false);
  const[password,setPassword]=useState('')

  const passwordRef=useRef(null)

  const generatePassword=useCallback(()=>{
    let pass=""
    let str=
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str+="0123456789"
    if(symbolAllowed) str+="!#@$%^&*()?}{/_+-"

    for(let i=1;i<length;i++){
   const char= Math.floor( Math.random() * str.length + 1)
   pass+= str.charAt(char)
    }
    setPassword(pass)



  },[length,numberAllowed,symbolAllowed])

  useEffect(()=>{
    generatePassword()
  },[length,numberAllowed,symbolAllowed])

  const copyPasswordToClipboard=()=>{
    window.navigator.clipboard.writeText(password)
    passwordRef.current.select()
  

  }

  return (
    
    <>
  <div className="min-h-screen bg-black flex items-center justify-center">
    
    <div className="bg-slate-800 w-[360px] p-5 rounded-xl shadow-xl text-white">

      {/* Heading */}
      <h1 className="text-center text-lg mb-4 font-semibold">
        Password Generator
      </h1>

      {/* Input + Copy */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={password}
          readOnly
          className="w-full px-3 py-2 rounded-md text-black outline-none"
          placeholder='Password'
          ref={passwordRef}

        />

        <button 
        onClick={copyPasswordToClipboard}
          className="bg-blue-500 hover:bg-blue-600 px-4 rounded-md text-white"
        >
          Copy
        </button>
      </div>

      {/* Length Slider */}
      <div className="flex items-center gap-3 mb-4">
        <input
          type="range"
          min="6"
          max="24"
          value={length}
          onChange={(e) => setLength(e.target.value)}
          className="w-full cursor-pointer"
        />

        <span className="text-orange-400 whitespace-nowrap">
          Length : {length}
        </span>
      </div>

      {/* Checkboxes */}
      <div className="flex gap-4 mb-4 text-orange-400">

        <label className="flex items-center gap-1 cursor-pointer">
          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumberAllowed((prev)=>!prev)}
          />
          Numbers
        </label>

        <label className="flex items-center gap-1 cursor-pointer">
          <input
            type="checkbox"
            checked={symbolAllowed}
            onChange={() => setSymbolAllowed((prev)=>!prev)}
          />
          Characters
        </label>

      </div>

    </div>
    
  </div>


    </>
  )
}

export default App
