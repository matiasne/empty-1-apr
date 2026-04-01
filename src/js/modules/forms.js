/**
 * Form Handler - Manages form submissions and validation
 */

export class FormHandler {
  constructor() {
    this.forms = new Map();
  }

  /**
   * Initialize form handling
   */
  init() {
    this.setupContactForm();
  }

  /**
   * Set up contact form
   */
  setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
      this.registerForm('contact', contactForm, {
        onSubmit: this.handleContactSubmit.bind(this),
        validation: {
          name: {
            required: true,
            minLength: 2
          },
          email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
          },
          message: {
            required: true,
            minLength: 10
          }
        }
      });
    }
  }

  /**
   * Register a form for handling
   * @param {string} formId - Unique identifier for the form
   * @param {HTMLElement} formElement - The form element
   * @param {Object} options - Configuration options
   */
  registerForm(formId, formElement, options = {}) {
    if (!formElement) return;

    const formConfig = {
      element: formElement,
      validation: options.validation || {},
      onSubmit: options.onSubmit || this.defaultSubmitHandler.bind(this),
      onValidate: options.onValidate || this.defaultValidationHandler.bind(this)
    };

    this.forms.set(formId, formConfig);

    // Add event listeners
    formElement.addEventListener('submit', (event) => {
      event.preventDefault();
      this.handleFormSubmit(formId, event);
    });

    // Add real-time validation
    const inputs = formElement.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        this.validateField(formId, input.name, input.value);
      });
      
      input.addEventListener('input', () => {
        this.clearFieldError(input);
      });
    });
  }

  /**
   * Handle form submission
   * @param {string} formId - The form identifier
   * @param {Event} event - The submit event
   */
  async handleFormSubmit(formId, event) {
    const formConfig = this.forms.get(formId);
    if (!formConfig) return;

    const formData = this.getFormData(formConfig.element);
    const validationResult = this.validateForm(formId, formData);

    if (!validationResult.isValid) {
      this.displayValidationErrors(formConfig.element, validationResult.errors);
      return;
    }

    // Clear any previous errors
    this.clearFormErrors(formConfig.element);

    try {
      await formConfig.onSubmit(formData, formConfig.element);
    } catch (error) {
      console.error('Form submission error:', error);
      this.showFormError(formConfig.element, 'An error occurred. Please try again.');
    }
  }

  /**
   * Get form data as an object
   * @param {HTMLElement} form - The form element
   * @returns {Object} Form data
   */
  getFormData(form) {
    const formData = new FormData(form);
    const data = {};
    
    for (const [key, value] of formData.entries()) {
      data[key] = value;
    }
    
    return data;
  }

  /**
   * Validate entire form
   * @param {string} formId - The form identifier
   * @param {Object} data - Form data to validate
   * @returns {Object} Validation result
   */
  validateForm(formId, data) {
    const formConfig = this.forms.get(formId);
    if (!formConfig) {
      return { isValid: false, errors: { general: 'Form configuration not found' } };
    }

    const errors = {};
    let isValid = true;

    // Validate each field
    Object.entries(formConfig.validation).forEach(([fieldName, rules]) => {
      const fieldValue = data[fieldName];
      const fieldErrors = this.validateField(formId, fieldName, fieldValue);
      
      if (fieldErrors.length > 0) {
        errors[fieldName] = fieldErrors;
        isValid = false;
      }
    });

    return { isValid, errors };
  }

  /**
   * Validate a single field
   * @param {string} formId - The form identifier
   * @param {string} fieldName - The field name
   * @param {string} value - The field value
   * @returns {Array} Array of error messages
   */
  validateField(formId, fieldName, value) {
    const formConfig = this.forms.get(formId);
    if (!formConfig || !formConfig.validation[fieldName]) {
      return [];
    }

    const rules = formConfig.validation[fieldName];
    const errors = [];

    // Required validation
    if (rules.required && (!value || value.trim() === '')) {
      errors.push(`${this.getFieldLabel(fieldName)} is required`);
      return errors; // Return early if required field is empty
    }

    // Skip other validations if field is empty and not required
    if (!value || value.trim() === '') {
      return errors;
    }

    // Min length validation
    if (rules.minLength && value.length < rules.minLength) {
      errors.push(`${this.getFieldLabel(fieldName)} must be at least ${rules.minLength} characters`);
    }

    // Max length validation
    if (rules.maxLength && value.length > rules.maxLength) {
      errors.push(`${this.getFieldLabel(fieldName)} must be no more than ${rules.maxLength} characters`);
    }

    // Pattern validation
    if (rules.pattern && !rules.pattern.test(value)) {
      errors.push(`${this.getFieldLabel(fieldName)} format is invalid`);
    }

    return errors;
  }

  /**
   * Get user-friendly field label
   * @param {string} fieldName - The field name
   * @returns {string} User-friendly label
   */
  getFieldLabel(fieldName) {
    const labels = {
      name: 'Name',
      email: 'Email',
      message: 'Message',
      phone: 'Phone',
      subject: 'Subject'
    };
    
    return labels[fieldName] || fieldName.charAt(0).toUpperCase() + fieldName.slice(1);
  }

  /**
   * Display validation errors on the form
   * @param {HTMLElement} form - The form element
   * @param {Object} errors - Error object
   */
  displayValidationErrors(form, errors) {
    Object.entries(errors).forEach(([fieldName, fieldErrors]) => {
      const field = form.querySelector(`[name="${fieldName}"]`);
      if (field && fieldErrors.length > 0) {
        this.showFieldError(field, fieldErrors[0]);
      }
    });
  }

  /**
   * Show error for a specific field
   * @param {HTMLElement} field - The field element
   * @param {string} message - Error message
   */
  showFieldError(field, message) {
    this.clearFieldError(field);
    
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.cssText = `
      color: #dc3545;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    `;
    
    field.parentNode.appendChild(errorElement);
    field.style.borderColor = '#dc3545';
  }

  /**
   * Clear error for a specific field
   * @param {HTMLElement} field - The field element
   */
  clearFieldError(field) {
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
      errorElement.remove();
    }
    field.style.borderColor = '';
  }

  /**
   * Clear all form errors
   * @param {HTMLElement} form - The form element
   */
  clearFormErrors(form) {
    const errorElements = form.querySelectorAll('.field-error, .form-error');
    errorElements.forEach(error => error.remove());
    
    const fields = form.querySelectorAll('input, textarea, select');
    fields.forEach(field => {
      field.style.borderColor = '';
    });
  }

  /**
   * Show general form error
   * @param {HTMLElement} form - The form element
   * @param {string} message - Error message
   */
  showFormError(form, message) {
    const errorElement = document.createElement('div');
    errorElement.className = 'form-error';
    errorElement.textContent = message;
    errorElement.style.cssText = `
      color: #dc3545;
      background-color: #f8d7da;
      border: 1px solid #f5c6cb;
      padding: 0.75rem;
      border-radius: 0.375rem;
      margin-bottom: 1rem;
    `;
    
    form.insertBefore(errorElement, form.firstChild);
  }

  /**
   * Handle contact form submission
   * @param {Object} data - Form data
   * @param {HTMLElement} form - Form element
   */
  async handleContactSubmit(data, form) {
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    try {
      // Simulate API call
      await this.simulateAPICall(data);
      
      // Show success message
      this.showSuccessMessage(form, 'Message sent successfully! We\'ll get back to you soon.');
      
      // Reset form
      form.reset();
      
    } catch (error) {
      throw error;
    } finally {
      // Restore button state
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }
  }

  /**
   * Show success message
   * @param {HTMLElement} form - Form element
   * @param {string} message - Success message
   */
  showSuccessMessage(form, message) {
    const successElement = document.createElement('div');
    successElement.className = 'form-success';
    successElement.textContent = message;
    successElement.style.cssText = `
      color: #155724;
      background-color: #d4edda;
      border: 1px solid #c3e6cb;
      padding: 0.75rem;
      border-radius: 0.375rem;
      margin-bottom: 1rem;
    `;
    
    form.insertBefore(successElement, form.firstChild);
    
    // Remove after 5 seconds
    setTimeout(() => {
      successElement.remove();
    }, 5000);
  }

  /**
   * Simulate API call
   * @param {Object} data - Data to send
   * @returns {Promise} Promise that resolves after delay
   */
  simulateAPICall(data) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate random success/failure for demo
        if (Math.random() > 0.1) {
          resolve({ success: true, data });
        } else {
          reject(new Error('Network error'));
        }
      }, 1500);
    });
  }

  /**
   * Default submit handler
   * @param {Object} data - Form data
   * @param {HTMLElement} form - Form element
   */
  defaultSubmitHandler(data, form) {
    console.log('Form submitted:', data);
  }

  /**
   * Default validation handler
   * @param {Object} data - Form data
   * @returns {Object} Validation result
   */
  defaultValidationHandler(data) {
    return { isValid: true, errors: {} };
  }
}