import { useState } from 'react';
import MoodSelector from './components/MoodSelector';
import MoodDisplay from './components/MoodDisplay';
import './App.css';

function App() {
  const [currentMood, setCurrentMood] = useState(null);

  const handleMoodSelect = (mood) => {
    setCurrentMood(mood);
  };

  return (
    <div className = "app-container">
      <header className = "app-header">
        <h1> Mood Tracker </h1>
        <p> Track your emotions throughout the day </p>
      </header>
      
      <main className = "app-main">
        <MoodSelector onMoodSelect={handleMoodSelect} currentMood={currentMood} />
        
        <section className = "display-section">
          <MoodDisplay mood = {currentMood} />
        </section>
      </main>

    </div>
  );
}

export default App;
