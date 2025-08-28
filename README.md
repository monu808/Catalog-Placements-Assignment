# Catalog Placements Assignment - Shamir's Secret Sharing

This solution implements Shamir's Secret Sharing algorithm to find the secret (constant term) of a polynomial using Lagrange interpolation.

## Problem Overview

The assignment involves:
1. Reading polynomial roots from JSON test cases
2. Decoding Y values that are encoded in different bases
3. Using Lagrange interpolation to find the secret (constant term) of the polynomial

## Files Structure

- `solution.js` - Main JavaScript implementation
- `testcase1.json` - First test case with 4 roots
- `testcase2.json` - Second test case with 10 roots
- `package.json` - Node.js project configuration
- `README.md` - This documentation

## How It Works

### 1. Base Conversion
The `convertToDecimal()` function converts values from any base (2-16) to decimal:
- Handles numeric digits (0-9) and alphabetic digits (a-f for bases > 10)
- Supports bases from 2 to 16

### 2. Lagrange Interpolation
The `lagrangeInterpolation()` function:
- Takes the decoded (x, y) points
- Uses only k points (minimum required for a polynomial of degree k-1)
- Calculates the y-intercept (secret) when x = 0

### 3. Mathematical Formula
For Lagrange interpolation, the secret is calculated as:
```
secret = Σ(yi * Li(0))
```
where Li(0) is the Lagrange basis polynomial evaluated at x = 0.

## Running the Solution

### Prerequisites
- Node.js installed on your system

### Execution
```bash
# Navigate to the project directory
cd Catalog-Placements-Assignment

# Run the solution
node solution.js
```

## Expected Output

The program will:
1. Process both test cases
2. Display decoded points for each test case
3. Calculate and display the secret for each test case
4. Provide a summary of results

## Test Case Details

### Test Case 1
- n = 4 (4 roots provided)
- k = 3 (minimum 3 roots needed)
- Polynomial degree = k-1 = 2

### Test Case 2
- n = 10 (10 roots provided)
- k = 7 (minimum 7 roots needed)
- Polynomial degree = k-1 = 6

## Algorithm Complexity
- Time Complexity: O(k²) for k points
- Space Complexity: O(k) for storing points

## Author
Created for Catalog Placements Assignment
