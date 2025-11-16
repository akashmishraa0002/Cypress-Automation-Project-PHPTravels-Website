const cypress = require("cypress-xpath")

describe('template spec', () => {
  beforeEach(() => {
    cy.visit('https://phptravels.net/')
  })

  it('Test1 --  open website then verify title', () => {

    cy.title().should('eq', 'PHPTRAVELS');

  })

  it('Test2 -- Login User with Valid Credentials', () => {

     cy.xpath("//ul/li[4]/a[@class='rounded-4 bg-light nav-link dropdown-toggle btn btn-outline-secondary px-0 ps-3 text-center d-flex align-items-center justify-content-center gap-1 border waves-effect']").click();

     cy.xpath("//ul/li/a[@class='dropdown-item fadeout rounded-4 waves-effect']/small[text()='Login']").click();

     cy.get('#email').type('user@phptravels.com');
     cy.get('#password').type('demouser');
     cy.get('#submitBTN').click();

  })

  it('Test3 -- Login User with Invalid Credentials', () => {

     cy.xpath("//ul/li[4]/a[@class='rounded-4 bg-light nav-link dropdown-toggle btn btn-outline-secondary px-0 ps-3 text-center d-flex align-items-center justify-content-center gap-1 border waves-effect']").click();

     cy.xpath("//ul/li/a[@class='dropdown-item fadeout rounded-4 waves-effect']/small[text()='Login']").click();

     cy.get('#email').type('xyz@phptravels.com');
     cy.get('#password').type('cddemouser');
     cy.get('#submitBTN').click();

  })
  it('Test4 -- Login User with Invalid Credentials wrong username correct pass', () => {

     cy.xpath("//ul/li[4]/a[@class='rounded-4 bg-light nav-link dropdown-toggle btn btn-outline-secondary px-0 ps-3 text-center d-flex align-items-center justify-content-center gap-1 border waves-effect']").click();

     cy.xpath("//ul/li/a[@class='dropdown-item fadeout rounded-4 waves-effect']/small[text()='Login']").click();

     cy.get('#email').type('xyz@phptravels.com');
     cy.get('#password').type('demouser');
     cy.get('#submitBTN').click();

  })
  it('Test5 -- Login User with Invalid Credentials correct username wrong pass', () => {

     cy.xpath("//ul/li[4]/a[@class='rounded-4 bg-light nav-link dropdown-toggle btn btn-outline-secondary px-0 ps-3 text-center d-flex align-items-center justify-content-center gap-1 border waves-effect']").click();

     cy.xpath("//ul/li/a[@class='dropdown-item fadeout rounded-4 waves-effect']/small[text()='Login']").click();

     cy.get('#email').type('user@phptravels.com');
     cy.get('#password').type('cddemouser');
     cy.get('#submitBTN').click();

  })
})



// LOGIN SECTION END