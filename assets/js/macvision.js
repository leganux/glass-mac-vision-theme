/**
 * MacVision Theme JavaScript
 * Handles UI interactions and theme management
 */

(function() {
  'use strict';

  // Theme Management
  const themeKey = 'mv-theme-preference';
  const sidebarStateKey = 'mv-sidebar-state';

  // DOM Elements
  const html = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const mobileSidebarToggle = document.getElementById('mobile-sidebar-toggle');
  const notificationsToggle = document.getElementById('notifications-toggle');
  const profileToggle = document.getElementById('profile-toggle');
  const overlay = document.querySelector('.mv-overlay');
  const notificationsPanel = document.querySelector('.mv-notifications-panel');
  const profilePanel = document.querySelector('.mv-profile-panel');

  /**
   * Theme Management
   */
  function initTheme() {
    const savedTheme = localStorage.getItem(themeKey) || 'light';
    setTheme(savedTheme);
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem(themeKey, theme);
  }

  function toggleTheme() {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  }

  /**
   * Sidebar Management
   */
  function initSidebar() {
    const savedState = localStorage.getItem(sidebarStateKey);
    if (savedState === 'open') {
      document.body.classList.add('sidebar-open');
    }
  }

  function toggleSidebar() {
    document.body.classList.toggle('sidebar-open');
    const isOpen = document.body.classList.contains('sidebar-open');
    localStorage.setItem(sidebarStateKey, isOpen ? 'open' : 'closed');
  }

  /**
   * Panel Management
   */
  function closeAllPanels() {
    // Close notifications and profile
    notificationsPanel?.classList.remove('active');
    profilePanel?.classList.remove('active');
    
    // Hide overlay if no panel is open
    if (!document.body.classList.contains('sidebar-open')) {
      overlay?.classList.remove('active');
    }
  }

  function toggleSidePanel(panel) {
    if (!panel) return;

    const isActive = panel.classList.contains('active');
    
    // Close other panels except sidebar
    closeAllPanels();

    // Toggle current panel
    panel.classList.toggle('active');

    // Show/hide overlay if needed
    if (!document.body.classList.contains('sidebar-open')) {
      overlay?.classList.toggle('active', panel.classList.contains('active'));
    }
  }

  /**
   * Event Listeners
   */
  function initEventListeners() {
    // Theme toggle
    if (themeToggle) {
      themeToggle.addEventListener('click', toggleTheme);
    }

    // Sidebar toggle (desktop)
    if (sidebarToggle) {
      sidebarToggle.addEventListener('click', toggleSidebar);
    }

    // Mobile sidebar toggle
    if (mobileSidebarToggle) {
      mobileSidebarToggle.addEventListener('click', toggleSidebar);
    }

    // Notifications toggle
    if (notificationsToggle) {
      notificationsToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSidePanel(notificationsPanel);
      });
    }

    // Profile toggle
    if (profileToggle) {
      profileToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSidePanel(profilePanel);
      });
    }

    // Close panels when clicking overlay
    if (overlay) {
      overlay.addEventListener('click', () => {
        closeAllPanels();
        if (document.body.classList.contains('sidebar-open')) {
          document.body.classList.remove('sidebar-open');
          localStorage.setItem(sidebarStateKey, 'closed');
        }
      });
    }

    // Close panels on window resize
    window.addEventListener('resize', () => {
      closeAllPanels();
      if (document.body.classList.contains('sidebar-open')) {
        document.body.classList.remove('sidebar-open');
        localStorage.setItem(sidebarStateKey, 'closed');
      }
    });

    // Close panels when clicking outside
    document.addEventListener('click', (e) => {
      const isClickInsidePanel = 
        notificationsPanel?.contains(e.target) ||
        profilePanel?.contains(e.target) ||
        notificationsToggle?.contains(e.target) ||
        profileToggle?.contains(e.target);

      const isClickInsideSidebar =
        document.querySelector('.mv-sidebar')?.contains(e.target) ||
        sidebarToggle?.contains(e.target) ||
        mobileSidebarToggle?.contains(e.target);

      if (!isClickInsidePanel && !isClickInsideSidebar) {
        closeAllPanels();
        if (document.body.classList.contains('sidebar-open')) {
          document.body.classList.remove('sidebar-open');
          localStorage.setItem(sidebarStateKey, 'closed');
        }
      }
    });
  }

  /**
   * Dropdown simulation (if not using Bootstrap's dropdowns)
   */
  function initDropdowns() {
    const dropdownToggles = document.querySelectorAll('[data-toggle="mv-dropdown"]');
    
    dropdownToggles.forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const dropdown = toggle.nextElementSibling;
        if (dropdown && dropdown.classList.contains('dropdown-menu')) {
          dropdown.classList.toggle('show');
          
          // Close when clicking outside
          const closeDropdown = (event) => {
            if (!dropdown.contains(event.target) && !toggle.contains(event.target)) {
              dropdown.classList.remove('show');
              document.removeEventListener('click', closeDropdown);
            }
          };
          
          document.addEventListener('click', closeDropdown);
        }
      });
    });
  }

  /**
   * Initialize everything when DOM is ready
   */
  function init() {
    initTheme();
    initSidebar();
    initEventListeners();
    initDropdowns();
  }

  // Run initialization when DOM is loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
