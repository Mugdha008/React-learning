//-----Notes App-----
// import { useState } from "react";

// export default function App() {
//   const [note, setNote] = useState("");
//   const [notes, setNotes] = useState([]);
//   //  const users = ["John", "Jane", "Alex"];

//   const addNote = () => {
//     if (note.trim() === "") return;

//     setNotes([...notes, note]);
//     setNote("");

//   };

//   const deleteNote = (index) => {
//     setNotes(notes.filter((_, i) => i !== index));
//   };
//     // function add(user,...numbers) {
// //   console.log(numbers);
// // };
// //  add(1, 2, 3, 4);
// //   add(8,5,7);
//   return (
//     <div style={{ maxWidth: "500px", margin: "50px auto" , boxShadow : "black"}}>
//       <h1 style = {{
//           marginBottom:100,
//           color:"chocolate"
//       }}
//       >Notes App</h1>

//       <input
//         type="text"
//         placeholder="Write a note..."
//         value={note}
//         onChange={(e) => setNote(e.target.value)}
//         style={{
//           width: "70%",
//           padding: "5px",
//           marginRight: "10px",
//           marginLeft :"10px",
//           fontSize: "16px",
//           fontFamily:"Poppins,Arial,sans-serif"
//         }}
//       />

//       <button style={{
//         backgroundColor : "burlywood",
//         fontFamily:"Poppins,snas-serif,Arial",
//         padding:"5px",
//         border:"0.1px solid #grey"
//       }}
//       onClick={addNote}>Add</button>

//       <div style={{ marginTop: "20px" }}>
//         {notes.map((item, index) => (
//           <div
//             key={index}
//             style={{
//               border: "1px solid #ccc",
//               padding: "10px",
//               marginBottom: "10px",
//               display: "flex",
//               justifyContent: "space-between",
//             }}
//           >
//             <span>{item}</span>

//             <button style={{backgroundColor:"burlywood", fontFamily:"Poppins,sans-serif,Arial",color:"white" , border:"0px" }} onClick={() => deleteNote(index)}>
//               Delete
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
    
//   );
//  }
// -----------------------

// function App ()
// {
//   const user= ["Mugdha","Disha","Chinki"];
//   const [first,,third] =["Hello","Bye","Come on"];
//   const [,second]=user;
//   console.log(first,third);
//   console.log(second);
//   // console.log(user.first);
//   return( 
//    <div style ={{
//     border: "0.4px  grey",          
//       boxShadow: "0px 3px 18px grey",
//     padding:"12px",
//    margin:"40px",
//    borderRadius:"10px"
//    }}>
//   <h1>Hello</h1>
//   <h4>Mugdha</h4>
//   <h4>Either Change or Everything Reapeats</h4>
//   </div>
// )
// }
// export default App;
import {useState} from 'react';
import './App.css';
 function App() {
  const [name,setName] = useState("");
  const [displayText,setDisplayText] = useState("");
 const handleDisplay=()=>{
  setDisplayText(name);
  setName("");
  };
  console.log(name);
  return(
   
     <div className="card-container">
  <input type="text"
   value={name} 
  onChange={(e)=> 
    setName(e.target.value)
}/>
<button  
onClick={handleDisplay}>Click</button>
{displayText&&<h1>{displayText}</h1>}
</div>
);
}
export default App;