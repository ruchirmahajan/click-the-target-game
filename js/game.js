class ClickTargetGame {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.startScreen = document.getElementById('startScreen');
        this.playerSelectionScreen = document.getElementById('playerSelectionScreen');
        this.gameCanvas = document.getElementById('gameCanvas');
        this.gameOverScreen = document.getElementById('gameOverScreen');
        this.gameArea = document.getElementById('gameArea');
        this.mainGameLayout = document.getElementById('mainGameLayout');
        
        // Player info
        this.playerName = '';
        this.playerCharacter = '🎯';
        this.selectedCharacterCard = null;
        
        // Game records
        this.gameRecords = this.loadGameRecords();
        
        // Sound management
        this.volume = this.loadVolume();
        this.isMuted = this.loadMuteState();
        this.initializeSounds();
        
        // Game state
        this.gameRunning = false;
        this.gamePaused = false;
        this.score = 0;
        this.streak = 0;
        this.bestStreak = 0;
        this.targetsHit = 0;
        this.targetsMissed = 0;
        this.totalLivesLost = 0; // Track total lives lost during game
        this.maxMisses = 3;
        this.highestScore = this.loadHighestScore();
        
        // Target properties
        this.currentTarget = null;
        this.targetTimer = 3000; // 3 seconds
        this.targetStartTime = 0;
        
        // Colors for targets
        this.colors = [
            '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
            '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
        ];
        
        // Game settings
        this.targetRadius = 40;
        this.minTargetRadius = 20;
        this.maxTargetRadius = 60;
        this.difficultyIncrement = 0;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.resizeCanvas();
        this.showStartScreen();
        
        // Handle window resize
        window.addEventListener('resize', () => this.resizeCanvas());
    }
    
    setupEventListeners() {
        // Start game button - now goes to player selection
        document.getElementById('startBtn').addEventListener('click', () => this.showPlayerSelection());
        document.getElementById('restartBtn').addEventListener('click', () => this.showPlayerSelection());
        
        // Player selection
        document.getElementById('confirmPlayerBtn').addEventListener('click', () => this.confirmPlayerAndStart());
        document.getElementById('playerNameInput').addEventListener('input', () => this.validatePlayerInput());
        
        // Character selection
        document.querySelectorAll('.character-card').forEach(card => {
            card.addEventListener('click', () => this.selectCharacter(card));
        });
        
        // Volume controls
        document.getElementById('volumeSlider').addEventListener('input', (e) => this.updateVolume(e.target.value));
        document.getElementById('muteBtn').addEventListener('click', () => this.toggleMute());
        
        // Control buttons
        document.getElementById('pauseBtn').addEventListener('click', () => this.togglePause());
        document.getElementById('stopBtn').addEventListener('click', () => this.stopGame());
        
        // Canvas click events
        this.canvas.addEventListener('click', (e) => this.handleCanvasClick(e));
        
        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && this.gameRunning) {
                e.preventDefault();
                this.togglePause();
            } else if (e.code === 'Escape') {
                e.preventDefault();
                this.stopGame();
            }
        });
    }
    
    resizeCanvas() {
        const container = this.canvas.parentElement;
        const rect = container.getBoundingClientRect();
        
        // Calculate responsive canvas size
        const maxWidth = Math.min(800, window.innerWidth * 0.9);
        const maxHeight = Math.min(600, window.innerHeight * 0.6);
        
        // Maintain aspect ratio (4:3)
        let width = maxWidth;
        let height = width * 0.75;
        
        if (height > maxHeight) {
            height = maxHeight;
            width = height * (4/3);
        }
        
        // Ensure minimum size for playability
        width = Math.max(300, width);
        height = Math.max(225, height);
        
        this.canvas.width = width;
        this.canvas.height = height;
        
        // Update canvas style for responsive display
        this.canvas.style.width = '100%';
        this.canvas.style.height = 'auto';
        this.canvas.style.maxWidth = width + 'px';
        this.canvas.style.maxHeight = height + 'px';
        
        if (this.gameRunning && this.currentTarget) {
            this.drawGame();
        }
    }
    
    showStartScreen() {
        this.startScreen.style.display = 'block';
        this.playerSelectionScreen.style.display = 'none';
        this.gameArea.style.display = 'block';
        this.gameOverScreen.style.display = 'none';
        this.mainGameLayout.style.display = 'none';
        document.getElementById('playerInfo').style.display = 'none';
    }
    
    showPlayerSelection() {
        this.startScreen.style.display = 'none';
        this.playerSelectionScreen.style.display = 'block';
        this.gameArea.style.display = 'block';
        this.gameOverScreen.style.display = 'none';
        this.mainGameLayout.style.display = 'none';
        document.getElementById('playerInfo').style.display = 'none';
        
        // Reset selection
        document.getElementById('playerNameInput').value = '';
        document.getElementById('confirmPlayerBtn').disabled = true;
        if (this.selectedCharacterCard) {
            this.selectedCharacterCard.classList.remove('selected');
        }
        this.selectedCharacterCard = null;
    }
    
    selectCharacter(card) {
        // Remove previous selection
        if (this.selectedCharacterCard) {
            this.selectedCharacterCard.classList.remove('selected');
        }
        
        // Set new selection
        card.classList.add('selected');
        this.selectedCharacterCard = card;
        this.playerCharacter = card.dataset.character;
        
        this.validatePlayerInput();
    }
    
    validatePlayerInput() {
        const nameInput = document.getElementById('playerNameInput');
        const confirmBtn = document.getElementById('confirmPlayerBtn');
        
        const hasName = nameInput.value.trim().length > 0;
        const hasCharacter = this.selectedCharacterCard !== null;
        
        confirmBtn.disabled = !(hasName && hasCharacter);
    }
    
    confirmPlayerAndStart() {
        const nameInput = document.getElementById('playerNameInput');
        this.playerName = nameInput.value.trim() || 'Player';
        
        // Update player display
        document.getElementById('playerCharacter').textContent = this.playerCharacter;
        document.getElementById('playerName').textContent = this.playerName;
        document.getElementById('playerInfo').style.display = 'flex';
        
        this.startGame();
    }
    
    showGameScreen() {
        this.startScreen.style.display = 'none';
        this.playerSelectionScreen.style.display = 'none';
        this.gameArea.style.display = 'none';
        this.gameOverScreen.style.display = 'none';
        this.mainGameLayout.style.display = 'grid';
        document.getElementById('playerInfo').style.display = 'flex';
        this.updateGameRecordsDisplay();
    }
    
    showGameOverScreen() {
        this.startScreen.style.display = 'none';
        this.playerSelectionScreen.style.display = 'none';
        this.gameArea.style.display = 'block';
        this.gameOverScreen.style.display = 'block';
        this.mainGameLayout.style.display = 'none';
        
        // Save game record and get position
        const position = this.saveGameRecord();
        
        // Update final stats
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('gameOverHighestScore').textContent = this.highestScore;
        document.getElementById('bestStreak').textContent = this.bestStreak;
        document.getElementById('targetsHit').textContent = this.targetsHit;
        document.getElementById('targetsMissed').textContent = this.targetsMissed;
        
        // Show position achievement if made it to top 5
        const positionMessage = document.getElementById('positionMessage');
        if (position > 0) {
            const rankText = position === 1 ? '1st 🥇' : 
                           position === 2 ? '2nd 🥈' : 
                           position === 3 ? '3rd 🥉' : 
                           `${position}th`;
            positionMessage.innerHTML = `<p class="position-achievement">🎉 You made it to ${rankText} place in Top 5! 🎉</p>`;
            positionMessage.style.display = 'block';
        } else {
            positionMessage.style.display = 'none';
        }
    }
    
    startGame() {
        this.gameRunning = true;
        this.gamePaused = false;
        this.score = 0;
        this.streak = 0;
        this.bestStreak = 0;
        this.targetsHit = 0;
        this.targetsMissed = 0;
        this.totalLivesLost = 0; // Reset total lives lost
        this.difficultyIncrement = 0;
        this.gameStartTime = Date.now();
        
        this.updateUI();
        this.showGameScreen();
        this.spawnNewTarget();
        this.gameLoop();
    }
    
    restartGame() {
        this.startGame();
    }
    
    stopGame() {
        this.gameRunning = false;
        this.gamePaused = false;
        this.currentTarget = null;
        this.showGameOverScreen();
    }
    
    togglePause() {
        if (!this.gameRunning) return;
        
        this.gamePaused = !this.gamePaused;
        document.getElementById('pauseBtn').textContent = this.gamePaused ? 'Resume' : 'Pause';
        
        if (!this.gamePaused) {
            // Reset target timer when resuming
            this.targetStartTime = Date.now();
            this.gameLoop();
        }
    }
    
    spawnNewTarget() {
        const margin = this.targetRadius + 10;
        const x = margin + Math.random() * (this.canvas.width - 2 * margin);
        const y = margin + Math.random() * (this.canvas.height - 2 * margin);
        const color = this.colors[Math.floor(Math.random() * this.colors.length)];
        
        // Adjust target size based on difficulty
        const sizeVariation = Math.max(0, Math.min(20, this.difficultyIncrement * 2));
        const radius = Math.max(
            this.minTargetRadius,
            Math.min(this.maxTargetRadius, this.targetRadius - sizeVariation)
        );
        
        this.currentTarget = {
            x: x,
            y: y,
            radius: radius,
            color: color,
            glowIntensity: 0,
            pulseDirection: 1
        };
        
        this.targetStartTime = Date.now();
    }
    
    handleCanvasClick(e) {
        if (!this.gameRunning || this.gamePaused || !this.currentTarget) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        
        const clickX = (e.clientX - rect.left) * scaleX;
        const clickY = (e.clientY - rect.top) * scaleY;
        
        const distance = Math.sqrt(
            Math.pow(clickX - this.currentTarget.x, 2) + 
            Math.pow(clickY - this.currentTarget.y, 2)
        );
        
        if (distance <= this.currentTarget.radius) {
            this.targetHit(clickX, clickY);
        } else {
            this.targetMissed(clickX, clickY);
        }
    }
    
    targetHit(x, y) {
        const points = 10; // Fixed 10 points per hit
        this.score += points;
        this.streak++;
        this.targetsHit++;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        
        // Update and save highest score
        if (this.score > this.highestScore) {
            this.highestScore = this.score;
            this.saveHighestScore();
        }
        
        // Increase difficulty every 10 hits
        if (this.targetsHit % 10 === 0) {
            this.difficultyIncrement++;
        }
        
        this.showHitEffect(x, y, points);
        this.flashBackground('green');
        this.playSuccessSound();
        this.spawnNewTarget();
        this.updateUI();
    }
    
    targetMissed(x, y) {
        this.score = Math.max(0, this.score - 5);
        this.streak = 0;
        this.targetsMissed++;
        this.totalLivesLost++;
        
        this.showMissEffect(x, y);
        this.flashBackground('red');
        this.playFailureSound();
        
        // Check if game should end
        if (this.totalLivesLost >= this.maxMisses) {
            this.endGameFromMisses();
        } else {
            this.updateUI();
        }
    }
    
    targetTimeout() {
        this.score = Math.max(0, this.score - 5);
        this.streak = 0;
        this.targetsMissed++;
        this.totalLivesLost++;
        
        this.showTimeoutEffect();
        this.flashBackground('red');
        this.playFailureSound();
        
        // Check if game should end
        if (this.totalLivesLost >= this.maxMisses) {
            this.endGameFromMisses();
        } else {
            this.updateUI();
            this.spawnNewTarget();
        }
    }
    
    showHitEffect(x, y, points) {
        const effect = document.createElement('div');
        effect.className = 'hit-effect';
        effect.textContent = `+${points}`;
        effect.style.left = `${x}px`;
        effect.style.top = `${y}px`;
        
        this.gameArea.appendChild(effect);
        
        setTimeout(() => {
            if (effect.parentNode) {
                effect.parentNode.removeChild(effect);
            }
        }, 1000);
    }
    
    showMissEffect(x, y) {
        const effect = document.createElement('div');
        effect.className = 'miss-effect';
        effect.textContent = 'MISS!';
        effect.style.left = `${x}px`;
        effect.style.top = `${y}px`;
        
        this.gameArea.appendChild(effect);
        
        setTimeout(() => {
            if (effect.parentNode) {
                effect.parentNode.removeChild(effect);
            }
        }, 1000);
    }
    
    showTimeoutEffect() {
        const effect = document.createElement('div');
        effect.className = 'miss-effect';
        effect.textContent = 'TIME OUT!';
        effect.style.left = '50%';
        effect.style.top = '50%';
        effect.style.transform = 'translate(-50%, -50%)';
        
        this.gameArea.appendChild(effect);
        
        setTimeout(() => {
            if (effect.parentNode) {
                effect.parentNode.removeChild(effect);
            }
        }, 1000);
    }
    
    flashBackground(color) {
        this.gameArea.classList.add(`flash-${color}`);
        setTimeout(() => {
            this.gameArea.classList.remove(`flash-${color}`);
        }, 300);
    }
    
    updateUI() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('streak').textContent = this.streak;
        document.getElementById('highestScore').textContent = this.highestScore;
        document.getElementById('targetsHitDisplay').textContent = this.targetsHit;
        document.getElementById('targetsMissedDisplay').textContent = this.targetsMissed;
        
        // Update lives display with hearts - show permanent damage
        const hearts = [];
        
        // Show broken hearts for maximum misses reached, green hearts for remaining
        for (let i = 0; i < this.maxMisses; i++) {
            if (i < this.totalLivesLost) {
                hearts.push('💔'); // Red broken heart for lives lost permanently
            } else {
                hearts.push('💚'); // Green heart for lives never lost
            }
        }
        
        document.getElementById('lives').textContent = hearts.join('');
        
        if (this.currentTarget) {
            const elapsed = Date.now() - this.targetStartTime;
            const remaining = Math.max(0, (this.targetTimer - elapsed) / 1000);
            document.getElementById('timer').textContent = remaining.toFixed(1) + 's';
        }
    }
    
    drawGame() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        if (!this.currentTarget) return;
        
        const target = this.currentTarget;
        
        // Update pulse effect
        target.glowIntensity += target.pulseDirection * 0.1;
        if (target.glowIntensity >= 1 || target.glowIntensity <= 0) {
            target.pulseDirection *= -1;
        }
        
        // Draw target shadow
        this.ctx.save();
        this.ctx.globalAlpha = 0.3;
        this.ctx.fillStyle = '#000000';
        this.ctx.beginPath();
        this.ctx.arc(target.x + 3, target.y + 3, target.radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();
        
        // Draw target glow
        const gradient = this.ctx.createRadialGradient(
            target.x, target.y, 0,
            target.x, target.y, target.radius + 20
        );
        gradient.addColorStop(0, target.color + '80');
        gradient.addColorStop(1, 'transparent');
        
        this.ctx.save();
        this.ctx.globalAlpha = target.glowIntensity * 0.8;
        this.ctx.fillStyle = gradient;
        this.ctx.beginPath();
        this.ctx.arc(target.x, target.y, target.radius + 20, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();
        
        // Draw target
        this.ctx.fillStyle = target.color;
        this.ctx.beginPath();
        this.ctx.arc(target.x, target.y, target.radius, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Draw target border
        this.ctx.strokeStyle = '#FFFFFF';
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.arc(target.x, target.y, target.radius, 0, Math.PI * 2);
        this.ctx.stroke();
        
        // Draw inner circle
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.ctx.beginPath();
        this.ctx.arc(target.x, target.y, target.radius * 0.3, 0, Math.PI * 2);
        this.ctx.fill();
    }
    
    gameLoop() {
        if (!this.gameRunning || this.gamePaused) return;
        
        // Check if target has timed out
        if (this.currentTarget && Date.now() - this.targetStartTime >= this.targetTimer) {
            this.targetTimeout();
        }
        
        this.drawGame();
        this.updateUI();
        
        requestAnimationFrame(() => this.gameLoop());
    }
    
    endGameFromMisses() {
        this.gameRunning = false;
        this.gamePaused = false;
        this.currentTarget = null;
        
        // Update highest score if needed
        if (this.score > this.highestScore) {
            this.highestScore = this.score;
            this.saveHighestScore();
        }
        
        this.showGameOverScreen();
    }
    
    saveHighestScore() {
        localStorage.setItem('clickTargetHighestScore', this.highestScore.toString());
    }
    
    loadHighestScore() {
        // One-time reset: clear existing score and start fresh
        localStorage.removeItem('clickTargetHighestScore');
        return 0;
    }
    
    // Backward compatibility method
    updateGameRecordsDisplay() {
        this.updateAllRecordsDisplays();
    }
    
    saveGameRecord() {
        const gameRecord = {
            playerName: this.playerName,
            playerCharacter: this.playerCharacter,
            score: this.score,
            targetsHit: this.targetsHit,
            targetsMissed: this.targetsMissed,
            bestStreak: this.bestStreak,
            date: new Date().toISOString(),
            duration: Date.now() - this.gameStartTime
        };
        
        // Add to records and sort by score (highest first)
        this.gameRecords.push(gameRecord);
        this.gameRecords.sort((a, b) => b.score - a.score);
        
        // Find the position of current game before trimming
        let position = -1;
        for (let i = 0; i < this.gameRecords.length; i++) {
            if (this.gameRecords[i] === gameRecord) {
                position = i + 1;
                break;
            }
        }
        
        // Keep only top 5 games
        if (this.gameRecords.length > 5) {
            this.gameRecords = this.gameRecords.slice(0, 5);
        }
        
        // Save to localStorage
        localStorage.setItem('clickTargetGameRecords', JSON.stringify(this.gameRecords));
        
        // Update all record displays
        this.updateAllRecordsDisplays();
        
        // Return position if made it to top 5
        return position <= 5 ? position : -1;
    }
    
    loadGameRecords() {
        const saved = localStorage.getItem('clickTargetGameRecords');
        return saved ? JSON.parse(saved) : [];
    }
    
    generateRecordsHTML() {
        if (this.gameRecords.length === 0) {
            return `
                <div class="record-placeholder">
                    <p>No games played yet</p>
                    <p class="record-hint">Complete a game to see top scores here</p>
                </div>
            `;
        }
        
        return this.gameRecords.map((record, index) => {
            const date = new Date(record.date);
            const timeString = date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            
            const rank = index + 1;
            const rankEmoji = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`;
            
            return `
                <div class="record-item">
                    <div class="record-header">
                        <span class="record-rank">${rankEmoji}</span>
                        <span class="record-score">${record.score}</span>
                    </div>
                    <div class="record-stats">
                        <span>${record.playerCharacter} ${record.playerName}</span>
                        <span>Streak: ${record.bestStreak}</span>
                    </div>
                    <div class="record-stats">
                        <span>Hits: ${record.targetsHit}</span>
                        <span>${timeString}</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    updateAllRecordsDisplays() {
        const recordsHTML = this.generateRecordsHTML();
        
        // Update all record containers
        const containers = [
            document.getElementById('gameRecords'),
            document.getElementById('startScreenRecords'),
            document.getElementById('gameOverScreenRecords')
        ];
        
        containers.forEach(container => {
            if (container) {
                container.innerHTML = recordsHTML;
            }
        });
    }
    
    // Sound Management Methods
    initializeSounds() {
        // Create audio context for Web Audio API sounds
        this.audioContext = null;
        
        // Initialize volume control UI
        this.updateVolumeUI();
    }
    
    createAudioContext() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        return this.audioContext;
    }
    
    playSuccessSound() {
        if (this.isMuted) return;
        
        const audioContext = this.createAudioContext();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Success sound: Pleasant ascending notes
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
        
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(this.volume * 0.3, audioContext.currentTime + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.4);
    }
    
    playFailureSound() {
        if (this.isMuted) return;
        
        const audioContext = this.createAudioContext();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Failure sound: Descending buzz
        oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
        oscillator.frequency.linearRampToValueAtTime(150, audioContext.currentTime + 0.3);
        
        oscillator.type = 'sawtooth';
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(this.volume * 0.2, audioContext.currentTime + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    }
    
    updateVolume(value) {
        this.volume = value / 100;
        this.saveVolume();
        this.updateVolumeUI();
    }
    
    toggleMute() {
        this.isMuted = !this.isMuted;
        this.saveMuteState();
        this.updateVolumeUI();
    }
    
    updateVolumeUI() {
        const volumeSlider = document.getElementById('volumeSlider');
        const volumeValue = document.getElementById('volumeValue');
        const muteBtn = document.getElementById('muteBtn');
        
        if (volumeSlider) {
            volumeSlider.value = this.volume * 100;
        }
        
        if (volumeValue) {
            volumeValue.textContent = Math.round(this.volume * 100) + '%';
        }
        
        if (muteBtn) {
            muteBtn.textContent = this.isMuted ? '🔇' : '🔊';
            muteBtn.classList.toggle('muted', this.isMuted);
            muteBtn.title = this.isMuted ? 'Unmute' : 'Mute';
        }
    }
    
    saveVolume() {
        localStorage.setItem('clickTargetVolume', this.volume.toString());
    }
    
    loadVolume() {
        const saved = localStorage.getItem('clickTargetVolume');
        return saved ? parseFloat(saved) : 0.5; // Default 50%
    }
    
    saveMuteState() {
        localStorage.setItem('clickTargetMuted', this.isMuted.toString());
    }
    
    loadMuteState() {
        const saved = localStorage.getItem('clickTargetMuted');
        return saved ? saved === 'true' : false; // Default unmuted
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new ClickTargetGame();
});