import{setDefaultTimeout}from'@cucumber/cucumber';

//If too low this will affect playwright timeouts, if too high this will affect the test execution time. Adjust according to your needs.
//Example exception: 'Error: function timed out , ensure the promise resolves in time'

setDefaultTimeout(60000); //60 seconds timeout for all steps