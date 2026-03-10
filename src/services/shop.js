export const shopService = {
  getItems() {
    return [
      {
        id: 1,
        name: "+5 Attaque",
        description: "Augmente votre attaque de 5 points",
        price: 30,
        type: 'attack',
        image: 'attaque.png'
      },
      {
        id: 2,
        name: "+20 PV Max",
        description: "Augmente vos points de vie maximum de 20",
        price: 40,
        type: 'health',
        image: 'pv-max.png'
      },
      {
        id: 3,
        name: "Potion de soin",
        description: "Restaure 50 points de vie",
        price: 20,
        type: 'potion',
        image: 'potion.png'
      },
      {
        id: 4,
        name: "Potion de mana",
        description: "Restaure 20 points de mana",
        price: 40,
        type: 'mana',
        image: 'potion-mana.png'
      },
    ]
  }
}