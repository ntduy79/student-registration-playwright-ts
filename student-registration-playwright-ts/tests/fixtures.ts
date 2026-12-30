import { test as base } from '@playwright/test';
import { StudentRegistrationPage } from '../pages/StudentRegistrationPage';

type Fixtures = {
  registration: StudentRegistrationPage;
};

export const test = base.extend<Fixtures>({
  registration: async ({ page }, use) => {
    const registration = new StudentRegistrationPage(page);
    await registration.goto();
    await use(registration);
  }
});

export { expect } from '@playwright/test';
