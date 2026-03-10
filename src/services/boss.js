export const bossService = {
  getBossByZone(zoneLevel) {
    const bosses = {
      1: {
        id: 101,
        name: "Roi Gobelin",
        pv: 150,
        pvMax: 150,
        attack: 20,
        goldReward: 80,
        sprite: "roi-gobelin.png",
        background: "Prairie.png",
        isBoss: true,
        description: "Le Roi des Gobelins arrive pour venger ses sujets mort au combat.",
        zone: 1
      },
      2: {
        id: 102,
        name: "DRAGON ANCIEN",
        pv: 200,
        pvMax: 200,
        attack: 25,
        goldReward: 100,
        sprite: "dragon.png",
        background: "volcan.png",
        isBoss: true,
        description: "Un dragon millénaire aux écailles impénétrables",
        zone: 2
      },
      3: {
        id: 103,
        name: "DÉMON DES ABYSSES", 
        pv: 300,
        pvMax: 300,
        attack: 35,
        goldReward: 200,
        sprite: "demon.png",
        background: "abysse.png",
        isBoss: true,
        description: "Une créature démoniaque venue des profondeurs",
        zone: 3
      },
      4: {
        id: 104,
        name: "TITAN DE PIERRE",
        pv: 400,
        pvMax: 400,
        attack: 45,
        goldReward: 300,
        sprite: "titan.png",
        background: "montagne.png",
        isBoss: true,
        description: "Un géant de pierre animé par la magie ancienne",
        zone: 4
      }
    }
    
    // Si la zone n'existe pas, retourner la zone 1
    return bosses[zoneLevel] ? {...bosses[zoneLevel]} : {...bosses[1]}
  },

  getCurrentZoneBoss(currentZone) {
    // S'assurer que currentZone est valide
    const zone = Math.max(1, Math.min(currentZone, 4)) // Limiter entre 1 et 4
    return this.getBossByZone(zone)
  },

  shouldSpawnBoss(monstersKilled) {
    return monstersKilled > 0 && monstersKilled % 20 === 0
  }
}