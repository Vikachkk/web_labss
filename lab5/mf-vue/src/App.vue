<script setup>
import { ref } from 'vue'
import axios from 'axios'

const posts = ref([])      // сюда лягут посты с сервера
const loading = ref(false) // идёт ли загрузка
const error = ref('')      // текст ошибки (пусто = ошибки нет)

async function loadPosts() {
  loading.value = true
  error.value = ''
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
    posts.value = response.data
  } catch (err) {
    console.error('Ошибка загрузки:', err)
    error.value = 'Не удалось загрузить данные. Проверьте подключение к интернету.'
  } finally {
    // выполняется всегда: и при успехе, и при ошибке
    loading.value = false
  }
}
</script>

<template>
  <main class="page">
    <div class="wrapper">
      <header class="header">
        <h1 class="title"> Витрина постов</h1>
        <p class="subtitle">Коллекция записей, загруженных с удалённого сервера</p>
      </header>

      <div class="controls">
        <button class="btn" @click="loadPosts" :disabled="loading">
          {{ loading ? 'Загрузка...' : 'Загрузить посты' }}
        </button>

        <!-- счётчик виден только когда посты загружены -->
        <p v-if="posts.length" class="counter">
          Загружено: <strong>{{ posts.length }}</strong>
        </p>
      </div>

      <!-- сообщение об ошибке, если она есть -->
      <p v-if="error" class="error-msg" role="alert">{{ error }}</p>

      <ul v-if="posts.length" class="list">
        <li v-for="(post, index) in posts" :key="post.id">
          <article class="card">
            <span class="card-number">{{ index + 1 }}</span>
            <div class="card-body">
              <h2 class="card-title">{{ post.title }}</h2>
              <p class="card-text">{{ post.body }}</p>
            </div>
          </article>
        </li>
      </ul>

      <p v-else-if="!loading && !error" class="empty-hint">
        Нажмите на кнопку, чтобы увидеть посты
      </p>
    </div>

    <footer class="footer">Лабораторная работа №4 </footer>
  </main>
</template>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fafaf5;
  color: #2d2a26;
  font-family: 'Segoe UI', system-ui, sans-serif;
}

.wrapper {
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  padding: 48px 24px;
  flex: 1;
}

.header {
  text-align: center;
  margin-bottom: 36px;
}

.title {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 2.2rem;
  color: #1b5e20;
}

.subtitle {
  margin: 10px 0 0;
  color: #6b6558;
  font-style: italic;
}

.controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 28px;
}

.btn {
  background: #2e7d32;
  color: #fff;
  border: none;
  border-radius: 999px;
  padding: 12px 28px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.15s;
  box-shadow: 0 3px 10px rgba(46, 125, 50, 0.25);
}

.btn:hover:not(:disabled) {
  background: #1b5e20;
  transform: translateY(-1px);
}

.btn:disabled {
  background: #9e9e9e;
  cursor: not-allowed;
  box-shadow: none;
}

.counter {
  margin: 0;
  font-size: 14px;
  color: #6b6558;
  background: rgba(46, 125, 50, 0.08);
  border: 1px solid rgba(46, 125, 50, 0.2);
  border-radius: 999px;
  padding: 6px 14px;
}

.counter strong {
  color: #2e7d32;
}

.error-msg {
  max-width: 500px;
  margin: 0 auto 24px;
  padding: 12px 18px;
  text-align: center;
  color: #b71c1c;
  background: #ffebee;
  border-left: 3px solid #c62828;
  border-radius: 4px;
}

.empty-hint {
  margin-top: 56px;
  text-align: center;
  color: #6f6a60;
  font-style: italic;
}

.list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card {
  display: flex;
  gap: 18px;
  background: #fff;
  border: 1px solid #ece5d0;
  border-radius: 12px;
  padding: 20px 22px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
  animation: fadeUp 0.4s ease;
}

.card:hover {
  transform: translateX(4px);
  border-color: #c9a227;
  box-shadow: 0 5px 16px rgba(201, 162, 39, 0.15);
}

.card-number {
  font-family: Georgia, serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #9c7c14;
  min-width: 36px;
  line-height: 1.2;
}

.card-body {
  flex: 1;
}

.card-title {
  margin: 0 0 8px;
  font-family: Georgia, serif;
  font-size: 1.05rem;
  line-height: 1.35;
  color: #2e7d32;
  text-transform: capitalize;
}

.card-text {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: #5a564e;
}

.footer {
  padding: 18px;
  text-align: center;
  font-size: 13px;
  color: #6f6a60;
  border-top: 1px solid #ece5d0;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 560px) {
  .title { font-size: 1.7rem; }
  .card { flex-direction: column; gap: 8px; }
}
</style>