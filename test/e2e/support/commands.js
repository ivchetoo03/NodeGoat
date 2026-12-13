(function() {
  "use strict";

  Cypress.Commands.add("signIn", (usr, pw) => {
    cy.visitPage("/login");
    cy.get("#userName").type(usr);
    cy.get("#password").type(pw);
    cy.get("[type='submit']").click();
  });

  Cypress.Commands.add("adminSignIn", () => {
    cy.signIn("admin", Cypress.env("ADMIN_PASSWORD"));
  });

  Cypress.Commands.add("userSignIn", () => {
    cy.signIn("user1", Cypress.env("USER1_PASSWORD"));
  });

  Cypress.Commands.add("visitPage", (path = "/", config = {}) => {
    cy.visit(path, config);
  });

  Cypress.Commands.add("dbReset", () => {
    cy.exec("docker compose exec -T web node artifacts/db-reset.js", {
      timeout: 30000,
      failOnNonZeroExit: true
    });
  });

}());
