<template>
  <div class="pm-services">
    <section class="pm-sub-hero">
      <div class="container">
        <h1>Maintenance &amp; ingénierie biomédicale</h1>
        <p>
          Réparation, maintenance préventive, installation et calibration d'équipements d'imagerie médicale, de réanimation et de laboratoire.
        </p>
      </div>
    </section>

    <section class="pm-section">
      <div class="container">
        <div class="srv-grid">
          <article class="srv-card" v-for="(s, idx) in services" :key="idx">
            <div class="srv-photo">
              <img :src="s.image" :alt="s.title" loading="lazy" />
            </div>
            <div class="srv-body">
              <h3>{{ s.title }}</h3>
              <p>{{ s.desc }}</p>
              <ul>
                <li v-for="pt in s.points" :key="pt">
                  <span class="material-symbols-outlined">check</span>
                  <span>{{ pt }}</span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="pm-cta-strip">
      <div class="container cta-inner">
        <div>
          <h2>Une panne ou un contrat de maintenance à mettre en place ?</h2>
          <p>Nos ingénieurs biomédicaux interviennent sur vos équipements d'imagerie, blocs et laboratoires.</p>
        </div>
        <router-link to="/contact" class="btn-pm-solid">
          <span>Demander une intervention</span>
          <span class="material-symbols-outlined">arrow_forward</span>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
const services = [
  {
    title: 'Réparation & Maintenance Scanners TDM',
    desc: 'Diagnostic électronique et mécanique, remplacement de tubes RX, détecteurs et maintenance préventive sur scanners.',
    image: '/images/biomedical/ct-scanner.jpg',
    points: ['Scanners Siemens, GE, Philips, Canon', 'Calibration dose & contrôle qualité image', 'Fourniture de pièces détachées certifiées']
  },
  {
    title: 'Maintenance IRM & Imagerie Médicale',
    desc: 'Suivi cryogénique, bobines, consoles d’acquisition et remise en état de systèmes IRM, radiologie et échographie.',
    image: '/images/biomedical/imaging-suite.jpg',
    points: ['IRM 1.5T & 3T, radiologie numérique & capteurs plans', 'Échographes, mammographes & arceaux chirurgicaux', 'Contrôle de conformité et sécurité']
  },
  {
    title: 'Moniteurs, Blocs & Soins Intensifs',
    desc: 'Entretien et réparation des équipements critiques de réanimation, anesthésie et surveillance patient.',
    image: '/images/biomedical/patient-monitor.jpg',
    points: ['Moniteurs multiparamétriques, ECG & défibrillateurs', 'Respirateurs, tables et lampes opératoires', 'Tests de sécurité électrique et métrologie']
  },
  {
    title: 'Analyseurs & Équipements de Laboratoire',
    desc: 'Installation, calibration et dépannage des automates d’analyses médicales et unités de stérilisation.',
    image: '/images/biomedical/lab-analyzer.jpg',
    points: ['Automates de biochimie, hématologie & immunologie', 'Autoclaves, centrifugeuses & chaîne du froid', 'Contrats de maintenance préventive annuels']
  }
]
</script>

<style scoped>
.pm-sub-hero {
  background: linear-gradient(105deg, rgba(8, 28, 51, 0.92) 0%, rgba(11, 42, 74, 0.84) 55%, rgba(18, 91, 168, 0.65) 100%), url('/images/biomedical/ct-scanner.jpg') center/cover no-repeat;
  color: #ffffff;
  padding: 72px 0;
}

.pm-sub-hero h1 { font-size: clamp(2rem, 4vw, 3rem); margin-bottom: 0.85rem; }
.pm-sub-hero p { font-size: 1.05rem; line-height: 1.6; color: rgba(255, 255, 255, 0.86); max-width: 640px; }

.pm-section { padding: 4.75rem 0; background: #ffffff; }
.srv-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.75rem; }

.srv-card {
  border: 1px solid var(--pm-border);
  border-radius: 10px;
  overflow: hidden;
  background: #ffffff;
  display: flex;
  flex-direction: column;
}

.srv-photo { height: 240px; overflow: hidden; background: #e8eef5; }
.srv-photo img { width: 100%; height: 100%; object-fit: cover; }

.srv-body { padding: 1.65rem; display: flex; flex-direction: column; flex: 1; }
.srv-body h3 { font-size: 1.2rem; color: var(--pm-navy); margin-bottom: 0.5rem; }
.srv-body p { font-size: 0.92rem; color: var(--pm-muted); line-height: 1.58; margin-bottom: 1.15rem; }

.srv-body ul { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.45rem; margin-top: auto; }
.srv-body li { display: flex; align-items: center; gap: 0.5rem; font-size: 0.88rem; color: var(--pm-text); }
.srv-body li .material-symbols-outlined { font-size: 1rem; color: var(--pm-blue); }

.pm-cta-strip { background: var(--pm-soft); padding: 4rem 0; border-top: 1px solid var(--pm-border); }
.cta-inner { display: flex; align-items: center; justify-content: space-between; gap: 1.75rem; flex-wrap: wrap; }
.cta-inner h2 { font-size: clamp(1.45rem, 2.5vw, 1.95rem); color: var(--pm-navy); margin-bottom: 0.35rem; }
.cta-inner p { color: var(--pm-muted); font-size: 0.96rem; }

.btn-pm-solid {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.85rem 1.6rem;
  border-radius: 6px;
  background: var(--pm-blue);
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
}
.btn-pm-solid:hover { background: var(--pm-blue-dark); }

@media (max-width: 768px) { .srv-grid { grid-template-columns: 1fr; } }
</style>