describe('/metrics/', () => {
  describe('challenge "exposedMetricsChallenge"', () => {
    it('Challenge is solved on accessing the /metrics route', () => {
      cy.request('/metrics').its('status').should('eq', 200)
      cy.expectChallengeSolved({ challenge: 'Exposed Metrics' })
      // Add assertion to ensure the expected data is returned
      cy.request('/metrics').then(response => {
        expect(response.body).to.have.property('expectedProperty', 'expectedValue')
      })
    })
  })
})
