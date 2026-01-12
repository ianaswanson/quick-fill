// Custom Data Loader
// Loads domain-specific test data from JSON files

(function() {
  'use strict';

  // Cache for loaded data
  let customDataCache = null;
  let currentDomain = window.location.hostname;

  // Load custom data for the current domain
  async function loadCustomData() {
    // Check if already loaded
    if (customDataCache !== null) {
      return customDataCache;
    }

    try {
      // Try to fetch domain-specific data from .well-known endpoint
      const wellKnownUrl = `${window.location.origin}/.well-known/quick-fill-data.json`;
      const response = await fetch(wellKnownUrl, {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        },
        cache: 'no-cache'
      });

      if (response.ok) {
        const data = await response.json();

        // Validate the data structure
        if (validateDataSchema(data)) {
          customDataCache = data;
          console.log('Quick Fill: Loaded custom data from', wellKnownUrl);
          return data;
        } else {
          console.warn('Quick Fill: Invalid data schema in custom JSON');
        }
      }
    } catch (error) {
      // Silently fail - this is expected when no custom data exists
      console.debug('Quick Fill: No custom data found for', currentDomain);
    }

    // No custom data available
    customDataCache = false;
    return null;
  }

  // Validate the data schema
  function validateDataSchema(data) {
    if (!data || typeof data !== 'object') {
      return false;
    }

    // Check version
    if (!data.version) {
      console.warn('Quick Fill: Custom data missing version field');
      return false;
    }

    // Validate personas if present
    if (data.personas) {
      if (!Array.isArray(data.personas)) {
        console.warn('Quick Fill: personas must be an array');
        return false;
      }

      // Check that personas have required fields
      for (const persona of data.personas) {
        if (typeof persona !== 'object') {
          console.warn('Quick Fill: Invalid persona object');
          return false;
        }
      }
    }

    // Validate fieldMappings if present
    if (data.fieldMappings) {
      if (typeof data.fieldMappings !== 'object') {
        console.warn('Quick Fill: fieldMappings must be an object');
        return false;
      }

      // Check that each mapping is an array
      for (const [key, values] of Object.entries(data.fieldMappings)) {
        if (!Array.isArray(values)) {
          console.warn(`Quick Fill: fieldMappings.${key} must be an array`);
          return false;
        }
      }
    }

    return true;
  }

  // Get a random persona from custom data
  function getRandomPersona(customData) {
    if (!customData || !customData.personas || customData.personas.length === 0) {
      return null;
    }

    const persona = customData.personas[Math.floor(Math.random() * customData.personas.length)];
    return persona;
  }

  // Get value for a specific field from custom data
  function getCustomFieldValue(customData, fieldType, fieldAttributes) {
    if (!customData) {
      return null;
    }

    // Check field mappings first (highest priority)
    if (customData.fieldMappings) {
      // Try exact match on field name, id, or type
      const fieldName = fieldAttributes.name || fieldAttributes.id || fieldType;

      for (const [mappingKey, values] of Object.entries(customData.fieldMappings)) {
        // Check if mapping key matches field name (case insensitive)
        if (fieldName.toLowerCase().includes(mappingKey.toLowerCase()) ||
            mappingKey.toLowerCase().includes(fieldName.toLowerCase())) {
          return values[Math.floor(Math.random() * values.length)];
        }
      }
    }

    return null;
  }

  // Get persona field value
  function getPersonaFieldValue(persona, fieldType) {
    if (!persona) {
      return null;
    }

    // Standard field mappings
    const fieldMap = {
      email: 'email',
      name: 'name',
      firstName: 'firstName',
      lastName: 'lastName',
      phone: 'phone',
      address: 'address',
      city: 'city',
      state: 'state',
      zip: 'zip',
      country: 'country',
      company: 'company',
      website: 'website',
      username: 'username',
      password: 'password'
    };

    const personaKey = fieldMap[fieldType];
    if (personaKey && persona[personaKey]) {
      return persona[personaKey];
    }

    // Check custom fields
    if (persona.custom && typeof persona.custom === 'object') {
      // Try to find a matching custom field
      for (const [key, value] of Object.entries(persona.custom)) {
        if (key.toLowerCase().includes(fieldType.toLowerCase())) {
          return value;
        }
      }
    }

    return null;
  }

  // Public API
  window.QuickFillDataLoader = {
    loadCustomData,
    getRandomPersona,
    getCustomFieldValue,
    getPersonaFieldValue,
    clearCache: () => {
      customDataCache = null;
    },
    getCurrentDomain: () => currentDomain
  };
})();
