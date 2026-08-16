 //1. Checkout - initial checkout process using commands + POM
import InventoryPage from '../pages/InventoryPage'
import CheckoutPage from '../pages/CheckoutPage'


  describe('SauceDemo Checkout', () => {
    beforeEach(() => {

        cy.login()
     
    })

    
    it('should start checkout process using commands + POM', () => {
        
    cy.get(InventoryPage.addBackpackToCart).click()
    
    cy.get(InventoryPage.cartBadge)
        .should('have.text', '1')
    
    cy.get(InventoryPage.cartLink).click()
    
    
    cy.get(InventoryPage.inventoryItemName)
        .should('have.text', 'Sauce Labs Backpack')
        
    cy.get(CheckoutPage.checkoutButton)
        .should('have.text', 'Checkout')
        .click()
    
    
    cy.get(CheckoutPage.title)
        .should('have.text', 'Checkout: Your Information')
          
    

})

  

//1. Checkout - initial checkout process

describe('SauceDemo Checkout', () => {

  it('should start checkout process', () => {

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

    cy.get('[data-test="title"]')
      .should('have.text', 'Products')

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click()  

    cy.get('[data-test="shopping-cart-badge"]')
        .should('have.text', '1')
    
    cy.get('[data-test="shopping-cart-link"]')
        .click()  
    
    cy.get('[data-test="inventory-item-name"]')
        .should('have.text', 'Sauce Labs Backpack')

    cy.get('[data-test="checkout"]')
        .should('have.text', 'Checkout')
        
    cy.get('[data-test="checkout"]')
        .click()
    
    cy.get('[data-test="title"]')
        .should('have.text', 'Checkout: Your Information')    

  })


//2. Checkout: Overview using commands + fixtures + POM
it('should continue to checkout overview using commands + fixtures + POM', () => {   
        


        cy.get(InventoryPage.addBackpackToCart).click()
    
        cy.get(InventoryPage.cartBadge)
            .should('have.text', '1')
    
        cy.get(InventoryPage.cartLink).click()
    
    
        cy.get(InventoryPage.inventoryItemName)
            .should('have.text', 'Sauce Labs Backpack')
        
        cy.get(CheckoutPage.checkoutButton)
            .should('have.text', 'Checkout')
            .click()
    
        cy.get(CheckoutPage.title)
            .should('have.text', 'Checkout: Your Information')

         cy.fixture('checkout').then((data) => {    

            cy.get(CheckoutPage.firstName)
                .type(data.firstName)
                .should('have.value', data.firstName)

            cy.get(CheckoutPage.lastName)
                .type(data.lastName)
                .should('have.value', data.lastName)

            cy.get(CheckoutPage.postalCode)
                .type(data.postalCode)
                .should('have.value', data.postalCode)
         })
        cy.get(CheckoutPage.continueButton)
            .should('have.value', 'Continue')    
            .click()
        cy.get(CheckoutPage.title)
            .should('have.text', 'Checkout: Overview')  

  })

})

  
//2. Checkout: Overview

  it('should continue to checkout overview', () => {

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

    cy.get('[data-test="title"]')
      .should('have.text', 'Products')

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click()  

    cy.get('[data-test="shopping-cart-badge"]')
        .should('have.text', '1')
    
    cy.get('[data-test="shopping-cart-link"]')
        .click()  
    
    cy.get('[data-test="inventory-item-name"]')
        .should('have.text', 'Sauce Labs Backpack')

    cy.get('[data-test="checkout"]')
        .should('have.text', 'Checkout')
        
    cy.get('[data-test="checkout"]')
        .click()
    
    cy.get('[data-test="title"]')
        .should('have.text', 'Checkout: Your Information')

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

    cy.get('[data-test="title"]')
        .should('have.text','Checkout: Overview') 
        
        

})

//3. Complete checkout using commands + fixtures + POM

it('should complete checkout successfully using commands + POM', () => {

cy.get(InventoryPage.addBackpackToCart).click()
    
        cy.get(InventoryPage.cartBadge)
            .should('have.text', '1')
    
        cy.get(InventoryPage.cartLink).click()
    
    
        cy.get(InventoryPage.inventoryItemName)
            .should('have.text', 'Sauce Labs Backpack')
        
        cy.get(CheckoutPage.checkoutButton)
            .should('have.text', 'Checkout')
            .click()
    
        cy.get(CheckoutPage.title)
            .should('have.text', 'Checkout: Your Information')

        cy.fixture('checkout').then((data) => {    

            cy.get(CheckoutPage.firstName)
                .type(data.firstName)
                .should('have.value', data.firstName)

            cy.get(CheckoutPage.lastName)
                .type(data.lastName)
                .should('have.value', data.lastName)

            cy.get(CheckoutPage.postalCode)
                .type(data.postalCode)
                .should('have.value', data.postalCode)
         })


        cy.get(CheckoutPage.continueButton)
            .click()
        cy.get(CheckoutPage.title)
            .should('have.text', 'Checkout: Overview')
            
        cy.get(CheckoutPage.finishButton)
            .should('have.text','Finish')
            .click()

        cy.get(CheckoutPage.title)
            .should('have.text', 'Checkout: Complete!')


  })





//3. Complete checkout

it('should complete checkout successfully', () => {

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

    cy.get('[data-test="title"]')
      .should('have.text', 'Products')

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click()  

    cy.get('[data-test="shopping-cart-badge"]')
        .should('have.text', '1')
    
    cy.get('[data-test="shopping-cart-link"]')
        .click()  
    
    cy.get('[data-test="inventory-item-name"]')
        .should('have.text', 'Sauce Labs Backpack')

    cy.get('[data-test="checkout"]')
        .should('have.text', 'Checkout')
        
    cy.get('[data-test="checkout"]')
        .click()
    
    cy.get('[data-test="title"]')
        .should('have.text', 'Checkout: Your Information')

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
        .should('have.value','Continue') 
        
    cy.get('[data-test="continue"]')
        .click()

    cy.get('[data-test="title"]')
        .should('have.text','Checkout: Overview') 
        
    cy.get('[data-test="finish"]')
        .should('have.text','Finish')  
    
    cy.get('[data-test="finish"]')
        .click()
        
    cy.get('[data-test="title"]') 
        .should('have.text','Checkout: Complete!')    

})


//Checkout Validation without firstname 

it('should not continue checkout without first name', () => {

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

    cy.get('[data-test="title"]')
      .should('have.text', 'Products')

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click()  

    cy.get('[data-test="shopping-cart-badge"]')
        .should('have.text', '1')
    
    cy.get('[data-test="shopping-cart-link"]')
        .click()  
    
    cy.get('[data-test="inventory-item-name"]')
        .should('have.text', 'Sauce Labs Backpack')

    cy.get('[data-test="checkout"]')
        .should('have.text', 'Checkout')
        
    cy.get('[data-test="checkout"]')
        .click()
    
    cy.get('[data-test="title"]')
        .should('have.text', 'Checkout: Your Information')

    cy.get('[data-test="lastName"]')
        .type('Aurelius')
        .should('have.value', 'Aurelius')

    cy.get('[data-test="postalCode"]')
        .type('1111')
        .should('have.value', '1111')   
        
        
    cy.get('[data-test="continue"]')
        .should('have.value','Continue') 
        
    cy.get('[data-test="continue"]')
        .click()

    cy.get('[data-test="error"]')
        .should('have.text', 'Error: First Name is required')
    
    cy.url()
        .should('not.include', 'checkout-step-two')  
   

    })

//Checkout Validation without lastname 

it('should not continue checkout without last name', () => {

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

    cy.get('[data-test="title"]')
      .should('have.text', 'Products')

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click()  

    cy.get('[data-test="shopping-cart-badge"]')
        .should('have.text', '1')
    
    cy.get('[data-test="shopping-cart-link"]')
        .click()  
    
    cy.get('[data-test="inventory-item-name"]')
        .should('have.text', 'Sauce Labs Backpack')

    cy.get('[data-test="checkout"]')
        .should('have.text', 'Checkout')
        
    cy.get('[data-test="checkout"]')
        .click()
    
    cy.get('[data-test="title"]')
        .should('have.text', 'Checkout: Your Information')

    cy.get('[data-test="firstName"]')
        .type('Marcus')
        .should('have.value', 'Marcus')

   

    cy.get('[data-test="postalCode"]')
        .type('1111')
        .should('have.value', '1111')   
        
        
    cy.get('[data-test="continue"]')
        .should('have.value','Continue') 
        
    cy.get('[data-test="continue"]')
        .click()

    cy.get('[data-test="error"]')
        .should('have.text', 'Error: Last Name is required')
    
    cy.url()
        .should('not.include', 'checkout-step-two')    

})

//Checkout Validation without postal code

it('should not continue checkout without postal code', () => {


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

    cy.get('[data-test="title"]')
      .should('have.text', 'Products')

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click()  

    cy.get('[data-test="shopping-cart-badge"]')
        .should('have.text', '1')
    
    cy.get('[data-test="shopping-cart-link"]')
        .click()  
    
    cy.get('[data-test="inventory-item-name"]')
        .should('have.text', 'Sauce Labs Backpack')

    cy.get('[data-test="checkout"]')
        .should('have.text', 'Checkout')
        
    cy.get('[data-test="checkout"]')
        .click()
    
    cy.get('[data-test="title"]')
        .should('have.text', 'Checkout: Your Information')

    cy.get('[data-test="firstName"]')
        .type('Marcus')
        .should('have.value', 'Marcus')

    cy.get('[data-test="lastName"]')
        .type('Aurelius')
        .should('have.value', 'Aurelius')  
        
        
    cy.get('[data-test="continue"]')
        .should('have.value','Continue') 
        
    cy.get('[data-test="continue"]')
        .click()

    cy.get('[data-test="error"]')
        .should('have.text', 'Error: Postal Code is required')
    
    cy.url()
        .should('not.include', 'checkout-step-two') 

    })

 
//Checkout Validation without Firstname, Surname, Zip Code    

it('should not continue checkout without any information', () => {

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

    cy.get('[data-test="title"]')
      .should('have.text', 'Products')

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click()  

    cy.get('[data-test="shopping-cart-badge"]')
        .should('have.text', '1')
    
    cy.get('[data-test="shopping-cart-link"]')
        .click()  
    
    cy.get('[data-test="inventory-item-name"]')
        .should('have.text', 'Sauce Labs Backpack')

    cy.get('[data-test="checkout"]')
        .should('have.text', 'Checkout')
        
    cy.get('[data-test="checkout"]')
        .click()
    
    cy.get('[data-test="title"]')
        .should('have.text', 'Checkout: Your Information')

     
        
        
    cy.get('[data-test="continue"]')
        .should('have.value','Continue') 
        
    cy.get('[data-test="continue"]')
        .click()

    cy.get('[data-test="error"]')
        .should('have.text', 'Error: First Name is required')
    
    cy.url()
        .should('not.include', 'checkout-step-two') 

})    

})