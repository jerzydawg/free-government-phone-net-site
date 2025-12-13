/**
 * Deep Routing Test Suite
 * Tests all URL patterns to identify routing issues
 */

const testCases = [
  // State subdomain root - should show state page
  {
    name: 'State subdomain root',
    url: 'https://oregon.free-government-phone.net/',
    expectedStatus: 200,
    expectedContent: 'Oregon',
    expectedH1: 'Free Government Phone',
    shouldNotContain: '/or/salem/'
  },
  
  // City pages - new format - should show city page
  {
    name: 'City page - Salem OR (new format)',
    url: 'https://oregon.free-government-phone.net/salem-or.php',
    expectedStatus: 200,
    expectedContent: 'Salem',
    expectedH1: 'Salem Free Government Phone',
    shouldNotContain: 'Oregon Free Government Phone'
  },
  
  {
    name: 'City page - Los Angeles CA (new format)',
    url: 'https://california.free-government-phone.net/los-angeles-ca.php',
    expectedStatus: 200,
    expectedContent: 'Los Angeles',
    expectedH1: 'Los Angeles Free Government Phone',
    shouldNotContain: 'California Free Government Phone'
  },
  
  // Old format - should redirect to new format
  {
    name: 'Old format - should redirect',
    url: 'https://oregon.free-government-phone.net/or/salem/',
    expectedStatus: 301,
    expectedRedirect: 'salem-or.php',
    shouldNotContain: null
  },
  
  // Invalid URLs - should 404
  {
    name: 'Invalid city',
    url: 'https://oregon.free-government-phone.net/invalid-city-or.php',
    expectedStatus: 404,
    expectedContent: null,
    shouldNotContain: null
  },
  
  {
    name: 'Wrong state abbreviation',
    url: 'https://oregon.free-government-phone.net/salem-ca.php',
    expectedStatus: 404,
    expectedContent: null,
    shouldNotContain: null
  }
];

console.log('=== DEEP ROUTING TEST SUITE ===\n');
console.log(`Testing ${testCases.length} URL patterns...\n`);

// Note: This is a test plan - actual execution would require HTTP requests
// For now, we'll document what needs to be tested

testCases.forEach((testCase, index) => {
  console.log(`${index + 1}. ${testCase.name}`);
  console.log(`   URL: ${testCase.url}`);
  console.log(`   Expected Status: ${testCase.expectedStatus}`);
  if (testCase.expectedRedirect) {
    console.log(`   Expected Redirect: ${testCase.expectedRedirect}`);
  }
  if (testCase.expectedContent) {
    console.log(`   Should contain: ${testCase.expectedContent}`);
  }
  if (testCase.shouldNotContain) {
    console.log(`   Should NOT contain: ${testCase.shouldNotContain}`);
  }
  console.log('');
});

console.log('\n=== ROUTING ISSUES TO FIX ===\n');
console.log('1. [...all].astro - City URL routing logic');
console.log('2. index.astro - State subdomain routing');
console.log('3. Add redirects for old format URLs');
console.log('4. Fix all internal links');
console.log('5. Update sitemaps');

