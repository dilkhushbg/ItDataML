<?php
declare(strict_types=1);

$page_title       = "Work & Client Proof — It's Data ML";
$page_description = "Explore 50 engineered projects and 25 client case studies across AI Automation, Digital Marketing, Web Development, Graphic Design, and Data Analytics Consulting.";
$page_theme       = 'default';
$current_page     = 'work';

require_once __DIR__ . '/includes/header.php';

// Aggregate all 50 projects and 25 client works dynamically from config/data.php
$all_projects = [];
$all_client_works = [];
foreach ($services as $slug => $svc) {
    foreach ($svc['projects'] as $proj) {
        $proj['service_slug']   = $slug;
        $proj['service_name']   = $svc['name'];
        $proj['service_accent'] = $svc['theme']['accent'];
        $proj['service_soft']   = $svc['theme']['accent_soft'];
        $all_projects[] = $proj;
    }
    foreach ($svc['client_works'] as $cw) {
        $cw['service_slug']   = $slug;
        $cw['service_name']   = $svc['name'];
        $cw['service_accent'] = $svc['theme']['accent'];
        $cw['service_soft']   = $svc['theme']['accent_soft'];
        $all_client_works[] = $cw;
    }
}

$work_testimonials = $site_config['general_testimonials'];
foreach ($services as $svc) {
    if (!empty($svc['testimonials'][1])) {
        $work_testimonials[] = $svc['testimonials'][1];
    }
}
$work_testimonials = array_slice($work_testimonials, 0, 6);
?>

<!-- Compact Hero -->
<section class="page-hero-compact">
  <div class="container">
    <span class="eyebrow" data-hero-reveal>Master Portfolio &amp; Client Proof</span>
    <h1 class="split-reveal split-hero">Engineered Systems. Proven Metrics.</h1>
    <p data-hero-reveal>
      Browse all <?= count($all_projects) ?> curated builds and <?= count($all_client_works) ?> measurable client case studies across our five specialized practices.
    </p>
  </div>
</section>

<!-- Filter Controls & Portfolio Sections -->
<section class="section">
  <div class="container">
    <div class="work-controls-bar" data-reveal>
      <!-- Category Filter Tabs -->
      <div class="work-filter-tabs" role="group" aria-label="Filter work by service">
        <button type="button" class="work-filter-btn is-active" data-filter="all">
          <span class="filter-dot" aria-hidden="true"></span>
          <span>All</span>
        </button>
        <?php foreach ($services as $slug => $svc): ?>
          <button type="button"
                  class="work-filter-btn"
                  data-filter="<?= e($slug) ?>"
                  style="--btn-accent: <?= e($svc['theme']['accent']) ?>;">
            <span class="filter-dot" aria-hidden="true"></span>
            <span><?= e($svc['name']) ?></span>
          </button>
        <?php endforeach; ?>
      </div>

      <!-- Projects vs Client Work Toggle -->
      <div class="work-view-switcher" role="group" aria-label="Toggle projects or client work">
        <button type="button" class="work-view-btn is-active" data-view="both">Show Both</button>
        <button type="button" class="work-view-btn" data-view="projects">Projects (<?= count($all_projects) ?>)</button>
        <button type="button" class="work-view-btn" data-view="cases">Client Work (<?= count($all_client_works) ?>)</button>
      </div>
    </div>

    <!-- =====================================================================
         SECTION A: ALL 50 PROJECTS ACROSS 5 SKILLS
         ===================================================================== -->
    <div id="work-projects-section" style="margin-bottom: 88px;">
      <div class="work-section-head">
        <div>
          <span class="eyebrow">Curated Builds</span>
          <h2 class="section-title" style="margin-bottom:0;">Projects Showcase</h2>
        </div>
        <span class="count-pill" id="projects-visible-count"><?= count($all_projects) ?> Projects</span>
      </div>

      <div id="work-projects-grid" class="projects-showcase-grid">
        <?php foreach ($all_projects as $idx => $proj): ?>
          <article class="project-story-card"
                   data-filter-item
                   data-service-cat="<?= e($proj['service_slug']) ?>"
                   style="--accent-primary: <?= e($proj['service_accent']) ?>; --accent-soft: <?= e($proj['service_soft']) ?>;">
            <div>
              <div class="project-card-top">
                <span class="project-sector-pill"><?= e($proj['service_name']) ?> · <?= e($proj['sector']) ?></span>
                <span class="project-num-tag"><?= str_pad((string) ($idx + 1), 2, '0', STR_PAD_LEFT) ?></span>
              </div>
              <h3><?= e($proj['title']) ?></h3>
              <p class="project-story-summary"><?= e($proj['summary']) ?></p>
            </div>

            <div class="project-card-footer">
              <span class="project-tools-text"><?= e($proj['tools']) ?></span>
              <button type="button"
                      class="btn-case-modal"
                      data-project-json="<?= e(json_encode(get_project_media_payload($proj, $services[$proj['service_slug']]), JSON_UNESCAPED_SLASHES)) ?>">
                View Case Details &rarr;
              </button>
            </div>
          </article>
        <?php endforeach; ?>
      </div>
    </div>

    <!-- =====================================================================
         SECTION B: ALL 25 CLIENT CASE STUDIES WITH METRICS
         ===================================================================== -->
    <div id="work-cases-section">
      <div class="work-section-head">
        <div>
          <span class="eyebrow">Real-World Proof</span>
          <h2 class="section-title" style="margin-bottom:0;">Client Case Studies</h2>
        </div>
        <span class="count-pill" id="cases-visible-count"><?= count($all_client_works) ?> Case Studies</span>
      </div>

      <div id="work-cases-grid" class="client-cases-stack">
        <?php foreach ($all_client_works as $cw): ?>
          <article class="client-case-row"
                   data-filter-item
                   data-service-cat="<?= e($cw['service_slug']) ?>"
                   style="--accent-primary: <?= e($cw['service_accent']) ?>; --accent-soft: <?= e($cw['service_soft']) ?>;">
            <div>
              <span class="case-industry"><?= e($cw['service_name']) ?> · <?= e($cw['industry']) ?></span>
              <h3 class="case-client-name"><?= e($cw['client']) ?></h3>
              <p class="case-quote">&ldquo;<?= e($cw['quote']) ?>&rdquo;</p>
            </div>

            <div class="case-narrative">
              <div class="case-narrative-block">
                <span>The Problem</span>
                <p><?= e($cw['challenge']) ?></p>
              </div>
              <div class="case-narrative-block">
                <span>Our Solution</span>
                <p><?= e($cw['solution']) ?></p>
              </div>
            </div>

            <div class="case-metrics-col">
              <?php foreach ($cw['metrics'] as $metric): ?>
                <div class="case-metric-pill">
                  <strong><?= e($metric['value']) ?></strong>
                  <span><?= e($metric['label']) ?></span>
                </div>
              <?php endforeach; ?>
              <div class="client-case-actions">
                <button type="button"
                        class="btn-client-modal"
                        data-case-json="<?= e(json_encode(get_client_case_payload($cw, $services[$cw['service_slug']]), JSON_UNESCAPED_SLASHES)) ?>">
                  Inspect Full Case Study &rarr;
                </button>
              </div>
            </div>
          </article>
        <?php endforeach; ?>
      </div>
    </div>
  </div>
</section>

<!-- Client Testimonials Grid -->
<section class="section section-divider">
  <div class="container">
    <div class="section-header centered" data-reveal>
      <span class="eyebrow">Client Voices</span>
      <h2 class="section-title split-reveal">What leaders say after launch.</h2>
    </div>

    <div class="testimonials-grid-3" data-stagger-group>
      <?php foreach ($work_testimonials as $t): ?>
        <article class="glass-card" data-stagger-item style="display:flex; flex-direction:column; justify-content:space-between;">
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
    </div>
  </div>
</section>

<?php require __DIR__ . '/includes/modals.php'; ?>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
