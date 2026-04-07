// cypress/support/commands.js
// Custom Cypress commands shared across all E2E tests

/**
 * cy.registerAndLogin(email, password)
 * Registers a user via the API and stores the token in memory.
 * Faster than UI registration for tests that just need an authenticated state.
 */
Cypress.Commands.add('registerAndLogin', (
  email    = Cypress.env('TEST_EMAIL'),
  password = Cypress.env('TEST_PASSWORD')
) => {
  cy.request({
    method:           'POST',
    url:              `${Cypress.env('API_URL')}/auth/register`,
    body: {
      firstName: Cypress.env('TEST_FIRST') || 'E2E',
      lastName:  Cypress.env('TEST_LAST')  || 'Tester',
      email,
      password,
      role:      'Neurologist'
    },
    failOnStatusCode: false   // allow 409 if already registered
  }).then(res => {
    // If already registered, login instead
    if (res.status === 409) {
      return cy.request({
        method: 'POST',
        url:    `${Cypress.env('API_URL')}/auth/login`,
        body:   { email, password }
      })
    }
    return cy.wrap(res)
  }).then(res => {
    // Store token in Cypress window so the app's Pinia store can pick it up
    // We inject it via window.__cypress_token and the app reads it on mount
    const token = res.body.accessToken
    cy.window().then(win => {
      // Directly set it in sessionStorage so the Vue app's auth store finds it
      win.sessionStorage.setItem('nv_user', JSON.stringify(res.body.user))
    })
    // Store as alias for use in tests
    cy.wrap(token).as('authToken')
  })
})

/**
 * cy.loginViaUI(email, password)
 * Performs a full UI login through the modal.
 */
Cypress.Commands.add('loginViaUI', (
  email    = Cypress.env('TEST_EMAIL'),
  password = Cypress.env('TEST_PASSWORD')
) => {
  cy.get('[data-cy="btn-login"]').click()
  cy.get('[data-cy="input-email"]').type(email)
  cy.get('[data-cy="input-password"]').type(password)
  cy.get('[data-cy="btn-submit"]').click()
  // Wait for redirect to dashboard
  cy.get('[data-cy="dashboard"]', { timeout: 8000 }).should('exist')
})

/**
 * cy.dismissToast()
 * Dismisses any visible toast notification.
 */
Cypress.Commands.add('dismissToast', () => {
  cy.get('.toast-close').first().click({ force: true })
})