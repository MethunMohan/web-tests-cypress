/// <reference types="cypress" />

export function selctGender(gender) {
    if (gender == 'Male') {
        cy.get('#male').click()
    }
    if (gender == 'Female') {
        cy.get('#female').click()
    }
}

export function enterFirstName(firstName) {
    cy.get('#first-name').type(firstName)
}

export function enterLastName(lastName) {
    cy.get('#last-name').type(lastName)
}

export function enterEmail(email) {
    cy.get('#email').type(email)
}

export function enterDob(dob) {
    cy.get('#dob').type(dob)
}

export function enterAddress(address) {
    cy.get('#home_address').type(address)
    cy.contains(address).click()
}

export function enterContactNumber(number) {
    cy.get('#contact_number').type(number)
}

export function clickContinueToOptions() {
    cy.get('#personal_details > .button-bar-bordered > .d-none > .continue').click()
}
