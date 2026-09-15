import React, { useState } from "react";

const App = () => {
  // "notes" = text typed in the title input / "setNotes" updates it
  const [notes, setNotes] = useState("");
  // "details" = text typed in the details textarea / "setDetails" updates it
  const [details, setDetails] = useState('')

  // "task" = list of all saved notes / "setTask" updates the list
  const [task, setTask] = useState([])

  // Runs when the form is submitted (Add Notes button clicked)
  const submitHandler = (e) => {
    e.preventDefault(); // stop the browser from refreshing the page
    console.log(notes,details);
  
    // Copy the old list so we don't change the original directly
    const copyTask = [...task]
    // Add the new note (title + details) to the end of the copy
    copyTask.push({notes, details})
    // Save the updated list as the new "task"
    setTask(copyTask)
    console.log(copyTask)

    // Clear the input boxes so the user can type another note
    setNotes('')
    setDetails('')
  };

  // Runs when a note's Delete button is clicked
  const deleteNote = (idx)=>{
    // Copy the current list of notes
    const deleteTask = [...task]
    // Remove the note at position "idx" (1 item)
    deleteTask.splice(idx,1)

    // Save the updated list back
    setTask(deleteTask)
  }

  return (
    <div className="bg-black h-screen lg:flex text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex p-10 items-start flex-col gap-4 lg:w-1/2"
      >
        <h1 className="text-3xl font-bold">Add Notes</h1>
        {/* Input for the note title */}

        <input
          value={notes}
          onChange={(e) =>{
            setNotes(e.target.value) // every keystroke saves the title in "notes"
          }}
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 w-full font-medium py-2 border-2 outline-none rounded"
          
        />

        {/* Textarea for the note details */}
        <textarea
          onChange={(e)=>{
            setDetails(e.target.value) // every keystroke saves the details in "details"
          }}
          type="text"
          placeholder="Write Details"
          className="px-5 w-full font-medium h-32 py-2 flex-row border-2 outline-none rounded"
          value={details}
        />

        <button className="bg-white text-black outline-none px-5 py-2 rounded w-1/2 font-medium">
          Add Notes
        </button>
      </form>
      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-3xl font-bold ">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto">
          {/* Loop over every saved note and show it as a card */}
          {task.map(function(elem, idx){

            
            return <div key={idx} className="flex justify-between flex-col items-start relative h-52 w-40 rounded-xl bg-white text-black p-4 ">
              <div>
                {/* "elem.notes" = the note title, "elem.details" = the note body */}
                <h3 className="leading-tight text-xl font-bold">{elem.notes}</h3>
                <p className="mt-2 leading-tight font-medium text-gray-700">{elem.details}</p>
              </div>
              <button onClick={()=>{
                deleteNote(idx) // pass the position of this note so it gets removed
              }} className="cursor-pointer active:scale-95 w-full bh-red-600 text-white py-1 rounded font-bold bg-red-400">Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
