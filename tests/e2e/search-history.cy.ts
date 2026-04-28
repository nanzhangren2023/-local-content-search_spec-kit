describe('本地文件搜索 - 搜索历史', () => {
  beforeEach(() => {
    cy.visit('/');
    // 模拟已有搜索历史
    cy.window().then((win) => {
      win.localStorage.setItem('userPreferences', JSON.stringify({
        lastFolder: '',
        searchHistory: ['keyword1', 'keyword2', 'keyword3']
      }));
    });
    cy.reload();
  });

  it('T067 - 应该在页面加载时显示搜索历史', () => {
    cy.get('.search-history').should('be.visible');
    cy.get('.history-item').should('have.length', 3);
  });

  it('T067 - 应该能够点击历史记录触发搜索', () => {
    cy.get('.history-item').first().click();
    cy.get('input[placeholder="请输入搜索关键词"]').should('have.value', 'keyword3');
  });

  it('T067 - 搜索后应该更新历史记录', () => {
    cy.get('input[placeholder="请输入搜索关键词"]').type('newkeyword');
    cy.get('input[readonly]').type('/test/folder');
    cy.get('button').contains('搜索').click();
    cy.get('.history-item').first().should('contain', 'newkeyword');
  });

  it('T067 - 应该限制历史记录最多10条', () => {
    const history = Array.from({ length: 15 }, (_, i) => `keyword${i}`);
    cy.window().then((win) => {
      win.localStorage.setItem('userPreferences', JSON.stringify({
        lastFolder: '',
        searchHistory: history
      }));
    });
    cy.reload();
    cy.get('.history-item').should('have.length', 10);
  });
});