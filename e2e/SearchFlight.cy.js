const cypress = require("cypress-xpath");

describe('temlate spec ', () => {

    it('Test1 -- Login & Search Flight', () => {

        cy.visit('https://phptravels.net/')

        cy.xpath("//ul/li[4]/a[@class='rounded-4 bg-light nav-link dropdown-toggle btn btn-outline-secondary px-0 ps-3 text-center d-flex align-items-center justify-content-center gap-1 border waves-effect']").click();

        cy.xpath("//ul/li/a[@class='dropdown-item fadeout rounded-4 waves-effect']/small[text()='Login']").click();

        cy.get('#email').type('user@phptravels.com');
        cy.get('#password').type('demouser');
        cy.get('#submitBTN').click();

        // click on flight section
        cy.xpath("//div/ul/li/a").eq(0).click();
        // cy.contains('a','fw-light nav-link fadeout active waves-effect').should('be.visible').click();

        // select route , date , member etc
        cy.get("[name='from']").type("Delhi")
        cy.wait(2000)
        cy.xpath("//div/small[text()='Hazrat Nizamuddin Station']").click();

        //select flight 2
        cy.xpath("//div/input[@class='form-control ct px-md-3 ft']").type("New York")
        .should('be.visible');
        cy.xpath("//div/small[text()='All Airports']").click();

        // select departure date
        
        // open departure calendar
        cy.get("#departure").click();
       
        // select date

        cy.xpath("//body[1]/div[5]/div[1]/table[1]/tbody[1]/tr[5]/td[4]").click()

        // select no. of travellers
        cy.xpath("//a[@class='dropdown-toggle dropdown-btn travellers waves-effect']").click()

        cy.xpath("//div[@class='dropdown-item adult_qty']//div[@class='qtyInc']//*[name()='svg']").click()

        // search flight
        cy.xpath("//button[@id='flights-search']").click()
    })

})