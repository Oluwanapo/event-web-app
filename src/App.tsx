import { Routes, Route } from "react-router-dom";
import EventList from "./components/EventList";
import EventDetails from "./components/EventDetails";
// import favicon from "./assets/favicon.png";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Routes>
        <Route path="/" element={<EventList />} />
        <Route path="/event/:id" element={<EventDetails />} />
      </Routes>
    </div>
  );
}

export default App;
