<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Structured Lorem Generator</title>
  <meta name="description" content="We collect no data. Your text never leaves your device. Full privacy by design." />
  <meta property="og:title" content="Privacy Policy | Structured Lorem Generator" />
  <meta property="og:description" content="100% client-side. No tracking. No servers. Your content stays yours." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container py-5 post-layout">
  <div class="breadcrumbs text-muted mb-4">
    <a href="{base}/" class="text-muted-link">Home</a>
    <span>/</span>
    <span class="text-muted">Privacy Policy</span>
  </div>

  <article class="prose glass-card p-4 p-md-5">
    <h1>Privacy Policy</h1>
    <p class="post-meta">Effective Date: December 16, 2025</p>

    <p>Welcome to the <strong>Structured Lorem Generator</strong>, a completely client-side, offline-first web tool created by AxelBase. This Privacy Policy explains how your information is handled — or more accurately, <strong>how it is never collected, stored, or transmitted</strong>.</p>

    <h2>We Collect Nothing</h2>
    <p>This tool runs <strong>100% in your browser</strong>. Every word you generate, every setting you change, and every export you create happens locally on your device. <strong>We do not collect, log, or process any data whatsoever</strong>. This includes:</p>
    <ul>
      <li><strong>No personal information</strong> (name, email, IP address)</li>
      <li><strong>No usage data</strong> (clicks, session duration, device info)</li>
      <li><strong>No generated text</strong> — your content never leaves your machine</li>
      <li><strong>No cookies, trackers, or analytics</strong></li>
    </ul>

    <h2>Why This Matters</h2>
    <p>Many online generators send your input to remote servers. We believe placeholder text should be private by default. Whether you're prototyping sensitive enterprise software, internal documentation, or personal projects, your content remains <em>yours alone</em>.</p>

    <h2>How It Works Technically</h2>
    <p>All logic — from sentence generation to bullet formatting and word counting — is executed using pure JavaScript in your browser. When you export as .txt or .json, the file is created and downloaded directly by your browser. <strong>No data ever travels over the internet to us</strong>.</p>

    <h2>Third-Party Services</h2>
    <p>We do not use external analytics, advertising, or tracking services. The only external resource is Bootstrap 5 via CDN (for styling), which does not track users. All core functionality is self-contained.</p>

    <h2>Your Rights and Control</h2>
    <p>Because we collect nothing, you have full control. Close the tab — your session ends. Clear your browser cache — all traces disappear. No account, no login, no data trail.</p>

    <h2>Security</h2>
    <p>Since no data is transmitted or stored, there is no server to breach. Your security depends only on your device and browser — exactly as it should be.</p>

    <h2>Children’s Privacy</h2>
    <p>This tool is safe and appropriate for all ages. No personal information is ever requested or collected.</p>

    <h2>Changes to This Policy</h2>
    <p>We may update this policy if new features are added. Any changes will be clearly dated and posted here.</p>

    <p class="italic-note">You deserve tools that respect your privacy. This one does — completely, unconditionally, and by design.</p>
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