export const zoneService = {
    getAllZones() {
      return [
        {
          id: 1,
          name: "Route du Débutant",
          description: "Une paisible route de campagne où les jeunes aventuriers font leurs premières armes",
          background: "Prairie.png",
          monsterIds: [1, 2, 3, 4, 5], // Les 5 premiers monstres
          bossId: 10,
          unlockMessage: "🌟 Bienvenue dans la Route du Débutant ! 🌟\nCommencez votre aventure en affrontant les premiers monstres."
        },
        {
          id: 2,
          name: "Forêt des Ombres", 
          description: "Une forêt mystérieuse où rôdent des créatures plus dangereuses",
          background: "Cimetierre.png",
          monsterIds: [6, 7, 8, 9, 10], // Les 5 monstres suivants
          bossId: 11,
          unlockMessage: "🌲 Vous pénétrez dans la Forêt des Ombres... 🌲\nLes dangers s'intensifient !"
        },
        {
          id: 3,
          name: "Montagnes Hantées",
          description: "Des pics escarpés gardés par des créatures ancestrales",
          background: "Cavern.png",
          monsterIds: [11, 12, 13, 14, 15], // 5 monstres suivants
          bossId: 12,
          unlockMessage: "⛰️ Les Montagnes Hantées vous accueillent... ⛰️\nPréparez-vous au pire !"
        },
        {
          id: 4,
          name: "Vallée Maudite",
          description: "Une terre corrompue où se terrent les pires horreurs",
          background: "volcan.png",
          monsterIds: [16, 17, 18, 19, 20], // Derniers 5 monstres
          bossId: 13,
          unlockMessage: "💀 La Vallée Maudite... 💀\nIci, seuls les plus courageux survivent !"
        }
      ]
    },
  
    getZoneById(id) {
      const zones = this.getAllZones()
      return zones.find(zone => zone.id === id)
    },
  
    getCurrentZone(combatsTotal) {
      const zones = this.getAllZones()
      const zoneIndex = Math.floor(combatsTotal / 20) // Change de zone tous les 20 combats
      return zones[Math.min(zoneIndex, zones.length - 1)] // Ne dépasse pas la dernière zone
    },
  
    isBossFight(combatsTotal) {
      return (combatsTotal + 1) % 20 === 0 // Combat de boss tous les 20 combats
    },
  
    getNextBossFight(combatsTotal) {
      const nextBossAt = Math.ceil((combatsTotal + 1) / 20) * 20
      return nextBossAt - combatsTotal
    },
  
    getZoneProgress(combatsTotal) {
      const currentZone = this.getCurrentZone(combatsTotal)
      const combatsInZone = combatsTotal % 20
      return {
        current: combatsInZone + 1,
        total: 20,
        percent: ((combatsInZone + 1) / 20) * 100
      }
    }
  }