<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';

  // ── Theme Toggle ───────────────────────────────────────────────
  function toggleTheme() {
    const current = document.body.dataset.bsTheme;
    document.body.dataset.bsTheme = current === 'dark' ? 'light' : 'dark';
  }

  // ── Support Dropdown Logic ─────────────────────────────────────
  let isDropdownOpen = false;

  function toggleDropdown() {
    isDropdownOpen = !isDropdownOpen;
  }

  function closeDropdown() {
    isDropdownOpen = false;
  }

  // Click outside helper
  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };

    document.addEventListener('click', handleClick, true);
    return {
      destroy() {
        document.removeEventListener('click', handleClick, true);
      }
    };
  }

  const currentYear = new Date().getFullYear();
</script>

<header class="fixed-top p-3 w-100" style="pointer-events: none; z-index: 1040;">
  <nav
    class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center"
    style="pointer-events: auto; max-width: 1200px;"
  >
    <!-- Left side: Logo -->
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center gap-2 logo-group text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="AxelBase Logo" class="navbar-brand-logo" />
        <span class="fw-bold fs-5 tracking-tight brand-text">AxelBase</span>
      </a>
    </div>

    <!-- Right side: Nav + Theme + Support -->
    <div class="d-flex align-items-center gap-2 gap-lg-4">
      <!-- Desktop Navigation -->
      <ul class="d-none d-lg-flex align-items-center gap-1 m-0 list-unstyled">
        <li><a class="nav-link-custom" href="{base}/">Home</a></li>
        <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
        <li><a class="nav-link-custom" href="{base}/#how-to">How to use</a></li>
        <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
        <li><a class="nav-link-custom" href="{base}/blog">Blog</a></li>
      </ul>

      <div class="vr d-none d-lg-block mx-1" style="height: 20px;"></div>

      <!-- Theme Toggle -->
      <button
        type="button"
        class="btn btn-outline-secondary d-flex align-items-center justify-content-center border-0"
        style="width: 40px; height: 40px; padding: 0;"
        on:click={toggleTheme}
        aria-label="Toggle dark mode"
      >
        <i class="bi bi-moon-stars-fill fs-5" id="theme-icon"></i>
      </button>

      <!-- Buy Me a Coffee + Bitcoin Dropdown -->
      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button
          class="bmac-button d-flex align-items-center gap-2 text-white border-0 px-4 py-2 rounded-pill shadow-sm"
          on:click={toggleDropdown}
          aria-label="Support the project"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z"
            />
          </svg>
          <span class="d-none d-sm-inline fw-semibold">Buy me a Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div
            class="bmac-dropdown glass mt-2"
            transition:fly={{ y: -10, duration: 250 }}
            style="width: 240px; right: 0; left: auto;"
          >
            <a
              href="https://buymeacoffee.com/axelbase"
              target="_blank"
              rel="noopener noreferrer"
              on:click={closeDropdown}
            >
              <span class="amount">$3</span> One Coffee
            </a>

            <a
              href="https://buymeacoffee.com/axelbase"
              target="_blank"
              rel="noopener noreferrer"
              on:click={closeDropdown}
            >
              <span class="amount">$5</span> Two Coffees
            </a>

            <a
              href="https://buymeacoffee.com/axelbase"
              target="_blank"
              rel="noopener noreferrer"
              on:click={closeDropdown}
            >
              <span class="amount">$10</span> Three Coffees
            </a>

            <a
              href="https://buymeacoffee.com/axelbase"
              target="_blank"
              rel="noopener noreferrer"
              on:click={closeDropdown}
              class="custom-amount"
            >
              Custom Amount
            </a>

            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
              target="_blank"
              rel="noopener noreferrer"
              on:click={closeDropdown}
              class="custom-amount bitcoin-option"
            >
              Buy via Crypto (Bitcoin)
            </a>
          </div>
        {/if}
      </div>
    </div>
  </nav>
</header>

<main style="padding-top: 100px;">
  <slot />
</main>

<footer class="glass border-top py-3 mt-5 position-relative" style="z-index: 10;">
  <div class="container d-flex flex-column flex-sm-row justify-content-between align-items-center">
    <span class="small text-muted">© {currentYear} AxelBase Structured Lorem Generator</span>
    <div class="d-flex gap-3 mt-2 mt-sm-0">
      <a href="{base}/privacy" class="footer-link">Privacy</a>
      <a href="{base}/terms" class="footer-link">Terms</a>
    </div>
  </div>
</footer>

<style>
  /* ──────────────────────────────────────────────────────────────
     Keep your original File 2 styles + enhanced BMAC section
  ────────────────────────────────────────────────────────────── */

  /* Logo animation */
  .navbar-brand-logo {
    height: 32px;
    width: auto;
    transition: transform 0.3s ease;
  }
  .logo-group:hover .navbar-brand-logo {
    transform: rotate(10deg) scale(1.1);
  }
  .brand-text {
    color: var(--color-text-main);
  }

  /* Nav links with nice underline effect */
  .nav-link-custom {
    position: relative;
    padding: 0.5rem 0.8rem;
    color: var(--color-text-muted);
    font-weight: 600;
    transition: color 0.3s;
    text-decoration: none;
  }
  .nav-link-custom::after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: 5px;
    left: 50%;
    background-color: var(--color-accent);
    transition: all 0.3s ease-in-out;
    transform: translateX(-50%);
    border-radius: 2px;
  }
  .nav-link-custom:hover {
    color: var(--color-accent);
  }
  .nav-link-custom:hover::after {
    width: 70%;
  }

  /* Theme icon rotation */
  :global([data-bs-theme='dark']) #theme-icon {
    transform: rotate(360deg);
  }
  #theme-icon {
    transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    color: var(--color-text-main);
  }

  /* ── Buy Me a Coffee Button (File 1 style + ruby accent) ── */
  .bmac-button {
    background: var(--color-ruby);
    font-size: 0.95rem;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    box-shadow: 0 4px 12px rgba(114, 20, 34, 0.3);
  }

  .bmac-button:hover {
    background: #921a2c;
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(114, 20, 34, 0.5);
  }

  /* ── Dropdown (glass + File 1 layout) ── */
  .bmac-dropdown {
    position: absolute;
    top: 130%;
    right: 0;
    background: var(--glass-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--glass-border);
    box-shadow: var(--glass-shadow);
    border-radius: 16px;
    overflow: hidden;
    z-index: 1050;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    color: var(--color-text-main);
    text-decoration: none;
    font-size: 0.98rem;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: rgba(114, 20, 34, 0.15);
    color: var(--color-highlight);
    padding-left: 28px;
  }

  .bmac-dropdown .amount {
    font-weight: 700;
    color: var(--color-highlight);
    font-size: 1.1rem;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 600;
    color: var(--color-highlight);
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    justify-content: center !important;
    padding: 14px 20px;
  }

  /* Bitcoin special styling */
  .bitcoin-option {
    color: #f7931a !important;
    font-weight: 700;
  }

  .bitcoin-option:hover {
    background: rgba(249, 165, 64, 0.18) !important;
    color: #f7931a !important;
  }

  /* Footer links */
  .footer-link {
    color: var(--color-text-muted);
    text-decoration: none;
    transition: 0.2s;
  }
  .footer-link:hover {
    color: var(--color-accent);
  }
</style>