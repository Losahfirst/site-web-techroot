<template>
  <div class="promed-redir">
    <div class="redir-card">
      <img src="/images/products/logos/promed.jpg" alt="Promed" />
      <h1>Redirection vers Promed...</h1>
      <p>Ouverture du site Promed en cours.</p>
      <a :href="promedUrl" class="redir-btn">Accéder à Promed maintenant →</a>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

const rawUrl = import.meta.env.VITE_PROMED_URL || (import.meta.env.DEV ? 'http://localhost:3001' : 'https://promed-biomedi.vercel.app')
const promedUrl = /^https?:\/\//i.test(rawUrl.trim()) ? rawUrl.trim() : `https://${rawUrl.trim()}`

onMounted(() => {
  window.location.replace(promedUrl)
})
</script>

<style scoped>
.promed-redir {
  min-height: 75vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 120px 1.5rem 80px;
  background: #f8fafc;
}

.redir-card {
  text-align: center;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  padding: 2.5rem;
  max-width: 420px;
  width: 100%;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.06);
}

.redir-card img {
  width: 60px;
  height: 60px;
  border-radius: 14px;
  object-fit: cover;
  margin-bottom: 1rem;
}

.redir-card h1 {
  font-size: 1.4rem;
  color: #0f172a;
  margin-bottom: 0.45rem;
}

.redir-card p {
  font-size: 0.92rem;
  color: #64748b;
  margin-bottom: 1.4rem;
}

.redir-btn {
  display: inline-block;
  padding: 0.78rem 1.4rem;
  border-radius: 9999px;
  background: #007d82;
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.88rem;
}
</style>