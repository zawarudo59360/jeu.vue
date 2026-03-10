export const monstersService = {
  getMonstersByZone(zoneLevel) {
    const zones = {
      1: [ // Zone 1 - Seulement 5 monstres différents
        {
          id: 1,
          name: "Gobelin",
          pv: 30,
          pvMax: 30,
          attack: 5,
          goldReward: 10,
          sprite: "Gobelin.png",
          background: "Cavern.png"
        },
        {
          id: 2,
          name: "Squelette",
          pv: 40,
          pvMax: 40,
          attack: 8,
          goldReward: 15,
          sprite: "Squelette.png",
          background: "Cimetierre.png"
        },
        {
          id: 3,
          name: "Troll",
          pv: 60,
          pvMax: 60,
          attack: 12,
          goldReward: 25,
          sprite: "Troll.png",
          background: "Prairie.png"
        },
        {
          id: 4,
          name: "Bébé Dragon",
          pv: 100,
          pvMax: 100,
          attack: 50,
          goldReward: 50,
          sprite: "Bebe-dragon.png",
          background: "Montagne.png"
        }
      ]

      

      
      // Les autres zones seront ajoutées plus tard
    }
    
    return zones[zoneLevel] || zones[1]
  },

  getRandomMonster(zoneLevel = 1) {
    const monsters = this.getMonstersByZone(zoneLevel)
    const randomIndex = Math.floor(Math.random() * monsters.length)
    return {...monsters[randomIndex]}
  }
}