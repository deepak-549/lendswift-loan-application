describe('LendSwift application journeys', () => {
  beforeEach(() => { cy.visit('/'); });
  it('renders the application and progress indicator', () => { cy.contains('What kind of loan do you need?').should('be.visible'); cy.get('[role="progressbar"]').should('exist'); });
  it('shows three loan products', () => { cy.contains('Personal loan').should('be.visible'); cy.contains('Home loan').should('be.visible'); cy.contains('Business loan').should('be.visible'); });
  it('blocks an empty loan step', () => { cy.contains('Continue').click(); cy.contains('Select a loan purpose.').should('be.visible'); });
  it('changes the loan type selection', () => { cy.get('input[value="home"]').check({ force: true }); cy.contains('Up to ₹1 crore').should('be.visible'); });
  it('shows personal loan limits', () => { cy.get('input[value="personal"]').should('be.checked'); cy.contains('50,000').should('exist'); });
  it('shows business loan limits', () => { cy.get('input[value="business"]').check({ force: true }); cy.contains('Up to ₹50 lakh').should('be.visible'); });
  it('preserves values when moving backward', () => { cy.get('input[name="loanAmount"]').clear().type('250000'); cy.get('select[name="purpose"]').select('Personal expenses'); cy.contains('Continue').click(); cy.contains('Tell us about yourself').should('be.visible'); cy.contains('Previous').click(); cy.get('input[name="loanAmount"]').should('have.value', '250000'); });
  it('opens personal information step after valid loan details', () => { cy.get('select[name="purpose"]').select('Personal expenses'); cy.contains('Continue').click(); cy.contains('Tell us about yourself').should('be.visible'); });
  it('shows required personal information errors', () => { cy.get('select[name="purpose"]').select('Personal expenses'); cy.contains('Continue').click(); cy.contains('Continue').click(); cy.contains('Applicant must be between 21 and 65 years old.').should('be.visible'); });
  it('rejects an invalid mobile number', () => { cy.get('select[name="purpose"]').select('Personal expenses'); cy.contains('Continue').click(); cy.get('input[name="mobile"]').type('123'); cy.contains('Continue').click(); cy.contains('Enter a 10-digit mobile number').should('exist'); });
  it('supports a 320px viewport', () => { cy.viewport(320, 740); cy.get('body').should('be.visible'); cy.get('.form-card').should('be.visible'); });
  it('supports tablet viewport', () => { cy.viewport(768, 1024); cy.get('.workspace').should('be.visible'); });
  it('updates loan options for a home loan selection', () => { cy.get('input[value="home"]').check({ force: true }); cy.contains('Up to ₹1 crore').should('be.visible'); cy.get('select[name="purpose"]').find('option').should('have.length.greaterThan', 2); });
  it('has accessible labels for form controls', () => { cy.get('input[name="loanAmount"]').should('have.attr', 'id'); cy.get('label[for="loanAmount"]').should('exist'); });
  it('does not navigate when continue is clicked repeatedly with invalid data', () => { cy.contains('Continue').click(); cy.contains('Continue').click(); cy.contains('What kind of loan do you need?').should('be.visible'); });
  it('allows the user to choose a fresh application after a draft is corrupted', () => { cy.window().then((win) => win.localStorage.setItem('lendswift_draft_personal', 'corrupt-data')); cy.reload(); cy.contains('What kind of loan do you need?').should('be.visible'); });
});
