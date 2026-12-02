<template>
  <div v-if="story" class="usecase-article-page">
    <article class="article-shell">
      <div class="article-container">
        <!-- Article Header -->
        <header class="article-header">
          <div class="article-meta-row">
            <span class="article-tag" :style="{ backgroundColor: story.tagColor }">
              {{ story.domain }}
            </span>
            <span class="article-meta-sep">•</span>
            <span class="article-meta-text">Étude de cas TechRoot</span>
            <span class="article-meta-sep">•</span>
            <span class="article-meta-text">{{ story.readTime }} de lecture</span>
          </div>

          <h1>{{ story.title }}</h1>
          <p class="article-lead">{{ story.summary }}</p>
        </header>

        <!-- Hero Image -->
        <figure class="article-hero-figure">
          <img :src="story.image" :alt="story.title" />
          <figcaption>{{ story.imageCaption }}</figcaption>
        </figure>

        <!-- Key Metrics Strip -->
        <div class="article-metrics-strip">
          <div v-for="m in story.metrics" :key="m.label" class="metric-tile">
            <strong>{{ m.value }}</strong>
            <span>{{ m.label }}</span>
          </div>
        </div>

        <!-- Editorial Body -->
        <div class="article-body">
          <section class="article-block">
            <h2>Le contexte &amp; le défi terrain</h2>
            <p>{{ story.challenge }}</p>
          </section>

          <section class="article-block">
            <h2>La solution déployée par TechRoot</h2>
            <p>{{ story.solution }}</p>

            <!-- Inline Visual Gallery -->
            <div v-if="story.gallery.length" class="article-gallery">
              <figure
                v-for="(item, idx) in story.gallery"
                :key="idx"
                class="inline-figure"
                :class="{ 'figure-studio': item.studio }"
                @click="lightboxImage = item"
              >
                <div class="inline-figure-frame">
                  <img :src="item.image" :alt="item.caption" loading="lazy" />
                </div>
                <figcaption>{{ item.caption }}</figcaption>
              </figure>
            </div>
          </section>

          <section class="article-block">
            <h2>Résultats &amp; impact opérationnel</h2>
            <ul class="results-list">
              <li v-for="res in story.results" :key="res">
                <span class="material-symbols-outlined">check_circle</span>
                <span>{{ res }}</span>
              </li>
            </ul>
          </section>
        </div>

        <!-- Solutions Used Callout Box -->
        <aside class="solutions-callout">
          <div class="callout-head">
            <span class="callout-eyebrow">Solutions TechRoot mobilisées</span>
            <h3>Déployer une approche similaire dans votre organisation</h3>
          </div>

          <div class="callout-solutions-list">
            <router-link
              v-for="sol in story.linkedSolutions"
              :key="sol.to"
              :to="sol.to"
              class="callout-sol-card"
            >
              <div>
                <strong>{{ sol.name }}</strong>
                <small>{{ sol.desc }}</small>
              </div>
              <span class="material-symbols-outlined">arrow_forward</span>
            </router-link>
          </div>

          <div class="callout-cta-row">
            <router-link to="/contact" class="callout-primary-btn">
              Discuter de votre projet
            </router-link>
            <router-link to="/#cas-usage" class="callout-back-link">
              ← Retour aux cas d'usage
            </router-link>
          </div>
        </aside>
      </div>
    </article>

    <!-- More Use Cases -->
    <section class="more-stories-section">
      <div class="container">
        <div class="more-stories-head">
          <h2>Autres cas d'usage</h2>
          <router-link to="/#cas-usage" class="more-stories-all">
            <span>Voir tout</span>
            <span class="material-symbols-outlined">north_east</span>
          </router-link>
        </div>

        <div class="more-stories-grid">
          <router-link
            v-for="other in otherStories"
            :key="other.slug"
            :to="'/cas-usage/' + other.slug"
            class="story-mini-card"
          >
            <div class="story-mini-top">
              <span class="article-tag" :style="{ backgroundColor: other.tagColor }">
                {{ other.domain }}
              </span>
              <h3>{{ other.title }}</h3>
            </div>
            <div class="story-mini-img">
              <img :src="other.image" :alt="other.title" loading="lazy" />
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Lightbox for inline gallery zoom -->
    <Teleport to="body">
      <div v-if="lightboxImage" class="lightbox-overlay" @click="lightboxImage = null">
        <button type="button" class="lightbox-close" @click="lightboxImage = null" aria-label="Fermer">
          <span class="material-symbols-outlined">close</span>
        </button>
        <div class="lightbox-content" @click.stop>
          <img :src="lightboxImage.image" :alt="lightboxImage.caption" />
          <p>{{ lightboxImage.caption }}</p>
        </div>
      </div>
    </Teleport>
  </div>

  <div v-else class="not-found-state">
    <div class="container">
      <h1>Cas d'usage introuvable</h1>
      <router-link to="/" class="callout-primary-btn">Retour à l'accueil</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCases, getUseCaseBySlug } from '../data/usecases'

const route = useRoute()
const lightboxImage = ref(null)

const story = computed(() => getUseCaseBySlug(route.params.slug))
const otherStories = computed(() => useCases.filter((u) => u.slug !== route.params.slug).slice(0, 3))

watch(
  () => route.params.slug,
  () => {
    lightboxImage.value = null
    if (story.value) {
      document.title = story.value.domain + ' — ' + story.value.title + ' | TechRoot Group'
    }
  },
  { immediate: true }
)
</script>

<style scoped>
.usecase-article-page {
  background: #ffffff;
  color: #1e293b;
}

.article-shell {
  padding: 126px 0 72px;
}

.article-container {
  max-width: 860px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.article-header {
  margin-bottom: 2.25rem;
}

.article-meta-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.25rem;
}

.article-tag {
  display: inline-block;
  padding: 0.28rem 0.68rem;
  border-radius: 5px;
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.article-meta-sep,
.article-meta-text {
  font-size: 0.84rem;
  color: #64748b;
  font-weight: 500;
}

.article-header h1 {
  font-family: var(--font-heading);
  font-size: clamp(2rem, 3.6vw, 2.85rem);
  line-height: 1.16;
  color: #0f172a;
  margin-bottom: 1.1rem;
}

.article-lead {
  font-size: 1.12rem;
  line-height: 1.62;
  color: #475569;
}

.article-hero-figure {
  margin: 0 0 2rem;
}

.article-hero-figure img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 12px;
  display: block;
  border: 1px solid #e2e8f0;
}

.article-hero-figure figcaption {
  margin-top: 0.65rem;
  font-size: 0.84rem;
  color: #64748b;
  text-align: center;
}

.article-metrics-strip {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 2.75rem;
}

.metric-tile {
  background: #f4f7f8;
  border: 1px solid #d5e0e5;
  border-radius: 10px;
  padding: 1.15rem 1rem;
  text-align: center;
}

.metric-tile strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.6rem;
  color: #007d82;
  margin-bottom: 0.2rem;
}

.metric-tile span {
  font-size: 0.82rem;
  font-weight: 600;
  color: #475569;
}

.article-body {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.article-block h2 {
  font-family: var(--font-heading);
  font-size: 1.55rem;
  color: #0f172a;
  margin-bottom: 0.85rem;
}

.article-block p {
  font-size: 1.02rem;
  line-height: 1.72;
  color: #334155;
}

.article-gallery {
  margin-top: 1.75rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
}

.inline-figure {
  margin: 0;
  cursor: zoom-in;
}

.inline-figure-frame {
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
}

.inline-figure.figure-studio .inline-figure-frame {
  background: radial-gradient(circle at 50% 45%, #fafcfc 0%, #e7eef1 100%);
  padding: 0.75rem;
}

.inline-figure-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.inline-figure.figure-studio .inline-figure-frame img {
  width: auto;
  height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
}

.inline-figure:hover .inline-figure-frame img {
  transform: scale(1.04);
}

.inline-figure figcaption {
  margin-top: 0.55rem;
  font-size: 0.82rem;
  line-height: 1.45;
  color: #64748b;
}

.results-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.results-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.98rem;
  line-height: 1.55;
  color: #334155;
}

.results-list .material-symbols-outlined {
  color: #007d82;
  font-size: 1.2rem;
  margin-top: 2px;
  flex-shrink: 0;
}

/* Solutions Callout Box */
.solutions-callout {
  margin-top: 3.25rem;
  background: #f4f7f8;
  border: 1px solid #d5e0e5;
  border-radius: 12px;
  padding: 2rem;
}

.callout-eyebrow {
  display: inline-block;
  color: #007d82;
  font-size: 0.74rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  margin-bottom: 0.35rem;
}

.callout-head h3 {
  font-size: 1.35rem;
  color: #0f172a;
  margin-bottom: 1.25rem;
}

.callout-solutions-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 0.9rem;
  margin-bottom: 1.5rem;
}

.callout-sol-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.2rem;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  text-decoration: none;
  color: #0f172a;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.callout-sol-card:hover {
  border-color: #007d82;
  transform: translateY(-2px);
}

.callout-sol-card strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 1rem;
  margin-bottom: 0.15rem;
}

.callout-sol-card small {
  color: #64748b;
  font-size: 0.82rem;
}

.callout-sol-card .material-symbols-outlined {
  color: #007d82;
}

.callout-cta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding-top: 1.25rem;
  border-top: 1px solid #dbe4e8;
}

.callout-primary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1.75rem;
  border-radius: 9999px;
  background: #007d82;
  color: #ffffff;
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: background-color 0.2s ease;
}

.callout-primary-btn:hover {
  background: #006468;
}

.callout-back-link {
  color: #475569;
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 600;
}

.callout-back-link:hover {
  color: #007d82;
}

/* More Stories */
.more-stories-section {
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  padding: 64px 0 80px;
}

.more-stories-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
}

.more-stories-head h2 {
  font-size: 1.75rem;
  color: #0f172a;
}

.more-stories-all {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: #007d82;
  text-decoration: none;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.more-stories-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.story-mini-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 1.35rem;
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.25rem;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.story-mini-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.07);
}

.story-mini-top {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.85rem;
}

.story-mini-card h3 {
  font-size: 1.02rem;
  line-height: 1.4;
  color: #1e293b;
}

.story-mini-img {
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 8px;
  overflow: hidden;
}

.story-mini-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Lightbox */
.lightbox-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.9);
  z-index: 2500;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.lightbox-content {
  max-width: 1100px;
  width: 100%;
  text-align: center;
}

.lightbox-content img {
  max-width: 100%;
  max-height: 82vh;
  border-radius: 10px;
  object-fit: contain;
}

.lightbox-content p {
  color: rgba(255, 255, 255, 0.85);
  margin-top: 1rem;
}

.lightbox-close {
  position: fixed;
  top: 1.5rem;
  right: 1.5rem;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.not-found-state {
  padding: 180px 0 120px;
  text-align: center;
}

@media (max-width: 1024px) {
  .article-shell {
    padding: 104px 0 56px;
  }
  .article-metrics-strip,
  .more-stories-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .article-shell {
    padding: 94px 0 48px;
  }
  .article-title {
    font-size: 1.75rem;
  }
  .article-cta-box {
    flex-direction: column;
    align-items: flex-start;
    padding: 1.5rem;
  }
}
</style>