<template>
  <div class="pm-bornes">
    <section class="pm-sub-hero">
      <div class="container">
        <h1>Bornes de Santé Connectées Promed</h1>
        <p>
          Accueil patient autonome, prise de constantes (poids &amp; IMC), identification NFC/RFID et téléconsultation intégrée.
        </p>
      </div>
    </section>

    <section class="pm-section white">
      <div class="container borne-showcase">
        <div class="borne-media-col">
          <div class="borne-stage">
            <video
              v-if="media[activeMedia].type === 'video'"
              :src="media[activeMedia].src"
              controls
              autoplay
              muted
              loop
              playsinline
            />
            <img v-else :src="media[activeMedia].src" :alt="media[activeMedia].label" />
          </div>

          <div class="media-tabs">
            <button
              v-for="(m, idx) in media"
              :key="idx"
              type="button"
              :class="{ active: activeMedia === idx }"
              @click="activeMedia = idx"
            >
              {{ m.label }}
            </button>
          </div>
        </div>

        <div class="borne-details">
          <span class="pm-eyebrow">Borne Promed</span>
          <h2>De l'accueil patient au dossier médical sans ressaisie</h2>
          <p>
            Installée en salle d'attente ou sur site d'entreprise, la borne Promed fluidifie les flux, identifie le patient par badge et transmet automatiquement ses mesures dans Promed.
          </p>

          <div class="specs-list">
            <div class="spec-item" v-for="(spec, idx) in specs" :key="idx">
              <span class="material-symbols-outlined">{{ spec.icon }}</span>
              <div>
                <strong>{{ spec.title }}</strong>
                <span>{{ spec.desc }}</span>
              </div>
            </div>
          </div>

          <router-link to="/contact" class="btn-pm-solid">
            <span>Demander un devis Borne Promed</span>
            <span class="material-symbols-outlined">arrow_forward</span>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeMedia = ref(0)
const media = [
  { label: 'Vue 3/4', type: 'image', src: '/images/hardware/promed-borne-angle.jpg' },
  { label: 'Face', type: 'image', src: '/images/hardware/promed-borne-front.jpg' },
  { label: 'Vidéo démo', type: 'video', src: '/videos/promed-borne.webm' }
]

const specs = [
  { icon: 'contactless', title: 'Identification NFC / RFID', desc: 'Reconnaissance instantanée par badge patient ou employé.' },
  { icon: 'monitor_weight', title: 'Balance & calcul IMC', desc: 'Mesure poids intégrée et envoyée directement au dossier.' },
  { icon: 'videocam', title: 'Caméra HD orientable', desc: 'Capture photo patient et sessions de téléconsultation.' },
  { icon: 'print', title: 'Imprimante ticket intégrée', desc: 'Édition de ticket de file d’attente ou récapitulatif.' }
]
</script>

<style scoped>
.pm-sub-hero {
  background: linear-gradient(110deg, rgba(8, 28, 51, 0.92) 0%, rgba(11, 42, 74, 0.84) 55%, rgba(18, 91, 168, 0.72) 100%), url('/images/biomedical/ct-scanner.jpg') center/cover no-repeat;
  color: #ffffff;
  padding: 72px 0;
}

.pm-sub-hero h1 { font-size: clamp(2rem, 4vw, 3.2rem); margin-bottom: 0.85rem; }
.pm-sub-hero p { font-size: 1.06rem; line-height: 1.6; color: rgba(255, 255, 255, 0.84); max-width: 620px; }

.pm-section { padding: 4.75rem 0; background: #ffffff; }
.borne-showcase { display: grid; grid-template-columns: 0.95fr 1.05fr; gap: 3.5rem; align-items: center; }

.borne-stage {
  background: #eef3f5;
  border-radius: 20px;
  height: 440px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.borne-stage img { max-width: 100%; max-height: 100%; object-fit: contain; mix-blend-mode: multiply; }
.borne-stage video { width: 100%; height: 100%; object-fit: contain; border-radius: 12px; }

.media-tabs { display: flex; gap: 0.65rem; margin-top: 1rem; justify-content: center; }
.media-tabs button {
  padding: 0.5rem 1.05rem;
  border-radius: 9999px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  font-weight: 600;
  font-size: 0.84rem;
  cursor: pointer;
}
.media-tabs button.active { background: #125ba8; border-color: #125ba8; color: #ffffff; }

.pm-eyebrow { display: inline-block; color: #125ba8; font-size: 0.76rem; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.45rem; }
.borne-details h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); color: #0f172a; margin-bottom: 0.75rem; }
.borne-details > p { color: #64748b; font-size: 1rem; line-height: 1.6; margin-bottom: 1.75rem; }

.specs-list { display: flex; flex-direction: column; gap: 0.9rem; margin-bottom: 2rem; }
.spec-item {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  padding: 0.95rem 1.1rem;
  border-radius: 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}
.spec-item .material-symbols-outlined { color: #125ba8; font-size: 1.35rem; margin-top: 0.1rem; }
.spec-item strong { display: block; font-size: 0.94rem; color: #0f172a; margin-bottom: 0.15rem; }
.spec-item span { font-size: 0.84rem; color: #64748b; }

.btn-pm-solid {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.85rem 1.7rem;
  border-radius: 6px;
  background: #125ba8;
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.9rem;
}
.btn-pm-solid:hover { background: #0d4785; }

@media (max-width: 960px) {
  .borne-showcase { grid-template-columns: 1fr; }
  .borne-stage { height: 320px; }
}
</style>