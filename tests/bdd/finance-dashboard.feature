Feature: Finance dashboard money math
  As a user tracking income and expenses
  I want conversions and percentage changes to be exact
  So that summaries never misstate my money

  Scenario: Milliunits round-trip preserves whole dollars
    Given an amount of 3 dollars
    When I convert to milliunits and back
    Then I get 3 again

  Scenario: Percentage change from zero baseline
    Given current 50 and previous 0
    When I calculate the percentage change
    Then the result is 100
