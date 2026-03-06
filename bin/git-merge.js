#!/usr/bin/env node

import { execSync } from 'child_process';
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise(resolve => rl.question(prompt, resolve));
}

function exec(command, description) {
  console.log(`\n🔄 ${description}`);
  console.log(`   $ ${command}`);
  try {
    execSync(command, { encoding: 'utf-8', stdio: 'inherit' });
  } catch (error) {
    console.error(`❌ 失败: ${error.message}`);
    throw error;
  }
}

async function main() {
  const args = process.argv.slice(2);
  const targetBranch = args[0];

  if (!targetBranch) {
    console.log('');
    console.log('  用法: git-merge <branch>');
    console.log('  示例: git-merge alpha');
    console.log('        git-merge beta');
    console.log('        git-merge develop');
    console.log('');
    rl.close();
    process.exit(1);
  }

  try {
    // 获取当前分支
    const currentBranch = execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf-8' }).trim();
    console.log('');
    console.log(`  📍 当前分支: ${currentBranch}`);
    console.log(`  🎯 目标分支: ${targetBranch}`);

    // 检查是否有未提交的更改
    const status = execSync('git status --porcelain', { encoding: 'utf-8' });
    if (status.trim()) {
      console.log('');
      console.log('  ⚠️  检测到未提交的更改，请先提交或暂存！');
      rl.close();
      process.exit(1);
    }

    // 用户确认
    const confirm = await question(`\n  确认要将 ${currentBranch} 合并到 ${targetBranch} 吗？(y/n) `);
    if (confirm.toLowerCase() !== 'y') {
      console.log('  已取消');
      rl.close();
      process.exit(0);
    }

    console.log('');
    // 更新当前分支
    exec('git pull', '📥 更新当前分支');

    // 切换到目标分支
    exec(`git checkout ${targetBranch}`, `🔀 切换到 ${targetBranch}`);

    // 更新目标分支
    exec('git pull', '📥 更新目标分支');

    // 合并当前分支
    exec(`git merge ${currentBranch}`, `🔗 合并 ${currentBranch} 到 ${targetBranch}`);

    // 推送更改
    exec('git push', '📤 推送更改');

    // 切换回原分支
    exec(`git checkout ${currentBranch}`, `🔙 切换回 ${currentBranch}`);

    console.log('');
    console.log('  ✅ 完成！');
    console.log(`     ${currentBranch} 已成功合并到 ${targetBranch} 并推送`);
    console.log('');

  } catch (error) {
    console.error('');
    console.error('  ❌ 发生错误，请检查！');
    console.error('');
  } finally {
    rl.close();
  }
}

main();
