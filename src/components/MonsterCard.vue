<template>
  <div class="monster-card" v-if="monster">
    <h3>👹 {{ monster.name }}</h3>
    <div class="monster-stats">
      <div>❤️ PV: {{ monster.pv }}/{{ monster.pvMax }}</div>
      <div>⚔️ Attaque: {{ monster.attack }}</div>
      <div>💰 Récompense: {{ monster.goldReward }} 🪙</div>
    </div>
    <div class="health-bar">
      <div 
        class="health-fill" 
        :style="{ width: (monster.pv / monster.pvMax) * 100 + '%' }"
      ></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MonsterCard',
  props: {
    monster: {
      type: Object,
      default: null
    }
  }
}
</script>

<style scoped>
.monster-card {
  background: #e74c3c;
  color: white;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  margin: 1rem 0;
}

.monster-stats {
  display: flex;
  justify-content: space-around;
  margin: 1rem 0;
  flex-wrap: wrap;
  gap: 1rem;
}

.health-bar {
  width: 100%;
  height: 20px;
  background: #34495e;
  border-radius: 10px;
  overflow: hidden;
}

.health-fill {
  height: 100%;
  background: #2ecc71;
  transition: width 0.3s ease;
}
</style>