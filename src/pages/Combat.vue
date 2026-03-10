<template>
  <div class="combat-page">
    <!-- Fond dynamique -->
    <div class="combat-background" :style="backgroundStyle"></div>
    
    <div v-if="!player" class="warning-card">
      <p>⚠️ Créez d'abord votre personnage !</p>
    </div>
    
    <div v-else class="combat-arena">
      <!-- HUD du joueur -->
      <div class="player-hud">
        <div class="hud-card">
          <h3>{{ player.name }}</h3>
          <div class="zone-info">
            <div class="zone-name">🗺️ Zone {{ currentZone + 1 }}</div>
            <div class="zone-progress">Monstre {{ monstersInCurrentZone }}/20</div>
          </div>
          <div class="health-bar">
            <div class="health-fill" :style="{ width: playerHealthPercent + '%' }"></div>
          </div>
          <div class="hud-stats">
            <div class="hud-stat">❤️ {{ player.pv }}/{{ player.pvMax }}</div>
            <div class="hud-stat">⚔️ {{ player.attack }}</div>
            <div class="hud-stat gold">🪙 {{ player.gold }}</div>
            <div class="hud-stat total-kills">🗡️ {{ totalMonstersKilled }}</div>
            <div class="hud-stat boss-kills">👑 {{ bossesKilled }}</div>
            <div class="hud-stat next-boss" :class="{ 'boss-ready': isBossNext }">
              🐉 {{ bossStatusText }}
            </div>
          </div>
        </div>
      </div>

      <!-- Indicateur de boss -->
      <div v-if="isBossFight" class="boss-indicator">
        <div class="boss-banner">
          🐉 BOSS APPARAÎT ! 🐉
        </div>
      </div>

      <!-- Barre de progression -->
      <div class="progression-container">
        <div class="global-progression">
          <div class="progression-label">
            <span v-if="!isBossFight">
              Prochain boss: {{ monstersUntilBoss }} monstres
            </span>
            <span v-else>
              🐉 COMBAT DE BOSS !
            </span>
          </div>
          <div class="boss-preview" v-if="!isBossFight && isBossNext">
            <div class="boss-name">👑 {{ getNextBossInfo().name }}</div>
            <div class="boss-desc">{{ getNextBossInfo().description }}</div>
          </div>
          <div class="progression-bar">
            <div class="progression-fill" :style="{ width: globalProgression + '%' }"></div>
          </div>
        </div>
      </div>

      <!-- Arène de combat - TAILLES AUGMENTÉES -->
      <div class="battle-field">
        <!-- Sprite du joueur -->
        <div class="character player-character">
          <img :src="getPlayerSprite()" :alt="player.name" class="sprite player-sprite">
        </div>

        <!-- Sprite du monstre/boss -->
        <div class="character monster-character" v-if="currentMonster">
          <!-- Barre de PV -->
          <div :class="['monster-health-container', { 'boss-health-container': isBossFight }]">
            <div class="monster-name">
              {{ currentMonster.name }}
            </div>
            <div class="health-bar monster-health">
              <div class="health-fill" :style="{ width: monsterHealthPercent + '%' }"></div>
            </div>
            <div class="monster-stats">
              ❤️ {{ currentMonster.pv }}/{{ currentMonster.pvMax }}
            </div>
          </div>

          <img 
            :src="getMonsterSprite()" 
            :alt="currentMonster.name" 
            :class="['sprite monster-sprite', { 'boss-sprite': isBossFight }]"
          >
        </div>
      </div>

      <!-- Actions de combat - BOUTONS REMONTÉS -->
      <div class="combat-actions">
        <button 
          @click="attack" 
          :disabled="!currentMonster || currentMonster.pv <= 0 || player.pv <= 0"
          class="attack-btn"
        >
          ⚔️ Attaquer
        </button>
        
        <button 
          @click="changeMonster" 
          class="change-monster-btn"
          :disabled="isBossFight"
        >
          🔄 Changer
        </button>
      </div>

      <!-- Journal de combat -->
      <div class="combat-log">
        <h3>📜 Journal de Chasse</h3>
        <div class="log-messages">
          <div 
            v-for="(message, index) in combatLog" 
            :key="index"
            class="log-message"
          >
            {{ message }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { playerService } from '../services/player.js'
import { monstersService } from '../services/monsters.js'
import { bossService } from '../services/boss.js'

export default {
  name: 'Combat',
  data() {
    return {
      player: null,
      currentMonster: null,
      combatLog: [],
      totalMonstersKilled: 0,
      bossesKilled: 0,
      currentZone: 0,
      monstersInCurrentZone: 0,
      bossInterval: 20,
      canChangeMonster: true
    }
  },
  computed: {
    playerHealthPercent() {
      return this.player ? (this.player.pv / this.player.pvMax) * 100 : 0
    },
    monsterHealthPercent() {
      return this.currentMonster ? (this.currentMonster.pv / this.currentMonster.pvMax) * 100 : 0
    },
    backgroundStyle() {
      if (this.currentMonster && this.currentMonster.background) {
        return {
          backgroundImage: `url('/src/fond/${this.currentMonster.background}')`
        }
      }
      return {
        backgroundImage: `url('/src/fond/Prairie.png')`
      }
    },
    isBossFight() {
      return this.currentMonster && this.currentMonster.isBoss === true
    },
    monstersUntilBoss() {
      return this.bossInterval - (this.totalMonstersKilled % this.bossInterval)
    },
    globalProgression() {
      return ((this.totalMonstersKilled % this.bossInterval) / this.bossInterval) * 100
    },
    isBossNext() {
      return this.monstersUntilBoss <= 3
    },
    bossStatusText() {
      if (this.isBossFight) return 'COMBAT DE BOSS !'
      return `Prochain: ${this.monstersUntilBoss} monstres`
    }
  },
  mounted() {
    this.player = playerService.getPlayer()
    if (this.player) {
      this.loadGameState()
      this.startCombat()
    }
  },
  methods: {
    getPlayerSprite() {
      return this.player && this.player.sprite 
        ? `/src/sprite/perso-joueur/${this.player.sprite}`
        : '/src/sprite/perso-joueur/perso-croiser.png'
    },

    getNextBossInfo() {
      const nextBoss = bossService.getCurrentZoneBoss(this.currentZone)
      return {
        name: nextBoss.name,
        zone: this.currentZone,
        description: nextBoss.description
      }
    },
    
    getMonsterSprite() {
      if (!this.currentMonster) return ''
      
      // TOUS les sprites sont dans le même dossier /src/sprite/monstre/
      // Les boss et les monstres normaux utilisent le même dossier
      return `/src/sprite/monstre/${this.currentMonster.sprite}`
    },
    
    loadGameState() {
      const savedKills = localStorage.getItem('total_monsters_killed')
      const savedBossKills = localStorage.getItem('bosses_killed')
      const savedZone = localStorage.getItem('current_zone')
      const savedZoneMonsters = localStorage.getItem('monsters_in_zone')
      
      this.totalMonstersKilled = savedKills ? parseInt(savedKills) : 0
      this.bossesKilled = savedBossKills ? parseInt(savedBossKills) : 0
      
      // La zone = nombre de bosses tués
      this.currentZone = this.bossesKilled
      
      this.monstersInCurrentZone = savedZoneMonsters ? parseInt(savedZoneMonsters) : 0
      
      console.log('Chargement - Zone:', this.currentZone, 'Bosses tués:', this.bossesKilled, 'Monstres dans zone:', this.monstersInCurrentZone)
    },
    
    saveGameState() {
      localStorage.setItem('total_monsters_killed', this.totalMonstersKilled.toString())
      localStorage.setItem('bosses_killed', this.bossesKilled.toString())
      localStorage.setItem('current_zone', this.currentZone.toString())
      localStorage.setItem('monsters_in_zone', this.monstersInCurrentZone.toString())
    },
    
    startCombat() {
      this.nextMonster()
    },

    nextMonster() {
      console.log('nextMonster - totalMonstersKilled:', this.totalMonstersKilled, 'modulo:', this.totalMonstersKilled % this.bossInterval)
      if (this.totalMonstersKilled > 0 && this.totalMonstersKilled % this.bossInterval === 0) {
        this.spawnBoss()
      } else {
        this.spawnNormalMonster(true)
      }
    },

    spawnNormalMonster(incrementCounter = true) {
      const monsterZone = Math.max(0, this.currentZone)
      this.currentMonster = monstersService.getRandomMonster(monsterZone)
      
      // Log pour vérifier
      console.log('Monstre normal créé:', this.currentMonster)
      console.log('Chemin sprite:', `/src/sprite/monstre/${this.currentMonster.sprite}`)
      
      if (incrementCounter) {
        this.monstersInCurrentZone++
      }
      
      this.combatLog.unshift(`Un ${this.currentMonster.name} apparaît !`)
      this.combatLog.unshift(`Prochain boss dans: ${this.monstersUntilBoss} monstres`)
    },
    
    spawnBoss() {
      console.log('Début spawnBoss')
      console.log('Zone actuelle:', this.currentZone)
      
      this.currentMonster = bossService.getCurrentZoneBoss(this.currentZone)
      
      // Logs de débogage
      console.log('Boss créé:', this.currentMonster)
      console.log('Nom du boss:', this.currentMonster.name)
      console.log('Sprite du boss:', this.currentMonster.sprite)
      console.log('isBoss:', this.currentMonster.isBoss)
      console.log('Chemin sprite:', `/src/sprite/monstre/${this.currentMonster.sprite}`)
      
      this.combatLog.unshift(`🐉 BOSS DE LA ZONE ${this.currentZone + 1} APPARAÎT !`)
      this.combatLog.unshift(`🧨 ${this.currentMonster.name} se dresse devant vous !`)
    },
    
    changeMonster() {
      if (this.isBossFight) {
        this.combatLog.unshift(`❌ Impossible de fuir un boss !`)
        return
      }
      
      if (!this.canChangeMonster) {
        this.combatLog.unshift(`⏳ Attendez un peu...`)
        return
      }
      
      const penaltyDamage = 5
      this.player.pv = Math.max(1, this.player.pv - penaltyDamage)
      playerService.savePlayer(this.player)
      
      this.combatLog.unshift(`🔄 Vous changez de monstre (-${penaltyDamage} PV)`)
      
      this.canChangeMonster = false
      setTimeout(() => {
        this.canChangeMonster = true
      }, 2000)
      
      this.spawnNormalMonster(false)
    },
    
    attack() {
      if (!this.currentMonster || this.currentMonster.pv <= 0 || this.player.pv <= 0) {
        return
      }

      const playerDamage = this.player.attack
      this.currentMonster.pv = Math.max(0, this.currentMonster.pv - playerDamage)
      
      this.combatLog.unshift(`⚔️ Vous infligez ${playerDamage} dégâts`)

      if (this.currentMonster.pv <= 0) {
        this.handleVictory()
        return
      }

      this.handleMonsterAttack()
    },
    
    handleVictory() {
      const goldReward = this.currentMonster.goldReward
      this.player.gold += goldReward
      
      if (this.isBossFight) {
        this.handleBossVictory(goldReward)
      } else {
        this.handleMonsterVictory(goldReward)
      }
      
      playerService.savePlayer(this.player)
      this.saveGameState()
      
      setTimeout(() => this.nextMonster(), 1500)
    },
    
    handleMonsterVictory(goldReward) {
      this.totalMonstersKilled++
      this.combatLog.unshift(`🎉 Victoire ! +${goldReward} 🪙`)
      
      if (this.monstersInCurrentZone >= 20) {
        this.currentZone++
        this.monstersInCurrentZone = 0
        this.combatLog.unshift(`🗺️ Zone ${this.currentZone + 1} débloquée !`)
      }
    },
    
    handleBossVictory(goldReward) {
      this.bossesKilled++
      
      this.currentZone = this.bossesKilled
      this.monstersInCurrentZone = 0
      
      const bonusGold = goldReward * 3
      this.player.gold += bonusGold
      this.player.attack += 5
      this.player.pvMax += 25
      this.player.pv = this.player.pvMax
      
      this.combatLog.unshift(`🏆 ${this.currentMonster.name} VAINCU ! +${bonusGold} 🪙`)
      this.combatLog.unshift(`⚡ +5 Attaque, +25 PV maximum`)
      this.combatLog.unshift(`🗺️ Zone ${this.currentZone + 1} débloquée !`)
      
      const zoneMessages = {
        1: "🌲 Bienvenue en Zone 2 - La Forêt des Ombres",
        2: "⛰️ Bienvenue en Zone 3 - Les Montagnes Hantées", 
        3: "💀 Bienvenue en Zone 4 - La Vallée Maudite",
        4: "🔥 Bienvenue en Zone 5 - L'Antre du Chaos"
      }
      
      if (zoneMessages[this.currentZone]) {
        this.combatLog.unshift(zoneMessages[this.currentZone])
      } else if (this.currentZone === 0) {
        this.combatLog.unshift(`🌟 Retour en Zone 1 - Route du Débutant`)
      } else {
        this.combatLog.unshift(`🎊 FÉLICITATIONS ! Vous avez conquis toutes les zones !`)
      }
    },
    
    handleMonsterAttack() {
      const monsterDamage = this.currentMonster.attack
      this.player.pv = Math.max(0, this.player.pv - monsterDamage)
      playerService.savePlayer(this.player)
      
      this.combatLog.unshift(`💥 ${this.currentMonster.name} vous inflige ${monsterDamage} dégâts`)

      if (this.player.pv <= 0) {
        this.combatLog.unshift('💀 Vous êtes mort !')
      }
    }
  }
}
</script>

<style scoped>
/* STYLES CORRIGÉS - TAILLES AUGMENTÉES ET BOUTONS REMONTÉS */

.combat-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
}

/* FOND DYNAMIQUE - CORRIGÉ */
.combat-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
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

.hud-card {
  background: rgba(44, 62, 80, 0.9);
  color: white;
  padding: 1rem;
  border-radius: 10px;
  border: 2px solid #8B4513;
  min-width: 200px;
}

.zone-info {
  text-align: center;
  margin-bottom: 0.5rem;
  padding: 0.5rem;
  background: rgba(52, 152, 219, 0.3);
  border-radius: 5px;
}

.zone-name {
  font-weight: bold;
  color: #3498db;
}

.zone-progress {
  font-size: 0.8rem;
  color: #bdc3c7;
}

.health-bar {
  width: 100%;
  height: 12px;
  background: #34495e;
  border-radius: 6px;
  overflow: hidden;
  margin: 0.5rem 0;
}

.health-fill {
  height: 100%;
  background: #2ecc71;
  transition: width 0.3s ease;
}

.hud-stats {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.9rem;
}

.hud-stat.total-kills {
  color: #e74c3c;
  font-weight: bold;
}

.hud-stat.boss-kills {
  color: gold;
  font-weight: bold;
}

.boss-ready {
  color: gold !important;
  font-weight: bold;
}

/* ARÈNE DE COMBAT - TAILLES AUGMENTÉES */
.battle-field {
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  height: 60vh;
  padding: 2rem;
  margin-top: 1rem;
}

.character {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

/* SPRITES - TAILLES AUGMENTÉES */
.sprite {
  object-fit: contain;
}

.player-sprite {
  width: 250px;
  height: 250px;
}

.monster-sprite {
  width: 280px;
  height: 280px;
}

.boss-sprite {
  width: 800px;
  height: 800px;
  transform: translateY(220px);
}

/* Container santé monstre */
.monster-health-container {
  position: absolute;
  top: -80px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(44, 62, 80, 0.9);
  padding: 0.8rem;
  border-radius: 8px;
  border: 2px solid #e74c3c;
  min-width: 180px;
  text-align: center;
  z-index: 5;
}

.boss-health-container {
  top: 350px;
}

.monster-name {
  font-size: 1.1rem;
  font-weight: bold;
  color: #e74c3c;
  margin-bottom: 0.3rem;
}

.monster-health {
  width: 160px;
  height: 10px;
  margin: 0.3rem auto;
}

.monster-health .health-fill {
  background: #e74c3c;
}

.monster-stats {
  font-size: 0.9rem;
  color: #ecf0f1;
}

/* Indicateur de boss */
.boss-indicator {
  position: absolute;
  top: 100px;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  z-index: 20;
}

.boss-banner {
  background: linear-gradient(45deg, #e74c3c, #c0392b);
  color: gold;
  padding: 0.6rem 1.5rem;
  border-radius: 50px;
  font-weight: bold;
  border: 2px solid gold;
}

/* Barre de progression */
.progression-container {
  position: absolute;
  top: 120px;
  left: 50%;
  transform: translateX(-50%);
  width: 300px;
  z-index: 10;
}

.progression-label {
  color: white;
  font-size: 0.9rem;
  margin-bottom: 0.3rem;
  text-align: center;
}

.boss-preview {
  background: rgba(231, 76, 60, 0.2);
  padding: 0.5rem;
  border-radius: 5px;
  margin: 0.5rem 0;
  border: 1px solid #e74c3c;
}

.boss-name {
  font-weight: bold;
  color: gold;
  font-size: 0.9rem;
}

.boss-desc {
  font-size: 0.8rem;
  color: #ecf0f1;
  opacity: 0.8;
}

.progression-bar {
  width: 100%;
  height: 8px;
  background: #34495e;
  border-radius: 4px;
  overflow: hidden;
}

.progression-fill {
  height: 100%;
  background: linear-gradient(90deg, #e74c3c, #c0392b);
  border-radius: 4px;
  transition: width 0.5s ease;
}

/* Actions de combat - BOUTONS REMONTÉS */
.combat-actions {
  text-align: center;
  margin: 1rem 0;
  position: absolute;
  bottom: 250px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  gap: 1.5rem;
}

.attack-btn, .change-monster-btn {
  padding: 1rem 2rem;
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  min-width: 140px;
}

.attack-btn {
  background: #e74c3c;
  color: white;
}

.attack-btn:disabled {
  background: #7f8c8d;
  cursor: not-allowed;
}

.attack-btn:hover:not(:disabled) {
  background: #c0392b;
  transform: scale(1.05);
}

.change-monster-btn {
  background: #3498db;
  color: white;
}

.change-monster-btn:disabled {
  background: #7f8c8d;
  cursor: not-allowed;
}

.change-monster-btn:hover:not(:disabled) {
  background: #2980b9;
  transform: scale(1.05);
}

/* Journal de combat */
.combat-log {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(44, 62, 80, 0.9);
  color: white;
  padding: 1rem;
  border-radius: 10px;
  width: 90%;
  max-width: 600px;
  border: 2px solid #DAA520;
}

.combat-log h3 {
  text-align: center;
  margin-bottom: 0.5rem;
  color: #DAA520;
}

.log-messages {
  height: 100px;
  overflow-y: auto;
  background: rgba(44, 62, 80, 0.7);
  padding: 0.5rem;
  border-radius: 5px;
  text-align: left;
}

.log-message {
  margin: 0.3rem 0;
  padding: 0.2rem;
  border-bottom: 1px solid #34495e;
  font-size: 0.9rem;
}

.warning-card {
  background: rgba(44, 62, 80, 0.9);
  color: white;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  margin: 2rem auto;
  max-width: 400px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

/* Responsive */
@media (max-width: 768px) {
  .battle-field {
    height: 50vh;
  }
  
  .player-sprite {
    width: 180px;
    height: 180px;
  }
  
  .monster-sprite {
    width: 200px;
    height: 200px;
  }
  
  .boss-sprite {
    width: 400px;
    height: 400px;
    transform: translateY(100px);
  }
  
  .combat-actions {
    flex-direction: column;
    gap: 0.8rem;
    bottom: 280px;
  }
  
  .progression-container {
    width: 250px;
  }
  
  .attack-btn, .change-monster-btn {
    padding: 0.8rem 1.5rem;
    font-size: 1rem;
  }
  
  .boss-health-container {
    top: 200px;
  }
}
</style>