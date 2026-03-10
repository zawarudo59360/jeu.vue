<template>
    <div class="player-stats">
      <h2>{{ player.name }}</h2>
      <div class="stats">
        <div class="stat">
          <span class="label">PV:</span>
          <span class="value">{{ player.pv }}/{{ player.pvMax }}</span>
        </div>
        <div class="stat">
          <span class="label">Attaque:</span>
          <span class="value">{{ player.attack }}</span>
        </div>
        <div class="stat">
          <span class="label">Or:</span>
          <span class="value">{{ player.gold }} 🪙</span>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'PlayerStats',
    props: {
      player: {
        type: Object,
        required: true
      }
    }
  }
  </script>
  
  <style scoped>
  .player-stats {
    background: #2c3e50;
    color: white;
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1rem;
  }
  
  .stats {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }
  
  .stat {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  .label {
    font-size: 0.8rem;
    opacity: 0.8;
  }
  
  .value {
    font-size: 1.2rem;
    font-weight: bold;
  }
  </style>