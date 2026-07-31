import { test, expect } from '@playwright/test';

test.describe('OrangeHRM Login Scenarios', () => {
  const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

  test.beforeEach(async ({ page }) => {
    // Navigate to the login page before each test
    await page.goto(loginUrl);
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    // Fill in valid credentials
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    
    // Click the login button
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify successful login by checking the URL or a dashboard element
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    // Capture screenshot
    await page.screenshot({ path: 'screenshots/login-success.png' });
  });

  test('should show error with invalid credentials', async ({ page }) => {
    // Fill in invalid credentials
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('wrongpassword');
    
    // Click the login button
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify error message is displayed
    const errorMessage = page.locator('.oxd-alert-content-text');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toHaveText('Invalid credentials');

    // Capture screenshot
    await page.screenshot({ path: 'screenshots/login-invalid-credentials.png' });
  });

  test('should require username and password', async ({ page }) => {
    // Click login without filling anything
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify required field validation messages
    const requiredMessages = page.locator('.oxd-input-field-error-message');
    await expect(requiredMessages).toHaveCount(2); // One for username, one for password
    await expect(requiredMessages.first()).toHaveText('Required');
    await expect(requiredMessages.nth(1)).toHaveText('Required');

    // Capture screenshot
    await page.screenshot({ path: 'screenshots/login-empty-fields.png' });
  });
});
