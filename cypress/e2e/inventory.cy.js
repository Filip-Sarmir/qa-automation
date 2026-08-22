//Inventory / Products modul

//1.Verify products page after login with commands + POM

import InventoryPage from '../pages/InventoryPage'
import CartPage from '../pages/CartPage'


describe('SauceDemo Inventory', () => {

    beforeEach(() => {

        cy.login()

})


  it('should display products after successful login using command', () => {


    cy.get(InventoryPage.title)
      .should('have.text', 'THIS WILL FAIL')

  })



  //1.Verify products page after login - longer version with all the steps

it('should display products after successful login', () => {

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

})




//2.Add product to cart using commands

it('should add product to cart using command', () => {
        

        cy.get(InventoryPage.addBackpackToCart).click()

        cy.get(InventoryPage.cartBadge)
          .should('have.text', '1')


    })

//2.Add product to cart longer version involving all steps

it('should add product to cart', () => {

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

})

  

 //3.Verify product in cart - adjusted version with command
it('should verify product in cart using command', () => {
    cy.get(InventoryPage.addBackpackToCart).click()

    cy.get(InventoryPage.cartBadge)
        .should('have.text', '1')

    cy.get(InventoryPage.cartLink).click()


    cy.get(InventoryPage.inventoryItemName)
    .should('have.text', 'Sauce Labs Backpack')

    })

//3.Verify product in cart - no commands longer version    

 it('should verify product in cart', () => {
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

    })

//4.Remove product from the cart using command



it('should remove product from cart using command', () => {
    
    cy.get(InventoryPage.addBackpackToCart).click()

    cy.get(InventoryPage.cartBadge)
        .should('have.text', '1')

    cy.get(InventoryPage.cartLink).click()


    cy.get(InventoryPage.inventoryItemName)
    .should('have.text', 'Sauce Labs Backpack')

    cy.get(CartPage.removeBackpack)
      .should('have.text', 'Remove')

    cy.get(CartPage.removeBackpack).click()
 

    cy.get(CartPage.inventoryItemName)
        .should('not.exist')

    
    cy.get(CartPage.cartBadge)
        .should('not.exist')   



})


//4.Remove product from the cart

 it('should remove product from cart', () => {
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

    cy.get('[data-test="remove-sauce-labs-backpack"]')
        .should('have.text', 'Remove')    

    cy.get('[data-test="remove-sauce-labs-backpack"]')
        .click()    

    cy.get('[data-test="inventory-item-name"]')
        .should('not.exist')

    
    cy.get('[data-test="shopping-cart-badge"]')
        .should('not.exist')    

})

})