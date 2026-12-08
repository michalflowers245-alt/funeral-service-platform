# 叠乐买殡葬服务体验原型

一个用于预览殡葬服务查询、服务选项和费用计算流程的中文网页原型。它适合产品讨论、界面演示和前端开发，不是可用于真实服务的殡葬平台。

> **当前状态：交互原型。** 页面中的服务点、地址和金额是合成示例；地图、定位、真实报价、服务预约、客服回拨和紧急联系均未接入。请勿据此安排服务或处理紧急情况。

## 项目能做什么

- 浏览殡仪用品、车辆和纪念用品的示例卡片。
- 在本地合成的演示记录中筛选文本。
- 选择示例项目并计算页面内的演示金额。
- 在桌面和手机宽度下预览原型页面。
- 查看明确说明的演示边界；不会拨号、提交预约或收集手机号、地址和设备位置。

## 本地运行

需要 Node.js 20.9 或更新版本，以及 npm。

```bash
npm ci
npm run dev
```

在终端显示的本机地址打开页面，通常是 <http://localhost:3000>。生产构建与本地生产预览：

```bash
npm run lint
npm run build
npm start
```

## 配置说明

`.env.example` 列出的高德地图 Key 只对应仓库中保留的旧版 `lib/amap.ts` 适配代码；当前主页面没有调用这段适配代码。填写变量不会启用真实地点查询。不要把真实密钥提交到仓库。

## 数据与隐私

- 页面位置和金额由前端示例数据提供，筛选仅在当前页面状态中进行。
- 当前版本不会请求浏览器定位，不向服务端提交个人信息，也没有数据库或预约接口。
- `package.json` 中的应用仅用于本地演示；线上页面是否更新，以部署平台的实际回执为准。
- 页面中的示例不构成医疗、法律、殡葬或价格建议。

## 常见问题

**为什么查不到真实服务点？** 当前没有接入地点服务，列表是合成样例。

**为什么按钮不创建预约？** 预约和客服接口尚未实现。演示按钮只显示状态说明，不保存或发送联系信息。

**为什么本地构建需要联网？** Next.js 构建可能会从 Google Fonts 获取 Inter 字体；如果字体源不可访问，构建可能失败。若要部署到受限网络，建议改为经授权并随项目发布的本地字体或系统字体栈。

## 反馈与维护

- [提交问题或功能建议](https://github.com/michalflowers245-alt/funeral-service-platform/issues)
- 维护记录见 [CHANGELOG.md](CHANGELOG.md)，提交约定见 [CONTRIBUTING.md](CONTRIBUTING.md)。
- 同类项目与设计取舍见 [DESIGN_REFERENCES.md](DESIGN_REFERENCES.md)。

## 许可证

原创应用源码采用 MIT。第三方依赖、标志、外部服务和内容各自保留其适用许可；详见 [LICENSE-SCOPE.md](LICENSE-SCOPE.md)。


## 工具链维护

2026-12-08 在隔离克隆中检查 ESLint 升级：当前 `eslint@9.39.5` 已进入官方 EOL 阶段；`eslint-config-next@16.5.1` 的 peer 范围写为 ESLint `>=9`，但其依赖的 `eslint-plugin-import`、`eslint-plugin-jsx-a11y` 和 `eslint-plugin-react` 仍将 peer 范围限制在 ESLint 9。试装 `eslint@10.16.0` 时 `npm run lint`、`npm run build` 都通过，安装器仍报告 peer 冲突，因此本次保留原锁定。待这些插件正式支持 ESLint 10 后再升级，或另行迁移到兼容的 lint 工具链。

- [ESLint 版本支持状态](https://eslint.org/version-support/)
- [Next.js ESLint 配置说明](https://nextjs.org/docs/pages/api-reference/config/eslint)
