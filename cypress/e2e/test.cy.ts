describe("Basic Tests", () => {
    it("opens the homepage", () => {
        cy.visit("/");
    });

    it("shows at least one album card", () => {
        cy.visit("/");
        cy.get('[data-cy="album-card"]').should("have.length.at.least", 1);
    });

    it("has a visible search input on the top", () => {
        cy.visit("/");
        cy.get('[data-cy="search-input"]').should("be.visible");
    });

    it("navigates to the first album detail", () => {
        cy.visit("/");
        cy.get('[data-cy="album-detail-button"]').first().click();
        cy.url().should("include", "/album/1");
    });

    it("album details should not be empty", () => {
        cy.visit("/");
        cy.get('[data-cy="album-detail-button"]').first().click();
        cy.get('[data-cy="album-name"]').should("not.be.empty");
        cy.get('[data-cy="album-author"]').should("not.be.empty");
    });

    it("shows a list of songs in the album detail", () => {
        cy.visit("/");
        cy.get('[data-cy="album-detail-button"]').first().click();
        cy.get('[data-cy="song-row"]').should("have.length.at.least", 2);
    });

    it("no album url shows no album found div", () => {
        cy.visit("/album/50000");
        cy.get('[data-cy="no-album-error"]').should("be.visible");
    });

    it("album detail shows loading state", () => {
        cy.intercept("GET", "/api/albums", {
            statusCode: 200,
            body: [{ id: 1, name: "Icon", author_name: "Tony Effe" }]
        }).as("getAlbums");

        cy.visit("/album/1");
        cy.get("p").contains("Loading...").should("be.visible");
    });
});
