<script lang="ts">
  import { base } from '$app/paths';

  const posts = [
    {
      href: '/blog/posts/post1',
      title: 'Why Sentence Length Control Matters in Placeholder Text',
      description: 'Discover how precise sentence length impacts readability, layout testing, and visual balance in UI prototypes.'
    },
    {
      href: '/blog/posts/post2',
      title: 'Mastering Paragraph Structure with Sentences Per Paragraph',
      description: 'Learn how controlling sentences per paragraph helps simulate real content rhythm in design mockups.'
    },
    {
      href: '/blog/posts/post3',
      title: 'Using Total Word Count to Match Real Content Volume',
      description: 'Generate exactly the amount of text your layout needs — no more guessing or manual trimming.'
    },
    {
      href: '/blog/posts/post4',
      title: 'Bullet Points vs Numbered Lists: When to Use Which',
      description: 'Best practices for testing list-based content with realistic formatting in prototypes.'
    },
    {
      href: '/blog/posts/post5',
      title: '10 Built-in Presets: From Minimalist to Narrative',
      description: 'Explore each preset and when to use them for different content types and design phases.'
    },
    {
      href: '/blog/posts/post6',
      title: 'Exporting Structured Text for Design Tools',
      description: 'How to use .txt and .json exports seamlessly in Figma, Notion, Word, and documentation workflows.'
    },
    {
      href: '/blog/posts/post7',
      title: '100% Offline: Generate Lorem Text Anywhere',
      description: 'Why this tool works with no internet — perfect for secure environments and fast iteration.'
    }
  ];
</script>

<svelte:head>
  <title>Blog | Structured Lorem Generator</title>
  <meta name="description" content="Technical guides, best practices, and deep dives into using the Structured Lorem Generator for realistic UI prototyping." />
</svelte:head>

<div class="container py-5 blog-index">
  <header class="text-center mb-5">
    <h1 class="display-4 fw-bold text-accent">
      Blog: Structured Lorem Insights
    </h1>
    <p class="lead text-muted col-lg-8 mx-auto">
      In-depth articles on precision placeholder text, layout testing, content structure simulation, and advanced prototyping techniques.
    </p>
  </header>

  <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
    {#each posts as post}
      <div class="col">
        <a href="{base}{post.href}" class="text-decoration-none h-100 d-block hover-lift transition">
          <div class="glass-card h-100 p-4 d-flex flex-column">
            <h3 class="card-title h5 fw-bold text-main mb-3">
              {post.title}
            </h3>
            <p class="card-text text-muted flex-grow-1 small">
              {post.description}
            </p>
            <span class="text-accent fw-semibold mt-3 read-more">
              Read Article →
            </span>
          </div>
        </a>
      </div>
    {/each}
  </div>
</div>

<style>
  .text-accent { color: var(--color-accent) !important; }
  .text-main { color: var(--color-text-main) !important; }

  /* New: hover-lift moved to link for larger clickable area */
  .hover-lift {
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    border-radius: var(--radius-lg); /* Inherit from glass-card */
  }
  .hover-lift:hover {
    transform: translateY(-5px);
    box-shadow: var(--glass-shadow);
  }
  .read-more {
    opacity: 0.9;
    transition: opacity 0.3s;
  }
  .hover-lift:hover .read-more {
    opacity: 1;
    text-decoration: underline;
  }
</style>