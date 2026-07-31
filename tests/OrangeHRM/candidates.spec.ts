import { test, expect } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

test.describe('OrangeHRM Add Candidate Scenarios', () => {
  const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
  
  // Load test data
  const dataPath = path.join(__dirname, '../../test-data/candidate-data.json');
  const candidateData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

  test('should successfully add a new candidate', async ({ page }) => {
    // 1. Precondition: Login
    await page.goto(loginUrl);
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/.*dashboard/);

    // 2. Precondition: Click "Recruitment" in sidebar
    await page.getByRole('link', { name: 'Recruitment' }).click();
    await expect(page).toHaveURL(/.*recruitment/);

    // 3. Precondition: Click "Add" button
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page).toHaveURL(/.*addCandidate/);

    // 4. Fill in Full Name
    await page.getByPlaceholder('First Name').fill(candidateData.firstName);
    await page.getByPlaceholder('Middle Name').fill(candidateData.middleName);
    await page.getByPlaceholder('Last Name').fill(candidateData.lastName);

    // 5. Select Vacancy Dropdown
    // Click to open custom dropdown
    await page.locator('.oxd-select-text').click();
    // Wait for dropdown menu options to be visible
    await page.waitForSelector('.oxd-select-option');
    // Log all options to console for debugging
    const options = await page.locator('.oxd-select-option').allTextContents();
    console.log('Available Vacancy options:', options);

    // If options has valid values and not "No Records Found", select one
    const validOptions = options.filter(opt => opt !== '-- Select --' && opt !== 'No Records Found' && opt.trim() !== '');
    if (validOptions.length > 0) {
      const targetOptionText = validOptions.includes(candidateData.vacancy) ? candidateData.vacancy : validOptions[0];
      console.log(`Selecting vacancy: "${targetOptionText}"`);
      await page.locator('.oxd-select-option').filter({ hasText: targetOptionText }).click();
    } else {
      console.warn('No valid vacancy options found. Skipping vacancy selection.');
      // Click again on the dropdown to close it
      await page.locator('.oxd-select-text').click();
    }

    // 6. Fill Email
    // Target input field inside the group with "Email" label
    await page.locator('div.oxd-input-group:has-text("Email")').locator('input').fill(candidateData.email);

    // 7. Fill Contact Number
    // Target input field inside the group with "Contact Number" label
    await page.locator('div.oxd-input-group:has-text("Contact Number")').locator('input').fill(candidateData.contactNumber);

    // 8. Upload Resume
    const fileInput = page.locator('input[type="file"]');
    const absoluteResumePath = path.resolve(candidateData.resumePath);
    await fileInput.setInputFiles(absoluteResumePath);

    // 9. Fill Keywords
    await page.locator('div.oxd-input-group:has-text("Keywords")').locator('input').fill(candidateData.keywords);

    // 10. Fill Notes
    await page.locator('div.oxd-input-group:has-text("Notes")').locator('textarea').fill(candidateData.notes);

    // 11. Check Consent to keep data
    const consentCheckbox = page.locator('.oxd-checkbox-wrapper label input');
    // Click the checkbox wrapper or checkbox itself
    await page.locator('.oxd-checkbox-wrapper').click();

    // Take screenshot before saving
    await page.screenshot({ path: 'screenshots/add-candidate-filled.png' });

    // 12. Save Candidate
    await page.getByRole('button', { name: 'Save' }).click();

    // 13. Verify success message (toast) or redirection
    // Usually OrangeHRM shows a success toast and redirects to Application Stage or Candidate Details
    const successToast = page.locator('.oxd-toast-container');
    await expect(successToast).toBeVisible({ timeout: 10000 });
    await expect(successToast).toContainText('Successfully Saved');

    // Wait for the page to render the candidate's name after redirection
    const expectedFullName = `${candidateData.firstName} ${candidateData.middleName} ${candidateData.lastName}`;
    
    // Verify the name is displayed on the page
    await expect(page.locator('body')).toContainText(expectedFullName, { timeout: 10000 });

    // Take screenshot after verifying name on the page
    await page.screenshot({ path: 'screenshots/add-candidate-success-verified.png' });
  });
});
