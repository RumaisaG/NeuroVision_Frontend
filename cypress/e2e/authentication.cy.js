

describe('Authentication — End-to-End User Journeys', () => {

  // Use a unique email per test run to avoid conflicts with real data
  const timestamp = Date.now()
  const testEmail = `e2e.${timestamp}@neurovision.test`
  const testPass  = 'E2ETestPass123'

  // ── TC-E2E-01 
  it('TC-E2E-01: landing page loads with correct title and CTA buttons', () => {
    cy.visit('/')
    cy.contains('NeuroVision').should('be.visible')
    cy.contains('Detect').should('be.visible')
    cy.get('button').contains('Get started').should('be.visible')
    cy.get('button').contains('Log in').should('be.visible')
  })

  //  TC-E2E-02 
  it('TC-E2E-02: clicking Get Started opens the registration modal', () => {
    cy.visit('/')
    cy.get('button').contains('Get started').click()
    cy.contains('Create account').should('be.visible')
    cy.get('input[type="email"]').should('be.visible')
    cy.get('input[type="password"]').first().should('be.visible')
  })

  //  TC-E2E-03 
it('TC-E2E-03: registration form validates empty submission', () => {
  cy.visit('/')

  cy.contains('Get started').click()

  cy.contains('Create account', { timeout: 8000 }).should('be.visible')

  cy.contains('Create account')
    .parents('.modal-form-side')
    .within(() => {
      cy.get('.btn-submit').click()
    })

  cy.url().should('not.contain', 'dashboard')
})

  // ── TC-E2E-04 
  it('TC-E2E-04: successful registration redirects to dashboard and shows welcome toast', () => {
    cy.visit('/')
    cy.get('button').contains('Get started').click()

    // Fill registration form
    cy.get('input[placeholder="John"]').type('E2E')
    cy.get('input[placeholder="Doe"]').type('Tester')
    cy.get('input[type="email"]').type(testEmail)
    cy.get('select').select('Neurologist')
    cy.get('input[placeholder="Min. 8 characters"]').type(testPass)
    cy.get('input[placeholder="Repeat password"]').type(testPass)

    cy.get('.btn-submit').click()

    // Should redirect to dashboard
    cy.contains('MRI Scanner', { timeout: 8000 }).should('be.visible')

    // Welcome toast should appear
    cy.contains('Account created', { timeout: 5000 }).should('be.visible')
  })

  // ── TC-E2E-05 
  it('TC-E2E-05: logout redirects to landing page and shows toast', () => {
    // Register first
    cy.request({
      method: 'POST', failOnStatusCode: false,
      url:    `${Cypress.env('API_URL')}/auth/register`,
      body:   { firstName:'E2E', lastName:'Out', email:testEmail, password:testPass, role:'Neurologist' }
    })

    cy.visit('/')
    // Login via API for speed, then trigger logout via UI
    cy.get('button').contains('Log in').click()
    cy.get('input[placeholder="doctor@hospital.com"]').type(testEmail)
    cy.get('input[placeholder="••••••••"]').type(testPass)
    cy.get('.btn-submit').click()
    cy.contains('MRI Scanner', { timeout: 8000 }).should('be.visible')

    // Click logout
    cy.get('button').contains('Log out').click()

    // Should return to landing
    cy.contains('Detect', { timeout: 5000 }).should('be.visible')
    cy.contains('signed out', { timeout: 5000 }).should('be.visible')
  })

  // ── TC-E2E-06 
  it('TC-E2E-06: login with wrong password shows inline error in modal', () => {
    cy.visit('/')
    cy.get('button').contains('Log in').click()
    cy.get('input[placeholder="doctor@hospital.com"]').type(testEmail)
    cy.get('input[placeholder="••••••••"]').type('WrongPassword999')
    cy.get('.btn-submit').click()

    // Inline error banner in modal — not a page redirect
    cy.get('.auth-error', { timeout: 5000 }).should('be.visible')
    cy.contains('Invalid email or password').should('be.visible')

    // Modal should still be open
    cy.get('.modal').should('be.visible')
  })

  // ── TC-E2E-07 
  it('TC-E2E-07: unauthenticated user clicking Dashboard opens login modal', () => {
    cy.visit('/')
    cy.get('button.nav-link').contains('Dashboard').click()
    // Should show login modal, not navigate away
    cy.contains('Welcome back', { timeout: 4000 }).should('be.visible')
    cy.contains('Sign in').should('be.visible')
  })


})