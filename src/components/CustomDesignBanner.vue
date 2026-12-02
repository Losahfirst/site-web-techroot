<template>
  <section class="custom-design-section">
    <div class="container">
      <div class="custom-design-card">
        <div class="custom-design-copy">
          <span class="custom-eyebrow">
            <span class="material-symbols-outlined">architecture</span>
            Conception sur-mesure
          </span>
          <h2>{{ title }}</h2>
          <p>{{ description }}</p>

          <div class="custom-pillars">
            <div v-for="(item, idx) in highlights" :key="idx" class="custom-pillar">
              <span class="material-symbols-outlined">check_circle</span>
              <span>{{ item }}</span>
            </div>
          </div>
        </div>

        <div class="custom-design-action">
          <div class="custom-process-mini">
            <div class="mini-step">
              <strong>01</strong>
              <span>Cahier des charges</span>
            </div>
            <div class="mini-step">
              <strong>02</strong>
              <span>Prototype validé</span>
            </div>
            <div class="mini-step">
              <strong>03</strong>
              <span>Déploiement terrain</span>
            </div>
          </div>

          <router-link :to="ctaTo" class="custom-cta-btn">
            <span>{{ ctaLabel }}</span>
            <span class="material-symbols-outlined">arrow_forward</span>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  highlights: {
    type: Array,
    default: () => [
      'Étude & cahier des charges dédié',
      'Prototypage rapide et tests terrain',
      'Déploiement, formation & maintenance'
    ]
  },
  ctaLabel: {
    type: String,
    default: 'Démarrer un projet sur-mesure'
  },
  ctaTo: {
    type: String,
    default: '/contact'
  }
})
</script>

<style scoped>
.custom-design-section {
  padding: 3.5rem 0;
  background: #ffffff;
}

.custom-design-card {
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  gap: 2.5rem;
  align-items: center;
  background: linear-gradient(115deg, #0f172a 0%, #152536 60%, #0d3b42 100%);
  color: #ffffff;
  border-radius: 20px;
  padding: 2.75rem 3rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.14);
}

.custom-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  background: rgba(255, 107, 0, 0.16);
  color: #ff8c38;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 1rem;
}

.custom-eyebrow .material-symbols-outlined {
  font-size: 1rem;
}

.custom-design-copy h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.55rem, 2.5vw, 2.15rem);
  line-height: 1.18;
  color: #ffffff;
  margin-bottom: 0.75rem;
}

.custom-design-copy p {
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.98rem;
  line-height: 1.6;
  margin-bottom: 1.35rem;
  max-width: 600px;
}

.custom-pillars {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem 1.25rem;
}

.custom-pillar {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.86rem;
  font-weight: 600;
  color: #e2e8f0;
}

.custom-pillar .material-symbols-outlined {
  font-size: 1.05rem;
  color: #2dd4bf;
}

.custom-design-action {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  padding: 1.5rem;
}

.custom-process-mini {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.mini-step {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.mini-step strong {
  font-family: var(--font-heading);
  font-size: 1.15rem;
  color: #ff8c38;
}

.mini-step span {
  font-size: 0.76rem;
  line-height: 1.35;
  color: rgba(255, 255, 255, 0.78);
}

.custom-cta-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.9rem 1.4rem;
  border-radius: 9999px;
  background: var(--waymo-blue);
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.9rem;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.custom-cta-btn:hover {
  transform: translateY(-2px);
  opacity: 0.92;
}

@media (max-width: 960px) {
  .custom-design-card {
    grid-template-columns: 1fr;
    padding: 2rem;
  }
}

@media (max-width: 560px) {
  .custom-design-card {
    padding: 1.5rem;
  }
  .custom-process-mini {
    grid-template-columns: 1fr;
  }
}
</style>