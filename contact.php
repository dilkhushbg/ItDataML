<?php
declare(strict_types=1);

$page_title       = "Contact Us — It's Data ML";
$page_description = "Start a project with It's Data ML. Fill out our Google Form or reach us directly via phone, email, Instagram, or Facebook.";
$page_theme       = 'default';
$current_page     = 'contact';

require_once __DIR__ . '/includes/header.php';

$raw_service      = trim((string) ($_GET['service'] ?? ''));
$selected_service = isset($services[$raw_service]) ? $raw_service : '';

$is_google_placeholder = str_contains($site_config['contact']['google_form_url'], 'YOUR_GOOGLE_FORM_ID');
?>

<!-- Compact Hero -->
<section class="page-hero-compact">
  <div class="container">
    <span class="eyebrow" data-hero-reveal>Start a Conversation</span>
    <h1 class="split-reveal split-hero">Let's Build Something Intelligent.</h1>
    <p data-hero-reveal>
      Fill out our quick Google Form below or reach <?= e($site_config['founder']['name']) ?> directly by phone or email.
    </p>
  </div>
</section>

<!-- Contact Layout: Direct Details + Google Form Only -->
<section class="section">
  <div class="container contact-dual-grid">
    <!-- Left Column: Direct Details & Socials -->
    <aside class="contact-sidebar" data-reveal>
      <div class="availability-pill">
        <span class="availability-dot" aria-hidden="true"></span>
        <span>Available for New Projects · <?= e($site_config['contact']['location']) ?></span>
      </div>

      <h2 style="font-size: 1.55rem; margin-bottom: 10px;">Direct Contact</h2>
      <p style="color: var(--text-secondary); font-size: 0.94rem;">
        Prefer speaking directly? Tap below to call or email—we respond within one business day.
      </p>

      <div class="contact-direct-list">
        <a href="<?= e($site_config['contact']['phone_href']) ?>" class="contact-direct-card">
          <span class="contact-direct-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
          </span>
          <span class="contact-direct-meta">
            <span>Call or WhatsApp</span>
            <strong><?= e($site_config['contact']['phone_display']) ?></strong>
          </span>
        </a>

        <a href="mailto:<?= e($site_config['contact']['email']) ?>" class="contact-direct-card">
          <span class="contact-direct-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
          </span>
          <span class="contact-direct-meta">
            <span>Email Us</span>
            <strong><?= e($site_config['contact']['email']) ?></strong>
          </span>
        </a>
      </div>

      <div>
        <span style="display:block; font-family:var(--font-display); font-size:0.75rem; font-weight:600; text-transform:uppercase; letter-spacing:0.12em; color:var(--text-muted); margin-bottom:12px;">
          Follow <?= e($site_config['brand']['full_name']) ?>
        </span>
        <!-- Social Media Icons: Instagram, Facebook, LinkedIn & GitHub -->
        <div class="footer-socials">
          <a href="<?= e($site_config['contact']['instagram_url']) ?>"
             target="_blank"
             rel="noopener noreferrer"
             class="social-circle magnetic-el"
             data-strength="0.28"
             aria-label="<?= e($site_config['brand']['full_name']) ?> on Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
          </a>
          <a href="<?= e($site_config['contact']['facebook_url']) ?>"
             target="_blank"
             rel="noopener noreferrer"
             class="social-circle magnetic-el"
             data-strength="0.28"
             aria-label="<?= e($site_config['brand']['full_name']) ?> on Facebook">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>
          <a href="<?= e($site_config['contact']['linkedin_url']) ?>"
             target="_blank"
             rel="noopener noreferrer"
             class="social-circle magnetic-el"
             data-strength="0.28"
             aria-label="<?= e($site_config['brand']['full_name']) ?> on LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
          <a href="<?= e($site_config['contact']['github_url']) ?>"
             target="_blank"
             rel="noopener noreferrer"
             class="social-circle magnetic-el"
             data-strength="0.28"
             aria-label="<?= e($site_config['brand']['full_name']) ?> on GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
            </svg>
          </a>
        </div>
      </div>
    </aside>

    <!-- Right Column: Google Form Only -->
    <div class="contact-panel-shell" data-reveal>
      <?php if ($selected_service !== ''): ?>
        <div class="preselect-banner">
          <span>
            Inquiring about:
            <strong><?= e($services[$selected_service]['name']) ?></strong>
          </span>
          <a href="work.php" style="color:var(--accent); font-weight:600; font-size:0.8rem;">Browse Work</a>
        </div>
      <?php endif; ?>

      <div class="google-iframe-shell">
        <iframe
          src="<?= e($site_config['contact']['google_form_url']) ?>"
          title="<?= e($site_config['brand']['full_name']) ?> Google Form"
          loading="lazy">
          Loading Google Form…
        </iframe>
        <?php if ($is_google_placeholder): ?>
          <div class="google-setup-tip">
            <strong>Setup Tip:</strong> Replace <code>google_form_url</code> in <code>config/data.php</code> with your live Google Form embed URL (<em>Send &rarr; &lt;&gt; Embed HTML &rarr; src</em>).
          </div>
        <?php else: ?>
          <div class="google-setup-tip" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <span>Having trouble viewing the embedded form?</span>
            <a href="<?= e(str_replace('embedded=true', 'usp=header', $site_config['contact']['google_form_url'])) ?>"
               target="_blank"
               rel="noopener noreferrer"
               style="color:var(--accent); font-weight:600;">
              Open Google Form in New Tab &rarr;
            </a>
          </div>
        <?php endif; ?>
      </div>
    </div>
  </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
