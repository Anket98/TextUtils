
import React, {useState} from 'react'


export default function TextForm(props) {

    const handleupclick = ()=>{
        console.log("uppercase was clicked" + text);
        let newtext = text.toUpperCase();
        setText(newtext)
        props.showAlert("converted in upper case", "success");
    }


    const handleonchange = (event)=>{
        console.log("on change")
        setText(event.target.value) 
        
    }

    const handleloclick = ()=>{
        
        let newtext = text.toLowerCase();
        setText(newtext)
        props.showAlert("converted in lower case", "success");
    }
    const removeextraspace =() =>{
      let newtext = text.replace(/\s+/g, " ").trim();
      setText(newtext)
      props.showAlert("Remove Extra Space", "success");
    }
    const copytoclip =()=>{
      navigator.clipboard.writeText(text);
      props.showAlert("text copy to clipboard", "success");
    }
  
    const [text, setText] = useState('');
    
  return (
    <>
    <div className='container' style={{color: props.mode === 'dark'?'white':'black'}}>
   <h1>{props.heading}</h1>
<div className="mb-3">

<textarea className="form-control" value={text} onChange={handleonchange} placeholder="Enter text here"  style={{backgroundColor: props.mode === 'dark'?'#383c40':'white', color: props.mode === 'dark'?'#ffff':'#092c5aff'}} id="mybox" rows="8"></textarea>
</div>
<button  disabled={text.length === 0} className="btn btn-primary mx-1 my-1" onClick={handleupclick}>Convert to Uppercase</button>
<button  disabled={text.length === 0} className="btn btn-primary mx-1 my-1" onClick={handleloclick}>Convert to lowercase</button>
<button  disabled={text.length === 0} className="btn btn-primary mx-1 my-1" onClick={removeextraspace}>Removed Extra Space</button>
<button  disabled={text.length === 0} className="btn btn-primary mx-1 my-1" onClick={copytoclip}>Copy</button>
</div>

<div className='container my-5' style={{color: props.mode === 'dark'?'white':'black'}}>
  <h2>Your text summary</h2>
  <p>{text.split(" ").filter((element) =>{return element.length !== 0}).length} word and {text.length} characters</p>
  <h2>Preview</h2>
  {text}
</div>
</>

  )
  
}

