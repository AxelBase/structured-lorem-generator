<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>404 – Page Not Found | Structured Lorem Generator</title>
  <meta name="description" content="The page you’re looking for doesn’t exist. Don’t worry — the generator is still here and ready to help!" />
  <meta property="og:title" content="404 – Page Not Found | Structured Lorem Generator" />
  <meta property="og:description" content="Oops! That page wandered off. Return home and generate some perfectly structured placeholder text instead." />
  <meta property="og:url" content="{base}/404" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container py-5 text-center post-layout">
  <div class="breadcrumbs mb-4">
    <a href="{base}/" class="text-muted-link">Home</a>
    <span>/</span>
    <span class="text-muted">404 Not Found</span>
  </div>

  <article class="prose glass-card p-4 p-md-5 mx-auto">
    <h1 class="display-1 fw-bold text-accent mb-4">404</h1>
    <p class="lead fs-3 mb-5 text-main">
      Oops! The page you’re looking for has vanished like a poorly structured paragraph.
    </p>

    <p class="fs-5 text-muted mb-5">
      Don’t worry — the <strong>Structured Lorem Generator</strong> is still here, fully functional and ready to create perfectly balanced placeholder text whenever you need it.
    </p>

    <h2 class="h4 fw-semibold mb-4 text-accent">Where to go from here?</h2>
    <div class="d-grid gap-3 max-w-400 mx-auto mb-5">
      <a href="{base}/" class="btn btn-primary btn-lg">
        Back to Generator
      </a>
      <a href="{base}/blog" class="btn btn-outline-secondary">
        Read the Blog
      </a>
    </div>

    <h2 class="h5 fw-semibold mb-3 text-accent">Quick Links</h2>
    <ul class="list-unstyled d-inline-block text-start">
      <li><a href="{base}/" class="text-accent-link">Structured Lorem Generator</a></li>
      <li><a href="{base}/blog" class="text-accent-link">Blog & Insights</a></li>
      <li><a href="{base}/privacy" class="text-accent-link">Privacy Policy</a></li>
      <li><a href="{base}/terms" class="text-accent-link">Terms & Conditions</a></li>
    </ul>

    <p class="italic-note mt-5 text-muted">
      <em>
        Even the best layouts sometimes lose a page.<br />
        Good thing the important content is still perfectly structured.
      </em>
    </p>
  </article>
</div>

<style>
  /* === Shared Post/Legal Layout Styles (Optimized for Dark Mode) === */
  .post-layout { max-width: 850px; margin: 0 auto; padding: 2rem 1rem 5rem; }
  
  .text-muted-link { color: var(--color-text-muted) !important; transition: color 0.2s; }
  .text-muted-link:hover { color: var(--color-accent) !important; text-decoration: underline; }
  
  .text-accent-link { color: var(--color-accent) !important; transition: color 0.2s; }
  .text-accent-link:hover { text-decoration: underline; }

  .text-accent { color: var(--color-accent) !important; }
  .text-main { color: var(--color-text-main) !important; }
  
  .prose { line-height: 1.8; color: var(--color-text-main); }
  .prose ul { line-height: 2; padding-left: 0; }
  .prose ul li { margin-bottom: 0.2rem; }
  .max-w-400 { max-width: 400px; }
  
  .italic-note { 
    font-style: italic; 
    color: var(--color-text-muted); 
    font-size: 1.15rem; 
    margin-top: 3.5rem; 
  }
</style>