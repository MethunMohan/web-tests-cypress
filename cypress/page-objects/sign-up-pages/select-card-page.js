/// <reference types="cypress" />

export function selectCard() {
    cy.get('#gtm_create_account').click()
    cy.get(':nth-child(1) > .card-option > label > .stretchy').click()  
}
