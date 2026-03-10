<template>
  <div id="app">
    <nav v-if="$route.path !== '/'" class="navbar">
      <router-link to="/home">🏠 Accueil</router-link>
      <router-link to="/profil">👤 Profil</router-link>
      <router-link to="/combat">⚔️ Combat</router-link>
      <router-link to="/shop">🛍️ Boutique</router-link>
    </nav>
    <main class="main-content">
      <router-view></router-view>
    </main>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Arial', sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

#app {
  min-height: 100vh;
}

.navbar {
  background: rgba(44, 62, 80, 0.9);
  padding: 1rem;
  display: flex;
  justify-content: center;
  gap: 2rem;
}

.navbar a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background 0.3s;
}

.navbar a:hover, .navbar a.router-link-active {
  background: #3498db;
}

.main-content {
  min-height: calc(100vh - 73px);
}
</style>