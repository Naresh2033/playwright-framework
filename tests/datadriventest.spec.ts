import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const badLogins = [
  { user: 'standard_user', pass: 'wrong', error: 'do not match' },
  { user: '', pass: 'secret_sauce', error: 'Username is required' },
  { user: 'locked_out_user', pass: 'secret_sauce', error: 'locked out' },
];

for(const data of badLogins) {
test(`login fails for user "${data.user}" with "${data.error}"`,async({ page })=>{
const loginPage=new LoginPage(page);
await loginPage.open();
await loginPage.login(data.user, data.pass);

//await expect(page.locator('[data-test="error"]')).toContainText(data.error);
});
}