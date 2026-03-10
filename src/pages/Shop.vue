<template>
  <div class="shop-page">
    <!-- Fond de la boutique -->
    <div class="shop-background"></div>
    
    <!-- Infos du joueur en haut à gauche -->
    <div class="player-hud" v-if="player">
      <div class="player-card">
        <h3>{{ player.name }}</h3>
        <div class="hud-stats">
          <div class="hud-stat">
            <span class="hud-label">❤️</span>
            <span class="hud-value">{{ player.pv }}/{{ player.pvMax }}</span>
          </div>
          <div class="hud-stat">
            <span class="hud-label">⚔️</span>
            <span class="hud-value">{{ player.attack }}</span>
          </div>
          <div class="hud-stat gold">
            <span class="hud-label">🪙</span>
            <span class="hud-value">{{ player.gold }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Titre de la boutique -->
    <div class="shop-title">
      <h1>Boutique de Ruflus</h1>
      <p class="shop-subtitle">Artisanat légendaire</p>
    </div>

    <!-- Items sur le côté droit -->
    <div class="items-sidebar">
      <div class="items-grid">
        <ShopItem
          v-for="item in shopItems"
          :key="item.id"
          :item="item"
          :playerGold="player ? player.gold : 0"
          @purchase="purchaseItem"
          class="shop-item"
        />
      </div>
    </div>

    <!-- Message d'achat -->
    <div v-if="purchaseMessage" class="purchase-message">
      {{ purchaseMessage }}
    </div>

    <!-- Message d'erreur si pas de personnage -->
    <div v-if="!player" class="no-character-overlay">
      <div class="no-character-message">
        <h2>⚠️ Aucun personnage</h2>
        <p>Créez un personnage pour accéder à la boutique</p>
        <router-link to="/profil" class="character-link">
          🎮 Créer un personnage
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { playerService } from '../services/player.js'
import { shopService } from '../services/shop.js'
import ShopItem from '../components/ShopItem.vue'

export default {
  name: 'Shop',
  components: {
    ShopItem
  },
  data() {
    return {
      player: null,
      shopItems: [],
      purchaseMessage: ''
    }
  },
  mounted() {
    this.player = playerService.getPlayer()
    if (this.player) {
      this.shopItems = shopService.getItems()
    }
  },
  methods: {
    purchaseItem(item) {
      if (this.player.gold >= item.price) {
        this.player.gold -= item.price
        
        switch (item.type) {
          case 'attack':
            this.player.attack += 5
            this.purchaseMessage = `✅ +5 Attaque acheté ! Attaque: ${this.player.attack}`
            break
          case 'health':
            this.player.pvMax += 20
            this.player.pv += 20
            this.purchaseMessage = `✅ +20 PV Max acheté ! PV: ${this.player.pvMax}`
            break
          case 'potion':
            this.player.pv = Math.min(this.player.pv + 50, this.player.pvMax)
            this.purchaseMessage = `✅ Potion de soin achetée ! PV: ${this.player.pv}/${this.player.pvMax}`
            break
          case 'mana':
            this.player.mana = Math.min(this.player.mana + 20, this.player.manaMax)
            this.purchaseMessage = `✅ Potion de mana achetée ! Mana: ${this.player.mana}/${this.player.manaMax}`
            break
        }
        
        playerService.savePlayer(this.player)
        
        setTimeout(() => {
          this.purchaseMessage = ''
        }, 3000)
      }
    }
  }
}
</script>

<style scoped>
.shop-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
}

.shop-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('../fond/boutique-de-ruflus.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: -1;
}

/* HUD du joueur */
.player-hud {
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 10;
}

.player-card {
  background: rgba(44, 62, 80, 0.9);
  color: white;
  padding: 1rem;
  border-radius: 10px;
  border: 2px solid #8B4513;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
  min-width: 180px;
}

.player-card h3 {
  margin: 0 0 0.5rem 0;
  text-align: center;
  color: #DAA520;
  font-size: 1.1rem;
}

.hud-stats {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.hud-stat {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.2rem 0;
}

.hud-stat.gold {
  border-top: 1px solid #7f8c8d;
  padding-top: 0.5rem;
  margin-top: 0.2rem;
}

.hud-label {
  font-size: 1.1rem;
}

.hud-value {
  font-weight: bold;
  font-size: 1rem;
}

.hud-stat.gold .hud-value {
  color: #f1c40f;
}

/* Titre de la boutique */
.shop-title {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  color: white;
  z-index: 10;
}

.shop-title h1 {
  font-size: 2.5rem;
  margin: 0;
  color: #DAA520;
  text-shadow: 3px 3px 8px rgba(0, 0, 0, 0.8);
  font-weight: bold;
}

.shop-subtitle {
  font-size: 1.2rem;
  margin: 0.5rem 0 0 0;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.7);
  opacity: 0.9;
}

/* Sidebar des items sur le côté droit */
.items-sidebar {
  position: absolute;
  top: 120px;
  right: 30px;
  width: 500px;
  z-index: 10;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  padding: 20px;
}

.shop-item {
  background: rgba(52, 73, 94, 0.7); /* Fond transparent */
  backdrop-filter: blur(5px);
  border: 2px solid rgba(218, 165, 32, 0.3);
  transition: all 0.3s ease;
}

.shop-item:hover {
  background: rgba(52, 73, 94, 0.9);
  border-color: #DAA520;
  transform: translateY(-5px);
}

/* Message d'achat */
.purchase-message {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(39, 174, 96, 0.9);
  color: white;
  padding: 1rem 2rem;
  border-radius: 10px;
  font-weight: bold;
  text-align: center;
  animation: fadeInOut 3s ease-in-out;
  z-index: 100;
  border: 2px solid #27ae60;
}

@keyframes fadeInOut {
  0% { opacity: 0; transform: translate(-50%, -40%); }
  20% { opacity: 1; transform: translate(-50%, -50%); }
  80% { opacity: 1; transform: translate(-50%, -50%); }
  100% { opacity: 0; transform: translate(-50%, -60%); }
}

/* Overlay pas de personnage */
.no-character-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.no-character-message {
  background: rgba(44, 62, 80, 0.95);
  color: white;
  padding: 3rem;
  border-radius: 15px;
  text-align: center;
  border: 3px solid #DAA520;
  max-width: 400px;
}

.no-character-message h2 {
  color: #e74c3c;
  margin-bottom: 1rem;
}

.character-link {
  display: inline-block;
  margin-top: 1.5rem;
  padding: 1rem 2rem;
  background: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
  transition: background 0.3s;
}

.character-link:hover {
  background: #2980b9;
}

/* Responsive */
@media (max-width: 1024px) {
  .items-sidebar {
    width: 400px;
    right: 20px;
  }
  
  .items-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
}

@media (max-width: 768px) {
  .player-hud {
    top: 10px;
    left: 10px;
  }
  
  .player-card {
    padding: 0.8rem;
    min-width: 150px;
  }
  
  .shop-title h1 {
    font-size: 2rem;
  }
  
  .shop-subtitle {
    font-size: 1rem;
  }
  
  .items-sidebar {
    position: relative;
    width: 100%;
    right: 0;
    top: 100px;
    padding: 0 20px;
  }
  
  .items-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
    padding: 0;
  }
}

@media (max-width: 480px) {
  .items-grid {
    grid-template-columns: 1fr;
  }
  
  .shop-title h1 {
    font-size: 1.8rem;
  }
}
</style>