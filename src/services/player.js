const PLAYER_STORAGE_KEY = 'dungeon_clicker_player'
const GAME_STATE_KEY = 'dungeon_clicker_game_state'

export const playerService = {
  getPlayer() {
    try {
      const saved = localStorage.getItem(PLAYER_STORAGE_KEY)
      console.log('Données sauvegardées:', saved)
      if (saved) {
        const player = JSON.parse(saved)
        if (player && player.name && player.pv !== undefined) {
          return player
        }
      }
      return null
    } catch (error) {
      console.error('Erreur de chargement du joueur:', error)
      return null
    }
  },

  createPlayer(name, sprite = "perso-croiser.png") {
    // Réinitialiser TOUTES les données de jeu
    this.resetGameState()
    
    const player = {
      name: name,
      pv: 100,
      pvMax: 100,
      attack: 1000,
      gold: 50,
      sprite: sprite
    }
    this.savePlayer(player)
    return player
  },

  savePlayer(player) {
    try {
      localStorage.setItem(PLAYER_STORAGE_KEY, JSON.stringify(player))
      console.log('Joueur sauvegardé:', player)
    } catch (error) {
      console.error('Erreur de sauvegarde:', error)
    }
  },

  resetGameState() {
    // Supprimer toutes les données de progression du jeu
    const keysToRemove = [
      'total_monsters_killed',
      'bosses_killed', 
      'current_zone',
      'monsters_in_zone',
      GAME_STATE_KEY
    ]
    
    keysToRemove.forEach(key => {
      localStorage.removeItem(key)
    })
    console.log('État du jeu réinitialisé')
  },

  deletePlayer() {
    this.resetGameState()
    localStorage.removeItem(PLAYER_STORAGE_KEY)
  }
}