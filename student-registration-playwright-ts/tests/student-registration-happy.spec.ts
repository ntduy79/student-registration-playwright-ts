import path from 'node:path';
import { test, expect } from './fixtures';
import { validRegistration } from './test-data';

test.describe('Student Registration - happy path', () => {
  test('registers a student with valid required and optional information', async ({ registration, page }) => {
    const data = validRegistration;

    await registration.fillRequiredFields(data);
    await registration.email.fill(data.email);
    await registration.dateOfBirth.fill(data.dateOfBirth);
    await registration.selectSubject(data.subject);
    await registration.hobbiesSports.check();
    await registration.hobbiesReading.check();
    await registration.picture.setInputFiles(path.join(__dirname, '../test-data/sample.png'));
    await registration.currentAddress.fill(data.address);
    await registration.selectState(data.state);
    await registration.selectCity(data.city);

    await registration.submit();

    await expect(registration.resultModal).toBeVisible();
    await expect(registration.resultModal).toContainText(`${data.firstName} ${data.lastName}`);
    await expect(registration.resultModal).toContainText(data.email);
    await expect(registration.resultModal).toContainText(data.gender);
    await expect(registration.resultModal).toContainText(data.mobile);
    await expect(registration.resultModal).toContainText(data.subject);
    await expect(registration.resultModal).toContainText('Sports');
    await expect(registration.resultModal).toContainText('Reading');
    await expect(registration.resultModal).toContainText('sample.png');
    await expect(registration.resultModal).toContainText(data.address);
    await expect(registration.resultModal).toContainText(`${data.state} ${data.city}`);
  });

  test('allows selecting each gender and enforces single selection', async ({ registration }) => {
    await registration.genderMale.check();
    await expect(registration.genderMale).toBeChecked();

    await registration.genderFemale.check();
    await expect(registration.genderFemale).toBeChecked();
    await expect(registration.genderMale).not.toBeChecked();

    await registration.genderOther.check();
    await expect(registration.genderOther).toBeChecked();
    await expect(registration.genderFemale).not.toBeChecked();
  });

  test('allows selecting multiple hobbies and unchecking one', async ({ registration }) => {
    await registration.hobbiesSports.check();
    await registration.hobbiesReading.check();
    await registration.hobbiesMusic.check();

    await expect(registration.hobbiesSports).toBeChecked();
    await expect(registration.hobbiesReading).toBeChecked();
    await expect(registration.hobbiesMusic).toBeChecked();

    await registration.hobbiesReading.uncheck();
    await expect(registration.hobbiesReading).not.toBeChecked();
    await expect(registration.hobbiesSports).toBeChecked();
    await expect(registration.hobbiesMusic).toBeChecked();
  });

  test('allows adding and removing a subject', async ({ registration, page }) => {
    await registration.selectSubject('Maths');
    await expect(page.locator('#subjectsContainer')).toContainText('Maths');

    await registration.selectSubject('Physics');
    await expect(page.locator('#subjectsContainer')).toContainText('Physics');
    await expect(page.locator('#subjectsContainer')).toContainText('Maths');

    await page.locator('#subjectsContainer').getByText('Maths', { exact: true })
      .locator('..').locator('..').getByLabel('Remove Maths').click();

    await expect(page.locator('#subjectsContainer').getByText('Maths', { exact: true })).toHaveCount(0);
    await expect(page.locator('#subjectsContainer')).toContainText('Physics');
  });

  test('enables City after selecting State and updates city options when State changes', async ({ registration, page }) => {
    await expect(registration.cityInput).toBeDisabled();

    await registration.selectState('NCR');
    await expect(registration.cityInput).toBeEnabled();
    await registration.selectCity('Delhi');
    await expect(page.locator('#city')).toContainText('Delhi');

    await registration.selectState('Haryana');
    await expect(page.locator('#city')).not.toContainText('Delhi');

    await registration.selectCity('Karnal');
    await expect(page.locator('#city')).toContainText('Karnal');
    /// there is a bug, when updating a different state, the city doesn't change
  });

  test('accepts a valid email format', async ({ registration }) => {
    await registration.email.fill('alex.morgan@example.com');
    expect(await registration.isValid(registration.email)).toBeTruthy();
  });

  test('accepts a ten-digit mobile number', async ({ registration }) => {
    await registration.mobile.fill('1234567890');
    expect(await registration.isValid(registration.mobile)).toBeTruthy();
  });

  test('accepts text in Current Address', async ({ registration }) => {
    const address = 'Apartment 12, 45 Example Road';
    await registration.currentAddress.fill(address);
    await expect(registration.currentAddress).toHaveValue(address);
  });

  test('allows setting Date of Birth', async ({ registration }) => {
    await registration.dateOfBirth.fill('15 May 2001');
    await expect(registration.dateOfBirth).toHaveValue('15 May 2001');
  });
});
