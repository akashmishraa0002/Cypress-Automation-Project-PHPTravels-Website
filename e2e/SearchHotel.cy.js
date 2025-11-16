const cypress = require("cypress-xpath");

describe('temlate spec ', () => {

    it('Test1 -- Login & Search Flight', () => {

        cy.visit('https://phptravels.net/')

        cy.xpath("//ul/li[4]/a[@class='rounded-4 bg-light nav-link dropdown-toggle btn btn-outline-secondary px-0 ps-3 text-center d-flex align-items-center justify-content-center gap-1 border waves-effect']").click();

        cy.xpath("//ul/li/a[@class='dropdown-item fadeout rounded-4 waves-effect']/small[text()='Login']").click();

        cy.get('#email').type('user@phptravels.com');
        cy.get('#password').type('demouser');
        cy.get('#submitBTN').click();

        // click on hotel section
        cy.xpath("//div/ul/li/a").eq(1).click();
        
        // search city
        cy.xpath("//span[@role='combobox']").click()
        cy.xpath("//input[@role='searchbox']").type('New Delhi')

        cy.xpath("//li[@role='option']//strong[contains(text(),'India')]").click()

        //select check in date
        cy.get('#checkin').click()
        cy.xpath("//body[1]/div[5]/div[1]/table[1]/tbody[1]/tr[4]/td[6]").click()

        //we are booking room for one day

        // select no. of person

        cy.xpath("//a[@class='dropdown-toggle dropdown-btn travellers d-flex align-items-center waves-effect']").click()
        cy.xpath("//div[@class='qty-box d-flex align-items-center justify-content-between']//div[@class='qtyBtn d-flex align-items-center']//div[@class='qtyDec']//*[name()='svg']").click()

        //search hotel by submit
        cy.xpath("//button[@type='submit']").click()
    })

})