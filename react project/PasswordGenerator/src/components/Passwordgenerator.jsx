import { useCallback, useEffect, useRef, useState } from "react";


const passwordGenerator = () => {
  const [length, Setlength] = useState(8);
  const [allowNumbers, SetallowNumbers] = useState(false);
  const [allowSpecialcharacters, SetallowSpecialcharacters] = useState(false);
  const [password, Setpassword] = useState("");

  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (allowNumbers) chars += "0123456789";
    if (allowSpecialcharacters) chars += "!@#$%^&*()_+~";

    let pass = "";
    for (let i = 0; i <= length; i++) {
      const randomPass = Math.floor(Math.random() * chars.length + 1);
      pass += chars[randomPass];
    }
    Setpassword(pass);
  }, [length, allowNumbers, allowSpecialcharacters]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);


  const copyPassword= ()=>
  {
    passwordRef.current.select();
    window.navigator.clipboard.writeText(password);
  }

  return (
  <div className="pg_container">
    <h3>Password Generator</h3>

    <div className="pg_password_box">
      <input readOnly value={password} ref={passwordRef} />

      <button onClick={copyPassword}>Copy</button>
    </div>

    <div className="pg_options">
      <label>Length:{length}</label>
    </div>
    <input
      type="range"
      className="pg-range"
      min={8}
      max={50}
      value={length}
      onChange={(e) => Setlength(e.target.value)}
    />

    <div className="pg_options">
        <label>
            <input type="checkbox"
            checked={allowNumbers}
            onChange={()=> SetallowNumbers(!allowNumbers)}
            />
            Numbers
        </label>
        </div>
        <div className="pg_options">
          <label>
            <input type="checkbox"
            checked={allowSpecialcharacters}
            onChange={()=> SetallowSpecialcharacters(!allowSpecialcharacters)}/>
            Special Characters
        </label>
    </div>
  </div>
);
};
export default passwordGenerator;