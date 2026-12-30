import { expect, Locator, Page } from '@playwright/test';

export class StudentRegistrationPage {
  readonly page: Page;

  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly genderMale: Locator;
  readonly genderFemale: Locator;
  readonly genderOther: Locator;
  readonly mobile: Locator;
  readonly dateOfBirth: Locator;
  readonly subjectsInput: Locator;
  readonly hobbiesSports: Locator;
  readonly hobbiesReading: Locator;
  readonly hobbiesMusic: Locator;
  readonly picture: Locator;
  readonly currentAddress: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly submitButton: Locator;
  readonly resultModal: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName = page.locator('#firstName');
    this.lastName = page.locator('#lastName');
    this.email = page.locator('#userEmail');
    this.genderMale = page.locator('#gender-radio-1');
    this.genderFemale = page.locator('#gender-radio-2');
    this.genderOther = page.locator('#gender-radio-3');
    this.mobile = page.locator('#userNumber');
    this.dateOfBirth = page.locator('#dateOfBirthInput');
    this.subjectsInput = page.locator('#subjectsInput');
    this.hobbiesSports = page.locator('#hobbies-checkbox-1');
    this.hobbiesReading = page.locator('#hobbies-checkbox-2');
    this.hobbiesMusic = page.locator('#hobbies-checkbox-3');
    this.picture = page.locator('#uploadPicture');
    this.currentAddress = page.locator('#currentAddress');
    this.stateInput = page.locator('#state input');
    this.cityInput = page.locator('#city input');
    this.submitButton = page.locator('#submit');
    this.resultModal = page.locator('.modal-content');
  }

  async goto(): Promise<void> {
    await this.page.goto('https://demoqa.com/automation-practice-form');
    await expect(this.page.locator('#userForm')).toBeVisible();
  }

  async fillRequiredFields(data: {
    firstName: string;
    lastName: string;
    gender: 'Male' | 'Female' | 'Other';
    mobile: string;
  }): Promise<void> {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.selectGender(data.gender);
    await this.mobile.fill(data.mobile);
  }

  async selectGender(gender: 'Male' | 'Female' | 'Other'): Promise<void> {
    const radio = {
      Male: this.genderMale,
      Female: this.genderFemale,
      Other: this.genderOther
    }[gender];
    await radio.check();
  }

  async selectSubject(subject: string): Promise<void> {
    await this.subjectsInput.fill(subject);
    await this.page.getByRole('option', { name: subject, exact: true }).click();
  }

  async selectState(state: string): Promise<void> {
    await this.stateInput.click();
    await this.page.getByText(state, { exact: true }).last().click();
  }

  async selectCity(city: string): Promise<void> {
    await this.cityInput.click();
    await this.page.getByText(city, { exact: true }).last().click();
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async isValid(locator: Locator): Promise<boolean> {
    return locator.evaluate((element: HTMLInputElement) => element.checkValidity());
  }
}
