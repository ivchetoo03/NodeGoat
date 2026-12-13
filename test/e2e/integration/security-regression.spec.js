describe("Security regression tests", () => {
  before(() => {
    cy.dbReset();
  });

  afterEach(() => {
    cy.visitPage("/logout");
  });

  //TEST 1
  it("Contribution validation", () => {
    cy.userSignIn();
    cy.visitPage("/contributions");

    cy.request({
      method: "POST",
      url: "/contributions",
      form: true,
      body: {
        preTax: "2+3",
        afterTax: "0",
        roth: "0"
      }
    }).then(res => {
      expect(res.body).to.include(
        "Invalid contribution percentages"
      );
    });
  });

  //TEST 2
  it("Redirect validation", () => {
    cy.userSignIn();

    cy.request({
      url: "/learn?url=/dashboard",
      failOnStatusCode: false,
      followRedirect: false
    }).its("status").should("eq", 400);
  });

  //TEST 3
    it("Allocation access control", () => {
    cy.userSignIn();
    cy.visitPage("/allocations/2");

    cy.get(".panel-body p strong").invoke("text").then(data => {
        cy.visitPage("/allocations/3");

        cy.get(".panel-body p strong")
        .invoke("text")
        .should("eq", data);
    });
    });

  //TEST 4
  it("Password validation", () => {
    cy.fixture("users/user.json").then(user => {
      cy.signIn("user1", user.pass);
    });

    cy.url().should("include", "/login");

    cy.userSignIn();
    cy.visitPage("/contributions");
    cy.url().should("include", "/contributions");
  });

  //TEST 5
  it("Administrator access control", () => {
    cy.userSignIn();
    cy.visitPage("/contributions");
    cy.url().should("include", "/contributions");

    cy.request({
      url: "/benefits",
      followRedirect: false,
      failOnStatusCode: false
    }).its("status").should("be.oneOf", [302, 403]);

    cy.visitPage("/logout");
    cy.adminSignIn();
    cy.visitPage("/benefits");
    cy.url().should("include", "/benefits");
  });
});