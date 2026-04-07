
describe('Profile Page — User Management Journeys', () => {

  const timestamp = Date.now()
  const userEmail = `e2e.profile.${timestamp}@neurovision.test`
  const userPass  = 'ProfileTestPass123'

  before(() => {
    // Register once before all profile tests
    cy.request({
      method: 'POST', failOnStatusCode: false,
      url:    `${Cypress.env('API_URL')}/auth/register`,
      body: {
        firstName: 'Profile', lastName: 'E2E',
        email: userEmail, password: userPass, role: 'Researcher'
      }
    })
  })

  beforeEach(() => {
    cy.visit('/')
    cy.get('button').contains('Log in').click()
    cy.get('input[placeholder="doctor@hospital.com"]').type(userEmail)
    cy.get('input[placeholder="••••••••"]').type(userPass)
    cy.get('.btn-submit').click()
    cy.contains('MRI Scanner', { timeout: 8000 }).should('be.visible')
    cy.contains('My Profile').click()
    cy.contains('Personal Information', { timeout: 6000 }).should('be.visible')
  })

  // ── TC-E2E-15
  it('TC-E2E-15: profile stats section shows total, completed, reports, confidence', () => {
    cy.get('.pf-hero-stats').within(() => {
      cy.contains('Total Scans').should('be.visible')
      cy.contains('Completed').should('be.visible')
      cy.contains('Reports').should('be.visible')
      cy.contains('Avg. Confidence').should('be.visible')
    })
  })

  // ── TC-E2E-16 
  it('TC-E2E-16: password change with wrong current password shows error', () => {
    cy.get('input[placeholder="••••••••"]').first().type('WrongCurrentPass')
    cy.get('input[placeholder="Min. 8 characters"]').type('NewPass12345')
    cy.get('input[placeholder="Repeat new password"]').type('NewPass12345')
    cy.get('button').contains('Update password').click()
    cy.get('.pf-error')
    .scrollIntoView()
    .should('be.visible')
    cy.contains('incorrect', { timeout: 3000 }).should('be.visible')
  })

  // ── TC-E2E-17 
  it('TC-E2E-17: preferences toggles are interactive and change state', () => {
    // Email notifications toggle
    cy.get('.pf-toggle').first().as('toggle')
    cy.get('@toggle').invoke('attr', 'class').then(classes => {
      const wasOn = classes.includes('on')
      cy.get('@toggle').click()
      // State should have changed
      cy.get('@toggle').invoke('attr', 'class').should(newClasses => {
        expect(newClasses.includes('on')).to.equal(!wasOn)
      })
    })
  })

    // ── TC-E2E-18
  it('TC-E2E-18: delete account confirmation popup requires typing DELETE', () => {
    
    cy.get('.nv-btn-danger').first().scrollIntoView().click()
 
    cy.get('.nv-popup', { timeout: 8000 }).should('be.visible')
    cy.get('.nv-popup-title').should('contain', 'Delete your account?')
    // the confirm button should be disabled when input is empty
    cy.get('.nv-popup-btns .nv-btn-danger').should('be.disabled')
 
    // typing a wrong string keeps it disabled
    cy.get('.nv-popup-input').type('delete') // lowercase — wrong
    cy.get('.nv-popup-btns .nv-btn-danger').should('be.disabled')
 
    // clear and type exact uppercase DELETE — button becomes enabled
    cy.get('.nv-popup-input').clear().type('DELETE')
    cy.get('.nv-popup-btns .nv-btn-danger').should('not.be.disabled')
    // Cancel button closes the popup without deleting
    cy.contains('.nv-popup-btns .nv-btn-ghost', 'Cancel').click()
    cy.get('.nv-popup').should('not.exist')
  })
})


describe('Navigation — Cross-Page Journeys', () => {

  const timestamp = Date.now()
  const userEmail = `e2e.nav.${timestamp}@neurovision.test`
  const userPass  = 'NavTestPass123'

  before(() => {
    cy.request({
      method: 'POST', failOnStatusCode: false,
      url:    `${Cypress.env('API_URL')}/auth/register`,
      body: {
        firstName: 'Nav', lastName: 'Tester',
        email: userEmail, password: userPass, role: 'Radiologist'
      }
    })
  })

  beforeEach(() => {
    cy.visit('/')
    cy.get('button').contains('Log in').click()
    cy.get('input[placeholder="doctor@hospital.com"]').type(userEmail)
    cy.get('input[placeholder="••••••••"]').type(userPass)
    cy.get('.btn-submit').click()
    cy.contains('MRI Scanner', { timeout: 8000 }).should('be.visible')
  })

  // ── TC-E2E-19 
  it('TC-E2E-19: navbar logo click returns to landing page', () => {
    cy.get('.nav-logo').click()
    cy.contains('Detect', { timeout: 5000 }).should('be.visible')
    cy.contains('Earlier. Act Faster').should('be.visible')
  })

  
  // ── TC-E2E-20
  it('TC-E2E-20: Profile button in navbar navigates to profile page', () => {
    cy.get('button').contains('Profile').click()
    cy.contains('Personal Information', { timeout: 5000 }).should('be.visible')
  })

  // ── TC-E2E-21
  it('TC-E2E-21: back to dashboard button from profile returns to scan tab', () => {
    cy.get('button').contains('Profile').click()
    cy.contains('Personal Information', { timeout: 5000 }).should('be.visible')
    cy.contains('Dashboard').click()
    cy.contains('MRI Scanner', { timeout: 5000 }).should('be.visible')
  })
})