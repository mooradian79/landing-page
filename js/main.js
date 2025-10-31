/**
 * Main JavaScript - Content Loading & Page Initialization
 * Handles dynamic content population from content.json and smooth scrolling
 */

(function() {
    'use strict';
    
    // Configuration
    const CONTENT_JSON_PATH = 'assets/content.json';
    
    /**
     * Initialize the application when DOM is fully loaded
     */
    function init() {
        loadContent();
        initSmoothScrolling();
        updateCopyrightYear();
    }
    
    /**
     * Load content from JSON and populate the page
     */
    async function loadContent() {
        try {
            const response = await fetch(CONTENT_JSON_PATH);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const content = await response.json();
            populatePage(content);
            
        } catch (error) {
            console.error('Failed to load content:', error);
            // Fallback: Page will display with hardcoded HTML content
        }
    }
    
    /**
     * Populate page elements with content from JSON
     * @param {Object} content - Content object from content.json
     */
    function populatePage(content) {
        // Update document title
        if (content.site?.title) {
            document.title = content.site.title;
        }
        
        // Update meta description
        updateMetaTag('description', content.site?.description);
        updateMetaTag('og:title', content.site?.title);
        updateMetaTag('og:description', content.site?.description);
        updateMetaTag('twitter:title', content.site?.title);
        updateMetaTag('twitter:description', content.site?.description);
        
        // Update Hero Section
        if (content.hero) {
            updateElement('.hero__headline', content.hero.headline);
            updateElement('.hero__subheadline', content.hero.subheadline);
            updateElementAttribute('.hero__cta', 'textContent', content.hero.ctaText);
            updateElementAttribute('.hero__cta', 'href', content.hero.ctaLink);
        }
        
        // Update About Section
        if (content.agent) {
            updateElement('.about__bio p', content.agent.bio);
            
            // Update agent name and title (for structured data)
            if (content.agent.name) {
                const nameElement = document.querySelector('[itemprop="name"]');
                if (nameElement) nameElement.textContent = content.agent.name;
            }
            
            if (content.agent.title) {
                const titleElement = document.querySelector('[itemprop="jobTitle"]');
                if (titleElement) titleElement.textContent = content.agent.title;
            }
            
            // Update agent photo with fallback handling
            const photoElement = document.querySelector('.about__photo');
            if (photoElement) {
                if (content.agent.photo) {
                    photoElement.src = content.agent.photo;
                    photoElement.alt = `${content.agent.name || 'Professional'} - ${content.agent.title || 'Commercial Real Estate Specialist'}`;
                    
                    // Handle image load error - fallback to SVG placeholder
                    photoElement.onerror = function() {
                        console.warn('Failed to load agent photo, using placeholder');
                        this.src = 'assets/images/agent-photo.svg';
                        this.onerror = null; // Prevent infinite loop
                    };
                } else {
                    // No photo specified, use placeholder
                    photoElement.src = 'assets/images/agent-photo.svg';
                    photoElement.alt = 'Professional headshot';
                }
            }
            
            // Update credentials list with itemprop
            if (content.agent.credentials && Array.isArray(content.agent.credentials)) {
                const credentialsList = document.querySelector('.about__credentials');
                if (credentialsList) {
                    credentialsList.innerHTML = content.agent.credentials
                        .map(credential => `<li itemprop="hasCredential">${escapeHtml(credential)}</li>`)
                        .join('');
                }
            }
        }
        
        // Update Contact Section
        if (content.contact) {
            // Phone
            const phoneLink = document.querySelector('.contact__method a[href^="tel"]');
            if (phoneLink && content.contact.phone) {
                phoneLink.href = `tel:${content.contact.phone.replace(/\D/g, '')}`;
                phoneLink.textContent = content.contact.phone;
            }
            
            // Email
            const emailLink = document.querySelector('.contact__method a[href^="mailto"]');
            if (emailLink && content.contact.email) {
                emailLink.href = `mailto:${content.contact.email}`;
                emailLink.textContent = content.contact.email;
            }
            
            // Address
            const addressText = document.querySelector('.contact__text');
            if (addressText && content.contact.address) {
                const addr = content.contact.address;
                addressText.innerHTML = `${escapeHtml(addr.street)}<br>${escapeHtml(addr.city)}, ${escapeHtml(addr.state)} ${escapeHtml(addr.zip)}`;
            }
            
            // Social links
            if (content.contact.social) {
                const socialLink = document.querySelector('.social-link');
                if (socialLink && content.contact.social.linkedin) {
                    socialLink.href = content.contact.social.linkedin;
                }
            }
        }
        
        // Update Subscribe Section
        if (content.subscribe) {
            updateElement('.subscribe__description', content.subscribe.description);
            updateElement('.subscribe__privacy', content.subscribe.privacyNote);
            updateElementAttribute('.subscribe__form button[type="submit"]', 'textContent', content.subscribe.buttonText);
        }
        
        // Update Footer
        if (content.footer) {
            const year = new Date().getFullYear();
            updateElement('.footer__copyright', content.footer.copyright.replace('{year}', year));
            updateElement('.footer__license', content.footer.license);
        }
        
        // Apply custom colors if provided
        if (content.site?.colors) {
            applyCustomColors(content.site.colors);
        }
    }
    
    /**
     * Update a meta tag's content
     * @param {string} name - Meta tag name or property
     * @param {string} content - New content value
     */
    function updateMetaTag(name, content) {
        if (!content) return;
        
        let metaTag = document.querySelector(`meta[name="${name}"]`) || 
                      document.querySelector(`meta[property="${name}"]`);
        
        if (metaTag) {
            metaTag.setAttribute('content', content);
        }
    }
    
    /**
     * Update a single element's text content
     * @param {string} selector - CSS selector
     * @param {string} content - New content
     */
    function updateElement(selector, content) {
        if (!content) return;
        
        const element = document.querySelector(selector);
        if (element) {
            element.textContent = content;
        }
    }
    
    /**
     * Update an element's attribute
     * @param {string} selector - CSS selector
     * @param {string} attribute - Attribute name
     * @param {string} value - New value
     */
    function updateElementAttribute(selector, attribute, value) {
        if (!value) return;
        
        const element = document.querySelector(selector);
        if (element) {
            if (attribute === 'textContent') {
                element.textContent = value;
            } else {
                element.setAttribute(attribute, value);
            }
        }
    }
    
    /**
     * Apply custom color scheme from content.json
     * @param {Object} colors - Color configuration object
     */
    function applyCustomColors(colors) {
        const root = document.documentElement;
        
        if (colors.primary) root.style.setProperty('--color-bg-primary', colors.primary);
        if (colors.accent) root.style.setProperty('--color-accent', colors.accent);
        if (colors.text) root.style.setProperty('--color-text-primary', colors.text);
    }
    
    /**
     * Initialize smooth scrolling for anchor links
     */
    function initSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                
                // Skip if it's just "#" or empty
                if (!targetId || targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Update URL without jumping
                    if (history.pushState) {
                        history.pushState(null, null, targetId);
                    }
                    
                    // Set focus for accessibility
                    targetElement.focus({ preventScroll: true });
                }
            });
        });
    }
    
    /**
     * Update copyright year in footer
     */
    function updateCopyrightYear() {
        const copyrightElement = document.querySelector('.footer__copyright');
        if (copyrightElement) {
            const currentYear = new Date().getFullYear();
            copyrightElement.textContent = copyrightElement.textContent.replace(
                /\d{4}/,
                currentYear.toString()
            );
        }
    }
    
    /**
     * Escape HTML to prevent XSS
     * @param {string} text - Text to escape
     * @returns {string} - Escaped text
     */
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();
