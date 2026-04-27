# 本地内容搜索桌面应用章程

## 核心原则

### I. H5 + Electron 桌面应用
应用使用 H5 网页技术构建，并使用 Electron 打包为桌面应用。所有 UI 渲染使用嵌入在 Electron webview 中的网页标准（HTML/CSS/JavaScript）。

### II. Angular 框架
用户界面必须使用 Angular 框架实现。组件、服务和模块必须遵循 Angular 最佳实践和惯用模式。

### III. TinyUI 组件库（强制要求）
所有 UI 组件必须使用内部 tinyui 组件库（tiny3/tinyplus3/tinycloud）。tinyui 中不可用的自定义 UI 元素必须在实施前经过讨论和批准。
- **理由**：确保与其他内部产品的 UI 一致性，简化维护工作
- **例外流程**：通过架构审查申请 tinyui 中不可用的组件

### IV. DesignToken 设计规范（强制要求）
所有样式值必须使用华为云 DesignToken CSS 变量，禁止使用硬编码固定值。

#### 颜色 (Color)
使用 `var(--ti-color-*)` 格式的 CSS 变量：
| 用途 | CSS 变量 | 示例值 |
|------|----------|--------|
| 成功背景色 | `--ti-color-bg-success` | #E6F2D5 |
| 成功边框色 | `--ti-color-border-success` | - |
| 成功图标色 | `--ti-color-icon-success` | #5CB300 |
| 错误背景色 | `--ti-color-bg-error` | #FCE3E1 |
| 错误边框色 | `--ti-color-border-error` | #F23030 |
| 错误图标色 | `--ti-color-icon-error` | #F23030 |
| 警告背景色 | `--ti-color-bg-warning` | #FFEBD1 |
| 警告图标色 | `--ti-color-icon-warning` | #FF8800 |
| 提示背景色 | `--ti-color-bg-info` | #DEECFF |
| 提示图标色 | `--ti-color-icon-info` | #1476FF |

#### 圆角 (Border Radius)
使用 `var(--ti-border-radius-*)` 格式的 CSS 变量：
| 用途 | CSS 变量 | 值 |
|------|----------|-----|
| 常规圆角 | `--ti-border-radius-normal` | 6px |
| 小尺寸圆角 | `--ti-border-radius-4` | 4px |
| 大尺寸圆角 | `--ti-border-radius-5` | 8px |
| 胶囊圆角 | `--ti-border-radius-6` | 999px |
| 卡片圆角 | `--ti-border-radius-9` | 8px |

#### 阴影 (Shadow)
使用 `var(--ti-shadow-*)` 格式的 CSS 变量：
| 用途 | CSS 变量 | 值 |
|------|----------|-----|
| 小阴影-上 | `--ti-shadow-s-up` | 0 -1px 4px 0 rgba(0,0,0,0.08) |
| 小阴影-下 | `--ti-shadow-s-down` | 0 1px 4px 0 rgba(0,0,0,0.08) |
| 中阴影-下 | `--ti-shadow-m-down` | 0 2px 12px 0 rgba(0,0,0,0.16) |
| 大阴影-下 | `--ti-shadow-l-down` | 0 4px 16px 0 rgba(0,0,0,0.08) |
| 特大阴影-下 | `--ti-shadow-xl-down` | 0 8px 24px 0 rgba(0,0,0,0.16) |
| 弹窗阴影 | `--ti-shadow-xl-down` | 0 8px 24px 0 rgba(0,0,0,0.16) |
| 卡片悬浮 | `--ti-shadow-0` | 0 4px 16px 0 rgba(0,0,0,0.08) |

#### 间距 (Spacing)
使用 `var(--ti-space-*)` 格式的 CSS 变量：
| 用途 | CSS 变量 | 值 |
|------|----------|-----|
| 基础间距 | `--ti-space-base` | 4px |
| 2倍间距 | `--ti-space-2x` | 8px |
| 3倍间距 | `--ti-space-3x` | 12px |
| 4倍间距 | `--ti-space-4x` | 16px |
| 5倍间距 | `--ti-space-5x` | 20px |
| 6倍间距 | `--ti-space-6x` | 24px |
| 8倍间距 | `--ti-space-8x` | 32px |
| 半间距 | `--ti-space-half` | 2px |
| 3x半间距 | `--ti-space-half-3x` | 6px |

#### 字体字号 (Typography)
使用 `var(--ti-font-size-*)` 和 `var(--ti-font-weight-*)` 格式的 CSS 变量：
| 用途 | CSS 变量 | 值 |
|------|----------|-----|
| 超小字号 | `--ti-font-size-xs` | 10px |
| 小字号 | `--ti-font-size-s` | 12px |
| 默认字号 | `--ti-font-size-base` | 12px / 14px |
| 中字号 | `--ti-font-size-m` | 14px / 16px |
| 大字号 | `--ti-font-size-l` | 16px / 18px |
| 超大字号 | `--ti-font-size-xl` | 18px / 20px |
| 2倍大字号 | `--ti-font-size-2xl` | 20px / 24px |
| 细体字重 | `--ti-font-weight-thin` | 200 |
| 常规字重 | `--ti-font-weight-regular` | 400 |
| 粗体字重 | `--ti-font-weight-medium` | 600 |
| 行高 | `--ti-lineheight-base` | 1.5 |
| 字体家族 | `--ti-font-family` | 系统字体栈 |

#### 尺寸 (Size)
使用 `var(--ti-size-*)` 格式的 CSS 变量：
| 用途 | CSS 变量 | 值 |
|------|----------|-----|
| 基础尺寸 | `--ti-size-base` | 2px |
| 4倍尺寸 | `--ti-size-4x` | 8px |
| 8倍尺寸 | `--ti-size-8x` | 16px |
| 12倍尺寸 | `--ti-size-12x` | 24px |
| 14倍尺寸 | `--ti-size-14x` | 28px |
| 16倍尺寸 | `--ti-size-16x` | 32px |
| 20倍尺寸 | `--ti-size-20x` | 40px |

- **理由**：确保 UI 一致性，支持主题切换（浅色/深色模式），简化样式维护
- **例外流程**：通过架构审查申请新的 DesignToken
- **参考文档**：`华为云&合营云_Design Token.xlsx`

### V. 测试驱动开发
TDD 是强制性的：测试必须在实现之前编写。严格遵循红-绿-重构周期。业务逻辑单元测试覆盖率必须达到 80%。

### VI. 跨平台兼容性
应用必须支持 Windows 主要平台，同时考虑未来 macOS/Linux 的兼容性。平台特定代码必须被隔离和抽象。

## 技术栈

### 运行时环境
- **前端**：H5 (HTML5/CSS3/ECMAScript 6+)
- **桌面外壳**：Electron（最新稳定版）
- **UI 框架**：Angular（最新稳定版）
- **组件库**：tinyui (tiny3/tinyplus3/tinycloud)

### 构建与开发
- **包管理器**：npm/yarn
- **构建工具**：Angular CLI / electron-builder
- **类型系统**：TypeScript（严格模式）

### 质量保证
- **单元测试**：Jest / Karma + Jasmine
- **端到端测试**：Cypress / Spectron
- **代码检查**：ESLint / TSLint 配置 Angular 规则

## 开发工作流

### 代码审查要求
- 所有 PR 必须至少有一名审查者
- CI 流水线必须通过才能合并
- UI 更改必须通过端到端测试
- 渲染更改必须包含性能基准测试

### 版本控制
- 功能分支：`###-feature-name` 格式
- 提交信息：遵循 Conventional Commits 规范
- 受保护的主分支

### 架构分层
```
src/
├── core/           # 业务逻辑、服务
├── shared/         # 共享工具、模型
├── features/       # 功能模块
├── components/     # 可复用 UI 组件
└── assets/         # 静态资源
```

## 治理

**修订程序**：对本章程的修改需要：
1. 附带理由的提案草案
2. 架构审查
3. 团队审批
4. 文档更新

**合规性**：使用本章程的所有项目必须在以下阶段进行合规验证：
- 功能规格审查
- 实现规划
- 代码审查
- 发布准备

**版本**：1.2.0 | **批准日期**：2026-04-27 | **最后修订**：2026-04-27