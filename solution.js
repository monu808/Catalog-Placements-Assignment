const fs = require('fs');

/**
 * Converts a value from any base to decimal
 * @param {string} value - The value to convert
 * @param {string} base - The base of the value
 * @returns {number} The decimal value
 */
function convertToDecimal(value, base) {
    const baseNum = parseInt(base);
    let result = 0;
    
    for (let i = 0; i < value.length; i++) {
        const digit = value[i];
        let digitValue;
        
        // Handle alphanumeric digits (for bases > 10)
        if (digit >= '0' && digit <= '9') {
            digitValue = parseInt(digit);
        } else {
            digitValue = digit.toLowerCase().charCodeAt(0) - 'a'.charCodeAt(0) + 10;
        }
        
        result = result * baseNum + digitValue;
    }
    
    return result;
}

/**
 * Performs Lagrange interpolation to find the secret (constant term)
 * @param {Array} points - Array of [x, y] coordinate pairs
 * @param {number} k - Minimum number of points needed
 * @returns {number} The secret (y-intercept when x = 0)
 */
function lagrangeInterpolation(points, k) {
    // We only need k points for a polynomial of degree k-1
    const selectedPoints = points.slice(0, k);
    
    // Calculate the y-intercept (secret) using Lagrange interpolation
    let secret = 0;
    
    for (let i = 0; i < selectedPoints.length; i++) {
        const [xi, yi] = selectedPoints[i];
        
        // Calculate the Lagrange basis polynomial Li(0)
        let li = 1;
        for (let j = 0; j < selectedPoints.length; j++) {
            if (i !== j) {
                const [xj] = selectedPoints[j];
                li *= (0 - xj) / (xi - xj);
            }
        }
        
        secret += yi * li;
    }
    
    return Math.round(secret);
}

/**
 * Reads and processes the test case JSON file
 * @param {string} filename - The JSON file to read
 * @returns {Object} Processed data with decoded points
 */
function processTestCase(filename) {
    try {
        const data = JSON.parse(fs.readFileSync(filename, 'utf8'));
        const { n, k } = data.keys;
        
        console.log(`Processing ${filename}:`);
        console.log(`n = ${n}, k = ${k}`);
        
        const points = [];
        
        // Process each root
        for (let i = 1; i <= n; i++) {
            if (data[i]) {
                const { base, value } = data[i];
                const x = i;
                const y = convertToDecimal(value, base);
                
                points.push([x, y]);
                console.log(`Point ${i}: x = ${x}, y = ${y} (decoded from "${value}" in base ${base})`);
            }
        }
        
        // Find the secret using Lagrange interpolation
        const secret = lagrangeInterpolation(points, k);
        
        console.log(`\nSecret (constant term): ${secret}`);
        console.log('-------------------\n');
        
        return {
            testCase: filename,
            n,
            k,
            points,
            secret
        };
    } catch (error) {
        console.error(`Error processing ${filename}:`, error.message);
        return null;
    }
}

/**
 * Main function to solve both test cases
 */
function main() {
    console.log('=== Catalog Placements Assignment - Shamir\'s Secret Sharing ===\n');
    
    const results = [];
    
    // Process test case 1
    const result1 = processTestCase('testcase1.json');
    if (result1) results.push(result1);
    
    // Process test case 2
    const result2 = processTestCase('testcase2.json');
    if (result2) results.push(result2);
    
    // Summary
    console.log('=== SUMMARY ===');
    results.forEach((result, index) => {
        console.log(`Test Case ${index + 1} (${result.testCase}): Secret = ${result.secret}`);
    });
}

// Run the solution
if (require.main === module) {
    main();
}

module.exports = {
    convertToDecimal,
    lagrangeInterpolation,
    processTestCase
};
