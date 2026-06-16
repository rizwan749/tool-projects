import {React,useState } from "react";
import {toast,Toaster} from 'react-hot-toast'

const TextAnalyzer = () => {

  const [text,setText] = useState("")
  const [copied,setCopied] = useState(false)


  const characterCount = text.length;
  
   const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
   const readingTime = wordCount / 200;

   const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true)

    setTimeout(() => {
      setCopied(false)
    },2000)


   }

   const handleUpperCase = () => {
    let newText = text.toUpperCase();
    setText(newText);
   }


   const handleLowerCase = () => {
    let newText = text.toLowerCase();
    setText(newText);
   }

   const handleTextChage = (e) => {
    const newText = e.target.value;
    setText(newText);
    if(text.length === 160 && newText.length === 161){
      toast.error("SEO limit crossed ! (160 Characters)")
    }
   }

   const getMostUsedWord = () => {
    const simpleText = text.trim().toLowerCase().split(/\s+/);

    const wordCount = {}
    let mostUsed = '';
    let maxCount = 0;

    for (const word of simpleText) {
      if(simpleText !== ""){
        if(wordCount[word]){
          wordCount[word] += 1;

        }
        else{
          wordCount[word] = 1;
        }
      }
    }

    for(let word in wordCount){
      if(wordCount[word] > maxCount){
        maxCount = wordCount[word];
        mostUsed = word;
      }
    }

    return mostUsed;

   }


   const downloadFile = () => {
    const myFile = new Blob([text],{ type : "text/plain"})

    const link = document.createElement("a");
    link.href = URL.createObjectURL(myFile);

    link.download = "my-notes.txt";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link)
   }


   const handleTitleCase = () => {
    const lowerText = text.toLowerCase().split(' ');
    let tcArr = [];

    for (const word of lowerText) {
     if(word !== ""){
       let capitalizedWord = word[0].toUpperCase() + word.slice(1);
       tcArr.push(capitalizedWord);
     }

    }


    let finalText = tcArr.join(' ');

    setText(finalText)
   }

   




  return (
    <div className="bg-gray-400 min-h-screen p-4 "  >
      <Toaster position="top-right" />
      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-6 max-w-6xl mx-auto " >

        <h1 className="text-2xl font-bold text-blue-900 text-center" >The Text Analyzer</h1>

        <textarea className={`w-full min-h-[200px] p-4 rounded-2xl border-2 outline-none resize-y transition-all ${characterCount > 160 ? 'border-red-500 shadow-md shadow-red-500/50 focus:border-red-500' : 'border-gray-300 focus:border-blue-500 focus:shadow-md focus:shadow-blue-500/30'}`}
         value={text}
         onChange={handleTextChage}
         >

        </textarea>

        <div className="flex gap-4" >
          <button className="rounded-2xl font-semibold transition-all px-6 py-4 text-white cursor-pointer bg-blue-600 hover:bg-blue-700 " 
          onClick={handleCopy}
          > {copied ? "Copied!" : "Copy to clipboard"} </button>
          <button className="rounded-2xl font-semibold transition-all px-6 py-4 text-white cursor-pointer bg-red-500 hover:bg-red-600 "
          onClick={() => setText("")} >Clear</button>
          <button onClick={handleUpperCase} className="rounded-2xl font-semibold transition-all px-6 py-4 text-white cursor-pointer bg-green-500 hover:bg-green-600"
          >UPPERCASE</button>
          <button onClick={handleLowerCase} className="rounded-2xl font-semibold transition-all px-6 py-4 text-white cursor-pointer bg-purple-500 hover:bg-purple-600"
          >lowercase</button>
          <button onClick={downloadFile} className="rounded-2xl font-semibold transition-all px-6 py-4 text-white cursor-pointer bg-gray-700 hover:bg-gray-800">
          Download .txt
          </button>
          <button onClick={handleTitleCase} className="rounded-2xl font-semibold transition-all px-6 py-4 text-white cursor-pointer bg-yellow-500 hover:bg-yellow-600">
          Title Case
          </button>
        </div>

        {/* 4. SEO Warning Message (Jo sirf limit cross hone par dikhega) */}

        <div className="grid  md:grid-cols-4 grid-cols-2 gap-3  " >
          <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100" >Character Count : {characterCount} </div>
          <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100" >Word Count : {wordCount} </div>
          <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100" >Reading Time : {readingTime} </div>
          <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100" >Most Used Word :  
             {text.length > 0 ?  getMostUsedWord()  : " - "}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextAnalyzer;
