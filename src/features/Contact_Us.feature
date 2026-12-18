Feature: WebdriverUniversity.com - Contact Us Page

    Background: Pre conditions
        Given I navigate to the WebdriverUniversity.com homepage
        When I click on the Contact Us button
        And I switch to the new browser tab

    Scenario: Valid Contact Us Form Submission
        Given I navigate to the WebdriverUniversity.com homepage
        When I click on the Contact Us button
        And I switch to the new browser tab
        And I type a first name into the First Name field
        And I type a last name into the Last Name field
        And I enter a valid email address into the Email field
        And I type a comment into the Comment field
        And I click on the Submit button
        Then I should be presented with a successful contact us submission message


    Scenario: Invalid Contact Us Form Submission on missing email field
        Given I navigate to the WebdriverUniversity.com homepage
        When I click on the Contact Us button
        And I switch to the new browser tab
        And I type a first name into the First Name field
        And I type a last name into the Last Name field
        And I type a comment into the Comment field
        And I click on the Submit button
        Then I should be presented with an unsuccessful contact us message

    Scenario: Invalid Contact Us Form Submission on last name field
        Given I navigate to the WebdriverUniversity.com homepage
        When I click on the Contact Us button
        And I switch to the new browser tab
        And I type a first name into the First Name field
        And I enter a valid email address into the Email field
        And I type a comment into the Comment field
        And I click on the Submit button
        Then I should be presented with an unsuccessful contact us message

    Scenario: Invalid Contact Us Form Submission on invalid email address
        Given I navigate to the WebdriverUniversity.com homepage
        When I click on the Contact Us button
        And I switch to the new browser tab
        And I type a first name into the First Name field
        And I type a last name into the Last Name field
        And I enter an invalid email address into the Email field
        And I type a comment into the Comment field
        And I click on the Submit button
        Then I should be presented with an unsuccessful contact us message

    Scenario: Invalid Contact Us Form Submission - Using specific data
        Given I navigate to the WebdriverUniversity.com homepage
        When I click on the Contact Us button
        And I switch to the new browser tab
        And I type a  specific first name "Sarah"
        And I type a  specific last name "Woods"
        And I enter a specific valid email address "sara_woods@example.com"
        And I type a specific text "Hello World" and a number 2 within the comment field,
        And I click on the Submit button
        Then I should be presented with a successful contact us submission message

    Scenario: Contact Us Form Submission - Using random data
        Given I navigate to the WebdriverUniversity.com homepage
        When I click on the Contact Us button
        And I switch to the new browser tab
        And I type a random first name into the First Name field
        And I type a random last name into the Last Name field
        And I enter a random valid email address into the Email field
        And I type a random comment into the Comment field
        And I click on the Submit button
        Then I should be presented with a successful contact us submission message

    Scenario Outline: Validate Contact Us Page

        When I type a <firstName> into the First Name field and a <lastName> into the Last Name field
        And I enter a '<emailAddress>' into the Email field and a '<comment>' into the Comment field
        And I click on the Submit button
        Then I should be presented with header text '<message>'

        Examples:
            | firstName | lastName | emailAddress           | comment         | message                      |
            | John      | Jones    | john.jones@example.com | Hello World     | Thank You for your Message!  |
            | John      | Doe      | john.doe@example.com   | Test Comment    | Thank You for your Message!  |
            | Jane      | Smith    | jane.smith_example.com | Another Comment | Error: Invalid email address |