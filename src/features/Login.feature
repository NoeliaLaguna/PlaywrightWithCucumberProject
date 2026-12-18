Feature: WebdriverUniversity.com - Login Page

    Background: Pre conditions
        Given I navigate to the WebdriverUniversity.com homepage
        When I click on the LogIn button
        And I switch to the new browser tab

    Scenario Outline: Validate LogIn

        When I type a <userName> in the username field
        And I type a <password> in the password field
        And I click on the button button
        Then I should be presented with a '<message>'

        Examples:
            | userName    | password     | message              |
            | webdriver   | webdriver123 | validation succeeded |
            | webdriver   | webdriver456 | validation failed    |
            | webdriverff | webdriver123 | validation failed    |