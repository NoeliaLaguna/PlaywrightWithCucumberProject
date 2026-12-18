//Define a comon command for runing cucumber tests
const common = `./src/features/**/*.feature \
    --require-module ts-node/register \
    --require ./src/step-definitions/**/*.ts \
    --require ./src/utils/cucumber-timeout.ts`;

// Define an interface for the profiles object
//It defines an interface where each key is a string and its value is also a string.