describe('本地文件搜索 - 文件夹选择', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('T053 - 应该显示文件夹选择按钮', () => {
    cy.get('button').contains('选择文件夹').should('be.visible');
  });

  it('T053 - 应该显示未选择文件夹的提示', () => {
    cy.get('input[placeholder="请输入搜索关键词"]').type('test');
    cy.get('button').contains('搜索').click();
    cy.get('.error-message').should('contain', '请选择搜索文件夹');
  });

  it('T053 - 应该能够保存和加载上次的文件夹路径', () => {
    // 模拟 localStorage
    cy.window().then((win) => {
      win.localStorage.setItem('userPreferences', JSON.stringify({
        lastFolder: '/test/folder',
        searchHistory: []
      }));
    });
    cy.reload();
    cy.get('input[readonly]').should('contain', '/test/folder');
  });
});