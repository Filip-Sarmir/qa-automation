// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })



Cypress.Commands.add('login', () => {

    cy.visit('https://www.saucedemo.com')

    
    cy.get('[data-test="username"]')
      .type('standard_user')
      .should('have.value', 'standard_user')

      cy.get('[data-test="password"]')
      .type('secret_sauce')
      .should('have.value', 'secret_sauce')

    cy.get('[data-test="login-button"]')
      .click()

    cy.url()
      .should('include', 'inventory')


    })


Cypress.Commands.add('addBackpackToCart', () => {

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
  .click()

   

    })

Cypress.Commands.add('openCart', () => {
     cy.get('[data-test="shopping-cart-link"]')
        .click()  
    

    })    


 Cypress.Commands.add('removeBackpackFromCart', () => {

  cy.get('[data-test="remove-sauce-labs-backpack"]')
    .click()

})   

Cypress.Commands.add('startCheckout', () => {

  cy.get('[data-test="checkout"]')
    .click()

})


Cypress.Commands.add('fillCheckoutInformation', () => {

    cy.get('[data-test="firstName"]')
        .type('Marcus')
        .should('have.value', 'Marcus')

    cy.get('[data-test="lastName"]')
        .type('Aurelius')
        .should('have.value', 'Aurelius')

    cy.get('[data-test="postalCode"]')
        .type('1111')
        .should('have.value', '1111')   
        
        
    cy.get('[data-test="continue"]')
        .should('have.value', 'Continue')
        
    cy.get('[data-test="continue"]')
        .click()

})

Cypress.Commands.add('finishCheckout', () => {
    cy.get('[data-test="finish"]')
        .should('have.text','Finish')  
    
    cy.get('[data-test="finish"]')
        .click()


})