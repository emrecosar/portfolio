import React, { useState, useEffect } from 'react';
import Header from './Components/Header';
import About from './Components/About';
import StayedWithMe from './Components/StayedWithMe';
import Favourites from './Components/Favourites';
import DailyArt from './Components/DailyArt';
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
        <StayedWithMe items={resumeData.stayedWithMe} />
        <Favourites items={resumeData.favourites} />
        <DailyArt items={resumeData.dailyArt} />
      </main>
    </div>
  );
}

export default App;
