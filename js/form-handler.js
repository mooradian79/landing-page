/**
 * Form Handler - Email Subscription Form
 * Handles form validation, submission, and user feedback
 * Works with Netlify Forms (primary) and Formspree (fallback)
 */

(function() {
    'use strict';
    
    // Configuration
    const FORM_ID = 'subscribe-form';
    const FORMSPREE_ENDPOINT = null; // Set to Formspree URL if using as fallback: 'https://formspree.io/f/YOUR_FORM_ID'
    
    /**
     * Initialize form handler when DOM is ready
     */
    function init() {
        const form = document.getElementById(FORM_ID);
        
        if (!form) {
            console.warn(`Form with ID "${FORM_ID}" not found`);
            return;
        }
        
        // Attach event listeners
        form.addEventListener('submit', handleSubmit);
        
        // Real-time validation
        const emailInput = form.querySelector('input[type="email"]');
        if (emailInput) {
            emailInput.addEventListener('blur', validateEmail);
            emailInput.addEventListener('input', clearError);
        }
    }
    
    /**
     * Handle form submission
     * @param {Event} event - Submit event
     */
    async function handleSubmit(event) {
        event.preventDefault();
        
        const form = event.target;
        const submitButton = form.querySelector('button[type="submit"]');
        const messageContainer = document.getElementById('form-message');
        
        // Validate form before submission
        if (!validateForm(form)) {
            return;
        }
        
        // Disable submit button to prevent double submission
        submitButton.disabled = true;
        submitButton.textContent = 'Subscribing...';
        
        // Clear previous messages
        clearMessage(messageContainer);
        
        try {
            // Check if Netlify Forms is available (data-netlify attribute present)
            const isNetlifyForm = form.hasAttribute('data-netlify');
            
            if (isNetlifyForm) {
                // Submit to Netlify Forms
                await submitToNetlify(form);
            } else if (FORMSPREE_ENDPOINT) {
                // Fallback to Formspree
                await submitToFormspree(form, FORMSPREE_ENDPOINT);
            } else {
                throw new Error('No form submission endpoint configured');
            }
            
            // Success
            showMessage(messageContainer, 'success', 'Thank you for subscribing! Check your inbox for confirmation.');
            form.reset();
            
            // Track successful subscription (if analytics available)
            trackFormSubmission('subscribe', 'success');
            
        } catch (error) {
            console.error('Form submission error:', error);
            showMessage(messageContainer, 'error', 'Something went wrong. Please try again or contact us directly.');
            
            // Track failed submission
            trackFormSubmission('subscribe', 'error');
            
        } finally {
            // Re-enable submit button
            submitButton.disabled = false;
            submitButton.textContent = 'Subscribe';
        }
    }
    
    /**
     * Submit form to Netlify Forms
     * @param {HTMLFormElement} form - Form element
     * @returns {Promise<Response>}
     */
    async function submitToNetlify(form) {
        const formData = new FormData(form);
        
        const response = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(formData).toString()
        });
        
        if (!response.ok) {
            throw new Error(`Netlify Forms submission failed: ${response.status}`);
        }
        
        return response;
    }
    
    /**
     * Submit form to Formspree (fallback)
     * @param {HTMLFormElement} form - Form element
     * @param {string} endpoint - Formspree endpoint URL
     * @returns {Promise<Response>}
     */
    async function submitToFormspree(form, endpoint) {
        const formData = new FormData(form);
        
        const response = await fetch(endpoint, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error(`Formspree submission failed: ${response.status}`);
        }
        
        return response;
    }
    
    /**
     * Validate entire form
     * @param {HTMLFormElement} form - Form element
     * @returns {boolean} - True if form is valid
     */
    function validateForm(form) {
        let isValid = true;
        
        // Validate email
        const emailInput = form.querySelector('input[type="email"]');
        if (emailInput && !validateEmail({ target: emailInput })) {
            isValid = false;
        }
        
        // Validate consent checkbox
        const consentCheckbox = form.querySelector('input[name="consent"]');
        if (consentCheckbox && !consentCheckbox.checked) {
            showFieldError(consentCheckbox, 'You must agree to receive updates');
            isValid = false;
        }
        
        // Check honeypot (should be empty)
        const honeypot = form.querySelector('input[name="bot-field"]');
        if (honeypot && honeypot.value !== '') {
            // Likely a bot submission
            isValid = false;
        }
        
        return isValid;
    }
    
    /**
     * Validate email field
     * @param {Event} event - Input event
     * @returns {boolean} - True if email is valid
     */
    function validateEmail(event) {
        const input = event.target;
        const email = input.value.trim();
        const errorContainer = document.getElementById('email-error');
        
        // Clear previous error
        clearFieldError(input, errorContainer);
        
        // Check if empty
        if (!email) {
            showFieldError(input, 'Email address is required', errorContainer);
            return false;
        }
        
        // Check email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFieldError(input, 'Please enter a valid email address', errorContainer);
            return false;
        }
        
        return true;
    }
    
    /**
     * Clear error on input
     * @param {Event} event - Input event
     */
    function clearError(event) {
        const input = event.target;
        const errorContainer = input.parentElement.querySelector('.form-error');
        clearFieldError(input, errorContainer);
    }
    
    /**
     * Show field error
     * @param {HTMLElement} input - Input element
     * @param {string} message - Error message
     * @param {HTMLElement} errorContainer - Error message container
     */
    function showFieldError(input, message, errorContainer = null) {
        input.classList.add('form-input--error');
        input.setAttribute('aria-invalid', 'true');
        
        if (errorContainer) {
            errorContainer.textContent = message;
            errorContainer.style.display = 'block';
        }
    }
    
    /**
     * Clear field error
     * @param {HTMLElement} input - Input element
     * @param {HTMLElement} errorContainer - Error message container
     */
    function clearFieldError(input, errorContainer = null) {
        input.classList.remove('form-input--error');
        input.removeAttribute('aria-invalid');
        
        if (errorContainer) {
            errorContainer.textContent = '';
            errorContainer.style.display = 'none';
        }
    }
    
    /**
     * Show form submission message
     * @param {HTMLElement} container - Message container
     * @param {string} type - Message type ('success' or 'error')
     * @param {string} message - Message text
     */
    function showMessage(container, type, message) {
        if (!container) return;
        
        container.textContent = message;
        container.className = `form-message form-message--${type}`;
        container.style.display = 'block';
        
        // Announce to screen readers
        container.setAttribute('role', 'alert');
        
        // Auto-hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                clearMessage(container);
            }, 5000);
        }
    }
    
    /**
     * Clear form message
     * @param {HTMLElement} container - Message container
     */
    function clearMessage(container) {
        if (!container) return;
        
        container.textContent = '';
        container.className = 'form-message';
        container.style.display = 'none';
        container.removeAttribute('role');
    }
    
    /**
     * Track form submission (placeholder for analytics integration)
     * @param {string} formName - Form name
     * @param {string} status - Submission status ('success' or 'error')
     */
    function trackFormSubmission(formName, status) {
        // Integrate with Google Analytics, Plausible, or other analytics
        if (typeof gtag === 'function') {
            gtag('event', 'form_submission', {
                'event_category': 'engagement',
                'event_label': formName,
                'value': status === 'success' ? 1 : 0
            });
        }
        
        if (typeof plausible === 'function') {
            plausible('Form Submission', {
                props: { form: formName, status: status }
            });
        }
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();
