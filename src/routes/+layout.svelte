<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { slide, fly } from 'svelte/transition';

  // --- Theme Toggle Logic ---
  function toggleTheme() {
    const current = document.body.dataset.bsTheme;
    document.body.dataset.bsTheme = current === 'dark' ? 'light' : 'dark';
  }

  // --- Buy Me A Coffee Logic ---
  const paypalUsername = 'AxelLab427'; // Remember to set this!
  const donationAmounts = [1, 3, 5, 10];
  let isDropdownOpen = false;

  function toggleDropdown() {
    isDropdownOpen = !isDropdownOpen;
  }

  function closeDropdown() {
    isDropdownOpen = false;
  }

  // Click Outside Action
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
  <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center"
       style="pointer-events: auto; max-width: 1200px;">
    
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center gap-2 logo-group text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="AxelBase Logo" class="navbar-brand-logo" />
        <span class="fw-bold fs-5 tracking-tight brand-text">AxelBase</span>
      </a>
    </div>

    <div class="d-flex align-items-center gap-2 gap-lg-4">
      
      <ul class="d-none d-lg-flex align-items-center gap-1 m-0 list-unstyled">
        <li><a class="nav-link-custom" href="{base}/">Home</a></li>
        <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
        <li><a class="nav-link-custom" href="{base}/#how-to">How to use</a></li>
        <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
        <li><a class="nav-link-custom" href="{base}/blog">Blog</a></li>
      </ul>

      <div class="vr d-none d-lg-block mx-1" style="height: 20px;"></div>

      <button 
        type="button" 
        class="btn btn-outline-secondary d-flex align-items-center justify-content-center border-0"
        style="width: 40px; height: 40px; padding: 0;"
        on:click={toggleTheme}
        aria-label="Toggle dark mode"
      >
        <i class="bi bi-moon-stars-fill fs-5" id="theme-icon"></i>
      </button>

      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button class="bmac-button" on:click={toggleDropdown}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.35,22.2L12,22A10,10,0,0,1,2,12V10A2,2,0,0,1,4,8H7.2A5.13,5.13,0,0,1,12,3A5.13,5.13,0,0,1,16.8,8H20A2,2,0,0,1,22,10V12A10,10,0,0,1,12.35,22.2M4,10V12A8,8,0,0,0,12,20A8,8,0,0,0,20,12V10H16.8A5.11,5.11,0,0,1,12.5,5.12A5.15,5.15,0,0,1,7.2,10H4Z" />
          </svg>
          <span class="d-none d-sm-inline">Buy Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown glass" transition:slide={{ duration: 250 }}>
            {#each donationAmounts as amount}
              <a 
                href="https://paypal.me/{paypalUsername}/{amount}" 
                target="_blank" 
                rel="noopener noreferrer" 
                on:click={closeDropdown}
              >
                ${amount}
              </a>
            {/each}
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
    <span class="small text-muted">&copy; {currentYear} AxelBase Structured Lorem Generator</span>
    <div class="d-flex gap-3 mt-2 mt-sm-0">
      <a href="{base}/privacy" class="footer-link">Privacy</a>
      <a href="{base}/terms" class="footer-link">Terms</a>
    </div>
  </div>
</footer>

<style>
  /* Navbar Logo Animation */
  .navbar-brand-logo { height: 32px; width: auto; transition: transform 0.3s ease; }
  .logo-group:hover .navbar-brand-logo { transform: rotate(10deg) scale(1.1); }
  .brand-text { color: var(--color-text-main); }

  /* Nav Links with Hover Line */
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
  .nav-link-custom:hover { color: var(--color-accent); }
  .nav-link-custom:hover::after { width: 70%; }

  /* Theme Icon Rotation */
  :global([data-bs-theme="dark"]) #theme-icon { transform: rotate(360deg); }
  #theme-icon { transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); color: var(--color-text-main); }

  /* BMAC Button Styles */
  .bmac-button {
    background-color: var(--color-ruby);
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 50px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.9rem;
    box-shadow: 0 4px 12px rgba(114, 20, 34, 0.3);
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }
  .bmac-button svg { width: 18px; height: 18px; animation: steam 3s infinite ease-out; }
  .bmac-button:hover { background-color: #921a2c; transform: translateY(-2px); box-shadow: 0 6px 18px rgba(114, 20, 34, 0.5); }

  /* BMAC Dropdown */
  .bmac-dropdown {
    position: absolute;
    top: 130%;
    right: 0;
    width: 120px;
    border-radius: 16px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    z-index: 1050;
    padding: 5px;
  }
  .bmac-dropdown a {
    padding: 8px;
    text-decoration: none;
    color: var(--color-text-main);
    font-weight: bold;
    text-align: center;
    border-radius: 8px;
    transition: background 0.2s;
  }
  .bmac-dropdown a:hover {
    background-color: var(--color-ruby);
    color: white;
  }

  .footer-link { color: var(--color-text-muted); text-decoration: none; transition: 0.2s; }
  .footer-link:hover { color: var(--color-accent); }

  @keyframes steam { 0% { opacity: 0.8; transform: translateY(0); } 100% { opacity: 0; transform: translateY(-5px); } }
</style>