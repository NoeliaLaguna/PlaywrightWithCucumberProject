import { When, Then } from '@cucumber/cucumber';
import { pageFixture } from './hooks/browserContextFixture';
import { expect } from '@playwright/test';
import { faker } from '@faker-js/faker';


When('I type a first name into the First Name field', async () => {
    await pageFixture.page.getByPlaceholder('First Name').fill('John');
});

When('I type a last name into the Last Name field', async () => {
    const lastNameField = await pageFixture.page.getByPlaceholder('Last Name');
    await lastNameField.fill('Doe');
});

When('I enter a valid email address into the Email field', async () => {
    const emailField = await pageFixture.page.getByPlaceholder('Email Address');
    await emailField.fill('email@email.com');
});

When('I enter an invalid email address into the Email field', async () => {
    const emailField = await pageFixture.page.getByPlaceholder('Email Address');
    await emailField.fill('emailemail.com');
});

When('I type a comment into the Comment field', async () => {
    const commentField = await pageFixture.page.getByPlaceholder('Comment');
    await commentField.fill('This is a test comment.');
});

When('I click on the Submit button', async () => {
    const submitButton = await pageFixture.page.getByRole('button', { name: 'SUBMIT' });
    await submitButton.click();
});

Then('I should be presented with a successful contact us submission message', async () => {

    const successMessage = await pageFixture.page.getByRole('heading', { name: 'Thank You for your Message!' });
    const isVisible = await successMessage.isVisible();
    const messageText = await successMessage.textContent();
    expect(messageText).toBe('Thank You for your Message!');
    expect(isVisible).toBe(true);
});

Then('I should be presented with an unsuccessful contact us message', async () => {
    const errorMessage = await pageFixture.page.waitForSelector("body");
    const messageText = await errorMessage.textContent();
    expect(messageText).toMatch(/Error: (all fields are required|Invalid email address)/);
});


//Cucumber expressions:

When('I type a  specific first name {string}', async (firstName: string) => {
    await pageFixture.page.getByPlaceholder('First Name').fill(firstName);
});

When('I type a  specific last name {string}', async (lastName: string) => {
    await pageFixture.page.getByPlaceholder('Last Name').fill(lastName);
});

When('I enter a specific valid email address {string}', async (email: string) => {
    await pageFixture.page.getByPlaceholder('Email Address').fill(email);
});


When('I type a specific text {string} and a number {int} within the comment field,', async (commentText: string, commentNumber: number) => {
    const commentField = await pageFixture.page.getByPlaceholder('Comment');
    await commentField.fill(`${commentText} ${commentNumber}`);
});

//Cucumber expressions with random data - Faker:

When('I type a random first name into the First Name field', async () => {
    const randomFirstName = faker.person.firstName();
    await pageFixture.page.getByPlaceholder('First Name').fill(randomFirstName);
});

When('I type a random last name into the Last Name field', async () => {
    const randomLastName = faker.person.lastName();
    await pageFixture.page.getByPlaceholder('Last Name').fill(randomLastName);
});



When('I enter a random valid email address into the Email field', async () => {
    const randomEmail = faker.internet.email();
    await pageFixture.page.getByPlaceholder('Email Address').fill(randomEmail);

});

When('I type a random comment into the Comment field', async () => {
    const randomComment = faker.lorem.sentence();
    await pageFixture.page.getByPlaceholder('Comment').fill(randomComment);

});

//Scenario Outlines.

When('I type a {word} into the First Name field and a {word} into the Last Name field', async (firstName: string, lastName: string) => {
    await pageFixture.page.getByPlaceholder('First Name').fill(firstName);
    await pageFixture.page.getByPlaceholder('Last Name').fill(lastName);
});

When('I enter a {string} into the Email field and a {string} into the Comment field', async (email: string, comment: string) => {
    await pageFixture.page.getByPlaceholder('Email Address').fill(email);
    await pageFixture.page.getByPlaceholder('Comment').fill(comment);
});


Then('I should be presented with header text {string}', async (message:string) => {

    const elemento = pageFixture.page.getByText(message);
    await expect(elemento).toBeVisible();
    await expect(elemento).toContainText(message);
    

        // //wait for the target element
    // await pageFixture.page.waitForSelector("//h1 | //body", { state: 'visible' })

    // //get all Elements
    // const elements = await pageFixture.page.locator("//h1 | //body").elementHandles();
    // let foundElementText = '';

    // //loop thought each of the elements
    // for(let element of elements){

    //     //get the innet text of the element
    //     let text = await element.innerText();

    //     //if statement to check wether text includes expected text
    //     if(text.includes(message)){
    //         foundElementText = text;
    //         break;
    //     }
    // }

    //perfom an asertion
   //expect (foundElementText).toContain(message);

});