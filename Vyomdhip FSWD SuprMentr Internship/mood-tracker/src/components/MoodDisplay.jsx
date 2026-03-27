import React from 'react';
import '../styles/MoodDisplay.css';

const MoodDisplay = ({ mood }) => {
  if (!mood) {
    return (
      <div className = "mood-display empty">
        <p> Select a mood to get started! </p>
      </div>
    );
  }

  const messages = {
    Happy: 'That\'s wonderful! Keep smiling! 🌟',
    Sad: 'Hope things get better soon! 💙',
    Angry: 'Take a deep breath and relax! and take a chill pill. 🧘',
    Excited: 'Your energy is contagious! 🎉',
    Calm: 'Enjoy the peace! ☮️',
    Confused: 'It\'s okay to be unsure! 🤔',
    Cool: 'Looking sharp! 😎',
    Neutral: 'Taking it easy! 🧘',
    Sleepy: 'Time for a nap! sleep is important 😴',
    NotInterested: 'Not feeling it today! 🤷',
  };

  return (
    <div className = "mood-display" style = {{ backgroundColor: mood.color }}>
      <div className = "mood-content">
        <div className = "large-emoji"> {mood.emoji} </div>
        <h1> You are feeling {mood.name} </h1>
        <p className = "mood-message">{messages[mood.name]}</p>
        <div className = "mood-time">
          {new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>
    </div>
  );
};

export default MoodDisplay;
