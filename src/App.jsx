import React, { useState, useEffect } from 'react';
import Header from './Components/Header';
import About from './Components/About';
import Footer from './Components/Footer';
import './App.css';

function App() {
  const [resumeData, setResumeData] = useState({});

  useEffect(() => {
    fetch('/resumeData.json')
      .then(res => res.json())
      .then(
        (result) => setResumeData(result),
        (error) => console.log(error)
      );
  }, []);

  return (
    <div className="App">
      <Header data={resumeData.main} />
      <main>
        <About data={resumeData.main} />
      </main>
      <Footer data={resumeData.main} />
    </div>
  );
}

export default App;
