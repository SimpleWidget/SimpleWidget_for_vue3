/*
 * @Author: Coan
 * @Date: 2022-10-05 19:26:39
 * @LastEditors: Coan
 * @LastEditTime: 2022-10-05 19:26:42
 * @FilePath: /SimpleWidget_for_vue3/scripts/verifyCommit.js
 * @Description: 校验 commit message 是否符合约定式提交规范
 */
import { readFileSync } from 'node:fs';

const msg = readFileSync('.git/COMMIT_EDITMSG', 'utf-8')
  .trim()
  .split('\n')[0]
  .trim();

const commitRE =
  /^(revert: )?(feat|fix|docs|dx|style|refactor|perf|test|workflow|build|ci|chore|types|wip|release)(\(.+\))?: .{1,50}/;
const mergeRe = /^(Merge pull request|Merge branch)/;

if (!commitRE.test(msg) && !mergeRe.test(msg)) {
  console.log('git commit信息校验不通过');

  console.error(`git commit的信息格式不对, 需要使用 title(scope): desc的格式
      比如 fix: xxbug
      feat(test): add new
      具体校验逻辑看 scripts/verifyCommit.js
    `);
  process.exit(1);
} else {
  console.log('git commit信息校验通过');
}
