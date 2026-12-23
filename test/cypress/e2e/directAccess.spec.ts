describe('/', () => {
  describe('challenge "easterEggLevelTwoChallenge"', () => {
    it('should be able to access "secret" url for easter egg', () => {
      cy.on('uncaught:exception', (err) => {
        if (err.message.includes('getExtension') || err.message.includes('Cannot read properties of null')) {
          return false
        }
        return true
      })
      cy.visit(
        '/the/devs/are/so/funny/they/hid/an/easter/egg/within/the/easter/egg'
      )
      cy.expectChallengeSolved({ challenge: 'Nested Easter Egg' })
    })
  })

  describe('challenge "premiumPaywall"', () => {
    it('should be able to access "super secret" url for premium content', () => {
      // cy.visit requires a text/html response and this is an image hence cy.request has been used
      cy.request(
        '/this/page/is/hidden/behind/an/incredibly/high/paywall/that/could/only/be/unlocked/by/sending/1btc/to/us'
      ).its('status').should('eq', 200)
      cy.expectChallengeSolved({ challenge: 'Premium Paywall' })
    })
  })

  describe('challenge "privacyPolicyProofChallenge"', () => {
    it('should be able to access proof url for reading the privacy policy', () => {
      // cy.visit fails on a non 2xx status code hence passed the parameter
      cy.visit(
        '/we/may/also/instruct/you/to/refuse/all/reasonably/necessary/responsibility',
        { failOnStatusCode: false }
      )
      cy.expectChallengeSolved({ challenge: 'Privacy Policy Inspection' })
    })
  })

  describe('challenge "extraLanguage"', () => {
    it('should be able to access the Klingon translation file', () => {
      // cy.visit requires a text/html response and this is an image hence cy.request has been used
      cy.request('/assets/i18n/tlh_AA.json').its('status').should('eq', 200)
      cy.expectChallengeSolved({ challenge: 'Extra Language' })
    })
  })

  describe('challenge "retrieveBlueprintChallenge"', () => {
    it('should be able to access the blueprint file', () => {
      cy.task<string>('GetBlueprint').then((foundBlueprint: string) => {
        // cy.visit requires a text/html response and this is an STL file hence cy.request has been used
        cy.request(`/assets/public/images/products/${foundBlueprint}`).its('status').should('eq', 200)
      })
      cy.expectChallengeSolved({ challenge: 'Retrieve Blueprint' })
    })
  })

  describe('challenge "missingEncodingChallenge"', () => {
    it('should be able to access the crazy cat photo', () => {
      // cy.visit requires a text/html response and this is an image hence cy.request has been used
      cy.request(
        '/assets/public/images/uploads/%E1%93%9A%E1%98%8F%E1%97%A2-%23zatschi-%23whoneedsfourlegs-1572600969477.jpg'
      ).its('status').should('eq', 200)
      cy.expectChallengeSolved({ challenge: 'Missing Encoding' })
    })
  })

  describe('challenge "securityPolicyChallenge"', () => {
    it('should be able to access the security.txt file', () => {
      // cy.visit requires a text/html response and this is an image hence cy.request has been used
      cy.request('/.well-known/security.txt').its('status').should('eq', 200)
      cy.expectChallengeSolved({ challenge: 'Security Policy' })
    })
  })

  describe('challenge "emailLeakChallenge"', () => {
    it('should be able to request the callback on /rest/user/whoami', () => {
      // cy.visit requires a text/html response and this is a text/javascript hence cy.request has been used
      cy.request('/rest/user/whoami?callback=func').its('status').should('eq', 200)
      cy.expectChallengeSolved({ challenge: 'Email Leak' })
    })
  })

  describe('challenge "accessLogDisclosureChallenge"', () => {
    it("should be able to access today's access log file", () => {
      // cy.visit requires a text/html response hence cy.request has been used
      cy.task<Date>('toISO8601').then((date: Date) => {
        cy.request(`/support/logs/access.log.${date.toString()}`).its('status').should('eq', 200)
      })
      cy.expectChallengeSolved({ challenge: 'Access Log' })
    })
  })

  describe('challenge "misplacedIacFiles"', () => {
    it('should be able to access infrastructure files via directory listing', () => {
      cy.request('/infrastructure/Dockerfile').its('status').should('eq', 200)
      cy.expectChallengeSolved({ challenge: 'Misplaced IaC Files' })
    })
  })
})
