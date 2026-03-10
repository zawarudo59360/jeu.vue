<template>
  <div class="shop-item" :class="{ 'not-affordable': !canAfford }">
    <div class="item-content">
      <div class="item-image">
        <img :src="getItemImage()" :alt="item.name" class="item-sprite">
      </div>
      <div class="item-details">
        <h4>{{ item.name }}</h4>
        <p class="description">{{ item.description }}</p>
        <div class="price">{{ item.price }} 🪙</div>
        <button 
          @click="purchaseItem" 
          :disabled="!canAfford"
          class="buy-btn"
        >
          {{ canAfford ? 'Acheter' : 'Fonds insuffisants' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ShopItem',
  props: {
    item: {
      type: Object,
      required: true
    },
    playerGold: {
      type: Number,
      required: true
    }
  },
  computed: {
    canAfford() {
      return this.playerGold >= this.item.price
    }
  },
  methods: {
    getItemImage() {
      return this.item.image 
        ? `/src/sprite/boutique/${this.item.image}`
        : '/src/sprite/boutique/default.png'
    },
    
    purchaseItem() {
      this.$emit('purchase', this.item)
    }
  }
}
</script>

<style scoped>
.shop-item {
  background: rgba(52, 73, 94, 0.7); /* Fond transparent */
  color: white;
  padding: 1.2rem;
  border-radius: 10px;
  transition: all 0.3s ease;
  border: 2px solid rgba(127, 140, 141, 0.5);
  backdrop-filter: blur(5px);
  min-height: 180px;
  display: flex;
  align-items: center;
}

.shop-item:hover {
  transform: translateY(-5px);
  border-color: #DAA520;
  background: rgba(52, 73, 94, 0.9);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.not-affordable {
  opacity: 0.6;
}

.not-affordable:hover {
  opacity: 0.8;
}

.item-content {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
}

.item-image {
  flex-shrink: 0;
}

.item-sprite {
  width: 60px;
  height: 60px;
  object-fit: contain;
  filter: drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.5));
}

.item-details {
  flex: 1;
  text-align: left;
}

.item-details h4 {
  margin: 0 0 0.3rem 0;
  color: #DAA520;
  font-size: 1.1rem;
}

.description {
  margin: 0.3rem 0;
  font-size: 0.8rem;
  opacity: 0.8;
  line-height: 1.3;
}

.price {
  font-size: 1.1rem;
  font-weight: bold;
  margin: 0.8rem 0;
  color: #f1c40f;
  text-align: center;
}

.buy-btn {
  background: #27ae60;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
  width: 100%;
  transition: background 0.3s ease;
  font-size: 0.9rem;
}

.buy-btn:disabled {
  background: #7f8c8d;
  cursor: not-allowed;
}

.buy-btn:hover:not(:disabled) {
  background: #219a52;
}

/* Responsive */
@media (max-width: 768px) {
  .item-content {
    flex-direction: column;
    text-align: center;
    gap: 0.8rem;
  }
  
  .item-details {
    text-align: center;
  }
  
  .shop-item {
    min-height: 200px;
    padding: 1rem;
  }
  
  .item-sprite {
    width: 50px;
    height: 50px;
  }
}
</style>