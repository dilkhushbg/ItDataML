<?php
declare(strict_types=1);

$page_title       = "It's Data ML — We Build, Automate, Design & Scale Your Digital Growth";
$page_description = "From custom business applications, e-commerce stores, and high-converting websites to bold brand design, AI workflows, performance marketing, and data intelligence—It's Data ML turns ambitious businesses into market leaders.";
$page_theme       = 'default';
$current_page     = 'home';

require_once __DIR__ . '/includes/header.php';

// Aggregate live metrics dynamically across all 5 services from config/data.php
$total_projects_delivered = 0;
foreach ($services as $svc) {
    $total_projects_delivered += (int) ($svc['counters']['projects_completed'] ?? 0);
}

// Build rich quote pool for seamless marquee
$marquee_quotes = $site_config['general_testimonials'];
foreach ($services as $svc) {
    if (!empty($svc['testimonials'][0])) {
        $marquee_quotes[] = $svc['testimonials'][0];
    }
}
?>

<!-- =========================================================================
     1. CINEMATIC STORYTELLING HERO
     ========================================================================= -->
<section class="hero-stage">
  <canvas id="hero-canvas" aria-hidden="true"></canvas>
  <div class="hero-stage-vignette" aria-hidden="true"></div>

  <div class="container hero-stage-inner">
    <div class="hero-badge" data-hero-reveal>
      <span class="hero-badge-pulse" aria-hidden="true"></span>
      <span>AI &bull; MARKETING &bull; BUSINESS APPS &bull; DESIGN &bull; ANALYTICS</span>
    </div>

    <h1 class="hero-headline">
      <span class="split-reveal split-hero" data-delay="0.1">We Build, Automate,</span>
      <span class="accent-phrase split-reveal split-hero" data-delay="0.28">Design &amp; Scale Your Digital Growth.</span>
    </h1>

    <p class="hero-promise" data-hero-reveal>
      From custom business applications, e-commerce stores, and high-converting websites to bold brand design, AI workflows, performance marketing, and data intelligence—It's Data ML turns ambitious businesses into market leaders.
    </p>

    <div class="hero-cta-group" data-hero-reveal>
      <a href="#hero-portals" class="btn btn-primary magnetic-el" data-strength="0.26" data-cursor="magnetic">
        Explore Services
      </a>
      <a href="contact.php" class="btn btn-glass magnetic-el" data-strength="0.26" data-cursor="magnetic">
        Start a Project &rarr;
      </a>
    </div>

    <!-- 5 Circular Interactive Service Orbs/Buttons -->
    <div id="hero-portals" class="hero-portals-wrap" data-hero-reveal>
      <p class="portals-kicker">Enter a specialized practice</p>
      <div class="service-portals-row hero-portals" data-stagger-group>
        <?php foreach ($services as $slug => $svc): ?>
          <a href="<?= e($svc['file']) ?>"
             class="service-portal magnetic-el"
             data-stagger-item
             data-strength="0.32"
             data-cursor="magnetic"
             data-cursor-label="Open"
             style="--portal-accent: <?= e($svc['theme']['accent']) ?>; --portal-soft: <?= e($svc['theme']['accent_soft']) ?>; --portal-glow: <?= e($svc['theme']['accent_glow']) ?>;"
             aria-label="<?= e($svc['name']) ?>">
            <span class="portal-circle">
              <span class="portal-orbit" aria-hidden="true"></span>
              <?= get_service_icon_svg($slug) ?>
            </span>
            <span class="portal-label"><?= e($svc['name']) ?></span>
          </a>
        <?php endforeach; ?>
      </div>
    </div>
  </div>
</section>

<!-- =========================================================================
     2. ABOUT AGENCY ("THE IT'S DATA ML STORY" — SCROLL-PINNED STORYTELLING)
     ========================================================================= -->
<section id="story-section" class="story-pin-section">
  <div class="container story-pin-grid">
    <!-- Left Stage (Pinned on Desktop via GSAP ScrollTrigger) -->
    <div class="story-left-stage">
      <span class="eyebrow">The It's Data ML Story</span>
      <h2 class="section-title split-reveal">Five disciplines engineered as one growth engine.</h2>
      <p class="section-subtitle">
        Ambitious companies stall when websites, branding, ad campaigns, automations, and analytics live with separate vendors. We built <?= e($site_config['brand']['full_name']) ?> to unify all five under one roof.
      </p>

      <!-- Animated Live Counters -->
      <div class="story-metrics-row" data-stagger-group>
        <div class="story-metric-box" data-stagger-item>
          <div class="story-metric-val" data-counter="<?= $total_projects_delivered ?>" data-suffix="+">0+</div>
          <div class="story-metric-lbl">Projects Delivered Across 5 Skills</div>
        </div>
        <div class="story-metric-box" data-stagger-item>
          <div class="story-metric-val" data-counter="0" data-suffix="+">0+</div>
          <div class="story-metric-lbl">Manual Hours Automated</div>
        </div>
        <div class="story-metric-box" data-stagger-item>
          <div class="story-metric-val" data-counter="5" data-suffix="">0</div>
          <div class="story-metric-lbl">Integrated Growth Practices</div>
        </div>
      </div>
    </div>

    <!-- Right Scrolling Narrative Chapters -->
    <div class="story-chapters-stack">
      <article class="story-chapter-card is-active" data-reveal>
        <span class="chapter-tag">Chapter 01 / The Bottleneck</span>
        <h3>Fragmented Agencies &amp; Disconnected Systems</h3>
        <p>One vendor builds a slow website, another designs off-brand ads, manual WhatsApp leads slip through cracks, and spreadsheets never match—draining time, ad spend, and momentum.</p>
      </article>

      <article class="story-chapter-card" data-reveal>
        <span class="chapter-tag">Chapter 02 / The Convergence</span>
        <h3>Business Applications, Design, Marketing, AI &amp; Analytics Together</h3>
        <p><?= e($site_config['brand']['full_name']) ?> bridges bold graphic design, custom business software &amp; e-commerce web platforms, Meta growth campaigns, n8n/Make AI bots, and Power BI intelligence into one cohesive system.</p>
      </article>

      <article class="story-chapter-card" data-reveal>
        <span class="chapter-tag">Chapter 03 / The Compounding Edge</span>
        <h3>Built to Convert, Automate &amp; Scale</h3>
        <p>Your brand grabs attention, your website converts traffic, AI bots qualify every lead in seconds, and clean analytics prove every rupee of ROI.</p>
      </article>
    </div>
  </div>
</section>

<!-- =========================================================================
     3. HOW WE WORK (INTERACTIVE 3-STEP HORIZONTAL TIMELINE)
     ========================================================================= -->
<section class="section timeline-section">
  <div class="container">
    <div class="section-header centered" data-reveal>
      <span class="eyebrow">How We Work</span>
      <h2 class="section-title split-reveal">Three disciplined steps from noise to clarity.</h2>
      <p class="section-subtitle">A transparent engineering cadence with zero bloat and clear milestones at every stage.</p>
    </div>

    <div class="timeline-wrapper">
      <div class="timeline-track-line" aria-hidden="true">
        <div class="timeline-track-fill"></div>
      </div>

      <div class="timeline-grid" data-stagger-group>
        <?php foreach ($site_config['how_we_work'] as $item): ?>
          <article class="timeline-card" data-stagger-item>
            <div class="timeline-node"><?= e($item['step']) ?></div>
            <h3><?= e($item['title']) ?></h3>
            <p><?= e($item['desc']) ?></p>
          </article>
        <?php endforeach; ?>
      </div>
    </div>
  </div>
</section>

<!-- =========================================================================
     4. ABOUT THE FOUNDER (DILKHUSH BG)
     ========================================================================= -->
<section class="section founder-editorial-section">
  <div class="container founder-editorial-grid">
    <div class="founder-photo-shell" data-reveal>
      <img src="<?= e($site_config['founder']['photo']) ?>"
           alt="<?= e($site_config['founder']['name']) ?> — <?= e($site_config['founder']['role']) ?>"
           class="founder-photo">
      <div class="founder-badge-overlay">
        <strong><?= e($site_config['founder']['name']) ?></strong>
        <span>Managing Partner</span>
      </div>
    </div>

    <div data-reveal>
      <span class="eyebrow">Meet the Managing Partner</span>
      <h2 class="section-title split-reveal"><?= e($site_config['founder']['name']) ?></h2>
      <p style="color: var(--accent); font-family: var(--font-display); font-weight: 600; margin-bottom: 18px;">
        <?= e($site_config['founder']['role']) ?>
      </p>
      <p class="section-subtitle" style="max-width: 640px;">
        <?= e($site_config['founder']['bio']) ?>
      </p>

      <div class="founder-disciplines" data-stagger-group>
        <span class="discipline-chip" data-stagger-item>Data Science</span>
        <span class="discipline-chip" data-stagger-item>Business Applications</span>
        <span class="discipline-chip" data-stagger-item>Creative Storytelling</span>
      </div>

      <blockquote class="founder-quote-block">
        &ldquo;<?= e($site_config['founder']['quote']) ?>&rdquo;
      </blockquote>
    </div>
  </div>
</section>

<!-- =========================================================================
     5. CLIENT IMPACT & TESTIMONIALS MARQUEE
     ========================================================================= -->
<section class="section marquee-section">
  <div class="container">
    <div class="section-header centered" data-reveal>
      <span class="eyebrow">Client Impact</span>
      <h2 class="section-title split-reveal">Trusted by founders who value precision.</h2>
      <p class="section-subtitle">Real feedback from automation, analytics, web, marketing, and design engagements.</p>
    </div>
  </div>

  <div class="marquee-viewport">
    <div class="marquee-track">
      <?php for ($loop = 0; $loop < 2; $loop++): ?>
        <?php foreach ($marquee_quotes as $t): ?>
          <article class="marquee-card" <?= $loop === 1 ? 'aria-hidden="true"' : '' ?>>
            <div>
              <div class="marquee-quote-icon" aria-hidden="true">&ldquo;</div>
              <p class="marquee-quote-text"><?= e($t['quote']) ?></p>
            </div>
            <div>
              <div class="marquee-author"><?= e($t['author']) ?></div>
              <div class="marquee-role"><?= e($t['role']) ?></div>
            </div>
          </article>
        <?php endforeach; ?>
      <?php endfor; ?>
    </div>
  </div>
</section>

<!-- =========================================================================
     6. PRE-FOOTER PORTAL (5 CIRCULAR SERVICE BUTTONS REPEATED)
     ========================================================================= -->
<section class="section prefooter-portal-section">
  <div class="container" style="text-align:center;">
    <div data-reveal>
      <span class="eyebrow">Choose Your Discipline</span>
      <h2 class="section-title split-reveal">Ready to turn noise into momentum?</h2>
      <p class="section-subtitle" style="margin: 0 auto 44px;">
        Select any practice below to explore capabilities, curated builds, and measurable client outcomes.
      </p>
    </div>

    <div class="service-portals-row hero-portals" data-stagger-group>
      <?php foreach ($services as $slug => $svc): ?>
        <a href="<?= e($svc['file']) ?>"
           class="service-portal magnetic-el"
           data-stagger-item
           data-strength="0.32"
           data-cursor="magnetic"
           data-cursor-label="View"
           style="--portal-accent: <?= e($svc['theme']['accent']) ?>; --portal-soft: <?= e($svc['theme']['accent_soft']) ?>; --portal-glow: <?= e($svc['theme']['accent_glow']) ?>;"
           aria-label="Go to <?= e($svc['name']) ?>">
          <span class="portal-circle">
            <span class="portal-orbit" aria-hidden="true"></span>
            <?= get_service_icon_svg($slug) ?>
          </span>
          <span class="portal-label"><?= e($svc['name']) ?></span>
        </a>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
