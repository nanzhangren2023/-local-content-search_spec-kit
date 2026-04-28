describe('本地文件搜索 - 完整搜索流程', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('T040 - 应该能够打开搜索对话框并显示空状态', () => {
    cy.get('app-search-dialog').should('exist');
    cy.get('h1').should('contain', '本地文件搜索');
    cy.get('input[placeholder="请选择搜索文件夹"]').should('be.visible');
    cy.get('input[placeholder="请输入搜索关键词"]').should('be.visible');
    cy.get('button').contains('搜索').should('be.disabled');
  });

  it('T040 - 应该显示空关键词验证错误', () => {
    cy.get('button').contains('搜索').click();
    cy.get('.error-message').should('contain', '请输入搜索关键词');
  });

  it('T040 - 应该能够输入关键词并启用搜索按钮', () => {
    cy.get('input[placeholder="请输入搜索关键词"]').type('test');
    cy.get('button').contains('搜索').should('be.enabled');
  });

  it('T040 - 应该显示空结果提示', () => {
    cy.get('input[placeholder="请输入搜索关键词"]').type('nonexistentkeyword123');
    cy.get('button').contains('搜索').click();
    cy.get('.empty-state').should('contain', '请输入关键词并选择文件夹开始搜索');
  });
});