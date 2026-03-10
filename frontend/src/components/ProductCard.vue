<template>
  <div class="product-card">
    <h3>{{ product.name }}</h3>
    <p class="price">R$ {{ product.price.toFixed(2) }}</p>
    <p class="category">Categoria: {{ product.category.title }}</p>
    <button @click="handleAddClick" class="add-button">Adicionar</button>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import type { Product } from '../../../src/models/Product';

export default defineComponent({
  name: 'ProductCard',
  props: {
    product: {
      type: Object as PropType<Product>,
      required: true
    }
  },
  methods: {
    handleAddClick() {
      this.$emit('add-to-cart', this.product);
    }
  }
});
</script>

<style scoped>
.product-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.product-card h3 {
  margin: 0 0 8px 0;
  color: #333;
}

.price {
  font-size: 1.5em;
  font-weight: bold;
  color: #2c974b;
  margin: 8px 0;
}

.category {
  color: #666;
  font-size: 0.9em;
  margin: 8px 0;
}

.add-button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1em;
  transition: background-color 0.2s;
}

.add-button:hover {
  background-color: #359268;
}
</style>
