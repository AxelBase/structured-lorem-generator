<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Bullet Points vs Numbered Lists: When to Use Which | Structured Lorem Generator</title>
  <meta name="description" content="Learn when to use bullet points versus numbered lists in prototypes and how realistic formatting improves design testing." />
  <meta property="og:title" content="Bullet Points vs Numbered Lists: When to Use Which" />
  <meta property="og:description" content="Discover the visual and functional differences between bullets and numbered lists in UI design." />
  <meta property="og:url" content="{base}/blog/posts/post4" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Bullet Points vs Numbered Lists</p>
  </div>

  <article class="prose">
    <h1>Bullet Points vs Numbered Lists: When to Use Which</h1>
    <p class="post-meta">Published: December 13, 2025</p>

    <p>Bullet points and numbered lists are not interchangeable. Each serves a different purpose, creates different visual weight, and affects user perception. Yet most placeholder text tools treat them as an afterthought — or worse, ignore formatting entirely.</p>

    <p>With real bullet and numbered list support, you can now test content exactly as it will appear in production.</p>

    <h2>Bullet Points: For Unordered Information</h2>
    <p>Bullet points signal that items are related but not sequential. They are perfect for feature lists, benefits, specifications, or any content where order doesn’t matter. Visually, they create breathing room and improve scannability.</p>

    <p>In prototypes, using real bullet points lets you test line height, indentation, and icon alignment accurately. You see exactly how much vertical space a five-item list consumes — critical for card layouts and pricing tables.</p>

    <h2>Numbered Lists: For Steps and Priority</h2>
    <p>Numbered lists imply sequence or hierarchy. They are used for instructions, processes, rankings, or any content with a clear order. The presence of numbers adds structure and guides the reader’s eye.</p>

    <p>When testing onboarding flows, tutorials, or multi-step forms, numbered placeholder content reveals how much space each step truly needs. You avoid the common mistake of underestimating vertical real estate.</p>

    <h2>Visual Weight and Spacing Differences</h2>
    <p>Bullet points with real bullet characters feel lighter and more modern. Dashes feel technical. Numbers add authority but increase density. These subtle differences affect how users perceive importance and urgency.</p>

    <p>By generating formatted lists instead of plain paragraphs, you can compare visual impact side by side and choose the right format before writing a single line of real copy.</p>

    <h2>Perfect for Content-First Design</h2>
    <p>Content designers know that format influences message. A feature presented as a bullet feels benefit-focused. The same feature as step one in a numbered list feels procedural. Testing both versions early prevents costly rewrites later.</p>

    <p>With this tool, formatting is no longer an afterthought — it’s part of the design process from day one.</p>

    <p class="italic-note">Great design isn’t just about aesthetics. It’s about choosing the right structure for the message.</p>
  </article>
</div>

<style>
  /* === Shared Post/Legal Layout Styles (Copy this block to other posts) === */
  .post-layout { max-width: 850px; margin: 0 auto; padding: 2rem 1rem 5rem; }
  
  /* Base text for article body */
  .prose { line-height: 1.8; color: var(--color-text-main); font-size: 1.1rem; }
  
  /* H1 & H2 styling */
  .prose h1 { font-size: 2.6rem; color: var(--color-text-main); margin-bottom: 0.5rem; }
  .prose h2 { 
    margin-top: 2.8rem; 
    font-size: 1.7rem; 
    color: var(--color-accent); /* Highlight headings with accent color */
    border-bottom: 1px solid var(--glass-border); 
    padding-bottom: 0.5rem; 
    transition: color 0.3s, border-color 0.3s;
  }
  .prose p { margin-bottom: 1.6rem; color: var(--color-text-main); line-height: 1.8; }

  /* Meta data styling */
  .post-meta { 
    color: var(--color-text-muted); 
    font-size: 0.95rem; 
    margin-bottom: 2rem; 
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--glass-border); 
  }
  
  /* Bottom note styling */
  .italic-note { 
    font-style: italic; 
    text-align: center; 
    color: var(--color-text-muted); 
    font-size: 1.15rem; 
    margin-top: 3.5rem; 
  }
</style>