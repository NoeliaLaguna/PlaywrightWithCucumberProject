import { BeforeAll, AfterAll, Before, After } from "@cucumber/cucumber";
import { Browser, chromium } from "playwright";
import { pageFixture } from "./browserContextFixture";

let browser: Browser; //Represent the browser instance


// This hook will run before all scenarios in the test suite
BeforeAll(async function () {
    console.log("\nBeforeAll hook: Setting up the test environment...");
})

// This hook will run after all scenarios in the test suite
AfterAll(async function () {
    console.log("\nAfterAll hook: Cleaning up the test environment...");
});

// This hook will run before each scenario
Before (async function () {
    console.log("\nBefore hook: Setting up the test environment...");
       //Preparar la instancia del navegador y la página
    browser = await chromium.launch({ headless: false });
    pageFixture.context = await browser.newContext({viewport: { width: 1920, height: 1080 }});
    pageFixture.page = await pageFixture.context.newPage();

});

// This hook will run after each scenario
After(async function () {
    console.log("\nAfter hook: Cleaning up the test environment...");
    await pageFixture.page.close();
    await browser.close();
});