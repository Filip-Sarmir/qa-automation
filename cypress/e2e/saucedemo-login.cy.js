//Login Modul - 7 Scenarios

    // Positive scenario LOGIN

import LoginPage from '../pages/LoginPage'    

describe('SauceDemo Login', () => {

it('should login successfully', () => {

    cy.visit('https://www.saucedemo.com')
        cy.fixture('users').then((user) => {    

    cy.get(LoginPage.username)
      .type(user.username)
      .should('have.value', user.username)

    cy.get(LoginPage.password)
      .type(user.password)
      .should('have.value', user.password)     

    cy.get(LoginPage.loginButton)
      .click()

    cy.url()
      .should('include', 'inventory')

    cy.get('[data-test="title"]')
      .should('have.text', 'Products')

  })
})




    //Negative scenario with a wrong password


it('should not login with invalid password', () => {

    cy.visit('https://www.saucedemo.com')

    cy.get('[data-test="username"]')
      .type('standard_user')
      .should('have.value', 'standard_user')

    cy.get('[data-test="password"]')
      .type('123456')
      .should('have.value', '123456')

    cy.get('[data-test="login-button"]')
      .click()

    cy.get('[data-test="error"]')
      .should('have.text', 'Epic sadface: Username and password do not match any user in this service')
    cy.url()
      .should('not.include', 'inventory')

  })




    //Negative scenario with empty username 

it('should not login without username', () => {

    cy.visit('https://www.saucedemo.com')

        // the whole block about username must not be included   

    cy.get('[data-test="password"]')
      .type('secret_sauce')
      .should('have.value', 'secret_sauce')

    cy.get('[data-test="login-button"]')
      .click()

    cy.get('[data-test="error"]')
      .should('have.text', 'Epic sadface: Username is required')
    cy.url()
      .should('not.include', 'inventory')

    })  



    //Negative scenario with no password 

it('should not login without password', () => {

    cy.visit('https://www.saucedemo.com')

    cy.get('[data-test="username"]')
      .type('standard_user')
      .should('have.value', 'standard_user')
   
        // the whole block about password must not be included 
    

    cy.get('[data-test="login-button"]')
      .click()

    cy.get('[data-test="error"]')
      .should('have.text', 'Epic sadface: Password is required')
    cy.url()
      .should('not.include', 'inventory')

    })  

    //Negative scenario no username no password 

it('should not login without username and password', () => {

    cy.visit('https://www.saucedemo.com')

        // the whole blocks about username and password must not be included 
    

    cy.get('[data-test="login-button"]')
      .click()

    cy.get('[data-test="error"]')
      .should('have.text', 'Epic sadface: Username is required')
    cy.url()
      .should('not.include', 'inventory')

    })

    //Negative scenario - locked out user 

it('should not login with locked out user', () => {

    cy.visit('https://www.saucedemo.com')

    cy.get('[data-test="username"]')
      .type('locked_out_user')
      .should('have.value', 'locked_out_user')

    cy.get('[data-test="password"]')
      .type('secret_sauce')
      .should('have.value', 'secret_sauce')

    cy.get('[data-test="login-button"]')
      .click()

    cy.get('[data-test="error"]')
      .should('have.text', 'Epic sadface: Sorry, this user has been locked out.')
    cy.url()
      .should('not.include', 'inventory')

    })  

    // Negative scenario - problem user - the behaviour of the application is problematic for example wrong product images, errors in the UI
it('should login successfully with problem user', () => {

    cy.visit('https://www.saucedemo.com')

    cy.get('[data-test="username"]')
      .type('problem_user')
      .should('have.value', 'problem_user')

    cy.get('[data-test="password"]')
      .type('secret_sauce')
      .should('have.value', 'secret_sauce')

    cy.get('[data-test="login-button"]')
      .click()

    cy.url()
      .should('include', 'inventory')

    cy.get('[data-test="title"]')
      .should('have.text', 'Products')

    })



})