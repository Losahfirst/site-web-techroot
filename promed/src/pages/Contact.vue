<template>
  <div class="pm-contact">
    <section class="pm-sub-hero">
      <div class="container">
        <h1>Parlons de votre projet médical</h1>
        <p>Démonstration logicielle, devis borne de santé ou déploiement biomédical : notre équipe vous répond rapidement.</p>
      </div>
    </section>

    <section class="pm-section">
      <div class="container contact-grid">
        <div class="contact-info">
          <div class="contact-photo">
            <img src="/images/biomedical/ct-scanner.jpg" alt="Équipe biomédicale Promed" loading="lazy" />
          </div>

          <h2>Coordonnées Promed</h2>
          <p>Équipe dédiée aux cliniques, hôpitaux, cabinets médicaux et services médicaux d'entreprise.</p>

          <div class="info-list">
            <div class="info-row">
              <span class="material-symbols-outlined">mail</span>
              <div>
                <strong>Email</strong>
                <a href="mailto:contact@promed.io">contact@promed.io</a>
              </div>
            </div>
            <div class="info-row">
              <span class="material-symbols-outlined">call</span>
              <div>
                <strong>Téléphone</strong>
                <a href="tel:+2250787180456">+225 07 87 18 04 56</a>
              </div>
            </div>
            <div class="info-row">
              <span class="material-symbols-outlined">location_on</span>
              <div>
                <strong>Localisation</strong>
                <span>Abidjan, Côte d'Ivoire</span>
              </div>
            </div>
          </div>
        </div>

        <form class="contact-form" @submit.prevent="submitForm">
          <div class="field-row">
            <div class="field">
              <label for="pm-name">Nom complet</label>
              <input id="pm-name" v-model="form.name" type="text" placeholder="Dr. Kouassi" required />
            </div>
            <div class="field">
              <label for="pm-org">Établissement</label>
              <input id="pm-org" v-model="form.org" type="text" placeholder="Clinique / Entreprise" required />
            </div>
          </div>

          <div class="field-row">
            <div class="field">
              <label for="pm-email">Email</label>
              <input id="pm-email" v-model="form.email" type="email" placeholder="nom@clinique.com" required />
            </div>
            <div class="field">
              <label for="pm-subject">Besoin</label>
              <select id="pm-subject" v-model="form.subject">
                <option value="Logiciel Promed Lite / GCME">Logiciel Promed Lite / GCME</option>
                <option value="Borne de Santé Promed">Borne de Santé Promed</option>
                <option value="Réparation Scanner / IRM / Imagerie">Réparation Scanner / IRM / Imagerie</option>
                <option value="Maintenance Équipements Hospitaliers & Labo">Maintenance Équipements Hospitaliers &amp; Labo</option>
                <option value="Support Technique">Support Technique</option>
              </select>
            </div>
          </div>

          <div class="field">
            <label for="pm-msg">Message</label>
            <textarea id="pm-msg" v-model="form.message" rows="5" placeholder="Décrivez votre besoin..." required></textarea>
          </div>

          <button type="submit" class="btn-submit">
            <span>Envoyer la demande</span>
            <span class="material-symbols-outlined">send</span>
          </button>

          <p v-if="sent" class="sent-msg">
            Merci {{ form.name }}, votre demande a bien été enregistrée. L'équipe Promed vous recontactera sous 24h ouvrées.
          </p>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

const sent = ref(false)
const form = reactive({
  name: '',
  org: '',
  email: '',
  subject: 'Logiciel Promed Lite / GCME',
  message: ''
})

const submitForm = () => {
  sent.value = true
}
</script>

<style scoped>
.pm-sub-hero {
  background: linear-gradient(110deg, rgba(8, 28, 51, 0.92) 0%, rgba(11, 42, 74, 0.84) 55%, rgba(18, 91, 168, 0.72) 100%), url('/images/biomedical/imaging-suite.jpg') center/cover no-repeat;
  color: #ffffff;
  padding: 72px 0;
}

.pm-sub-hero h1 { font-size: clamp(2rem, 4vw, 3.2rem); margin-bottom: 0.85rem; }
.pm-sub-hero p { font-size: 1.06rem; line-height: 1.6; color: rgba(255, 255, 255, 0.84); max-width: 620px; }

.pm-section { padding: 4.75rem 0; background: #f8fafc; }
.contact-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 2.5rem; align-items: start; }

.contact-photo {
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 1.4rem;
  box-shadow: 0 12px 26px rgba(15, 23, 42, 0.08);
}
.contact-photo img { display: block; width: 100%; height: 200px; object-fit: cover; }

.contact-info h2 { font-size: 1.55rem; color: #0f172a; margin-bottom: 0.45rem; }
.contact-info > p { color: #64748b; font-size: 0.94rem; line-height: 1.6; margin-bottom: 1.35rem; }

.info-list { display: flex; flex-direction: column; gap: 0.85rem; }
.info-row {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 0.95rem 1.1rem;
}
.info-row .material-symbols-outlined { color: #125ba8; font-size: 1.3rem; }
.info-row strong { display: block; font-size: 0.82rem; color: #0f172a; margin-bottom: 0.1rem; }
.info-row a, .info-row span { font-size: 0.9rem; color: #475569; text-decoration: none; }

.contact-form {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}
.field-row { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
.field { display: flex; flex-direction: column; gap: 0.35rem; }
.field label { font-size: 0.82rem; font-weight: 700; color: #334155; }
.field input, .field select, .field textarea {
  width: 100%;
  padding: 0.72rem 0.9rem;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font-size: 0.92rem;
  background: #f8fafc;
  color: #0f172a;
  font-family: inherit;
  outline: none;
}
.field input:focus, .field select:focus, .field textarea:focus { border-color: #125ba8; background: #ffffff; }

.btn-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.88rem 1.5rem;
  border: none;
  border-radius: 6px;
  background: #125ba8;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.94rem;
  cursor: pointer;
}
.btn-submit:hover { background: #0d4785; }

.sent-msg {
  padding: 0.85rem 1rem;
  border-radius: 10px;
  background: #e8f1fb;
  color: #0b2a4a;
  font-size: 0.88rem;
  font-weight: 600;
}

@media (max-width: 900px) { .contact-grid, .field-row { grid-template-columns: 1fr; } }
</style>