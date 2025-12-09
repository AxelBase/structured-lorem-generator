<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Structured Lorem Generator</title>
  <meta name="description" content="Terms of use for the free, offline Structured Lorem Generator by AxelBase." />
  <meta property="og:title" content="Terms and Conditions | Structured Lorem Generator" />
  <meta property="og:description" content="Free to use. No warranty. As-is software." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container py-5 post-layout">
  <div class="breadcrumbs text-muted mb-4">
    <a href="{base}/" class="text-muted-link">Home</a>
    <span>/</span>
    <span class="text-muted">Terms and Conditions</span>
  </div>

  <article class="prose glass-card p-4 p-md-5">
    <h1>Terms and Conditions</h1>
    <p class="post-meta">Last Updated: December 16, 2025</p>

    <p>By using the <strong>Structured Lorem Generator</strong> ("the tool"), you agree to these Terms and Conditions. This is a free, open-source-inspired, client-side web utility provided by AxelBase with no guarantees or warranties.</p>

    <h2>1. Nature of the Tool</h2>
    <p>This tool generates placeholder text entirely in your browser. It is provided <strong>free of charge</strong> and <strong>as-is</strong>. We make no representations about its suitability, accuracy, or fitness for any particular purpose.</p>

    <h2>2. License to Use</h2>
    <p>You are granted a <strong>non-exclusive, royalty-free, worldwide license</strong> to use this tool for personal or commercial purposes, including generating text for design prototypes, documentation, presentations, and client work.</p>

    <h2>3. No Warranty</h2>
    <p>The tool is provided <strong>without warranty of any kind</strong>, express or implied. We do not guarantee:</p>
      <ul>
        <li>That it will work flawlessly on all devices or browsers</li>
        <li>That generated text will be grammatically correct or meaningful</li>
        <li>That it will meet your specific requirements</li>
      </ul>
      <p>
      Use at your own risk.
      </p>

    <h2>4. Limitation of Liability</h2>
    <p>In no event shall AxelBase be liable for any damages, including loss of data, productivity, or profits, arising from the use or inability to use this tool — even if advised of the possibility.</p>

    <h2>5. Intellectual Property</h2>
    <p>The tool’s code and design are original works by AxelBase. The generated text is derived from public domain Latin words and is free for any use. You may freely use, modify, or redistribute generated content.</p>

    <h2>6. Modifications</h2>
    <p>We may update or modify the tool at any time without notice. These terms may also be updated. Continued use constitutes acceptance of changes.</p>

    <h2>7. Governing Law</h2>
    <p>These terms are governed by the laws of common sense and good faith. Disputes, if any, shall be resolved amicably.</p>

    <h2>8. Contact</h2>
    <p>Questions? Found a bug? Want to say thanks? We’re always happy to hear from you.</p>

    <p class="italic-note">This tool exists to help designers and developers work better. Use it freely, responsibly, and kindly.</p>
  </article>
</div>

<style>
  /* === Shared Post/Legal Layout Styles (Optimized for Dark Mode) === */
  .post-layout { max-width: 850px; margin: 0 auto; padding: 2rem 1rem 5rem; }
  
  .text-muted-link { color: var(--color-text-muted) !important; transition: color 0.2s; }
  .text-muted-link:hover { color: var(--color-accent) !important; text-decoration: underline; }

  .prose { line-height: 1.8; color: var(--color-text-main); }
  .prose h1 { font-size: 2.6rem; color: var(--color-text-main); margin-bottom: 0.5rem; }
  .prose h2 { 
    margin-top: 2.8rem; 
    font-size: 1.7rem; 
    color: var(--color-accent); 
    border-bottom: 1px solid var(--glass-border); 
    padding-bottom: 0.5rem; 
    transition: color 0.3s, border-color 0.3s;
  }
  .prose p { margin-bottom: 1.6rem; color: var(--color-text-main); line-height: 1.8; }
  .prose ul { padding-left: 1.4rem; margin: 1.2rem 0; color: var(--color-text-main); }
  .prose ul li { margin-bottom: 0.6rem; }
  .prose strong { color: var(--color-accent); }

  .post-meta { 
    color: var(--color-text-muted); 
    font-size: 0.95rem; 
    margin-bottom: 2rem; 
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--glass-border); 
  }
  .italic-note { 
    font-style: italic; 
    text-align: center; 
    color: var(--color-text-muted); 
    font-size: 1.15rem; 
    margin-top: 3.5rem; 
  }
</style>