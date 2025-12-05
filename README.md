# 🎯 Click the Target Game

A fast-paced, interactive browser-based target clicking game with progressive difficulty, character customization, and comprehensive scoring system.

## 🌟 Features

### 🎮 Gameplay
- **Interactive Target Clicking**: Click on randomly appearing colored circular targets
- **Progressive Difficulty**: Target size decreases every 10 successful hits
- **Time Pressure**: 3-second time limit per target
- **Lives System**: 3 lives (hearts) - lose one for each missed target
- **Streak System**: Track consecutive successful hits
- **Scoring System**: 
  - +10 points for hitting targets
  - -5 points for missing targets

### 👤 Player Customization
- **Character Selection**: Choose from 6 unique animated characters:
  - 🎯 Archer (bouncing animation)
  - 🚀 Rocket (floating animation)  
  - ⚡ Lightning (pulsing animation)
  - 🎮 Gamer (spinning animation)
  - 🏆 Champion (bouncing animation)
  - 🌟 Star (twinkling animation)
- **Player Name**: Customize your player name (up to 20 characters)

### 📊 Statistics & Records
- **Real-time Game Stats**:
  - Current Score
  - Time Left for Current Target
  - Hit Streak
  - Lives Remaining
  - Highest Score (persistent)
  - Targets Hit/Missed Count

- **Top 5 Game Records**: 
  - Automatic saving of best game sessions
  - Persistent storage using localStorage
  - Display on start screen, game over screen, and during gameplay
  - Achievement notifications for top placements

### 🎵 Audio System
- **Web Audio API**: Custom sound effects using oscillators
- **Success Sounds**: Pleasant ascending notes (C5 → E5 → G5)
- **Failure Sounds**: Descending warning tones
- **Volume Control**: Adjustable volume slider (0-100%)
- **Mute Toggle**: Quick mute/unmute functionality
- **Persistent Settings**: Volume and mute preferences saved

### 🎨 Visual Design
- **Modern UI**: Clean, responsive design with blur effects
- **Three-Panel Layout**: 
  - Left: Game statistics and controls
  - Center: Game canvas (800x600px)
  - Right: Top 5 records
- **Animated Elements**: Character animations and visual feedback
- **Responsive Design**: Adapts to different screen sizes
- **Color-coded Feedback**: Visual indicators for success/failure

### ⌨️ Controls
- **Mouse**: Primary interaction for clicking targets
- **Keyboard Shortcuts**:
  - `Spacebar`: Pause/Resume game
  - `Escape`: Stop game and return to menu
- **Game Controls**:
  - Pause Button
  - Stop Game Button
  - Volume Controls

## 🚀 Quick Start

### Prerequisites
- Modern web browser with JavaScript enabled
- No additional installations required

### Running the Game
1. Download or clone the repository
2. Open `index.html` in your web browser
3. Click "Start Game" to begin
4. Choose your character and enter your name
5. Start clicking targets!

## 📁 Project Structure

```
Click the Target Game/
│
├── index.html          # Main HTML file with game layout
├── css/
│   └── style.css       # Complete styling and animations
├── js/
│   └── game.js         # Main game logic and functionality
├── clear_score.js      # Utility script to reset high scores
└── README.md           # This documentation file
```

## 🛠️ Technical Implementation

### Core Technologies
- **HTML5**: Semantic structure and Canvas API
- **CSS3**: Advanced styling, animations, and responsive design
- **JavaScript ES6+**: Object-oriented game logic with classes
- **Canvas API**: Dynamic target rendering and game graphics
- **Web Audio API**: Custom sound generation
- **LocalStorage API**: Persistent data storage

### Key Classes and Methods

#### ClickTargetGame Class
```javascript
class ClickTargetGame {
    constructor()           // Initialize game components
    init()                 // Setup event listeners and canvas
    startGame()            // Begin new game session
    generateTarget()       // Create new random target
    handleCanvasClick()    // Process target clicks
    updateScore()          // Manage scoring system
    saveGameRecord()       // Store game results
    // ... and many more methods
}
```

### Game Logic Features
- **Difficulty Scaling**: Target size reduces based on successful hits
- **Random Target Generation**: 10 predefined colors with random positioning
- **Collision Detection**: Precise click-to-target coordinate matching
- **Timer Management**: Per-target countdown with visual feedback
- **Score Validation**: Comprehensive scoring with streak bonuses

## 📊 Game Mechanics

### Scoring System
| Action | Points | Effect |
|--------|--------|---------|
| Hit Target | +10 | Increases score and streak |
| Miss Target | -5 | Decreases score, breaks streak, loses life |
| Time Expires | -5 | Same as missing target |

### Difficulty Progression
- **Base Target Size**: 40px radius
- **Size Range**: 20px - 60px radius
- **Scaling**: Decreases by 2px every 10 successful hits
- **Color Variety**: 10 distinct target colors for visual variety

### Lives System
- **Starting Lives**: 3 lives (💚💚💚)
- **Life Loss**: Missing targets or time expiration
- **Game Over**: When all lives are lost
- **Visual Feedback**: Heart icons show remaining lives

## 🎯 Game States

1. **Start Screen**: Welcome message with game instructions and top scores
2. **Player Selection**: Character choice and name input
3. **Active Gameplay**: Three-panel layout with live game statistics
4. **Pause State**: Game can be paused/resumed without losing progress
5. **Game Over**: Final statistics and achievement notifications

## 💾 Data Persistence

The game saves several types of data locally:

- **Highest Score**: Personal best score across all sessions
- **Game Records**: Top 5 game sessions with detailed statistics
- **Audio Settings**: Volume level and mute preference
- **Game Statistics**: Comprehensive per-session tracking

## 🎨 Customization

### Easy Modifications
- **Target Colors**: Modify the `colors` array in `game.js`
- **Difficulty Settings**: Adjust `difficultyIncrement` logic
- **Timer Duration**: Change `targetTimer` value (default: 3000ms)
- **Target Size Range**: Modify `minTargetRadius` and `maxTargetRadius`
- **Lives Count**: Adjust `maxMisses` value

### Adding New Characters
Add new character objects to the character grid in `index.html`:
```html
<div class="character-card" data-character="🎲" data-name="Dice">
    <div class="character-avatar animated-spin">🎲</div>
    <div class="character-name">Dice</div>
</div>
```

## 🎵 Audio Features

The game uses the Web Audio API to create custom sound effects:

- **Success Sound**: Harmonious ascending chord progression
- **Failure Sound**: Dissonant descending warning tone
- **Volume Control**: Real-time adjustment from 0-100%
- **Mute Functionality**: Instant toggle for sound on/off

## 🔧 Browser Compatibility

- **Chrome**: Full support ✅
- **Firefox**: Full support ✅
- **Safari**: Full support ✅
- **Edge**: Full support ✅
- **Mobile Browsers**: Responsive design with touch support ✅

## 📱 Mobile Optimization

- **Touch Events**: Full touch screen support
- **Responsive Layout**: Adapts to mobile screen sizes
- **Viewport Meta**: Prevents zoom and enables proper scaling
- **Touch-Friendly Targets**: Appropriately sized interactive elements

## 🛡️ Error Handling

- **Audio Context**: Graceful fallback if Web Audio API unavailable
- **LocalStorage**: Handles storage quota and access issues
- **Canvas Support**: Detects and handles canvas API availability
- **Input Validation**: Sanitizes player name input

## 🎮 Game Tips

1. **Aim for Center**: Click the center of targets for consistent hits
2. **Build Streaks**: Consecutive hits maximize your score
3. **Watch the Timer**: Keep an eye on the countdown for each target
4. **Practice Makes Perfect**: The game gets progressively harder
5. **Use Pause**: Take breaks without losing progress

## 🚀 Future Enhancements

Potential improvements for future versions:
- **Multiplayer Mode**: Compete with other players
- **Power-ups**: Special targets with bonus effects
- **Themes**: Different visual themes and backgrounds
- **Leaderboards**: Online high score sharing
- **Mobile App**: Native mobile application
- **Achievement System**: Unlock badges and rewards

## 📝 License

This project is open source. Feel free to modify and distribute as needed.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or report issues.

---

**Enjoy playing Click the Target Game! 🎯**

*Challenge yourself to achieve the highest score and climb to the top of the leaderboard!*