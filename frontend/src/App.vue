<template>
  <div id="app">
    <header>
      <h1>E-Commerce TypeScript</h1>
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
          <p><strong>Total de Itens:</strong> {{ totalItems }} unidade(s)</p>
          <p><strong>Preço Final:</strong> R$ {{ finalPrice.toFixed(2) }}</p>
        </div>

        <!-- Desafio: Lista Detalhada -->
        <div v-if="cartItems.length > 0" class="cart-items">
          <h3>Itens no Carrinho:</h3>
          <ul>
            <li v-for="item in cartItems" :key="item.product.id">
              {{ item.product.name }} x {{ item.quantity }}
            </li>
          </ul>
        </div>
        <p v-else class="empty-cart">Carrinho vazio</p>
      </section>
    </main>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import ProductCard from './components/ProductCard.vue';
import type { Product } from '../../src/models/Product';
import type { CartItem } from '../../src/models/CartItem';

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
      cartItems: [] as CartItem[]
    };
  },
  computed: {
    totalItems(): number {
      return this.cartItems.reduce((total, item) => total + item.quantity, 0);
    },
    finalPrice(): number {
      return this.cartItems.reduce((total, item) => 
        total + (item.product.price * item.quantity), 0
      );
    }
  },
  methods: {
    addToCart(product: Product): void {
      const existingItem = this.cartItems.find(
        item => item.product.id === product.id
      );

      if (existingItem) {
        existingItem.quantity++;
      } else {
        this.cartItems.push({ product, quantity: 1 });
      }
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

.cart-items ul {
  list-style: none;
  padding: 0;
}

.cart-items li {
  padding: 8px;
  border-bottom: 1px solid #eee;
}

.cart-items li:last-child {
  border-bottom: none;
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
}
</style>

