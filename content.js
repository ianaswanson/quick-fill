// Quick Fill Content Script
// Intelligently fills form fields with test data

(async function() {
  'use strict';

  // Load custom data if available
  let customData = null;
  let currentPersona = null;
  let config = {
    skipCheckboxes: false,
    defaultYear: null
  };

  try {
    customData = await window.QuickFillDataLoader.loadCustomData();
    if (customData) {
      currentPersona = window.QuickFillDataLoader.getRandomPersona(customData);
      // Load configuration if available
      if (customData.config) {
        config = { ...config, ...customData.config };
      }
      console.log('Quick Fill: Using custom data for', window.location.hostname, 'Config:', config);
    }
  } catch (error) {
    console.warn('Quick Fill: Error loading custom data', error);
  }

  // Get value from custom data or fall back to realistic generator
  function getFieldValue(fieldType, fieldAttributes) {
    // Override year if config specifies defaultYear
    if (fieldType === 'year' && config.defaultYear) {
      return config.defaultYear;
    }

    // Try custom field mapping first
    if (customData) {
      const customValue = window.QuickFillDataLoader.getCustomFieldValue(customData, fieldType, fieldAttributes);
      if (customValue !== null) {
        return customValue;
      }

      // Try persona field
      if (currentPersona) {
        const personaValue = window.QuickFillDataLoader.getPersonaFieldValue(currentPersona, fieldType);
        if (personaValue !== null) {
          return personaValue;
        }
      }
    }

    // Fall back to realistic data generator
    const generator = window.QuickFillDataGenerator.generators[fieldType];
    if (generator) {
      return generator();
    }

    // Final fallback
    return window.QuickFillDataGenerator.generators.text();
  }

  // Field type detection patterns
  const patterns = {
    email: /email|e-mail/i,
    firstName: /first.*name|fname|given.*name/i,
    lastName: /last.*name|lname|surname|family.*name/i,
    name: /^name$|full.*name|your.*name|contact.*name|person.*name|lobbyist.*name/i,
    phone: /phone|mobile|tel/i,
    address: /address|street/i,
    city: /city|town/i,
    state: /state|province|region/i,
    zip: /zip|postal.*code|postcode/i,
    country: /country/i,
    company: /company|organization|organisation/i,
    website: /website|site|homepage/i,
    username: /username|user.*name|login/i,
    password: /password|passwd|pwd/i,
    year: /year|yyyy/i,
    date: /date|dob|birth/i,
    time: /time/i,
    url: /url|link/i
  };

  // Detect field type based on various attributes
  function detectFieldType(element) {
    const name = element.name || '';
    const id = element.id || '';
    const placeholder = element.placeholder || '';
    const label = findLabel(element);
    const type = element.type || '';

    // Combine all text for pattern matching
    const searchText = `${name} ${id} ${placeholder} ${label}`.toLowerCase();

    // Check HTML5 input types first (but allow pattern override for number types)
    if (type === 'email') return 'email';
    if (type === 'tel') return 'phone';
    if (type === 'url') return 'url';
    if (type === 'date') return 'date';
    if (type === 'time') return 'time';

    // Pattern matching for field type detection
    for (const [fieldType, pattern] of Object.entries(patterns)) {
      if (pattern.test(searchText)) {
        return fieldType;
      }
    }

    // Fall back to HTML5 type if no pattern matched
    if (type === 'number') return 'number';

    return 'text';
  }

  // Find associated label for an input
  function findLabel(element) {
    // Check for label with 'for' attribute
    if (element.id) {
      const label = document.querySelector(`label[for="${element.id}"]`);
      if (label) return label.textContent;
    }

    // Check for parent label
    const parentLabel = element.closest('label');
    if (parentLabel) return parentLabel.textContent;

    // Check for nearby label
    const prevLabel = element.previousElementSibling;
    if (prevLabel && prevLabel.tagName === 'LABEL') {
      return prevLabel.textContent;
    }

    return '';
  }

  // Check if element is visible
  function isVisible(element) {
    return element.offsetWidth > 0 &&
           element.offsetHeight > 0 &&
           window.getComputedStyle(element).display !== 'none' &&
           window.getComputedStyle(element).visibility !== 'hidden';
  }

  // Fill a text input or textarea
  function fillTextInput(element, value) {
    element.value = value;

    // Trigger events to ensure framework/validation updates
    element.dispatchEvent(new Event('input', { bubbles: true }));
    element.dispatchEvent(new Event('change', { bubbles: true }));
    element.dispatchEvent(new Event('blur', { bubbles: true }));
  }

  // Fill a select dropdown
  function fillSelect(element) {
    // Pick the first non-empty option
    const options = Array.from(element.options);
    const validOption = options.find(opt => opt.value && opt.value !== '');

    if (validOption) {
      element.value = validOption.value;
      element.dispatchEvent(new Event('change', { bubbles: true }));
    } else if (options.length > 1) {
      // If no valid option, pick the second one (skip placeholder)
      element.selectedIndex = 1;
      element.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  // Fill a checkbox
  function fillCheckbox(element) {
    if (!element.checked) {
      element.checked = true;
      element.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  // Fill a radio button
  function fillRadio(element) {
    if (!element.checked) {
      element.checked = true;
      element.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  // Main fill function
  function quickFillForm() {
    let filledCount = 0;

    // Find all form elements
    const inputs = document.querySelectorAll('input, textarea, select');

    inputs.forEach(element => {
      // Skip if not visible or disabled
      if (!isVisible(element) || element.disabled || element.readOnly) {
        return;
      }

      const tagName = element.tagName.toLowerCase();
      const type = (element.type || 'text').toLowerCase();

      try {
        if (tagName === 'select') {
          fillSelect(element);
          filledCount++;
        } else if (type === 'checkbox') {
          // Skip checkboxes if config says so
          if (!config.skipCheckboxes) {
            fillCheckbox(element);
            filledCount++;
          }
        } else if (type === 'radio') {
          // Only fill first radio in a group
          const radioGroup = document.querySelectorAll(`input[name="${element.name}"]`);
          if (radioGroup[0] === element) {
            fillRadio(element);
            filledCount++;
          }
        } else if (type === 'file') {
          // Skip file inputs for now
          return;
        } else if (['text', 'email', 'tel', 'url', 'number', 'date', 'time', 'password', 'search'].includes(type) || tagName === 'textarea') {
          // Detect field type and fill with appropriate data
          const fieldType = detectFieldType(element);
          const fieldAttributes = {
            name: element.name,
            id: element.id,
            type: element.type
          };
          const value = getFieldValue(fieldType, fieldAttributes);
          fillTextInput(element, value);
          filledCount++;
        }
      } catch (error) {
        console.warn('Quick Fill: Error filling field', element, error);
      }
    });

    // Reset persona after filling (so next click gets fresh data if needed)
    if (!customData) {
      window.QuickFillDataGenerator.resetPersona();
    }

    // Show notification
    const dataSource = customData ? ' (using custom data)' : '';
    showNotification(`Quick Fill: ${filledCount} field${filledCount !== 1 ? 's' : ''} filled${dataSource}`);
  }

  // Show temporary notification
  function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #4CAF50;
      color: white;
      padding: 16px 24px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 14px;
      font-weight: 500;
      z-index: 999999;
      animation: slideIn 0.3s ease-out;
    `;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.animation = 'slideIn 0.3s ease-out reverse';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  // Run the fill function
  quickFillForm();
})();
