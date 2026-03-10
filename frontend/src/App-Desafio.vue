<template>
  <div id="app">
    <header>
      <h1>E-Commerce TypeScript - Versão Desafio</h1>
      <p>Com classe Cart.ts e gestão completa de itens</p>
    </header>

    <main>
      <!-- Seção de Produtos -->
      <section class="products-section">
        <h2>Produtos Disponíveis</h2>
        <div class="products-grid">
          <ProductCard 
            v-for="product in products" 
            :key="product.id" 
            :product="product"
            @add-to-cart="addToCart"
          />
        </div>
      </section>

      <!-- Resumo do Carrinho -->
      <section class="cart-summary">
        <h2>📦 Resumo do Carrinho</h2>
        <div class="cart-info">
          <p><strong>Total de Itens:</strong> {{ cart.getTotalItems() }} unidade(s)</p>
          <p><strong>Preço Final:</strong> R$ {{ cart.getFinalPrice().toFixed(2) }}</p>
        </div>

        <!-- Lista Detalhada com Controles -->
        <div v-if="cart.getItems().length > 0" class="cart-items">
          <h3>Itens no Carrinho:</h3>
          <div class="cart-item" v-for="item in cart.getItems()" :key="item.product.id">
            <div class="item-info">
              <span class="item-name">{{ item.product.name }}</span>
              <span class="item-quantity">Qtd: {{ item.quantity }}</span>
              <span class="item-price">R$ {{ (item.product.price * item.quantity).toFixed(2) }}</span>
            </div>
            <div class="item-controls">
              <button @click="removeOneUnit(item.product)" class="btn-remove-one" title="Remover 1 unidade">-</button>
              <button @click="removeAllUnits(item.product)" class="btn-remove-all" title="Remover todos">🗑️</button>
            </div>
          </div>
        </div>
        <p v-else class="empty-cart">Carrinho vazio</p>
      </section>
    </main>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import ProductCard from './components/ProductCard.vue';
import { Cart } from '../../src/services/Cart';
import type { Product } from '../../src/models/Product';

export default defineComponent({
  name: 'App',
  components: {
    ProductCard
  },
  data() {
    return {
      products: [
        {
          id: 1,
          name: 'Notebook Dell Inspiron',
          price: 3500.00,
          category: { id: 1, title: 'Eletrônicos' }
        },
        {
          id: 2,
          name: 'Mouse Logitech MX Master',
          price: 450.00,
          category: { id: 1, title: 'Eletrônicos' }
        },
        {
          id: 3,
          name: 'Teclado Mecânico Keychron',
          price: 650.00,
          category: { id: 1, title: 'Eletrônicos' }
        },
        {
          id: 4,
          name: 'Monitor LG 27" 4K',
          price: 1800.00,
          category: { id: 1, title: 'Eletrônicos' }
        },
        {
          id: 5,
          name: 'Webcam Logitech C920',
          price: 550.00,
          category: { id: 1, title: 'Eletrônicos' }
        },
        {
          id: 6,
          name: 'Headset HyperX Cloud',
          price: 380.00,
          category: { id: 2, title: 'Áudio' }
        }
      ] as Product[],
      cart: new Cart()
    };
  },
  methods: {
    addToCart(product: Product): void {
      this.cart.addItem(product, 1);
      // Force Vue to detect changes
      this.$forceUpdate();
    },
    removeOneUnit(product: Product): void {
      this.cart.removeItem(product, 1);
      this.$forceUpdate();
    },
    removeAllUnits(product: Product): void {
      this.cart.removeAllUnits(product);
      this.$forceUpdate();
    }
  }
});
</script>

<style scoped>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

header {
  text-align: center;
  margin-bottom: 40px;
  padding: 20px;
  background: linear-gradient(135deg, #42b983 0%, #2c974b 100%);
  color: white;
  border-radius: 8px;
}

header h1 {
  margin: 0;
}

header p {
  margin: 10px 0 0 0;
  font-size: 0.9em;
  opacity: 0.9;
}

main {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.products-section h2,
.cart-summary h2 {
  color: #2c3e50;
  margin-bottom: 20px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.cart-summary {
  background-color: #f9f9f9;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.cart-info {
  background-color: white;
  padding: 16px;
  border-radius: 4px;
  margin-bottom: 20px;
}

.cart-info p {
  margin: 8px 0;
  font-size: 1.1em;
}

.cart-items {
  background-color: white;
  padding: 16px;
  border-radius: 4px;
}

.cart-items h3 {
  margin-top: 0;
  color: #2c3e50;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border-bottom: 1px solid #eee;
  gap: 16px;
}

.cart-item:last-child {
  border-bottom: none;
}

.item-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.item-name {
  font-weight: bold;
  color: #2c3e50;
}

.item-quantity {
  color: #666;
  font-size: 0.9em;
}

.item-price {
  color: #2c974b;
  font-weight: bold;
}

.item-controls {
  display: flex;
  gap: 8px;
}

.btn-remove-one,
.btn-remove-all {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 1em;
}

.btn-remove-one {
  background-color: #f0ad4e;
  color: white;
}

.btn-remove-one:hover {
  background-color: #ec971f;
}

.btn-remove-all {
  background-color: #d9534f;
  color: white;
}

.btn-remove-all:hover {
  background-color: #c9302c;
}

.empty-cart {
  color: #999;
  font-style: italic;
  text-align: center;
  padding: 20px;
}

@media (max-width: 768px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .cart-item {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .item-controls {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>
