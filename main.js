const FormulaManager = require('./formulas');

async function main() {
  const formulaManager = new FormulaManager();

  try {
    console.log('Adding sample math formulas...');

    // Add sample formulas
    const formulas = [
      {
        name: 'Pythagorean Theorem',
        formula: 'a² + b² = c²',
        description: 'The square of the hypotenuse is equal to the sum of the squares of the other two sides.',
        category: 'Geometry'
      },
      {
        name: 'Quadratic Formula',
        formula: 'x = (-b ± √(b² - 4ac)) / 2a',
        description: 'Formula for solving quadratic equations ax² + bx + c = 0.',
        category: 'Algebra'
      },
      {
        name: 'Area of Circle',
        formula: 'A = πr²',
        description: 'The area of a circle with radius r.',
        category: 'Geometry'
      },
      {
        name: 'Derivative of sin(x)',
        formula: 'd/dx sin(x) = cos(x)',
        description: 'The derivative of the sine function.',
        category: 'Calculus'
      },
      {
        name: 'Euler\'s Formula',
        formula: 'e^(iπ) + 1 = 0',
        description: 'A mathematical formula that establishes a deep relationship between the trigonometric functions and the complex exponential function.',
        category: 'Complex Analysis'
      }
    ];

    for (const formula of formulas) {
      await formulaManager.addFormula(formula);
    }

    console.log('\nRetrieving all formulas...');
    const allFormulas = await formulaManager.getAllFormulas();
    console.log('All formulas:', JSON.stringify(allFormulas, null, 2));

    console.log('\nRetrieving geometry formulas...');
    const geometryFormulas = await formulaManager.getFormulasByCategory('Geometry');
    console.log('Geometry formulas:', JSON.stringify(geometryFormulas, null, 2));

    console.log('\nSearching for formulas containing "area"...');
    const searchResults = await formulaManager.searchFormulas('area');
    console.log('Search results:', JSON.stringify(searchResults, null, 2));

  } catch (error) {
    console.error('Error in main function:', error);
  }
}

main();
