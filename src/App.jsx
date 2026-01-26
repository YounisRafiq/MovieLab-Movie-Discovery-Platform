import React, { useState } from "react";
import Cards from "./Components/Cards";
import { Routes, Route } from "react-router-dom";
import LoadingBar from 'react-top-loading-bar';
const App = () => {

  const [progress , setProgress] = useState(10);

  return (
     <>
     <LoadingBar color="red" height={3} progress={progress}/>
    <Routes>
      <Route path="/" element={<Cards setProgress={setProgress}/>} />

      <Route path="/trending" element={<Cards  setProgress={setProgress} category="trending" />}/>
      <Route path="/popular" element={<Cards  setProgress={setProgress} category="popular" />} />
      <Route path="/upcoming" element={<Cards  setProgress={setProgress} category="upcoming" />} />
      <Route path="/top_rated" element={<Cards  setProgress={setProgress} category="top_rated" />} />
      <Route path="/now_playing" element={<Cards  setProgress={setProgress} category="now_playing" />} />

    </Routes>
    </>
  );
};

export default App;
