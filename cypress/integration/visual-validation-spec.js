/// <reference types="cypress" />
import * as homePage from "../page-objects/home-page.js"
import * as eyes from "../shared/eyes.js"

describe('Visual Tests', () => {

    beforeEach(() => {
        homePage.visitFlybuysSite()
        eyes.open()
    })

    afterEach(() => {
        eyes.close()
    })

    it('Visual Validation - Home', () => {
        eyes.checkWindow('Home Page')
    })

    it('Visual Validation - SignIn', () => {
        homePage.navigateToSignIn()
        eyes.checkWindow('SignIn Page')
    })

    it('Visual Validation - Register', () => {
        homePage.navigateToRegister()
        eyes.checkWindow('Register')
    })

    it('Visual Validation - Offers', () => {
        homePage.navigateToOffers()
        eyes.checkWindow('Offers')
    })

    it('Visual Validation - Learn', () => {
        homePage.navigateToLearn()
        eyes.checkWindow('Learn')
    })

    it('Visual Validation - Help', () => {
        homePage.navigateToHelp()
        eyes.checkWindow('Help')
    })

    it('Visual Validation - Collect Points', () => {
        homePage.navigateToCollectPoints()
        eyes.checkWindow('Collect Points')
    })

    it('Visual Validation - Spend Points', () => {
        homePage.navigateToSpendPoints()
        eyes.checkWindow('Spend Points')
    })

})