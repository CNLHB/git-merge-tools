# Git Merge Helper

快速将当前开发分支合并到目标分支（如 alpha/beta）并自动返回。

## 安装

### 方式一：全局安装（推荐）

```bash
# 进入工具目录
cd git-merge-tools

# 全局安装
npm install -g .
```

安装后可在任何项目中使用：
```bash
git-merge alpha
git-merge beta
```

### 方式二：项目内使用

将 `bin/git-merge.js` 复制到项目的 `script/` 目录，在 `package.json` 中添加：

```json
{
  "scripts": {
    "merge": "node script/git-merge.js"
  }
}
```

## 使用方法

```bash
# 合并当前分支到 alpha
git-merge alpha

# 合并当前分支到 beta
git-merge beta

# 合并到任意分支
git-merge develop
```

## 工作流程

```
┌─────────────────────────────────────────────────────────────┐
│  当前分支 (feat_xxx)                                         │
├─────────────────────────────────────────────────────────────┤
│  1. 检查工作区是否有未提交的更改                             │
│  2. 提示用户确认合并操作                                     │
│  3. git pull (更新当前分支)                                  │
│  4. git checkout alpha/beta                                 │
│  5. git pull (更新目标分支)                                  │
│  6. git merge feat_xxx (合并到目标分支)                      │
│  7. git push (推送目标分支)                                  │
│  8. git checkout feat_xxx (返回原分支)                       │
└─────────────────────────────────────────────────────────────┘
```

## 安全特性

- ✅ 合并前检查工作区状态
- ✅ 执行前需要用户确认
- ✅ 自动 pull 确保代码最新
- ✅ 错误时停止并提示
- ✅ 完成后自动返回原分支

## 卸载

```bash
npm uninstall -g git-merge-helper
```
