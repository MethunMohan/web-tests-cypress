/// <reference types="cypress" />

export function navigateToRegister() {
    cy.get('#register_btn > #register_link').click()
    cy.get('h1').should('contain.text', 'Register')
}

export function visitFlybuysSite() {
    cy.visit(Cypress.env('prod'))
}

export function navigateToCollectPoints() {
    cy.get('#primary_nav > .horizontal > :nth-child(1) > a').click()
    cy.get('.roomy').should('contain.text', 'Collect points')
}

export function navigateToSpendPoints() {
    cy.get('#primary_nav > .horizontal > :nth-child(2) > a').click()
    cy.get('.circular_glyph').should('contain.text', 'Spend points')
}

export function navigateToOffers() {
    cy.get('#primary_nav > .horizontal > :nth-child(3) > a').click()
    cy.get('h1').should('contain.text', 'Offers')

}

export function navigateToLearn() {
    cy.get('.horizontal > :nth-child(4) > a').click()
    cy.get('.landing > .active').should('contain.text', 'Learn')
}

export function navigateToHelp() {
    cy.get('#help > a').click()
    cy.get('h1').should('contain.text', 'Fly Buys Frequently Asked Questions')
}

export function navigateToSignIn() {
    cy.get('#signin_btn > .button').click()
    cy.get('h1.extra_margin_top').should('contain.text', 'Sign in')
}