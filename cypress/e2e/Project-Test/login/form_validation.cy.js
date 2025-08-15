describe('Login Tests', () => {

    it('Should login with user credentials', () => {
        cy.visit('https://automationexercise.com/login')

        cy.get('[data-qa="login-email"]').type('alvesdgonzalez3@gmail.com')
        cy.get('[data-qa="login-password"]').type('Welcome@21')
        cy.get('[data-qa="login-button"]').click()

        cy.contains('Logged in as').should('be.visible')   })

})


describe("Test Form Validations", () => {

    it('Should validate form fields', () => {
        cy.visit('https://letcode.in/forms')

        cy.get('[id="firstname"]').type('Alfred')
        cy.get('[id="lasttname"]').type('Batman')
        cy.get('[placeholder="Address Line-1"]').type('123 Gotham City')
        cy.get('[type="email"]').clear().type('alfred.batman@gotham.com')
        cy.get('[type="submit"]').click()
        


    
    })


    describe('Agree to terms Checkbox', () => {
        it.only('Should fill form, check box, and submit', () => {
            cy.visit('https://letcode.in/forms')

            cy.get('[id="firstname"]').type('Alfred')
            cy.get('[id="lasttname"]').type('Batman')
            cy.get('[placeholder="Address Line-1"]').type('123 Gotham City')
            cy.get('[type="checkbox"]').click({force: true})
            cy.get('[type="submit"]').click()

        
            
        })
    })
})