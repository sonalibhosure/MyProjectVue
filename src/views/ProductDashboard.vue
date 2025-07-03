<template>
  <div class="dashboard">
    <h1> Product Management Dashboard</h1>
    <div class="filters">
      <input v-model="searchQuery" placeholder="Search by title" />
      <select v-model="selectedCategory">
        <option value="">All Categories</option>
        <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
      </select>
    </div>
    <form @submit.prevent="submitProduct">
      <input v-model="productForm.title" placeholder="Title" required />
      <input v-model.number="productForm.price" placeholder="Price" required type="number" />
      <input v-model="productForm.category" placeholder="Category" required />
      <textarea v-model="productForm.description" placeholder="Description"></textarea>
      <input v-model="productForm.image" placeholder="Image URL" />
      
      <button type="submit">{{ isEditing ? 'Update' : 'Add' }} Product</button>
      <button v-if="isEditing" type="button" @click="cancelEdit">Cancel</button>
    </form>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Price</th>
          <th>Category</th>
          <th>Description</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="product in filteredProducts" :key="product.id">
          <td>{{ product.id }}</td>
          <td>{{ product.title }}</td>
          <td>{{ product.price }}</td>
          <td>{{ product.category }}</td>
          <td>{{ product.description }}</td>
          <td>
            <button @click="editProduct(product)">Edit</button>
            <button @click="deleteProduct(product.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';

const products = ref([]);
const categories = ref([]);
const searchQuery = ref('');
const selectedCategory = ref('');

const productForm = ref({
  id: null,
  title: '',
  price: 0,
  category: '',
  description: '',
  image: ''
});
const isEditing = ref(false);
const fetchProducts = async () => {
  const res = await axios.get('https://fakestoreapi.com/products');
  products.value = res.data;
};
const fetchCategories = async () => {
  const res = await axios.get('https://fakestoreapi.com/products/categories');
  categories.value = res.data;
};
const submitProduct = async () => {
  if (isEditing.value) {
    await axios.put(`https://fakestoreapi.com/products/${productForm.value.id}`, productForm.value);
    const idx = products.value.findIndex(p => p.id === productForm.value.id);
    if (idx !== -1) products.value[idx] = { ...productForm.value };
  } else {
    const res = await axios.post('https://fakestoreapi.com/products', productForm.value);
    products.value.push({ ...productForm.value, id: res.data.id || Math.random() });
  }
  resetForm();
};
const editProduct = (product) => {
  productForm.value = { ...product };
  isEditing.value = true;
};
const cancelEdit = () => {
  resetForm();
};
const deleteProduct = async (id) => {
  await axios.delete(`https://fakestoreapi.com/products/${id}`);
  products.value = products.value.filter(p => p.id !== id);
};
const resetForm = () => {
  productForm.value = {
    id: null,
    title: '',
    price: 0,
    category: '',
    description: '',
    image: ''
  };
  isEditing.value = false;
};
const filteredProducts = computed(() => {
  return products.value.filter(product => {
    const matchesTitle = product.title.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesCategory = selectedCategory.value
      ? product.category === selectedCategory.value
      : true;
    return matchesTitle && matchesCategory;
  });
});

onMounted(() => {
  fetchProducts();
  fetchCategories();
});
</script>

<style scoped>
.dashboard {
  max-width: 1000px;
  margin: auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

input,
textarea,
select {
  padding: 8px;
  font-size: 14px;
  width: 100%;
  max-width: 300px;
}

form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 30px;
  align-items: flex-start;
}

form button {
  padding: 8px 12px;
  font-weight: bold;
  cursor: pointer;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

th,
td {
  border: 1px solid #ccc;
  padding: 8px;
  text-align: left;
}

th {
  background-color: #f5f5f5;
}

button {
  margin-right: 5px;
}
</style>
