import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="w-screen min-h-screen bg-richblack-900">
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
}
