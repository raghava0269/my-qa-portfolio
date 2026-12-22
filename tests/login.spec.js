const { test,expect }=require('@playwright/test');
test('valid user can login', async({page})=>{
    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page).toHaveURL(/inventory/);
});

test ('Login fails with wrong password', async({page})=>{
    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('standard_sauce');
    await page.locator('#login-button').click();
    await expect(page.locator('[data-test="error"]')).toBeVisible();
}
);

test ('locked username shows error', async ({page})=>{
    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('locked_out_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
});

test('empty username shows error', async({page})=>{
    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page.locator('[data-test="error"]')).toContainText('Username is required');
});