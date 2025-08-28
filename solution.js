const fs = require('fs');

function baseToDecimal(val, base) {
    let num = 0;
    let b = parseInt(base);
    for (let i = 0; i < val.length; i++) {
        let digit = val[i];
        if (digit >= '0' && digit <= '9') {
            num = num * b + parseInt(digit);
        } else {
            num = num * b + (digit.charCodeAt(0) - 'a'.charCodeAt(0) + 10);
        }
    }
    return num;
}

function calculateSecret(points) {
    // Using first k points for interpolation
    let secret = 0;
    let k = points.length;
    
    // Lagrange interpolation at x=0
    for (let i = 0; i < k; i++) {
        let x_i = points[i][0];
        let y_i = points[i][1];
        
        let term = y_i;
        for (let j = 0; j < k; j++) {
            if (i != j) {
                let x_j = points[j][0];
                term = term * (0 - x_j) / (x_i - x_j);
            }
        }
        secret += term;
    }
    
    return Math.round(secret);
}

function processFile(filename) {
    let content = fs.readFileSync(filename, 'utf8');
    let data = JSON.parse(content);
    
    let n = data.keys.n;
    let k = data.keys.k;
    
    console.log(`File: ${filename}`);
    console.log(`n=${n}, k=${k}`);
    
    let points = [];
    
    // Get all points
    for (let i = 1; i <= n; i++) {
        if (data[i]) {
            let x = i;
            let y = baseToDecimal(data[i].value, data[i].base);
            points.push([x, y]);
        }
    }
    
    // Use only first k points
    let selectedPoints = points.slice(0, k);
    console.log('Points used:');
    selectedPoints.forEach(p => console.log(`(${p[0]}, ${p[1]})`));
    
    let secret = calculateSecret(selectedPoints);
    console.log(`Secret = ${secret}\n`);
    
    return secret;
}

// Main execution
console.log('Shamir Secret Sharing Solution\n');

let result1 = processFile('testcase1.json');
let result2 = processFile('testcase2.json');

console.log('Final Results:');
console.log(`Test 1: ${result1}`);
console.log(`Test 2: ${result2}`);
