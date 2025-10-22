const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://the-internet.herokuapp.com',
    specPattern: 'cypress/e2e/**/*.cy.{js,ts}'
  }
});