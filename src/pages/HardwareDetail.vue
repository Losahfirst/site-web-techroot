<template>
  <div v-if="device" class="hw-product-page">
    <!-- Top Hardware Header Band -->
    <section class="hw-hero-band">
      <div class="container hw-hero-grid">
        <div class="hw-hero-left">
          <div class="hw-eyebrow-row">
            <span class="hw-tag" :style="{ backgroundColor: device.tagColor }">{{ device.tag }}</span>
            <span class="hw-category">{{ device.category }}</span>
          </div>

          <h1>{{ device.name }}</h1>
          <p class="hw-tagline">{{ device.tagline }}</p>

          <div class="hw-specs-row">
            <span v-for="spec in device.quickSpecs" :key="spec.label">
              <span class="material-symbols-outlined">{{ spec.icon }}</span>
              {{ spec.label }}
            </span>
          </div>

          <div class="hw-hero-actions">
            <router-link to="/contact" class="hw-btn-primary">
              Demander un devis
            </router-link>
            <router-link v-if="device.relatedLink" :to="device.relatedLink" class="hw-btn-outline">
              {{ device.relatedLabel }}
            </router-link>
          </div>
        </div>

        <!-- Right Side: Interactive Media Showcase (Images + Video) -->
        <div class="hw-media-box">
          <div class="hw-stage" :class="'stage-' + device.stageTheme">
            <video
              v-if="device.media[activeMediaIdx].type === 'video'"
              :key="'vid-' + activeMediaIdx"
              :src="device.media[activeMediaIdx].src"
              :poster="device.poster"
              autoplay
              muted
              loop
              playsinline
              controls
              class="hw-stage-media"
            ></video>
            <img
              v-else
              :key="'img-' + activeMediaIdx"
              :src="device.media[activeMediaIdx].src"
              :alt="device.name + ' - ' + device.media[activeMediaIdx].label"
              class="hw-stage-media"
              :class="{
                'media-studio': device.stageTheme === 'studio',
                'media-cover': device.stageTheme === 'dark'
              }"
            />
          </div>

          <div v-if="device.media.length > 1" class="hw-media-tabs">
            <button
              v-for="(m, idx) in device.media"
              :key="m.label"
              type="button"
              class="hw-tab-btn"
              :class="{ active: activeMediaIdx === idx }"
              @click="activeMediaIdx = idx"
            >
              <span class="material-symbols-outlined">{{ m.type === 'video' ? 'play_circle' : 'photo_camera' }}</span>
              <span>{{ m.label }}</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Versions / Configurations -->
    <section id="versions" class="hw-versions-section">
      <div class="container">
        <div class="hw-section-head">
          <h2>Configurations &amp; Versions</h2>
          <span class="hw-head-meta">{{ device.versions.length }} packs</span>
        </div>

        <div class="hw-versions-grid">
          <div
            v-for="version in device.versions"
            :key="version.name"
            class="hw-version-card"
            :class="{ featured: version.featured }"
          >
            <div>
              <span class="hw-v-badge" :class="{ solid: version.featured }">{{ version.badge }}</span>
              <h3>{{ version.name }}</h3>
              <p class="hw-v-sub">{{ version.subtitle }}</p>
              <ul class="hw-v-list">
                <li v-for="item in version.features" :key="item">
                  <span class="material-symbols-outlined">check</span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <router-link to="/contact" class="hw-v-cta">
              Choisir {{ version.name }}
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Features & Hardware Specs -->
    <section class="hw-features-section">
      <div class="container">
        <div class="hw-section-head">
          <h2>Caractéristiques clés</h2>
          <span class="hw-head-meta">Hardware &amp; IoT</span>
        </div>

        <div class="hw-features-grid">
          <div v-for="(feat, idx) in device.features" :key="idx" class="hw-feature-card">
            <div class="hw-feature-icon">
              <span class="material-symbols-outlined">{{ feat.icon }}</span>
            </div>
            <h3>{{ feat.title }}</h3>
            <p>{{ feat.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Other Hardware Devices -->
    <section class="hw-other-section">
      <div class="container">
        <div class="hw-section-head">
          <h2>Autres devices IoT &amp; Hardware</h2>
          <router-link to="/poles/hardware" class="hw-all-link">
            <span>Pôle Hardware</span>
            <span class="material-symbols-outlined">north_east</span>
          </router-link>
        </div>

        <div class="hw-other-grid">
          <router-link
            v-for="other in otherDevices"
            :key="other.slug"
            :to="'/hardware/' + other.slug"
            class="hw-other-card"
          >
            <div class="hw-other-thumb" :class="'thumb-' + other.stageTheme">
              <img
                :src="other.cardImage"
                :alt="other.name"
                :class="{ 'media-studio': other.stageTheme === 'studio' }"
              />
            </div>
            <div class="hw-other-info">
              <span class="hw-other-cat">{{ other.category }}</span>
              <h3>{{ other.name }}</h3>
              <p>{{ other.cardTitle }}</p>
            </div>
            <span class="material-symbols-outlined hw-other-arrow">chevron_right</span>
          </router-link>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="not-found-state">
    <div class="container">
      <h1>Équipement introuvable</h1>
      <router-link to="/poles/hardware" class="hw-btn-primary">Retour au Pôle Hardware</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { hardwareDevices, getHardwareBySlug } from '../data/hardware'

const route = useRoute()
const activeMediaIdx = ref(0)

const device = computed(() => getHardwareBySlug(route.params.slug))
const otherDevices = computed(() => hardwareDevices.filter((d) => d.slug !== route.params.slug))

watch(
  () => route.params.slug,
  () => {
    activeMediaIdx.value = 0
    if (device.value) {
      document.title = device.value.name + ' - Hardware & IoT | TechRoot Group'
    }
  },
  { immediate: true }
)
</script>

<style scoped>
.hw-product-page {
  background: #ffffff;
  color: #1e293b;
}

.hw-hero-band {
  background: #f4f7f8;
  border-bottom: 1px solid #dbe4e8;
  padding: 124px 0 64px;
}

.hw-hero-grid {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 3.5rem;
  align-items: center;
}

.hw-eyebrow-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.15rem;
}

.hw-tag {
  display: inline-block;
  padding: 0.26rem 0.65rem;
  border-radius: 4px;
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hw-category {
  font-size: 0.82rem;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.hw-hero-left h1 {
  font-family: var(--font-heading);
  font-size: clamp(2.15rem, 3.8vw, 3.2rem);
  color: #0f172a;
  line-height: 1.12;
  margin-bottom: 0.9rem;
}

.hw-tagline {
  font-size: 1.05rem;
  line-height: 1.58;
  color: #475569;
  max-width: 520px;
  margin-bottom: 1.65rem;
}

.hw-specs-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.95rem 1.3rem;
  margin-bottom: 2rem;
}

.hw-specs-row > span {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.84rem;
  font-weight: 600;
  color: #334155;
}

.hw-specs-row .material-symbols-outlined {
  font-size: 1.1rem;
  color: #007d82;
}

.hw-hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.9rem;
}

.hw-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.82rem 1.85rem;
  border-radius: 9999px;
  background: #007d82;
  color: #ffffff;
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.hw-btn-primary:hover {
  background: #006468;
  transform: translateY(-2px);
}

.hw-btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1.7rem;
  border-radius: 9999px;
  border: 1.5px solid #007d82;
  color: #007d82;
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.hw-btn-outline:hover {
  background: #007d82;
  color: #ffffff;
}

/* Media Box */
.hw-media-box {
  background: #ffffff;
  border: 1px solid #d5e0e5;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.07);
}

.hw-stage {
  width: 100%;
  height: 390px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hw-stage.stage-studio {
  background: radial-gradient(circle at 50% 45%, #fafcfc 0%, #e7eef1 100%);
  padding: 1.25rem;
}

.hw-stage.stage-dark {
  background: #0f172a;
}

.hw-stage-media {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: 100%;
  object-fit: contain;
  display: block;
}

.hw-stage-media.media-studio {
  mix-blend-mode: multiply;
}

.hw-stage-media.media-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hw-media-tabs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: #f8fafb;
  border-top: 1px solid #e2e8f0;
}

.hw-tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.42rem 0.95rem;
  border-radius: 9999px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  font-family: var(--font-main);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.hw-tab-btn .material-symbols-outlined {
  font-size: 1rem;
}

.hw-tab-btn.active {
  background: #007d82;
  border-color: #007d82;
  color: #ffffff;
}

/* Shared Section Header */
.hw-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 2rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid #e2e8f0;
}

.hw-section-head h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.6rem, 2.5vw, 2.1rem);
  color: #0f172a;
}

.hw-head-meta {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #64748b;
}

.hw-all-link {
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

/* Versions */
.hw-versions-section {
  background: #ffffff;
  padding: 64px 0;
}

.hw-versions-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.hw-version-card {
  background: #ffffff;
  border: 1.5px solid #d5e0e5;
  border-radius: 10px;
  padding: 1.85rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.75rem;
}

.hw-version-card.featured {
  border-color: #007d82;
  box-shadow: 0 14px 30px rgba(0, 125, 130, 0.1);
}

.hw-v-badge {
  display: inline-block;
  padding: 0.22rem 0.62rem;
  border-radius: 4px;
  background: #edf2f4;
  color: #475569;
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  margin-bottom: 0.85rem;
}

.hw-v-badge.solid {
  background: #007d82;
  color: #ffffff;
}

.hw-version-card h3 {
  font-size: 1.35rem;
  color: #0f172a;
  margin-bottom: 0.25rem;
}

.hw-v-sub {
  font-size: 0.86rem;
  color: #64748b;
  margin-bottom: 1.35rem;
}

.hw-v-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.hw-v-list li {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.9rem;
  color: #334155;
}

.hw-v-list .material-symbols-outlined {
  font-size: 1.05rem;
  color: #007d82;
  flex-shrink: 0;
}

.hw-v-cta {
  display: block;
  text-align: center;
  padding: 0.78rem 1.25rem;
  border-radius: 9999px;
  border: 1.5px solid #007d82;
  color: #007d82;
  text-decoration: none;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.hw-version-card.featured .hw-v-cta,
.hw-v-cta:hover {
  background: #007d82;
  color: #ffffff;
}

/* Features */
.hw-features-section {
  background: #f4f7f8;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
  padding: 64px 0;
}

.hw-features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.35rem;
}

.hw-feature-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 1.5rem;
}

.hw-feature-icon {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: #edf8f8;
  color: #007d82;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.hw-feature-card h3 {
  font-size: 1.05rem;
  color: #0f172a;
  margin-bottom: 0.4rem;
}

.hw-feature-card p {
  font-size: 0.88rem;
  line-height: 1.55;
  color: #64748b;
}

/* Other Hardware */
.hw-other-section {
  background: #ffffff;
  padding: 64px 0 80px;
}

.hw-other-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.hw-other-card {
  display: flex;
  align-items: center;
  gap: 1.15rem;
  padding: 1rem 1.25rem;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.hw-other-card:hover {
  border-color: #007d82;
  transform: translateY(-2px);
}

.hw-other-thumb {
  width: 96px;
  height: 76px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hw-other-thumb.thumb-studio {
  background: #eef3f6;
  padding: 4px;
}

.hw-other-thumb.thumb-dark {
  background: #0f172a;
}

.hw-other-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hw-other-thumb img.media-studio {
  object-fit: contain;
  mix-blend-mode: multiply;
}

.hw-other-info {
  flex: 1;
  min-width: 0;
}

.hw-other-cat {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: #007d82;
}

.hw-other-info h3 {
  font-size: 1.05rem;
  color: #0f172a;
  margin: 0.15rem 0 0.2rem;
}

.hw-other-info p {
  font-size: 0.82rem;
  color: #64748b;
  line-height: 1.4;
}

.hw-other-arrow {
  color: #007d82;
}

.not-found-state {
  padding: 180px 0 120px;
  text-align: center;
}

@media (max-width: 1024px) {
  .hw-hero-band {
    padding: 105px 0 48px;
  }
  .hw-hero-grid,
  .hw-versions-grid,
  .hw-features-grid,
  .hw-other-grid {
    grid-template-columns: 1fr;
  }
  .hw-stage {
    height: 310px;
  }
}

@media (max-width: 640px) {
  .hw-hero-band {
    padding: 96px 0 40px;
  }
  .hw-stage {
    height: 240px;
  }
  .hw-hero-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .hw-hero-actions a {
    justify-content: center;
    text-align: center;
  }
}
</style>