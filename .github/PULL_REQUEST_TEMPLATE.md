## 变更概要（Summary）

<!-- 简述本 PR 解决的问题或新增的能力，并关联对应 Issue（例如 Closes #12） -->

## 变更类型（Type of Change）

- [ ] Bug 修复（Bug fix）
- [ ] 新特性（Feature）
- [ ] 性能优化（Performance）
- [ ] 文档 / 交互试玩页（Docs / Demo）
- [ ] 重构 / 测试 / CI（Refactor / Tests / CI）

## 验证步骤（Verification）

- [ ] `npm run format:check` 通过
- [ ] `npm run typecheck` 通过
- [ ] `npm run test` 全部通过
- [ ] `npm run check:manifests` 无 BOM、JSON 全部合法
- [ ] 若修改了 `src/`，已重新运行 `npm run build` 并提交更新后的 `dist/host/index.js` 与 `dist/client.js`
- [ ] 未在代码、测试或文档中引入个人本机路径、私密工作区信息或敏感凭据
- [ ] 未擅自修改 `package.json` 的 `version` 字段（常规功能/修复 PR）

## 补充说明 / 截图（Notes / Screenshots）

<!-- 如有界面或交互变动，欢迎附带脱敏后的截图或录屏 -->
