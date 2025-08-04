import React , { useState } from 'react'

export default function TextForm(props) {
  const [text, setText] = useState("");
  const [undoStack, setUndoStack] = useState([]);
  const [redoStack, setRedoStack] = useState([]);




  const handleUpClick = () => {
    // console.log("Uppercase was clicked" + text);
    let newText = text.toUpperCase();
    setUndoStack([...undoStack, text]); // Save current text to undo stack
    setRedoStack([]); // Clear redo stack on new action
    setText(newText);
  }
  const handleLoClick = () => {
    // console.log("Lowercase was clicked" + text);
    let newText = text.toLowerCase();
    setUndoStack([...undoStack, text]); // Save current text to undo stack
    setRedoStack([]); // Clear redo stack on new action
    setText(newText);
  }
  const handleundoClick = () => {
    // console.log("Undo was clicked" + text);
    if (undoStack.length > 0) {
      const lastText = undoStack.pop(); // Get the last text from undo stack
      setRedoStack([...redoStack, text]); // Save current text to redo stack
      setText(lastText); // Set the text to the last undone text
      setUndoStack(undoStack); // Update the undo stack
    } else {
      alert("Nothing to undo");
    }
  }
  const handleredoClick = () => {
    // console.log("Redo was clicked" + text);
    if (redoStack.length > 0) {
      const lastText = redoStack.pop(); // Get the last text from redo stack
      setUndoStack([...undoStack, text]); // Save current text to undo stack
      setText(lastText); // Set the text to the last redone text
      setRedoStack(redoStack); // Update the redo stack
    } else {
      alert("Nothing to redo");
    }
  }
  const handledownlodeClick = () => {
    // console.log("Download was clicked" + text);
    const element = document.createElement("a");
    const file = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "mytext.txt";
    document.body.appendChild(element); // Required for this to work in FireFox
    element.click();
  }
  const handlesentenceClick = () => {
    // console.log("Sentence was clicked" + text);
    let sentences = text.split('.').map(sentence => sentence.trim()).filter(sentence => sentence.length > 0);
    let newText = sentences.map(sentence => sentence.charAt(0).toUpperCase() + sentence.slice(1)).join('. ') + '.';
    setUndoStack([...undoStack, text]); // Save current text to undo stack
    setRedoStack([]); // Clear redo stack on new action
    setText(newText);
  }
  const handleOnChange = (event) => {
    // console.log("On change");
    setText(event.target.value);
    setUndoStack([...undoStack, text]); // Save current text to undo stack
    setRedoStack([]); // Clear redo stack on new action
  }
  
  return (
    <>
    <div className='container'>
      <h1>{props.heading} - </h1>
        <div className="my-3">
         <textarea className="form-control"value={text} onChange={handleOnChange} id="mytext" rows="8"placeholder='Enter text here' ></textarea>
     </div>
       <div className="gap-2 d-flex">
          <button className="btn btn-primary" onClick={handleUpClick}>Convert to Uppercase</button>
          <button className="btn btn-secondary" onClick={handleLoClick}>Covert to Lowercase</button>
           <button className="btn btn-primary" onClick={handlesentenceClick}>Sentence</button>
          <button className="btn btn-success" onClick={() => setText("")}>Clear Text</button>
          <button className="btn btn-primary" onClick={handleundoClick}>Undo</button>
           <button className="btn btn-primary" onClick={handleredoClick}>Redo</button>
            <button className="btn btn-success" onClick={handledownlodeClick}>Downlode</button>
          
          

    
        </div>
     </div>
     <div className="container my-3">
      <h2>Your Text Summery</h2>
      <p><b>{text.trim().length === 0 ? 0 : text.split(/\s+/).length}</b> words and <b>{text.length}</b> characters</p>
      <p><b>{text.trim().length === 0 ? 0 : (0.008 * text.split(/\s+/).length.toFixed(3))}</b> minutes to read</p>
      <h2>Preview</h2>
      <p>{text.length > 0 ? text : "Enter something in the textbox above to preview it here"}</p>
     </div>

    </>
  ); 
}
