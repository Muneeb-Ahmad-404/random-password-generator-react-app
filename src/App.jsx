import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(8);
  const [hasNumber, setHasNumber] = useState(false);
  const [hasChar, setHasChar] = useState(false);
  const [password, setPassword] = useState("");

  //ref hook
  const passwordRef = useRef(null);  

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if(hasNumber){
      str += "1234567890";
    }
    if(hasChar){
      str += "!@#$%&*()_+=-{}[]|\/.,<>:;"
    }
    for(let i = 1; i<=length; i++){
      let char = Math.floor(Math.random()*str.length + 1)
      pass += str.charAt(char);
    }
    setPassword(pass);

  }, [length, hasNumber, hasChar, setPassword]);

  const copyPasswordToClipboard = useCallback(()=> {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,)//just to learn setSelectionRange(start, end);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator()
  }, [length, hasNumber, hasChar, passwordGenerator ])



  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8
      text-white bg-gray-800 py-8'
      >
        <h1 className='text-white text-center my-2'>Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input 
          type="text"
          value={password}
          className='outline-none w-full py-1 px-3 bg-white text-black'
          placeholder='Password'
          readOnly 
          ref={passwordRef}
          />

          <button 
          className='outline-none bg-blue-600 p-4'
          onClick={copyPasswordToClipboard}
          >Copy</button>
        </div>

        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
            type="range"
            min={8}
            max={20}
            value={length}
            className='cursor-pointer'
            onChange={(e)=>{setLength(e.target.value)}}
            />
            <label>Length:{length}</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input 
            type="checkBox"
            defaultChecked={hasNumber}
            id='numberInput'
            onChange={(e)=>{setHasNumber(prev => !prev)}}
            />
            <label>Number</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input 
            type="checkBox"
            defaultChecked={hasChar}
            id='charInput'
            onChange={(e)=>{setHasChar(prev => !prev)}}
            />
            <label>Characters</label>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
