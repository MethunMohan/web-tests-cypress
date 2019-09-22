/// <reference types="cypress" />

export function clickContinue() {
    cy.get('#password_fields_not_required > .button-bar-bordered > .d-none > .continue').click()
}

export function checkProvidePasswordAppears() {
    cy.get('.password > .validation-messages').should('contain.text', 'Please provide password')
}

