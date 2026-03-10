<template>
  <div class="home-page">
    <!-- Fond de l'accueil -->
    <div class="home-background"></div>
    
    <div class="home-content">
      <!-- En-tête -->
      <div class="header">
        <h1 class="game-title">LA CONQUÊTE DE NEXIOS</h1>
        <p class="welcome-message">Bienvenue, {{ player ? player.name : 'Héros' }} !</p>
      </div>

      <!-- Contenu conditionnel -->
      <div v-if="player">
        <!-- Carte du joueur -->
        <div class="player-card">
          <div class="player-presentation">
            <img :src="getPlayerSprite()" :alt="player.name" class="player-sprite">
            <div class="player-info">
              <h2 class="player-name">{{ player.name }}</h2>
              <p class="player-class">{{ getPlayerClass() }}</p>
            </div>
          </div>

          <!-- Statistiques -->
          <div class="stats-section">
            <h3>📊 Vos Statistiques</h3>
            <div class="stats-grid">
              <div class="stat-item">
                <div class="stat-icon">❤️</div>
                <div class="stat-details">
                  <div class="stat-value">{{ player.pv }}/{{ player.pvMax }}</div>
                  <div class="stat-label">Points de Vie</div>
                </div>
              </div>
              <div class="stat-item">
                <div class="stat-icon">⚔️</div>
                <div class="stat-details">
                  <div class="stat-value">{{ player.attack }}</div>
                  <div class="stat-label">Force d'Attaque</div>
                </div>
              </div>
              <div class="stat-item">
                <div class="stat-icon">🪙</div>
                <div class="stat-details">
                  <div class="stat-value">{{ player.gold }}</div>
                  <div class="stat-label">Pièces d'Or</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Barre de progression -->
          <div class="progress-section">
            <div class="progress-item">
              <div class="progress-label">Santé</div>
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: healthPercent + '%' }"></div>
              </div>
              <div class="progress-value">{{ healthPercent }}%</div>
            </div>
          </div>
        </div>

        <!-- Navigation rapide -->
        <div class="quick-nav">
          <h3>🚀 Actions Rapides</h3>
          <div class="nav-buttons">
            <router-link to="/combat" class="nav-button combat-btn">
              <span class="button-icon">⚔️</span>
              <span class="button-text">Combat</span>
              <span class="button-desc">Affrontez des monstres</span>
            </router-link>
            
            <router-link to="/shop" class="nav-button shop-btn">
              <span class="button-icon">🛍️</span>
              <span class="button-text">Boutique</span>
              <span class="button-desc">Améliorez votre équipement</span>
            </router-link>
            
            <router-link to="/profil" class="nav-button profile-btn">
              <span class="button-icon">👤</span>
              <span class="button-text">Profil</span>
              <span class="button-desc">Gérez votre héros</span>
            </router-link>
          </div>
        </div>
      </div>

      <!-- Message d'accueil sans personnage -->
      <div v-else class="no-player-card">
        <div class="no-player-content">
          <h2>🚀 Prêt pour l'Aventure ?</h2>
          <p>Créez votre héros pour commencer la conquête de Nexios</p>
          <router-link to="/profil" class="create-hero-btn">
            🎨 Créer mon Héros
          </router-link>
        </div>
      </div>

      <!-- Citations inspirantes -->
      <div class="quotes-section">
        <div class="quote-card">
          <p class="quote">"La véritable conquête ne se mesure pas en territoires, mais en courage."</p>
          <p class="quote-author">- Ancien Sage de Nexios</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { playerService } from '../services/player.js'

export default {
  name: 'Home',
  data() {
    return {
      player: null
    }
  },
  computed: {
    healthPercent() {
      return this.player ? Math.round((this.player.pv / this.player.pvMax) * 100) : 0
    }
  },
  mounted() {
    this.player = playerService.getPlayer()
  },
  methods: {
    getPlayerSprite() {
      return this.player && this.player.sprite 
        ? `/src/sprite/perso-joueur/${this.player.sprite}`
        : '/src/sprite/perso-joueur/perso-croiser.png'
    },
    
    getPlayerClass() {
      const sprite = this.player?.sprite || ''
      if (sprite.includes('croiser')) return 'Paladin'
      if (sprite.includes('assasin')) return 'Assassin'
      if (sprite.includes('berserker')) return 'Berserker'
      if (sprite.includes('joker')) return 'Mage'
      return 'Aventurier'
    }
  }
}
</script>

<style scoped>
.home-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
}

.home-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('../fond/Home.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: -1;
}

.home-background::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
}

.home-content {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

/* En-tête */
.header {
  text-align: center;
  margin-bottom: 2rem;
}

.game-title {
  font-size: 3rem;
  color: #DAA520;
  text-shadow: 3px 3px 8px rgba(0, 0, 0, 0.8);
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.welcome-message {
  font-size: 1.5rem;
  color: white;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
  opacity: 0.9;
}

/* Carte du joueur */
.player-card {
  background: rgba(44, 62, 80, 0.85);
  color: white;
  padding: 2rem;
  border-radius: 15px;
  margin-bottom: 2rem;
  border: 2px solid #8B4513;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
}

.player-presentation {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
}

.player-sprite {
  width: 120px;
  height: 120px;
  object-fit: contain;
  filter: drop-shadow(4px 4px 8px rgba(0, 0, 0, 0.6));
}

.player-info {
  text-align: left;
}

.player-name {
  font-size: 2.2rem;
  color: #DAA520;
  margin-bottom: 0.5rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
}

.player-class {
  font-size: 1.3rem;
  color: #bdc3c7;
  font-style: italic;
}

/* Section statistiques */
.stats-section {
  margin-bottom: 2rem;
}

.stats-section h3 {
  color: #DAA520;
  margin-bottom: 1.5rem;
  text-align: center;
  font-size: 1.5rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: rgba(52, 73, 94, 0.7);
  padding: 1.2rem;
  border-radius: 10px;
  border: 1px solid #7f8c8d;
}

.stat-icon {
  font-size: 2rem;
  width: 50px;
  text-align: center;
}

.stat-details {
  flex: 1;
}

.stat-value {
  font-size: 1.8rem;
  font-weight: bold;
  color: #DAA520;
}

.stat-label {
  font-size: 0.9rem;
  color: #bdc3c7;
  opacity: 0.8;
}

/* Barre de progression */
.progress-section {
  background: rgba(52, 73, 94, 0.7);
  padding: 1.5rem;
  border-radius: 10px;
  border: 1px solid #34495e;
}

.progress-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.progress-label {
  min-width: 80px;
  font-weight: bold;
  color: #DAA520;
}

.progress-bar {
  flex: 1;
  height: 20px;
  background: #34495e;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #2ecc71, #27ae60);
  border-radius: 10px;
  transition: width 0.5s ease;
}

.progress-value {
  min-width: 50px;
  font-weight: bold;
  color: #2ecc71;
  text-align: right;
}

/* Navigation rapide */
.quick-nav {
  background: rgba(44, 62, 80, 0.85);
  color: white;
  padding: 2rem;
  border-radius: 15px;
  margin-bottom: 2rem;
  border: 2px solid #3498db;
}

.quick-nav h3 {
  text-align: center;
  color: #3498db;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.nav-buttons {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.nav-button {
  display: block;
  background: rgba(52, 73, 94, 0.8);
  color: white;
  padding: 1.5rem;
  border-radius: 10px;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  text-align: center;
}

.nav-button:hover {
  transform: translateY(-5px);
  border-color: #DAA520;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
}

.combat-btn:hover {
  background: rgba(231, 76, 60, 0.2);
}

.shop-btn:hover {
  background: rgba(52, 152, 219, 0.2);
}

.profile-btn:hover {
  background: rgba(155, 89, 182, 0.2);
}

.button-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 0.5rem;
}

.button-text {
  display: block;
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 0.3rem;
  color: #DAA520;
}

.button-desc {
  display: block;
  font-size: 0.9rem;
  opacity: 0.8;
}

/* Message sans personnage */
.no-player-card {
  background: rgba(44, 62, 80, 0.85);
  color: white;
  padding: 3rem;
  border-radius: 15px;
  text-align: center;
  border: 3px solid #e74c3c;
  margin-bottom: 2rem;
}

.no-player-content h2 {
  color: #e74c3c;
  margin-bottom: 1rem;
  font-size: 2rem;
}

.no-player-content p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.create-hero-btn {
  display: inline-block;
  background: linear-gradient(45deg, #e74c3c, #c0392b);
  color: white;
  padding: 1.2rem 2.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  font-size: 1.2rem;
  transition: all 0.3s ease;
}

.create-hero-btn:hover {
  background: linear-gradient(45deg, #c0392b, #a93226);
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

/* Citations */
.quotes-section {
  text-align: center;
}

.quote-card {
  background: rgba(44, 62, 80, 0.7);
  color: white;
  padding: 1.5rem;
  border-radius: 10px;
  border-left: 4px solid #DAA520;
  display: inline-block;
  max-width: 600px;
}

.quote {
  font-size: 1.1rem;
  font-style: italic;
  margin-bottom: 0.5rem;
  line-height: 1.5;
}

.quote-author {
  font-size: 0.9rem;
  opacity: 0.7;
  text-align: right;
}

/* Responsive */
@media (max-width: 768px) {
  .home-content {
    padding: 1rem;
  }
  
  .game-title {
    font-size: 2.2rem;
  }
  
  .welcome-message {
    font-size: 1.2rem;
  }
  
  .player-presentation {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
  
  .player-info {
    text-align: center;
  }
  
  .player-name {
    font-size: 1.8rem;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .nav-buttons {
    grid-template-columns: 1fr;
  }
  
  .progress-item {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }
  
  .progress-label {
    min-width: auto;
  }
}
</style>