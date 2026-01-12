// Realistic Data Generator
// Provides production-ready looking test data with coordinated personas

(function() {
  'use strict';

  // Curated data lists for realistic generation
  const dataLists = {
    firstNames: [
      'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
      'William', 'Barbara', 'David', 'Elizabeth', 'Richard', 'Susan', 'Joseph', 'Jessica',
      'Thomas', 'Sarah', 'Christopher', 'Karen', 'Daniel', 'Lisa', 'Matthew', 'Nancy',
      'Anthony', 'Betty', 'Mark', 'Margaret', 'Donald', 'Sandra', 'Steven', 'Ashley',
      'Andrew', 'Kimberly', 'Paul', 'Emily', 'Joshua', 'Donna', 'Kenneth', 'Michelle',
      'Kevin', 'Carol', 'Brian', 'Amanda', 'George', 'Melissa', 'Timothy', 'Deborah',
      'Ronald', 'Stephanie', 'Jason', 'Dorothy', 'Edward', 'Rebecca', 'Jeffrey', 'Sharon',
      'Ryan', 'Laura', 'Jacob', 'Cynthia', 'Gary', 'Amy', 'Nicholas', 'Kathleen',
      'Eric', 'Angela', 'Jonathan', 'Shirley', 'Stephen', 'Brenda', 'Larry', 'Emma',
      'Justin', 'Anna', 'Scott', 'Pamela', 'Brandon', 'Nicole', 'Benjamin', 'Samantha',
      'Samuel', 'Katherine', 'Raymond', 'Christine', 'Patrick', 'Helen', 'Alexander', 'Debra',
      'Jack', 'Rachel', 'Dennis', 'Carolyn', 'Jerry', 'Janet', 'Tyler', 'Maria'
    ],

    lastNames: [
      'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
      'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas',
      'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White',
      'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young',
      'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
      'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell',
      'Carter', 'Roberts', 'Gomez', 'Phillips', 'Evans', 'Turner', 'Diaz', 'Parker',
      'Cruz', 'Edwards', 'Collins', 'Reyes', 'Stewart', 'Morris', 'Morales', 'Murphy',
      'Cook', 'Rogers', 'Gutierrez', 'Ortiz', 'Morgan', 'Cooper', 'Peterson', 'Bailey',
      'Reed', 'Kelly', 'Howard', 'Ramos', 'Kim', 'Cox', 'Ward', 'Richardson',
      'Watson', 'Brooks', 'Chavez', 'Wood', 'James', 'Bennett', 'Gray', 'Mendoza',
      'Ruiz', 'Hughes', 'Price', 'Alvarez', 'Castillo', 'Sanders', 'Patel', 'Myers'
    ],

    streets: [
      'Main', 'Oak', 'Maple', 'Cedar', 'Elm', 'Washington', 'Lake', 'Hill',
      'Park', 'Walnut', 'Pine', 'Center', 'Church', 'Meadow', 'River', 'Sunset',
      'Franklin', 'Lincoln', 'Madison', 'Jefferson', 'Spring', 'Forest', 'Highland', 'Grove',
      'Willow', 'Ridge', 'Cherry', 'Chestnut', 'Valley', 'Liberty', 'Pearl', 'Academy'
    ],

    streetTypes: ['St', 'Ave', 'Blvd', 'Rd', 'Dr', 'Ln', 'Way', 'Ct', 'Pl', 'Pkwy'],

    cities: [
      'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego',
      'Dallas', 'San Jose', 'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco',
      'Indianapolis', 'Seattle', 'Denver', 'Boston', 'Nashville', 'Portland', 'Las Vegas', 'Detroit',
      'Memphis', 'Louisville', 'Baltimore', 'Milwaukee', 'Albuquerque', 'Tucson', 'Fresno', 'Sacramento',
      'Kansas City', 'Mesa', 'Atlanta', 'Omaha', 'Colorado Springs', 'Raleigh', 'Miami', 'Cleveland',
      'Tulsa', 'Oakland', 'Minneapolis', 'Wichita', 'Arlington', 'Tampa', 'Bakersfield', 'Aurora',
      'Anaheim', 'Honolulu', 'Santa Ana', 'Riverside', 'Corpus Christi', 'Lexington', 'St. Louis', 'Pittsburgh'
    ],

    states: [
      'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
      'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
      'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
      'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
      'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
    ],

    companies: [
      'Tech Solutions', 'Digital Innovations', 'Global Systems', 'Apex Technologies', 'Frontier Corp',
      'Pinnacle Group', 'Summit Enterprises', 'Horizon Industries', 'Nexus Partners', 'Catalyst Inc',
      'Vertex Solutions', 'Quantum Systems', 'Sterling Group', 'Pacific Ventures', 'Atlas Corp',
      'Meridian Technologies', 'Vanguard Solutions', 'Insight Partners', 'Premier Systems', 'Zenith Corp',
      'Cornerstone Group', 'Elevate Industries', 'Foundation Partners', 'Genesis Technologies', 'Integrity Systems'
    ],

    domains: [
      'gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com',
      'protonmail.com', 'aol.com', 'zoho.com', 'mail.com', 'gmx.com'
    ]
  };

  // Current persona for coordinated data
  let currentPersona = null;

  // Generate or get current persona
  function getPersona() {
    if (!currentPersona) {
      currentPersona = generatePersona();
    }
    return currentPersona;
  }

  // Reset persona (called after filling a form)
  function resetPersona() {
    currentPersona = null;
  }

  // Generate a complete persona with coordinated data
  function generatePersona() {
    const firstName = random(dataLists.firstNames);
    const lastName = random(dataLists.lastNames);
    const city = random(dataLists.cities);
    const state = random(dataLists.states);
    const company = random(dataLists.companies);
    const domain = random(dataLists.domains);
    const street = random(dataLists.streets);
    const streetType = random(dataLists.streetTypes);
    const streetNumber = Math.floor(Math.random() * 9000) + 1000;

    // Create coordinated email
    const emailName = `${firstName.toLowerCase()}.${lastName.toLowerCase()}`;
    const email = `${emailName}@${domain}`;

    // Create username
    const username = `${firstName.toLowerCase()}${lastName.charAt(0).toLowerCase()}${Math.floor(Math.random() * 99)}`;

    // Generate realistic phone
    const areaCode = Math.floor(Math.random() * 900) + 200; // 200-999
    const prefix = Math.floor(Math.random() * 900) + 200;   // 200-999
    const lineNumber = Math.floor(Math.random() * 9000) + 1000; // 1000-9999
    const phone = `(${areaCode}) ${prefix}-${lineNumber}`;

    // Generate zip code (rough correlation with state, but random)
    const zip = String(Math.floor(Math.random() * 90000) + 10000);

    return {
      firstName,
      lastName,
      fullName: `${firstName} ${lastName}`,
      email,
      phone,
      username,
      address: `${streetNumber} ${street} ${streetType}`,
      city,
      state,
      zip,
      company,
      website: `https://www.${company.toLowerCase().replace(/\s+/g, '')}.com`,
      password: generatePassword()
    };
  }

  // Generate a secure-looking password
  function generatePassword() {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';
    let password = '';
    password += random('ABCDEFGHIJKLMNOPQRSTUVWXYZ'); // Start with capital
    for (let i = 0; i < 7; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    password += random('0123456789'); // End with number
    return password;
  }

  // Random item from array
  function random(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // Generate date in various formats
  function generateDate() {
    const year = Math.floor(Math.random() * 30) + 1970; // 1970-1999 for DOB
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // Generate year only
  function generateYear() {
    return String(new Date().getFullYear()); // Current year
  }

  // Generate time
  function generateTime() {
    const hour = String(Math.floor(Math.random() * 24)).padStart(2, '0');
    const minute = String(Math.floor(Math.random() * 60)).padStart(2, '0');
    return `${hour}:${minute}`;
  }

  // Main data generators (use persona for consistency)
  window.QuickFillDataGenerator = {
    generators: {
      email: () => getPersona().email,
      name: () => getPersona().fullName,
      firstName: () => getPersona().firstName,
      lastName: () => getPersona().lastName,
      phone: () => getPersona().phone,
      address: () => getPersona().address,
      city: () => getPersona().city,
      state: () => getPersona().state,
      zip: () => getPersona().zip,
      country: () => 'United States',
      company: () => getPersona().company,
      website: () => getPersona().website,
      username: () => getPersona().username,
      password: () => getPersona().password,
      number: () => String(Math.floor(Math.random() * 1000) + 1),
      year: generateYear,
      date: generateDate,
      time: generateTime,
      url: () => `https://www.example.com/${random(['home', 'about', 'contact', 'products', 'services'])}`,
      text: () => {
        const phrases = [
          'This is a test entry',
          'Sample data for testing',
          'Testing the application',
          'Quality assurance data',
          'Demo content for review'
        ];
        return random(phrases);
      }
    },

    resetPersona,

    // For debugging
    getCurrentPersona: getPersona
  };
})();
