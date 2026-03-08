import { useContext, useState, useMemo } from "react";
import { NotesContext } from "../context/NotesContext";

const NotesList = () => {

  const { notes } = useContext(NotesContext);
  const [selected, setSelected] = useState(null);

  // const totalNotes = useMemo(() => notes.length, [notes]);
  const totalNotes = useMemo(() => {
  console.log("Calculating total notes...");
  return notes.length;
}, [notes]);

  return (
    <div>
      <h3>Total Notes: {totalNotes}</h3>

      <ul>
        {notes.map((note, index) => (
          <li
            key={index}
            onClick={() => setSelected(index)}
            style={{
              background: selected === index ? "yellow" : "transparent",
              cursor: "pointer",
              padding: "5px"
            }}
          >
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotesList;