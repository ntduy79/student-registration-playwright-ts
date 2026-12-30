import { test, expect } from './fixtures';

test.describe('Student Registration - negative and validation', () => {
  test('does not complete submission when all required fields are empty', async ({ registration }) => {
    await registration.submit();

    await expect(registration.resultModal).toBeHidden();
    expect(await registration.isValid(registration.firstName)).toBeFalsy();
    expect(await registration.isValid(registration.lastName)).toBeFalsy();
    expect(await registration.isValid(registration.mobile)).toBeFalsy();
    expect(await registration.isValid(registration.genderMale)).toBeFalsy();
  });

  const requiredFieldCases = [
    { title: 'First Name', field: 'firstName' },
    { title: 'Last Name', field: 'lastName' },
    { title: 'Mobile', field: 'mobile' }
  ] as const;

  for (const scenario of requiredFieldCases) {
    test(`rejects submission when ${scenario.title} is missing`, async ({ registration }) => {
      await registration.firstName.fill('Alex');
      await registration.lastName.fill('Morgan');
      await registration.genderMale.check();
      await registration.mobile.fill('1234567890');

      await registration[scenario.field].fill('');
      await registration.submit();

      await expect(registration.resultModal).toBeHidden();
      expect(await registration.isValid(registration[scenario.field])).toBeFalsy();
    });
  }

  test('rejects submission when Gender is missing', async ({ registration }) => {
    await registration.firstName.fill('Alex');
    await registration.lastName.fill('Morgan');
    await registration.mobile.fill('1234567890');

    await registration.submit();

    await expect(registration.resultModal).toBeHidden();
    expect(await registration.isValid(registration.genderMale)).toBeFalsy();
  });

  const invalidEmails = [
    'alexexample.com',
    'alex@',
    'alex@gmail',
    'alex@@example.com',
    'alex @example.com'
  ];

  for (const email of invalidEmails) {
    test(`marks malformed email as invalid: ${email}`, async ({ registration }) => {
      await registration.email.fill(email);
      expect(await registration.isValid(registration.email)).toBeFalsy();
    });
  }

  test('accepts email as optional when left empty', async ({ registration }) => {
    await registration.email.fill('');
    expect(await registration.isValid(registration.email)).toBeTruthy();
  });

  const invalidMobiles = [
    { value: '123456789', reason: '9 digits' },
    { value: '12345abcde', reason: 'contains letters' },
    { value: '12345@6789', reason: 'contains special characters' }
  ];

  for (const mobile of invalidMobiles) {
    test(`rejects mobile number that ${mobile.reason}`, async ({ registration }) => {
      await registration.mobile.fill(mobile.value);
      expect(await registration.isValid(registration.mobile)).toBeFalsy();
    });
  }

  test('does not allow more than ten mobile characters through the UI', async ({ registration }) => {
    await registration.mobile.fill('12345678901');
    await expect(registration.mobile).toHaveValue('1234567890');
  });

  test('keeps City disabled until a State is selected', async ({ registration }) => {
    await expect(registration.cityInput).toBeDisabled();
  });
});
