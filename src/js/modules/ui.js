/**
 * UI Controller - Handles UI-related operations
 * Loading states, notifications, and general UI interactions
 */

export class UIController {
  constructor() {
    this.loadingElement = document.getElementById('loading');
    this.notificationContainer = this.createNotificationContainer();
  }

  /**
   * Show loading indicator
   */
  showLoading() {
    if (this.loadingElement) {
      this.loadingElement.style.display = 'flex';
    }
  }

  /**
   * Hide loading indicator
   */
  hideLoading() {
    if (this.loadingElement) {
      this.loadingElement.style.display = 'none';
    }
  }

  /**
   * Create notification container
   */
  createNotificationContainer() {
    let container = document.getElementById('notification-container');
    
    if (!container) {
      container = document.createElement('div');
      container.id = 'notification-container';
      container.className = 'notification-container';
      container.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 10px;
      `;
      document.body.appendChild(container);
    }
    
    return container;
  }

  /**
   * Show notification
   * @param {string} message - The message to display
   * @param {string} type - Type of notification (success, error, info, warning)
   * @param {number} duration - Duration in milliseconds (default: 5000)
   */
  showNotification(message, type = 'info', duration = 5000) {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    // Notification styles
    notification.style.cssText = `
      padding: 12px 16px;
      border-radius: 4px;
      color: white;
      font-weight: 500;
      min-width: 300px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      transform: translateX(100%);
      transition: transform 0.3s ease;
      cursor: pointer;
    `;

    // Set background color based on type
    const colors = {
      success: '#28a745',
      error: '#dc3545',
      warning: '#ffc107',
      info: '#007bff'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Add to container
    this.notificationContainer.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Set up click to dismiss
    notification.addEventListener('click', () => {
      this.removeNotification(notification);
    });
    
    // Auto remove after duration
    setTimeout(() => {
      this.removeNotification(notification);
    }, duration);
  }

  /**
   * Remove notification
   * @param {HTMLElement} notification - The notification element to remove
   */
  removeNotification(notification) {
    if (notification && notification.parentNode) {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }
  }

  /**
   * Toggle element visibility
   * @param {HTMLElement} element - The element to toggle
   * @param {boolean} show - Force show/hide (optional)
   */
  toggleElement(element, show) {
    if (!element) return;
    
    if (show === undefined) {
      show = element.style.display === 'none' || !element.style.display;
    }
    
    element.style.display = show ? 'block' : 'none';
  }

  /**
   * Add CSS class with animation support
   * @param {HTMLElement} element - The element
   * @param {string} className - The class name to add
   */
  addClass(element, className) {
    if (element && !element.classList.contains(className)) {
      element.classList.add(className);
    }
  }

  /**
   * Remove CSS class
   * @param {HTMLElement} element - The element
   * @param {string} className - The class name to remove
   */
  removeClass(element, className) {
    if (element && element.classList.contains(className)) {
      element.classList.remove(className);
    }
  }

  /**
   * Toggle CSS class
   * @param {HTMLElement} element - The element
   * @param {string} className - The class name to toggle
   */
  toggleClass(element, className) {
    if (element) {
      element.classList.toggle(className);
    }
  }

  /**
   * Smooth scroll to element
   * @param {HTMLElement|string} target - Element or selector
   * @param {number} offset - Offset in pixels (default: 0)
   */
  scrollTo(target, offset = 0) {
    const element = typeof target === 'string' ? document.querySelector(target) : target;
    
    if (element) {
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }
}