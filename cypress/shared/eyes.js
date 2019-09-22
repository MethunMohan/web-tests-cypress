/// <reference types="cypress" />

export function open() {
    cy.eyesOpen({
        appName: Cypress.config().eyes.appName,
        batchName: Cypress.config().eyes.batchName,
        failCypressOnDiff: Cypress.config().eyes.failCypressOnDiff,
        isDisabled: Cypress.config().eyes.isDisabled
    })
}

export function close() {
    cy.eyesClose()
}

export function checkWindow(pageName) {
    cy.eyesCheckWindow(pageName)
}
