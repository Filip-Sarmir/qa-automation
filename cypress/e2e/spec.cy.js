describe('Homepage test', () => {
  it('should open homepage successfully', () => {
    cy.visit('https://example.cypress.io')
  })
  
   it('should display Kitchen Sink heading', () => {
    cy.visit('https://example.cypress.io')
    cy.contains('Kitchen Sink')
      .should('be.visible')

  })
    it('should find links on homepage', () => {
    cy.visit('https://example.cypress.io')
    cy.get('a')
    .should('be.visible')
  })
  it('should find heading element', () => {
  cy.visit('https://example.cypress.io')
  cy.get('h1')
  .should('be.visible')
  })

  it('should find element by id', () => {
  cy.visit('https://example.cypress.io')

  cy.get('#navbar')
  .should('be.visible')   
  })

  it('should find Cypress API link', () => {
  cy.visit('https://example.cypress.io')

  cy.get('a[href="/cypress-api"]')
  })

})