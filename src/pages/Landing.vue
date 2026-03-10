<template>
    <div class="landing-page">
      <!-- Fond d'écran -->
      <div class="background-image"></div>
      
      <!-- Contenu principal -->
      <div class="content">
        <div class="title-container">
          <h1 class="game-title">LA CONQUÊTE DE NEXIOS</h1>
          <p class="game-subtitle">Une épopée légendaire vous attend</p>
        </div>
        
        <div class="button-container">
          <button @click="startGame" class="start-button">
            🗡️ COMMENCER L'ÉPOPÉE
          </button>
        </div>
        
        <div class="features">
          <div class="feature">
            <span class="feature-icon">⚔️</span>
            <span class="feature-text">Combats épiques</span>
          </div>
          <div class="feature">
            <span class="feature-icon">🏰</span>
            <span class="feature-text">Donjons mystérieux</span>
          </div>
          <div class="feature">
            <span class="feature-icon">🔮</span>
            <span class="feature-text">Quête légendaire</span>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'Landing',
    methods: {
      startGame() {
        this.$router.push('/profil')
      }
    }
  }
  </script>
  
  <style scoped>
  .landing-page {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  
  .background-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url('../fond/fond-de-base.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    z-index: -1;
  }
  
  .background-image::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
  }
  
  .content {
    text-align: center;
    color: white;
    z-index: 1;
    padding: 2rem;
    max-width: 800px;
  }
  
  .title-container {
    margin-bottom: 3rem;
  }
  
  .game-title {
    font-size: 4rem;
    font-weight: bold;
    text-shadow: 3px 3px 10px rgba(0, 0, 0, 0.8);
    margin-bottom: 1rem;
    background: linear-gradient(45deg, #8B4513, #DAA520, #CD7F32);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .game-subtitle {
    font-size: 1.5rem;
    text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.7);
    opacity: 0.9;
  }
  
  .button-container {
    margin: 3rem 0;
  }
  
  .start-button {
    background: linear-gradient(45deg, #8B0000, #B22222);
    color: white;
    border: none;
    padding: 1.5rem 3rem;
    font-size: 1.5rem;
    font-weight: bold;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);
    text-transform: uppercase;
    letter-spacing: 2px;
  }
  
  .start-button:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.6);
    background: linear-gradient(45deg, #B22222, #DC143C);
  }
  
  .start-button:active {
    transform: translateY(-2px);
  }
  
  .features {
    display: flex;
    justify-content: center;
    gap: 3rem;
    margin-top: 2rem;
    flex-wrap: wrap;
  }
  
  .feature {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }
  
  .feature-icon {
    font-size: 2rem;
    filter: drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.5));
  }
  
  .feature-text {
    font-size: 1.1rem;
    text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.7);
    font-weight: 500;
  }
  
  /* Responsive */
  @media (max-width: 768px) {
    .game-title {
      font-size: 2.5rem;
    }
    
    .game-subtitle {
      font-size: 1.2rem;
    }
    
    .start-button {
      padding: 1.2rem 2.5rem;
      font-size: 1.2rem;
    }
    
    .features {
      gap: 2rem;
    }
  }
  </style>