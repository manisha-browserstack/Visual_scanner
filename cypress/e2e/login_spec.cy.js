describe('Visual scan: login flow', () => {
  it('captures before and after login', () => {
    cy.visit('http://the-internet.herokuapp.com/login');
    cy.percySnapshot('Login page - before login');

    cy.get('#username').type('tomsmith');
    cy.get('#password').type('SuperSecretPassword!');
    cy.get('button[type="submit"]').click();

    cy.contains('You logged into a secure area!', { timeout: 10000 });
    cy.percySnapshot('Secure area - after login');
  });
});