// cypress.config.js — root of frontend/
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    // The running Vue dev server
    baseUrl:          'http://localhost:5173',
    specPattern:      'cypress/e2e/**/*.cy.js',
    supportFile:      'cypress/support/commands.js',
    fixturesFolder:   'cypress/fixtures',
    viewportWidth:    1280,
    viewportHeight:   800,
    defaultCommandTimeout: 10000,
    requestTimeout:   15000,
    responseTimeout:  15000,
    video:            false,   // set to true to record test runs
    screenshotOnRunFailure: true,
    screenshotsFolder: 'cypress/screenshots',

    env: {
      // Override in cypress.env.json (git-ignored) for real credentials
      TEST_EMAIL:    'e2e.test@neurovision.test',
      TEST_PASSWORD: 'E2ETestPass123',
      TEST_FIRST:    'E2E',
      TEST_LAST:     'Tester',
      API_URL:       'http://localhost:3000/api'
    }
  }
})