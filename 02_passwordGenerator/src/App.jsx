// import { use } from "react";
// import { useCallback, useEffect, useState, useRef } from "react";

// function App() {
//   const [length, setLength] = useState(8);
//   const [password, setPassword] = useState("");
//   const [charAllowed, setCharAllowed] = useState(false);
//   const [numAllowed, setNumAllowed] = useState(false);

//   const passwordGenerator = useCallback(() => {
//     let pass = "";
//     let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

//     if (numAllowed) str += "123456789";
//     if (charAllowed) str += "!@#$%^&*()_-=+{}[]:;<>/?|";

//     for (let i = 1; i <= length; i++) {
//       let char = Math.floor(Math.random() * str.length + 1);
//       pass += str.charAt(char);
//     }
//     setPassword(pass);
//   }, [length, charAllowed, numAllowed]);

//   useEffect(() => {
//     passwordGenerator();
//   }, [passwordGenerator]);

//   const copyPasswordToClipboard = useCallback(() => {
//     passwordRef.current?.select();
//     // passwordRef.current?.setSelectionRange(0, 5);
//     window.navigator.clipboard.writeText(password);
//   }, [password]);

//   const passwordRef = useRef(null);
//   return (
//     <div className="border-2 border-amber-200 max-w-2xl mx-auto mt-20 bg-gray-700 rounded-lg">
//       <h1 className="text-center text-3xl font-bold py-3 my-3  text-white">
//         Password Generator
//       </h1>
//       <div className="text-center mb-5">
//         <input
//           type="text"
//           value={password}
//           className="bg-white w-md outline-none py-1 px-2 rounded-lg text-xl  text-orange-400"
//           readOnly
//           ref={passwordRef}
//         />
//         <button
//           onClick={copyPasswordToClipboard}
//           className="cursor-pointer text-white bg-blue-700 text-xl py-1 px-3 rounded-lg mx-1"
//         >
//           Copy
//         </button>
//       </div>
//       <div className="flex flex-wrap gap-8 px-5 text-orange-400 text-xl">
//         <div>
//           <input
//             type="range"
//             max={100}
//             min={8}
//             value={length}
//             onChange={(e) => setLength(e.target.value)}
//           />
//           <label>Length:{length}</label>
//         </div>
//         <div>
//           <input
//             type="checkbox"
//             defaultChecked={numAllowed}
//             id="numberInput"
//             onChange={() => {
//               setNumAllowed((prev) => !prev);
//             }}
//           />
//           <label>Numbers</label>
//         </div>
//         <div>
//           <input
//             type="checkbox"
//             defaultChecked={charAllowed}
//             id="charInput"
//             onChange={() => {
//               setCharAllowed((prev) => !prev);
//             }}
//           />
//           <label>Characters</label>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;

import { useCallback, useState, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [charAllowed, setCharAllowed] = useState(false);
  const [numAllowed, setNumAllowed] = useState(false);
  const passwordRef = useRef(null);

  // Generate password directly based on current state
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numAllowed) str += "123456789";
    if (charAllowed) str += "!@#$%^&*()_-=+{}[]:;<>/?|";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length); // Fixed: removed +1
      pass += str.charAt(char);
    }
    return pass; // Return instead of setting state
  }, [length, charAllowed, numAllowed]);

  // Generate password on every render (derived state)
  const password = passwordGenerator();

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  return (
    <div className="border-2 border-amber-200 max-w-2xl mx-auto mt-20 bg-gray-700 rounded-lg">
      <h1 className="text-center text-3xl font-bold py-3 my-3  text-white">
        Password Generator
      </h1>
      <div className="text-center mb-5">
        <input
          type="text"
          value={password}
          className="bg-white w-md outline-none py-1 px-2 rounded-lg text-xl  text-orange-400"
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copyPasswordToClipboard}
          className="cursor-pointer text-white bg-blue-700 text-xl py-1 px-3 rounded-lg mx-1"
        >
          Copy
        </button>
      </div>
      <div className="flex flex-wrap gap-8 px-5 text-orange-400 text-xl">
        <div>
          <input
            type="range"
            max={100}
            min={8}
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
          <label>Length:{length}</label>
        </div>
        <div>
          <input
            type="checkbox"
            defaultChecked={numAllowed}
            id="numberInput"
            onChange={() => {
              setNumAllowed((prev) => !prev);
            }}
          />
          <label>Numbers</label>
        </div>
        <div>
          <input
            type="checkbox"
            defaultChecked={charAllowed}
            id="charInput"
            onChange={() => {
              setCharAllowed((prev) => !prev);
            }}
          />
          <label>Characters</label>
        </div>
      </div>
    </div>
  );
}

export default App;
