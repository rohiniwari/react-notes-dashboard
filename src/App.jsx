import NoteInput from "./components/NoteInput";
import NotesList from "./components/NotesList";

function App() {
  return (
    <div>
      <h2>Notes Dashboard</h2>
      <NoteInput />
      <NotesList />
    </div>
  );
}

export default App;