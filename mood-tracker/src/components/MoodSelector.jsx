import React from 'react';
import '../styles/MoodSelector.css';

const moods = [
  { name: 'Happy', emoji: '😊', color: '#00ff2f' },
  { name: 'Sad', emoji: '😢', color: '#87CEEB' },
  { name: 'Angry', emoji: '😠', color: '#FF6347' },
  { name: 'Excited', emoji: '🤩', color: '#9900ff' },
  { name: 'Calm', emoji: '😌', color: '#90EE90' },
  { name: 'Confused', emoji: '😕', color: '#FFA500' },
  { name: 'Cool', emoji: '😎', color: '#4b27ce' },
  { name: 'Neutral', emoji: '😐', color: '#C0C0C0' },
  { name: 'Sleepy', emoji: '😴', color: '#1cffc6' },
  { name: 'NotInterested', emoji: '😑', color: '#b9bb38' },      
];

const MoodSelector = ({ onMoodSelect, currentMood }) => {
  return (
    <div className = "mood-selector">
      <h2> How are you feeling today? </h2>
      <div className = "mood-buttons">
        {moods.map((mood) => (
          <button
            key={mood.name}
            className={`mood-btn ${currentMood?.name === mood.name ? 'active' : ''}`}
            onClick={() => onMoodSelect(mood)}
            style={{
              backgroundColor: currentMood?.name === mood.name ? mood.color : '#f0f0f0',
            }}
          >
            <span className="mood-emoji">{mood.emoji}</span>
            <span className="mood-name">{mood.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoodSelector;
