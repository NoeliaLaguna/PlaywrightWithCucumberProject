import { Given, When} from '@cucumber/cucumber';
import { pageFixture } from './hooks/browserContextFixture';


const url = 'https://webdriveruniversity.com/';

Given('I navigate to the WebdriverUniversity.com homepage', async () => {
    //Acceder a la URL de la página web
    await pageFixture.page.goto(url);
});

When('I click on the LogIn button', async () => {
    //await page.pause(); // Pausa la ejecución para inspeccionar la página antes de hacer clic
    const logInButton = await pageFixture.page.getByRole('link', { name: 'LOGIN PORTAL Login Portal'})
    await logInButton.click();
}); 

When('I click on the Contact Us button', async () => {
    //await page.pause(); // Pausa la ejecución para inspeccionar la página antes de hacer clic

    const contactUSbutton = await pageFixture.page.getByRole('link', { name: 'CONTACT US Contact Us Form' })
    await contactUSbutton.click();
}); 

When('I switch to the new browser tab', async () => {
    // Esperar a que se abra la nueva pestaña
    await pageFixture.context.waitForEvent('page');


    //recuperar todas las páginas abiertas en el contexto del navegador
    const allPages = pageFixture.context.pages();

    // Asignar la nueva página a la variable pageFixture.page
    pageFixture.page = allPages[allPages.length - 1];

    //Traer la pagina al frente para interactuar con ella
    await pageFixture.page.bringToFront();

    //asegurar que la nueva pagina este en el formato correcto antes de interactuar con ella
    await pageFixture.page.setViewportSize({ width: 1920, height: 1080 });
});

