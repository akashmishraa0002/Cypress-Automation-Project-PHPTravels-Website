const cypress = require("cypress-xpath");

describe('temlate spec ', () => {

    it('Test1 -- Book Hotel Room', () => {

        cy.visit('https://phptravels.net/')

        //select suggested hotel

        cy.xpath("//div[@class='row featured--hotels-slick']//div[1]//div[1]//div[1]//a[1]//img[1]").click()

        // select check in & check out 

        cy.xpath("//input[@id='checkin']").click();

        cy.xpath("//td[@class='day '][normalize-space()='20']").click();
        cy.xpath("//body[1]/div[6]/div[1]/table[1]/tbody[1]/tr[5]/td[1]").click();

        // select no. of person for room

        cy.xpath("//div[contains(@class,'adult')]//select[@id='adults']")
            .should('be.visible')
            .select('2');

            // search room and book
        cy.xpath("//button[@class='btn-lg btn btn-primary w-100 ladda effect ladda-button waves-effect']").click()

        cy.xpath("(//button[@type='submit'])[2]").click()

        // fillig up the form

        cy.xpath("//input[@id='p-first-name']").type("Akash")
        cy.xpath("//input[@id='p-last-name']").type("Mishra")
        cy.xpath("//input[@id='p-email']").type("akash12@gmail.com")
        cy.xpath("//input[@id='p-phone']").type("8876545332")
        cy.xpath("//input[@id='p-phone']").type("8876545332")
        cy.xpath("//input[@id='p-address']").type("villa 12, xyz society , New York")
        
        // adding travellers info

        cy.xpath("//input[@name='firstname_1']").type("Akash")
        cy.xpath("//input[@name='lastname_1']").type("Mishra")
        cy.xpath("//input[@name='firstname_2']").type("Ashu")
        cy.xpath("//input[@name='lastname_2']").type("Mishra")

        // select payment option and proceed

        cy.xpath("//div[@class='col-md-12 mb-1 gateway_paypal']//div[@id='pills-home-tab']").click()

        cy.xpath("//input[@id='agreechb']").click()

        cy.xpath("//button[@id='booking']").click()

        // booking done now go to home page

        cy.wait(5000)
        cy.xpath("//a[normalize-space()='Back to Home']").click()

    })

})