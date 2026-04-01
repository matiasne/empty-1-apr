/**
 * Navigation Handler - Manages navigation interactions and mobile menu
 */

export class NavigationHandler {
  constructor() {
    this.navToggle = document.querySelector('.nav__toggle');
    this.navMenu = document.querySelector('.nav__menu');
    this.navLinks = document.querySelectorAll('.nav__link');
    this.header = document.querySelector('.header');
    
    this.isMenuOpen = false;
  }

  /**
   * Initialize navigation
   */
  init() {
    this.setupMobileMenu();
    this.setupSmoothScrolling();
    this.setupActiveStates();
  }

  /**
   * Set up mobile menu functionality
   */
  setupMobileMenu() {
    if (this.navToggle && this.navMenu) {
      this.navToggle.addEventListener('click', () => {
        this.toggleMobileMenu();
      });

      // Close menu when clicking outside
      document.addEventListener('click', (event) => {
        if (this.isMenuOpen && 
            !this.navMenu.contains(event.target) && 
            !this.navToggle.contains(event.target)) {
          this.closeMobileMenu();
        }
      });

      // Close menu on window resize if opened
      window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && this.isMenuOpen) {
          this.closeMobileMenu();
        }
      });
    }
  }

  /**
   * Toggle mobile menu
   */
  toggleMobileMenu() {
    if (this.isMenuOpen) {
      this.closeMobileMenu();
    } else {
      this.openMobileMenu();
    }
  }

  /**
   * Open mobile menu
   */
  openMobileMenu() {
    if (this.navMenu) {
      this.navMenu.classList.add('is-active');
      this.isMenuOpen = true;
      
      // Add animation class to toggle button
      if (this.navToggle) {
        this.navToggle.classList.add('is-active');
      }
      
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
    }
  }

  /**
   * Close mobile menu
   */
  closeMobileMenu() {
    if (this.navMenu) {
      this.navMenu.classList.remove('is-active');
      this.isMenuOpen = false;
      
      // Remove animation class from toggle button
      if (this.navToggle) {
        this.navToggle.classList.remove('is-active');
      }
      
      // Restore body scroll
      document.body.style.overflow = '';
    }
  }

  /**
   * Set up smooth scrolling for navigation links
   */
  setupSmoothScrolling() {
    this.navLinks.forEach(link => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        
        // Check if it's an internal link (starts with #)
        if (href && href.startsWith('#')) {
          event.preventDefault();
          
          const targetId = href.substring(1);
          const targetElement = document.getElementById(targetId);
          
          if (targetElement) {
            // Close mobile menu if open
            this.closeMobileMenu();
            
            // Calculate offset for fixed header
            const headerHeight = this.header ? this.header.offsetHeight : 0;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = targetPosition - headerHeight - 20; // 20px additional padding
            
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }

  /**
   * Set up active states for navigation links based on scroll position
   */
  setupActiveStates() {
    // Create intersection observer for section visibility
    const sections = document.querySelectorAll('section[id]');
    
    const observerOptions = {
      root: null,
      rootMargin: '-100px 0px -66%',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.updateActiveNavLink(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach(section => {
      observer.observe(section);
    });
  }

  /**
   * Update active navigation link
   * @param {string} activeId - ID of the active section
   */
  updateActiveNavLink(activeId) {
    // Remove active class from all links
    this.navLinks.forEach(link => {
      link.classList.remove('active');
    });

    // Add active class to current link
    const activeLink = document.querySelector(`.nav__link[href="#${activeId}"]`);
    if (activeLink) {
      activeLink.classList.add('active');
    }
  }

  /**
   * Navigate to a specific section
   * @param {string} sectionId - ID of the section to navigate to
   */
  navigateToSection(sectionId) {
    const targetElement = document.getElementById(sectionId);
    
    if (targetElement) {
      const headerHeight = this.header ? this.header.offsetHeight : 0;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = targetPosition - headerHeight - 20;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      this.closeMobileMenu();
    }
  }

  /**
   * Get current active section
   * @returns {string|null} ID of the currently active section
   */
  getCurrentActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const headerHeight = this.header ? this.header.offsetHeight : 0;
    
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= headerHeight + 100 && rect.bottom >= headerHeight + 100) {
        return section.id;
      }
    }
    
    return null;
  }

  /**
   * Add scroll effect to header
   */
  addScrollEffect() {
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      if (this.header) {
        if (scrollTop > 100) {
          this.header.classList.add('scrolled');
        } else {
          this.header.classList.remove('scrolled');
        }
        
        // Hide/show header based on scroll direction
        if (scrollTop > lastScrollTop && scrollTop > 200) {
          this.header.classList.add('header--hidden');
        } else {
          this.header.classList.remove('header--hidden');
        }
      }
      
      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
  }
}