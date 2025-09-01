import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const [number, setnumber] = useState(false);
  const [char, setchar] = useState(false);
  const [password, setpassword] = useState("");
  const [copied, setCopied] = useState(false);
  const passRef = useRef(null);

  const passwordgenerator = useCallback(() => {
    let pass = ""
    let str = "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm"
    if (number) str += "1234567890"
    if (char) str += "!@#$%^&*()_+=<>?:{}|,./`~"
    for (let i = 0; i < length; i++) {
      let indx = Math.floor(Math.random() * str.length);
      pass += str.charAt(indx);
    }
    setpassword(pass);
  }, [length, number, char])

  useEffect(() => {
    passwordgenerator()
  }, [length, number, char])

  const handleCopy = () => {
    passRef.current?.select();
    passRef.current?.setSelectionRange(0,999);
    window.navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="bg-gray-800 shadow-2xl rounded-2xl p-8 w-full max-w-md flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-blue-400 text-center mb-2 tracking-wide">Password Generator</h1>
        <div className="flex">
          <input
            type="text"
            className="flex-1 bg-gray-900 px-3 py-2 rounded-l-lg border border-gray-700 text-lg font-mono text-gray-100"
            value={password}
            placeholder="Password"
            readOnly
            ref={passRef}
          />
          <button
            className={`bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-r-lg `}
            onClick={handleCopy}
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <label htmlFor="length" className="text-gray-300 font-medium">Length: <span className="font-bold text-blue-400">{length}</span></label>
            <input
              type="range"
              min={8}
              max={75}
              value={length}
              onChange={(e) => setlength(Number(e.target.value))}
              className="w-2/3 accent-blue-500"
              id="length"
            />
          </div>
          <div className="flex items-center gap-6 justify-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={number}
                onChange={() => setnumber((prev) => !prev)}
                className="accent-blue-500"
              />
              <span className="text-gray-300">Include Numbers</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={char}
                onChange={() => setchar((prev) => !prev)}
                className="accent-blue-500"
              />
              <span className="text-gray-300">Include Symbols</span>
            </label>
          </div>
        </div>
        <button
          className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition"
          onClick={passwordgenerator}
        >
          Generate New Password
        </button>
      </div>
    </div>
  )
}

export default App;
