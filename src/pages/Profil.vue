<template>
  <div class="profil-page">
    <!-- Fond de création de personnage -->
    <div class="creation-background"></div>
    
    <div class="creation-container">
      <!-- Message d'introduction -->
      <div v-if="!showCreation" class="intro-message">
        <div class="intro-card">
          <h1>🚀 Bienvenue dans La Conquête de Nexios</h1>
          <p class="intro-text">
            Avant de commencer votre épopée légendaire,<br>
            vous devez forger votre héros.<br>
            Choisissez avec sagesse, car ce choix déterminera votre destin...
          </p>
          <button @click="startCreation" class="start-creation-btn">
            🗡️ Forger mon Héros
          </button>
        </div>
      </div>

      <!-- Création du personnage -->
      <div v-if="showCreation && !player" class="creation-card">
        <h2>🎨 Création de votre Héros</h2>
        <p class="creation-subtitle">Choisissez l'aventurier qui conquerra Nexios</p>
        
        <div class="sprite-selection">
          <div 
            v-for="sprite in availableSprites" 
            :key="sprite.id"
            class="sprite-option"
            :class="{ selected: selectedSprite === sprite.id }"
            @click="selectSprite(sprite.id)"
          >
            <img :src="getSpritePath(sprite.file)" :alt="sprite.name" class="sprite-preview">
            <span class="sprite-name">{{ sprite.name }}</span>
            <span class="sprite-class">{{ getSpriteClass(sprite.id) }}</span>
          </div>
        </div>

        <div class="name-input-section">
          <label for="heroName">Nom de votre héros :</label>
          <input 
            v-model="playerName" 
            placeholder="Ex: Aragon, Lancelot, Elric..." 
            class="name-input"
            id="heroName"
          >
        </div>

        <div class="creation-actions">
          <button @click="createPlayer" class="create-btn" :disabled="!playerName.trim()">
            ✅ Confirmer la Création
          </button>
          <button @click="showCreation = false" class="back-btn">
            🔄 Retour
          </button>
        </div>
      </div>

      <!-- Profil créé -->
      <div v-if="player" class="profile-created">
        <div class="success-card">
          <h2>🎉 Héros Créé !</h2>
          <div class="hero-presentation">
            <img :src="getSpritePath(player.sprite)" :alt="player.name" class="hero-sprite">
            <div class="hero-info">
              <h3 class="hero-name">{{ player.name }}</h3>
              <p class="hero-class">{{ getPlayerClass() }}</p>
            </div>
          </div>
          
          <div class="starting-stats">
            <h4>Vos statistiques de départ :</h4>
            <div class="stats-grid">
              <div class="stat-item">
                <span class="stat-icon">❤️</span>
                <span class="stat-value">{{ player.pv }}/{{ player.pvMax }} PV</span>
              </div>
              <div class="stat-item">
                <span class="stat-icon">⚔️</span>
                <span class="stat-value">{{ player.attack }} Attaque</span>
              </div>
              <div class="stat-item">
                <span class="stat-icon">🪙</span>
                <span class="stat-value">{{ player.gold }} Or</span>
              </div>
            </div>
          </div>

          <div class="profile-actions">
            <router-link to="/home" class="start-adventure-btn">
              🏰 Commencer l'Aventure
            </router-link>
            <button @click="resetPlayer" class="new-hero-btn">
              🎨 Créer un Nouveau Héros
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { playerService } from '../services/player.js'

export default {
  name: 'Profil',
  data() {
    return {
      player: null,
      playerName: '',
      selectedSprite: 'croiser',
      showCreation: false,
      availableSprites: [
        { id: 'croiser', name: 'Croisé', file: 'perso-croiser.png' },
        { id: 'assassin', name: 'Assassin', file: 'perso-assasin.webp' },
        { id: 'berserker', name: 'Berserker', file: 'perso-berserker.webp' },
        { id: 'joker', name: 'Joker', file: 'perso-joker.png' }
      ]
    }
  },
  mounted() {
    this.player = playerService.getPlayer()
  },
  methods: {
    getSpritePath(filename) {
      return `/src/sprite/perso-joueur/${filename}`
    },
    
    getSpriteClass(spriteId) {
      const classes = {
        'croiser': 'Paladin - Tank',
        'assassin': 'Assassin - DPS',
        'berserker': 'Berserker - Brutal',
        'joker': 'Mage - Magique'
      }
      return classes[spriteId] || 'Aventurier'
    },
    
    getPlayerClass() {
      return this.getSpriteClass(this.selectedSprite)
    },
    
    selectSprite(spriteId) {
      this.selectedSprite = spriteId
    },
    
    startCreation() {
      this.showCreation = true
    },
    
    createPlayer() {
      if (this.playerName.trim()) {
        const selectedSpriteData = this.availableSprites.find(s => s.id === this.selectedSprite)
        this.player = playerService.createPlayer(this.playerName.trim(), selectedSpriteData.file)
      }
    },
    
    resetPlayer() {
      localStorage.removeItem('dungeon_clicker_player')
      this.player = null
      this.playerName = ''
      this.selectedSprite = 'croiser'
      this.showCreation = false
    }
  }
}
</script>

<style scoped>
.profil-page {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.creation-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('../fond/creation-perso.webp');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: -1;
}

.creation-background::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
}

.creation-container {
  width: 90%;
  max-width: 800px;
  margin: 2rem auto;
}

/* Message d'introduction */
.intro-message {
  text-align: center;
  color: white;
}

.intro-card {
  background: rgba(44, 62, 80, 0.85);
  padding: 3rem;
  border-radius: 20px;
  border: 3px solid #DAA520;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.intro-card h1 {
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  color: #DAA520;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
}

.intro-text {
  font-size: 1.3rem;
  line-height: 1.6;
  margin-bottom: 2.5rem;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.7);
}

.start-creation-btn {
  background: linear-gradient(45deg, #8B0000, #B22222);
  color: white;
  border: none;
  padding: 1.2rem 2.5rem;
  font-size: 1.3rem;
  font-weight: bold;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);
}

.start-creation-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.6);
  background: linear-gradient(45deg, #B22222, #DC143C);
}

/* Création du personnage */
.creation-card {
  background: rgba(44, 62, 80, 0.9);
  color: white;
  padding: 2.5rem;
  border-radius: 15px;
  border: 2px solid #3498db;
  text-align: center;
}

.creation-card h2 {
  color: #DAA520;
  margin-bottom: 0.5rem;
  font-size: 2rem;
}

.creation-subtitle {
  color: #bdc3c7;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.sprite-selection {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}

.sprite-option {
  background: rgba(52, 73, 94, 0.7);
  padding: 1.5rem 1rem;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.sprite-option:hover {
  border-color: #3498db;
  transform: translateY(-5px);
  background: rgba(52, 73, 94, 0.9);
}

.sprite-option.selected {
  border-color: #e74c3c;
  background: rgba(231, 76, 60, 0.2);
  transform: scale(1.05);
}

.sprite-preview {
  width: 80px;
  height: 80px;
  object-fit: contain;
  display: block;
  margin: 0 auto 0.5rem;
}

.sprite-name {
  display: block;
  font-weight: bold;
  font-size: 1.1rem;
  margin-bottom: 0.3rem;
}

.sprite-class {
  display: block;
  font-size: 0.8rem;
  color: #95a5a6;
  font-style: italic;
}

.name-input-section {
  margin: 2rem 0;
  text-align: center;
}

.name-input-section label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
  color: #DAA520;
}

.name-input {
  padding: 0.75rem;
  font-size: 1.1rem;
  border: 2px solid #3498db;
  border-radius: 5px;
  width: 100%;
  max-width: 300px;
  background: rgba(255, 255, 255, 0.9);
}

.creation-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.create-btn, .back-btn {
  padding: 1rem 2rem;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  font-size: 1.1rem;
  transition: all 0.3s ease;
}

.create-btn {
  background: #27ae60;
  color: white;
}

.create-btn:disabled {
  background: #7f8c8d;
  cursor: not-allowed;
  transform: none;
}

.create-btn:not(:disabled):hover {
  background: #219a52;
  transform: translateY(-2px);
}

.back-btn {
  background: #95a5a6;
  color: white;
}

.back-btn:hover {
  background: #7f8c8d;
  transform: translateY(-2px);
}

/* Profil créé */
.profile-created {
  text-align: center;
}

.success-card {
  background: rgba(44, 62, 80, 0.9);
  color: white;
  padding: 2.5rem;
  border-radius: 15px;
  border: 3px solid #27ae60;
}

.success-card h2 {
  color: #27ae60;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.hero-presentation {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  margin: 2rem 0;
  flex-wrap: wrap;
}

.hero-sprite {
  width: 120px;
  height: 120px;
  object-fit: contain;
}

.hero-info {
  text-align: left;
}

.hero-name {
  font-size: 2rem;
  color: #DAA520;
  margin-bottom: 0.5rem;
}

.hero-class {
  font-size: 1.2rem;
  color: #bdc3c7;
  font-style: italic;
}

.starting-stats {
  margin: 2rem 0;
}

.starting-stats h4 {
  color: #DAA520;
  margin-bottom: 1rem;
}

.stats-grid {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(52, 73, 94, 0.7);
  padding: 1rem;
  border-radius: 8px;
}

.stat-icon {
  font-size: 1.5rem;
}

.stat-value {
  font-weight: bold;
  font-size: 1.1rem;
}

.profile-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 2rem;
}

.start-adventure-btn, .new-hero-btn {
  padding: 1rem 2rem;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  font-size: 1.1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-block;
}

.start-adventure-btn {
  background: #3498db;
  color: white;
}

.start-adventure-btn:hover {
  background: #2980b9;
  transform: translateY(-2px);
}

.new-hero-btn {
  background: #e74c3c;
  color: white;
}

.new-hero-btn:hover {
  background: #c0392b;
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 768px) {
  .creation-container {
    width: 95%;
    margin: 1rem auto;
  }
  
  .intro-card {
    padding: 2rem;
  }
  
  .intro-card h1 {
    font-size: 2rem;
  }
  
  .intro-text {
    font-size: 1.1rem;
  }
  
  .sprite-selection {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  
  .hero-presentation {
    flex-direction: column;
    text-align: center;
  }
  
  .hero-info {
    text-align: center;
  }
}
</style>