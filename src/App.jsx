import React, { useEffect } from "react";
import { useState } from "react";

const App = () => {
  const [colorNum, setColorNum] = useState(12);
  const [gradientType, setGradientType] = useState("linear");
  const [gradient, setGradient] = useState([]);

  const generateHexCode = (num) => {
    const rgb = 255 * 255 * 255;
    const random = Math.random() * rgb;
    const int = Math.floor(random);
    const hexCode = int.toString(16);
    const colorHex = hexCode.padStart(6, "0");
    return `#${colorHex}`;
  };

  const generateGradient = () => {
    const colors = [];
    for (let i = 0; i < colorNum; i++) {
      const color1 = generateHexCode();
      const color2 = generateHexCode();
      const degree = Math.floor(Math.random() * 360);
      const degreeString = `${degree}deg`;
if (gradientType === "linear") {
   colors.push({
        gredient: `linear-gradient(${degreeString}, ${color1}, ${color2})`,
        css: `background:linear-gradient(${degreeString}, ${color1}, ${color2})`,
      });
}else{
  colors.push({
        gredient: `radial-gradient(circle, ${color1}, ${color2})`,
        css: `background:radial-gradient(circle, ${color1}, ${color2})`,
      });
}
      setGradient(colors);
    }
  };

  useEffect(() => {
    generateGradient();
  }, [colorNum, gradientType]);

const onCopy=(text)=>{
  navigator.clipboard.writeText(text)
  alert("Copied to clipboard")
}

  return (
    <div className="min-h-screen bg-white">
      <div className="w-9/12 mx-auto space-y-8 ">
        <div className="flex justify-between items-center py-5 px-4 rounded-md opacity-75" style={{background:`${generateHexCode()}`}}>
          <h1 className="text-2xl text-white font-bold">
            🚀 Gradient Generator <br />
            <span className="text-md text-black mr-2">{colorNum}</span>
            <span className="text-md text-black capitalize">
              {gradientType}
            </span>
          </h1>
          <div>
            <input
              type="text"
              className="border border-slate-400 bg-white rounded-lg w-[200px] p-2 mr-3"
              placeholder="12"
              value={colorNum}
              onChange={(e) => setColorNum(Number(e.target.value))}
            />
            <select
              name=""
              id=""
              value={gradientType}
              className="border border-slate-400 bg-white rounded-lg w-[200px] p-2 min-h-[42px]"
              onChange={(e) => setGradientType(e.target.value)}
            >
              <option value="linear">Linear</option>
              <option value="radial">Radial</option>
            </select>
            <button className="border border-slate-400 rounded-lg px-3 py-2 ml-2 cursor-pointer bg-rose-600 text-white" onClick={()=>generateGradient()}>Regenerate</button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 ">
          {gradient.map((color, index) => (
            <div
              key={index}
              className="h-[180px] bg-red-500 rounded-xl relative group cursor-pointer"
              style={{ background: color.gredient }}
            >
              <button className="p-1 text-[12px] absolute bottom-2 right-2 bg-slate-50 rounded-md opacity-0 cursor-pointer group-hover:opacity-100" 
              onClick={()=>onCopy(color.css)}>
                Copy
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
