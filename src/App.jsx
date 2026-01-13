import React from "react";
import Cards from "./Components/Cards";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Routes>

      <Route path="/" element={<Cards/>} />

      <Route path="/trending" element={<Cards category="trending" />} />
      <Route path="/popular" element={<Cards category="popular" />} />
      <Route path="/upcoming" element={<Cards category="upcoming" />} />
      <Route path="/top_rated" element={<Cards category="top_rated" />} />
      <Route path="/now_playing" element={<Cards category="now_playing" />} />

    </Routes>
  );
};

export default App;
