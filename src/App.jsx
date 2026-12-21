import React, { useState, useEffect } from 'react';
import Header from './Components/Header';
import About from './Components/About';
import './App.css';

function App({ initialData }) {
  const [resumeData, setResumeData] = useState(
    initialData
    ?? (typeof window !== 'undefined' ? window.__RESUME_DATA__ : null)
    ?? {}
  );

  useEffect(() => {
    if (Object.keys(resumeData).length === 0) {
      fetch('/resumeData.json')
        .then(res => res.json())
        .then(
          (result) => setResumeData(result),
          (error) => console.log(error)
        );
    }
  }, []);

  return (
    <div className="App">
      <Header data={resumeData.main} />
      <main>
        <About data={resumeData.main} />
      </main>
    </div>
  );
}

export default App;
