<template>
  <div class="pm-home">
    <!-- Full-Bleed Biomedical Hero (Real CT Scanner Room) -->
    <section class="pm-hero-cinematic">
      <div class="pm-hero-bg" aria-hidden="true"></div>
      <div class="pm-hero-overlay" aria-hidden="true"></div>

      <div class="container pm-hero-inner">
        <div class="pm-hero-content">
          <h1>Ingénierie biomédicale &amp; <br />technologies de santé</h1>
          <p class="pm-hero-sub">
            Maintenance et réparation de scanners, IRM et équipements hospitaliers, bornes de santé connectées et logiciels de gestion médicale.
          </p>

          <div class="pm-hero-actions">
            <a href="#promed-activites" class="btn-pm-primary">
              <span>Nos domaines d'activité</span>
              <span class="material-symbols-outlined">arrow_forward</span>
            </a>
            <router-link to="/contact" class="btn-pm-outline">
              Demander une intervention
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- 4 Real Biomedical Pillars -->
    <section id="promed-activites" class="pm-section white">
      <div class="container">
        <div class="pm-head">
          <h2>Nos pôles d'expertise</h2>
          <p>Du maintien en condition opérationnelle des plateaux techniques d'imagerie jusqu'aux logiciels médicaux.</p>
        </div>

        <div class="pillars-4">
          <router-link to="/services" class="pillar-card">
            <div class="pillar-img">
              <img src="/images/biomedical/imaging-suite.jpg" alt="Maintenance et réparation IRM et Scanners TDM" loading="lazy" />
            </div>
            <div class="pillar-body">
              <h3>Réparation Scanner &amp; IRM</h3>
              <p>Maintenance préventive, dépannage curatif, calibration et pièces détachées pour scanners TDM, IRM et radiologie.</p>
              <span class="p-link">Voir les services biomédicaux <span class="material-symbols-outlined">arrow_forward</span></span>
            </div>
          </router-link>

          <router-link to="/services" class="pillar-card">
            <div class="pillar-img">
              <img src="/images/biomedical/patient-monitor.jpg" alt="Maintenance moniteurs multiparamétriques et équipements hospitaliers" loading="lazy" />
            </div>
            <div class="pillar-body">
              <h3>Équipements Hospitaliers &amp; Labo</h3>
              <p>Installation, contrôle qualité et réparation de moniteurs, respirateurs, blocs opératoires et analyseurs de laboratoire.</p>
              <span class="p-link">Découvrir notre maintenance <span class="material-symbols-outlined">arrow_forward</span></span>
            </div>
          </router-link>

          <router-link to="/bornes" class="pillar-card">
            <div class="pillar-img studio">
              <img src="/images/hardware/promed-borne-angle.jpg" alt="Bornes de santé connectées Promed" loading="lazy" />
            </div>
            <div class="pillar-body">
              <h3>Bornes de Santé Promed</h3>
              <p>Accueil patient autonome, balance IMC, lecteur NFC/RFID et téléconsultation synchronisée.</p>
              <span class="p-link">Voir les bornes <span class="material-symbols-outlined">arrow_forward</span></span>
            </div>
          </router-link>

          <router-link to="/logiciels" class="pillar-card">
            <div class="pillar-img">
              <img src="/images/promed/dashboard-v2.jpg" alt="Promed Lite — Gestion médicale en milieu professionnel" loading="lazy" />
            </div>
            <div class="pillar-body">
              <h3>Promed Lite &amp; GCME</h3>
              <p>Logiciels de gestion médicale en milieu professionnel et clinique : dossiers patients, consultations, pharmacie et suivi du personnel.</p>
              <span class="p-link">Voir les logiciels <span class="material-symbols-outlined">arrow_forward</span></span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Biomedical Maintenance Highlight Band -->
    <section class="pm-section soft">
      <div class="container biomed-split">
        <div class="biomed-copy">
          <h2>Maintenance critique des plateaux d'imagerie &amp; blocs</h2>
          <p>
            L'immobilisation d'un scanner, d'une IRM ou d'un analyseur impacte directement la prise en charge des patients. Nos ingénieurs biomédicaux interviennent sur site avec des protocoles constructeurs rigoureux.
          </p>
          <ul class="biomed-list">
            <li><span class="material-symbols-outlined">check</span> Scanners TDM, IRM, radiologie numérique &amp; échographes</li>
            <li><span class="material-symbols-outlined">check</span> Moniteurs de réanimation, respirateurs &amp; pousse-seringues</li>
            <li><span class="material-symbols-outlined">check</span> Analyseurs de biochimie, hématologie &amp; stérilisation</li>
            <li><span class="material-symbols-outlined">check</span> Contrats de maintenance préventive &amp; astreinte curative</li>
          </ul>
          <router-link to="/services" class="btn-pm-primary">
            <span>Explorer nos prestations biomédicales</span>
            <span class="material-symbols-outlined">arrow_forward</span>
          </router-link>
        </div>

        <div class="biomed-photos">
          <img src="/images/biomedical/ct-scanner.jpg" alt="Scanner TDM hospitalier" loading="lazy" />
          <img src="/images/biomedical/lab-analyzer.jpg" alt="Analyseur biomédical de laboratoire" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- Trust + CTA -->
    <section class="pm-section white">
      <div class="container trust-cta-card">
        <div class="trust-left">
          <h2>Ils nous confient leurs équipements et systèmes médicaux</h2>
          <p>Cliniques privées, plateaux d'imagerie et services médicaux d'entreprises industrielles.</p>
          <div class="pm-hero-actions">
            <router-link to="/contact" class="btn-pm-primary">
              <span>Planifier une intervention</span>
              <span class="material-symbols-outlined">arrow_forward</span>
            </router-link>
            <router-link to="/logiciels#telechargements" class="btn-pm-dark-outline">
              Télécharger Promed Lite
            </router-link>
          </div>
        </div>
        <div class="trust-right">
          <div class="trust-logo-card">
            <img src="/images/partners/clinique-grand-centre.png" alt="Clinique Médicale Le Grand Centre" />
            <span>Clinique Médicale Le Grand Centre</span>
          </div>
          <div class="trust-logo-card">
            <img src="/images/partners/fortuna.png" alt="Fortuna Mining" />
            <span>Fortuna Mining</span>
          </div>
          <div class="trust-logo-card">
            <img src="/images/partners/elton.png" alt="Elton" />
            <span>Elton</span>
          </div>
          <div class="trust-logo-card">
            <img src="/images/partners/roxgold.png" alt="Roxgold" />
            <span>Roxgold</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.pm-hero-cinematic {
  position: relative;
  min-height: 86vh;
  display: flex;
  align-items: center;
  padding: 120px 0 80px;
  overflow: hidden;
  background: #081c33;
}

.pm-hero-bg {
  position: absolute;
  inset: 0;
  background-image: url('/images/biomedical/ct-scanner.jpg');
  background-size: cover;
  background-position: center;
}

.pm-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(95deg, rgba(8, 28, 51, 0.92) 0%, rgba(11, 42, 74, 0.78) 54%, rgba(18, 91, 168, 0.35) 100%);
}

.pm-hero-inner { position: relative; z-index: 2; }
.pm-hero-content { max-width: 760px; }

.pm-hero-content h1 {
  font-size: clamp(2.5rem, 5vw, 4.4rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.025em;
  color: #ffffff;
  margin-bottom: 1.3rem;
}

.pm-hero-sub {
  font-size: clamp(1.08rem, 1.65vw, 1.3rem);
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.88);
  max-width: 620px;
  margin-bottom: 2.2rem;
}

.pm-hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 0.9rem; }

.btn-pm-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.88rem 1.65rem;
  border-radius: 6px;
  background: var(--pm-blue);
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.94rem;
  transition: background-color 0.2s ease;
}
.btn-pm-primary:hover { background: var(--pm-blue-dark); }

.btn-pm-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.86rem 1.6rem;
  border-radius: 6px;
  border: 1.5px solid rgba(255, 255, 255, 0.55);
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.94rem;
}
.btn-pm-outline:hover { background: rgba(255, 255, 255, 0.12); }

.btn-pm-dark-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.86rem 1.55rem;
  border-radius: 6px;
  border: 1.5px solid var(--pm-navy);
  color: var(--pm-navy);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.92rem;
}
.btn-pm-dark-outline:hover { background: var(--pm-navy); color: #ffffff; }

.pm-section { padding: 5rem 0; }
.pm-section.white { background: #ffffff; }
.pm-section.soft { background: var(--pm-soft); }

.pm-head { max-width: 680px; margin-bottom: 2.75rem; }
.pm-head h2 { font-size: clamp(1.75rem, 3vw, 2.35rem); color: var(--pm-navy); margin-bottom: 0.55rem; }
.pm-head p { color: var(--pm-muted); font-size: 1.02rem; line-height: 1.6; }

.pillars-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.35rem; }

.pillar-card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid var(--pm-border);
  border-radius: 10px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
.pillar-card:hover { transform: translateY(-3px); border-color: #b7cae0; box-shadow: 0 14px 28px rgba(11, 42, 74, 0.08); }

.pillar-img { height: 195px; overflow: hidden; background: #eef3f8; }
.pillar-img img { width: 100%; height: 100%; object-fit: cover; object-position: center; }
.pillar-img.studio { display: flex; align-items: center; justify-content: center; padding: 0.75rem; }
.pillar-img.studio img { object-fit: contain; mix-blend-mode: multiply; }

.pillar-body { padding: 1.35rem; display: flex; flex-direction: column; flex: 1; }
.pillar-body h3 { font-size: 1.1rem; color: var(--pm-navy); margin-bottom: 0.5rem; }
.pillar-body p { font-size: 0.88rem; color: var(--pm-muted); line-height: 1.55; margin-bottom: 1.15rem; flex: 1; }
.p-link { display: inline-flex; align-items: center; gap: 0.3rem; color: var(--pm-blue); font-weight: 600; font-size: 0.85rem; }
.p-link .material-symbols-outlined { font-size: 0.98rem; }

/* Biomedical Maintenance Split */
.biomed-split { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 3.5rem; align-items: center; }
.biomed-copy h2 { font-size: clamp(1.7rem, 2.9vw, 2.3rem); color: var(--pm-navy); margin-bottom: 0.9rem; }
.biomed-copy > p { color: var(--pm-muted); font-size: 1rem; line-height: 1.65; margin-bottom: 1.4rem; }

.biomed-list { list-style: none; padding: 0; margin: 0 0 1.85rem; display: flex; flex-direction: column; gap: 0.65rem; }
.biomed-list li { display: flex; align-items: center; gap: 0.6rem; font-size: 0.94rem; font-weight: 500; color: var(--pm-text); }
.biomed-list .material-symbols-outlined { color: var(--pm-blue); font-size: 1.15rem; }

.biomed-photos { display: grid; grid-template-columns: 1fr; gap: 1rem; }
.biomed-photos img { width: 100%; height: 220px; object-fit: cover; border-radius: 10px; border: 1px solid var(--pm-border); }

/* Trust Card */
.trust-cta-card {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 2.5rem;
  align-items: center;
  background: var(--pm-soft);
  border: 1px solid var(--pm-border);
  border-radius: 12px;
  padding: 2.75rem;
}
.trust-left h2 { font-size: clamp(1.55rem, 2.7vw, 2.1rem); color: var(--pm-navy); margin-bottom: 0.6rem; }
.trust-left p { color: var(--pm-muted); font-size: 0.98rem; margin-bottom: 1.5rem; }
.trust-right { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }

.trust-logo-card {
  background: #ffffff;
  border: 1px solid var(--pm-border);
  border-radius: 10px;
  padding: 1.5rem 1.2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  text-align: center;
}
.trust-logo-card img { height: 70px; max-width: 100%; object-fit: contain; }
.trust-logo-card span { font-weight: 600; font-size: 0.84rem; color: #334e68; }

@media (max-width: 1120px) { .pillars-4 { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 960px) { .biomed-split, .trust-cta-card { grid-template-columns: 1fr; } }
@media (max-width: 640px) {
  .pm-hero-cinematic { min-height: 76vh; padding: 108px 0 64px; }
  .pm-hero-actions { flex-direction: column; align-items: stretch; }
  .pillars-4, .trust-right { grid-template-columns: 1fr; }
  .trust-cta-card { padding: 1.5rem; }
}
</style>