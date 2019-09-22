/// <reference types="cypress" />

import * as homePage from '../page-objects/home-page.js'
import * as personalDetailsPage from '../page-objects/sign-up-pages/personal-details-page.js'
import * as selectCardPage from '../page-objects/sign-up-pages/select-card-page.js'
import * as optionsPage from '../page-objects/sign-up-pages/options-page.js'

describe('Sign Up Tests', () => {
    beforeEach(() => {
        homePage.visitFlybuysSite()
        homePage.navigateToRegister()
    })

    it('Register a new user Flow. Stop before creating actual user', () => {
        cy.log('only till options page, I dont want to create lots of data')
        selectCardPage.selectCard()
        personalDetailsPage.selctGender('Female')
        personalDetailsPage.enterFirstName('TestFN')
        personalDetailsPage.enterLastName('TestLN')
        personalDetailsPage.enterEmail('test@email.com')
        personalDetailsPage.enterDob('01/01/1999')
        personalDetailsPage.enterAddress('11 Cable Street, Wellington Central, Wellington 6011')
        personalDetailsPage.enterContactNumber('0212345678')
        personalDetailsPage.clickContinueToOptions()
        optionsPage.clickContinue()
        optionsPage.checkProvidePasswordAppears()
        cy.log('only till options page, I dont want to create lots new users')
    })

    it('Register Existing Card - EMPTY TEST', () => {
        cy.log('I dont have a test Flybuys card to test this flow')
    })
})