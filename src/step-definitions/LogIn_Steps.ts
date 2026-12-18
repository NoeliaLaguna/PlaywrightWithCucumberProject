import { When, Then } from '@cucumber/cucumber';
import { pageFixture } from './hooks/browserContextFixture';
import { expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

When('I type a {word} in the username field', async (userName: string) => {
    await pageFixture.page.getByPlaceholder('Username').fill(userName);
});


When('I type a {word} in the password field', async (password: string) => {
    await pageFixture.page.getByPlaceholder('Password').fill(password);
});

let dialogType: string | undefined;
let alertMessage: string | undefined;

When('I click on the button button', async () => {

    dialogType = undefined;
    alertMessage = undefined;

    pageFixture.page.once('dialog', async (dialog) => {
        dialogType = dialog.type();
        alertMessage = dialog.message();
        await dialog.accept();
    });

    const loginButton = pageFixture.page.getByRole('button', { name: 'Login', exact: true });
    await expect(loginButton).toBeVisible();
    await loginButton.click();
});


Then('I should be presented with a {string}', async (message: string) => {
    expect(dialogType).toBe('alert');
    expect(alertMessage).toBe(message);
});
