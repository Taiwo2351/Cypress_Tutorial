
describe('Locators in cypress', () =>{
    it('Locating elements using different locators', () => {
        //cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        //cy.visit('https://cosmocode.io/automation-practice/');
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
       cy.get("[name='username']").type("Admin") //by attribute
        cy.get("[name='password']").type("admin123") //by attribute
        cy.get("[type='submit']").click() //by attribute
        cy.title().should('eq','OrangeHRM')
        cy.get("[placeholder='Search']").type("dashboard")
        cy.wait(2000);
        cy.xpath("//a[contains(@href,'dashboard')]").should('contain.text', 'Dashboard');//by attribute
    });
       
      


})