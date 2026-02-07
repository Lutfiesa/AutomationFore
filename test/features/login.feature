Feature: Login Fore Apps

  Background: Login
    Given User open fore apps
    And User tap button Masuk
    And User input phone number
    And User tap button Lanjutkan
    When User input pin
    Then User goto homepage

  Scenario: Order Pick Up
    Given User on homepage
    When User tap button Pick Up
    Then User goto menu list Pick Up
    And User select menu "Americano"
    And User tap button Tambah
    When User tap button Cek Keranjang
    Then User goto checkout page
    And User tap button Minus
    When User tap button Ya, Batalkan
    Then User goto menu list Pick Up
    And User back to homepage
    And User Logout

  Scenario: Order Delivery
    Given User on homepage
    When User tap button Delivery
    Then User goto menu list Delivery
    And User select menu "Americano"
    And User tap button Tambah
    When User tap button Cek Keranjang
    Then User goto checkout page
    And User tap button Minus
    When User tap button Ya, Batalkan
    Then User goto menu list Delivery
    And User back to homepage
    And User Logout
