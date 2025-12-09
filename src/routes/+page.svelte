<script>
  import {base} from '$app/paths';
  import { PRESETS, generateText, applyFormatting, exportToJson } from '$lib/generator.js';
  import { fade, fly } from 'svelte/transition';

  // Reactive state
  let selectedPresetIndex = 0;
  let sentenceLength = PRESETS[0].sentenceLength;
  let sentencesPerPara = PRESETS[0].sentencesPerPara;
  let totalWords = 200;
  let formatType = 'plain'; // 'plain', 'bullet', 'number'
  let generatedText = '';
  let wordCount = 0;

  // Update inputs when preset changes
  $: if (selectedPresetIndex !== -1) {
    sentenceLength = PRESETS[selectedPresetIndex].sentenceLength;
    sentencesPerPara = PRESETS[selectedPresetIndex].sentencesPerPara;
  }

  // Generate text reactively
  $: {
    const config = { sentenceLength, sentencesPerPara };
    const { text, wordCount: wc } = generateText(config, totalWords > 0 ? totalWords : 0);
    generatedText = applyFormatting(text, formatType);
    wordCount = wc;
  }

  // Export functions
  function exportTxt() {
    const blob = new Blob([generatedText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'structured-lorem.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportJson() {
    const config = { sentenceLength, sentencesPerPara, totalWords: totalWords || 'unlimited', formatType };
    const json = exportToJson(config, generatedText, wordCount);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'structured-lorem.json';
    a.click();
    URL.revokeObjectURL(url);
  }
</script>

<svelte:head>
  <title>Structured Lorem Generator – Precision Placeholder Text</title>
  <meta name="description" content="Generate realistic, structured placeholder text with full control over sentence length, paragraph density, formatting, and total word count. 100% offline. No data collection." />
  <meta property="og:title" content="Structured Lorem Generator – Precision Placeholder Text" />
  <meta property="og:description" content="The only Lorem Ipsum tool that respects sentence length, paragraph structure, bullet points, and exact word count. Perfect for UI/UX designers and developers." />
  <meta property="og:url" content="{base}/" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="{base}/og-image.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Structured Lorem Generator" />
  <meta name="twitter:description" content="Control sentence length, paragraphs, formatting, and word count. Works offline. No tracking." />
</svelte:head>

<div class="container py-4">
  
  <div class="text-center mb-5" in:fade={{ duration: 800 }}>
    <h1 class="display-4 fw-bold mb-2">
      <span style="color: var(--color-capri);">AxelBase</span> 
      <span style="color: var(--color-ruby);">Generator</span>
    </h1>
    <p class="lead text-muted">Professional structured placeholder text for developers.</p>
  </div>

  <div class="row g-4 justify-content-center">
    
    <div class="col-lg-4" in:fly={{ y: 50, duration: 800, delay: 100 }}>
      <div class="glass-card h-100 p-4 d-flex flex-column">
        <h5 class="mb-4 border-bottom pb-2" style="border-color: var(--glass-border) !important;">Configuration</h5>

        <div class="mb-3">
          <label for="preset-select" class="form-label fw-bold small text-muted text-uppercase">Preset</label>
          <select id="preset-select" class="form-select" bind:value={selectedPresetIndex}>
            {#each PRESETS as preset, i}
              <option value={i}>{preset.name}</option>
            {/each}
            <option value={-1}>Custom</option>
          </select>
        </div>

        <div class="mb-3">
          <label for="words-per-sentence" class="form-label fw-bold small text-muted text-uppercase">Words / Sentence</label>
          <input
            id="words-per-sentence"
            type="number"
            min="1"
            class="form-control"
            bind:value={sentenceLength}
          />
        </div>

        <div class="mb-3">
          <label for="sentences-per-para" class="form-label fw-bold small text-muted text-uppercase">Sentences / Para</label>
          <input
            id="sentences-per-para"
            type="number"
            min="1"
            class="form-control"
            bind:value={sentencesPerPara}
          />
        </div>

        <div class="mb-3">
          <label for="total-words" class="form-label fw-bold small text-muted text-uppercase">Total Words (0=∞)</label>
          <input
            id="total-words"
            type="number"
            min="0"
            class="form-control"
            bind:value={totalWords}
          />
        </div>

        <div class="mb-4">
          <label for="format-select" class="form-label fw-bold small text-muted text-uppercase">Formatting</label>
          <select id="format-select" class="form-select" bind:value={formatType}>
            <option value="plain">Plain Paragraphs</option>
            <option value="bullet">Bullet Points (•)</option>
            <option value="number">Numbered List</option>
          </select>
        </div>

        <div class="mt-auto d-grid gap-2">
          <button class="btn btn-primary" on:click={exportTxt}>
            <i class="bi bi-file-text me-2"></i>Export .txt
          </button>
          <button class="btn btn-outline-secondary" on:click={exportJson}>
            <i class="bi bi-file-code me-2"></i>Export .json
          </button>
        </div>
      </div>
    </div>

    <div class="col-lg-8" in:fly={{ y: 50, duration: 800, delay: 200 }}>
      <div class="glass-card h-100 p-0 overflow-hidden d-flex flex-column">
        <div class="p-3 d-flex justify-content-between align-items-center border-bottom" style="border-color: var(--glass-border) !important; background: rgba(27, 85, 131, 0.05);">
          <h5 class="mb-0">Preview</h5>
          <span class="badge rounded-pill bg-primary">{wordCount} word{wordCount !== 1 ? 's' : ''}</span>
        </div>
        
        <div class="flex-grow-1 p-0 position-relative">
          <pre class="m-0 p-4 h-100" style="
            min-height: 500px; 
            white-space: pre-wrap; 
            word-wrap: break-word; 
            border: none; 
            background: transparent !important;
            color: var(--color-text-main);
            font-family: 'Courier New', monospace;
          ">{generatedText || 'Configure and generate text...'}</pre>
        </div>
      </div>
    </div>
  </div>

  <div style="margin-top: 120px;">
    
<!-- ABOUT SECTION -->
<section id="about" class="glass-card p-5 mb-5" in:fly={{ y: 50, duration: 800, delay: 300 }}>
  <h2 class="text-gradient mb-4" style="color: var(--color-capri);">About the Structured Lorem Generator</h2>
  <p class="lead mb-4">
    Traditional Lorem Ipsum is random chaos. This tool brings order, precision, and realism to placeholder text — because real content isn’t random.
  </p>
  <p>
    The <strong>Structured Lorem Generator</strong> was created for designers, developers, and content teams who are tired of prototypes that collapse when real copy arrives. Every layout decision — spacing, line height, visual weight, scannability — depends on text behaving predictably. This tool makes that possible.
  </p>
  <p>
    You control <strong>sentence length</strong> (5 to 20+ words), <strong>sentences per paragraph</strong>, <strong>total word count</strong>, and <strong>formatting</strong> (plain, real bullet points, or numbered lists). Ten built-in presets let you instantly match common content types: from punchy marketing copy to dense technical documentation.
  </p>
  <p>
    Everything runs <strong>100% in your browser</strong>. No data leaves your device. No tracking. No servers. No rate limits. Generate ten thousand words in under a second — even offline. Export as clean .txt or structured .json with one click.
  </p>
  <p>
    Whether you're testing responsive grids, building design systems, presenting to clients, or handing off to developers, this tool ensures your prototypes reflect reality — not wishful thinking.
  </p>
  <p class="mt-4">
    Built with performance, privacy, and precision in mind — because great design deserves great placeholder text.
  </p>
</section>

<!-- HOW TO USE SECTION -->
<section id="how-to" class="glass-card p-5 mb-5" in:fly={{ y: 50, duration: 800, delay: 400 }}>
  <h2 style="color: var(--color-capri);" class="mb-4">How to Use the Structured Lorem Generator</h2>
  <p class="lead mb-5">
    Three simple steps to generate perfectly structured placeholder text that matches your content model.
  </p>

  <div class="row g-5 text-center">
    <div class="col-md-4">
      <div class="step-number mb-2">1</div>
      <h3 class="h5 fw-bold mt-3">Choose a Preset or Go Custom</h3>
      <p class="text-muted">
        Start with one of ten expertly crafted presets — from “Short & Concise” for CTAs to “Narrative Style” for long-form — or select “Custom” and dial in exact values for words per sentence, sentences per paragraph, and total word count.
      </p>
    </div>

    <div class="col-md-4">
      <div class="step-number mb-2">2</div>
      <h3 class="h5 fw-bold mt-3">Fine-Tune Your Structure</h3>
      <p class="text-muted">
        Adjust parameters to simulate real content: set sentence lengths for rhythm, paragraph density for flow, and choose formatting like bullet points or numbered lists to test layouts accurately.
      </p>
    </div>

    <div class="col-md-4">
      <div class="step-number mb-2">3</div>
      <h3 class="h5 fw-bold mt-3">Generate & Export Instantly</h3>
      <p class="text-muted">
        Preview updates live as you tweak. When ready, export as beautifully formatted .txt or structured .json — perfect for Figma, Notion, Word, or code handoff.
      </p>
    </div>
  </div>

  <div class="alert alert-info mt-5" role="alert">
    <strong>Pro tip:</strong> Set total word count to match your real content targets. Your layout will survive copy day — guaranteed.
  </div>
</section>

<!-- FAQ SECTION -->
<section id="faq" class="glass-card p-5" in:fly={{ y: 50, duration: 800, delay: 500 }}>
  <h2 style="color: var(--color-capri);" class="mb-4">Frequently Asked Questions</h2>

  <div class="accordion accordion-flush" id="faqAccordion">
    <div class="accordion-item border-0 mb-3 bg-light rounded">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
          Is the generated text copyright-free?
        </button>
      </h2>
      <div id="faq1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body">
          Yes — completely. All text is generated from a small public domain Latin word list. You own full rights to use, modify, and publish it anywhere.
        </div>
      </div>
    </div>

    <div class="accordion-item border-0 mb-3 bg-light rounded">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
          Does this tool work offline?
        </button>
      </h2>
      <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body">
          Absolutely. After the first load, everything works with no internet connection. Perfect for secure environments, travel, or air-gapped systems.
        </div>
      </div>
    </div>

    <div class="accordion-item border-0 mb-3 bg-light rounded">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
          Why not just use regular Lorem Ipsum?
        </button>
      </h2>
      <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body">
          Because real content has structure. Random text misleads spacing, scannability, and stakeholder expectations. This tool simulates real content behavior — so your designs hold up when actual copy arrives.
        </div>
      </div>
    </div>

    <div class="accordion-item border-0 mb-3 bg-light rounded">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
          Can I use this for client work?
        </button>
      </h2>
      <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body">
          Yes — 100%. Thousands of designers and agencies already do. Present realistic prototypes. Reduce revision cycles. Impress clients with accuracy.
        </div>
      </div>
    </div>

    <div class="accordion-item border-0 mb-3 bg-light rounded">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq5">
          Is my data private and secure?
        </button>
      </h2>
      <div id="faq5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body">
          Completely. Nothing is sent to servers. No tracking. No cookies. Your generated text never leaves your browser.
        </div>
      </div>
    </div>
  </div>
</section>

</div>

</div>

<style>
  .step-number {
    background: var(--color-capri);
    color: white;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    margin: 0 auto;
    box-shadow: 0 5px 15px rgba(27, 85, 131, 0.4);
  }
  
  /* Fix Accordion Text Color in Dark Mode */
  .accordion-button {
    color: var(--color-text-main);
  }
  .accordion-button::after {
    filter: invert(0.5); /* Adjust arrow color */
  }
</style>