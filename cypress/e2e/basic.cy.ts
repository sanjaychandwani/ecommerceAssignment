describe('MyStore Basic Tests', () => {
    beforeEach(() => {
        cy.visit('/')
    })

    it('loads the home page correctly', () => {
        cy.contains('Shop').should('be.visible')
    })

    it('displays a list of products', () => {
        cy.get('img', { timeout: 10000 }).should('have.length.at.least', 1)
    })

    it('can navigate to product details', () => {
        cy.get('img').first().click()
        cy.contains('Back').should('be.visible')
        cy.url().should('include', '/product/')
    })

    it('can add an item to the cart', () => {
        cy.get('img').first().click()
        cy.contains('+ Add to Cart').click()
        cy.get('nav').contains('1').should('be.visible')
    })
})
