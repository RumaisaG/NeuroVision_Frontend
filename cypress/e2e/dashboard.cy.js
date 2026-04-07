
describe('Dashboard — MRI Scan Upload and Analysis', () => {

  const timestamp = Date.now()
  const userEmail = `e2e.scan.${timestamp}@neurovision.test`
  const userPass  = 'ScanTestPass123!'


  function clickSidebarItem(label) {
    cy.get('#page-dashboard .sidebar .sb-item')
      .contains(label)
      .click()
  }

 
  // ── Setup 

  beforeEach(() => {
    cy.clearCookies()
    cy.clearLocalStorage()

    cy.request({
      method:            'POST',
      failOnStatusCode:  false,
      url:               `${Cypress.env('API_URL')}/auth/register`,
      body: {
        firstName: 'Scan',
        lastName:  'Tester',
        email:     userEmail,
        password:  userPass,
        role:      'Radiologist'
      }
    })

    // Log in via the UI
    cy.visit('/')

    cy.get('button').contains('Log in').click()

    // Wait for modal to be visible
    cy.get('.modal', { timeout: 6000 }).should('be.visible')

    cy.get('input[placeholder="doctor@hospital.com"]').type(userEmail)
    cy.get('input[placeholder="••••••••"]').type(userPass)
    cy.get('.btn-submit').click()


    cy.get('#page-dashboard', { timeout: 10000 }).should('exist')

    cy.get('#page-dashboard .sidebar', { timeout: 8000 }).should('be.visible')
  })



  // ── TC-E2E-08
  it('TC-E2E-08: upload dropzone is visible and accepts file drag-over', () => {
    cy.get('#page-dashboard .dropzone').should('be.visible')
    cy.get('#page-dashboard .dropzone').trigger('dragover')
    cy.get('#page-dashboard .dropzone').should('have.class', 'drag')
    cy.get('#page-dashboard .dropzone').trigger('dragleave')
    cy.get('#page-dashboard .dropzone').should('not.have.class', 'drag')
  })

  // ── TC-E2E-09
  it('TC-E2E-09: Analyse button is disabled before a file is selected', () => {
    cy.get('#page-dashboard .btn-scan').should('be.disabled')
  })

  
  // ── TC-E2E-10
  it('TC-E2E-10 : selecting an invalid file type shows error toast', () => {
    cy.get('#page-dashboard .dropzone input[type="file"]').selectFile(
      {
        contents: Cypress.Buffer.from('not-an-image'),
        fileName: 'document.txt',
        mimeType: 'text/plain'
      },
      { force: true }
    )

    cy.get('body').contains('Invalid file type', { timeout: 4000 }).should('exist')

    // Button must still be disabled — no file set
    cy.get('#page-dashboard .btn-scan').should('be.disabled')

    
    cy.get('#page-dashboard .upload-error')
      .should('exist')
      .invoke('text')
      .should('match', /invalid file type/i)
  })

  // ── TC-E2E-11
  it('TC-E2E-11: patient toggle expands and shows patient form fields', () => {
    // The patient form wrapper starts without the 'open' class
    cy.get('#page-dashboard .patient-form-wrap').should('not.have.class', 'open')

    // Click the toggle button — it has class .toggle-btn
    cy.get('#page-dashboard .toggle-btn').click()

    // Wrapper should now have class 'open'
    cy.get('#page-dashboard .patient-form-wrap').should('have.class', 'open')


    cy.get('#page-dashboard .pf-label').should('exist')
    cy.get('#page-dashboard .patient-form-inner')
      .invoke('text')
      .should('match', /full name/i)
      .and('match', /age/i)
      .and('match', /gender/i)
  })

  // ── TC-E2E-12 
  it('TC-E2E-12: scan history tab shows empty state for new user', () => {
    // Scope click to sidebar to avoid matching landing page nav
    clickSidebarItem('Scan History')

    cy.get('#page-dashboard .dash-main', { timeout: 6000 })
      .should('contain', 'No scan history yet')
  })

  

  // ── TC-E2E-13 
  it('TC-E2E-13: reports tab shows empty state when no reports generated', () => {
    // Scope click to dashboard sidebar
    clickSidebarItem('Reports')

 
    cy.get('#page-dashboard .dash-main', { timeout: 8000 })
      .should('contain', 'No reports generated yet')
  })

  // ── TC-E2E-14 
  it('TC-E2E-14: navigating to My Profile shows profile page with user data', () => {
    // Scope click to sidebar
    clickSidebarItem('My Profile')

   
    cy.get('.pf-hero', { timeout: 10000 }).should('be.visible')

    // ProfilePage.vue panel titles — check them all exist
    cy.contains('Personal Information', { timeout: 6000 }).should('exist')
    cy.contains('Security').should('exist')
    cy.contains('Preferences').should('exist')

 
    cy.get('.pf-danger-section').should('exist')
    cy.get('.pf-danger-section').should('contain', 'Account Deletion')
  })

})