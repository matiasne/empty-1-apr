/**
 * Main JavaScript file for the Test application
 * Handles DOM interactions, form submissions, and app initialization
 */

import { UIController } from './modules/ui.js';
import { FormHandler } from './modules/forms.js';
import { NavigationHandler } from './modules/navigation.js';
import { Utils } from './modules/utils.js';

class App {
  constructor() {
    this.ui = new UIController();
    this.forms = new FormHandler();
    this.navigation = new NavigationHandler();
    
    this.init();
  }

  /**
   * Initialize the application
   */
  init() {
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.setupEventListeners();
        this.ui.hideLoading();
      });
    } else {
      this.setupEventListeners();
      this.ui.hideLoading();
    }

    // Log app initialization
    console.info('App initialized successfully');
  }

  /**
   * Set up all event listeners
   */
  setupEventListeners() {
    // Navigation events
    this.navigation.init();
    
    // Form events
    this.forms.init();
    
    // Button events
    this.setupButtonEvents();
    
    // Window events
    this.setupWindowEvents();
  }

  /**
   * Set up button event listeners
   */
  setupButtonEvents() {
    const ctaButton = document.getElementById('cta-button');
    const learnMoreButton = document.getElementById('learn-more');

    if (ctaButton) {
      ctaButton.addEventListener('click', this.handleCTAClick.bind(this));
    }

    if (learnMoreButton) {
      learnMoreButton.addEventListener('click', this.handleLearnMoreClick.bind(this));
    }
  }

  /**
   * Set up window event listeners
   */
  setupWindowEvents() {
    // Handle window resize
    window.addEventListener('resize', Utils.debounce(() => {
      this.handleResize();
    }, 250));

    // Handle scroll for navbar styling
    window.addEventListener('scroll', Utils.throttle(() => {
      this.handleScroll();
    }, 100));
  }

  /**
   * Handle CTA button click
   */
  handleCTAClick(event) {
    event.preventDefault();
    
    this.ui.showLoading();
    
    // Simulate some async operation
    setTimeout(() => {
      this.ui.hideLoading();
      this.ui.showNotification('Welcome! Getting started...', 'success');
      
      // Scroll to contact section
      document.getElementById('contact')?.scrollIntoView({
        behavior: 'smooth'
      });
    }, 1000);
  }

  /**
   * Handle Learn More button click
   */
  handleLearnMoreClick(event) {
    event.preventDefault();
    
    // Scroll to about section
    document.getElementById('about')?.scrollIntoView({
      behavior: 'smooth'
    });
  }

  /**
   * Handle window resize
   */
  handleResize() {
    // Update any responsive elements
    const nav = document.querySelector('.nav__menu');
    if (window.innerWidth > 768 && nav) {
      nav.classList.remove('is-active');
    }
  }

  /**
   * Handle window scroll
   */
  handleScroll() {
    const header = document.querySelector('.header');
    if (header) {
      if (window.scrollY > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }
}

// Initialize the app
const app = new App();

// Export for potential external use
window.App = app;