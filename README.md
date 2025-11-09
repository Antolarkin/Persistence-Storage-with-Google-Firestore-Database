# Math Formula Reference with Google Firestore

This project demonstrates how to implement persistence storage for mathematical formula references using Google Firestore as the database, with both a Node.js backend and a web interface.

## Features

- Add, retrieve, update, and delete math formulas
- Categorize formulas (e.g., Algebra, Geometry, Calculus)
- Search formulas by name or description
- Retrieve formulas by category
- Web interface with real-time updates
- Warning system for formulas with short descriptions

## Setup

1. **Create a Firebase Project:**
   - Go to the [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or select an existing one

2. **Enable Firestore:**
   - In your Firebase project, go to Firestore Database
   - Click "Create database" and choose "Start in test mode" for development

3. **Generate Service Account Key (for Node.js backend):**
   - Go to Project Settings > Service Accounts
   - Click "Generate new private key"
   - Download the JSON file and rename it to `serviceAccountKey.json`
   - Place it in the project root directory

4. **Get Firebase Config (for web interface):**
   - Go to Project Settings > General
   - Scroll down to "Your apps" section
   - Click "Add app" and select Web (</>)
   - Copy the Firebase configuration object

5. **Install Dependencies:**
   ```bash
   npm install
   ```

6. **Update Firebase Config in index.html:**
   - Open `index.html`
   - Replace the `firebaseConfig` object with your actual Firebase configuration

## Usage

### Node.js Backend
Run the demonstration script:
```bash
npm start
```

This will:
- Add sample math formulas to Firestore
- Retrieve all formulas
- Retrieve formulas by category (Geometry)
- Search for formulas containing "area"

### Web Interface
1. Open `index.html` in a web browser
2. Fill out the form to add new formulas
3. View all formulas in real-time
4. See total formula count at the bottom
5. Notice red warnings for formulas with short descriptions (< 20 characters)

## API Reference

### FormulaManager Class (Node.js)

- `addFormula(formulaData)`: Add a new formula
- `getAllFormulas()`: Get all formulas
- `getFormulasByCategory(category)`: Get formulas by category
- `searchFormulas(query)`: Search formulas by name or description
- `updateFormula(id, updateData)`: Update a formula
- `deleteFormula(id)`: Delete a formula

### Formula Data Structure

```javascript
{
  name: "Formula Name",
  formula: "Mathematical expression",
  description: "Description of the formula",
  category: "Category (e.g., Algebra, Geometry)",
  createdAt: Timestamp,
  updatedAt: Timestamp (optional)
}
```

## Sample Formulas

The project includes sample formulas for:
- Pythagorean Theorem (Geometry)
- Quadratic Formula (Algebra)
- Area of Circle (Geometry)
- Derivative of sin(x) (Calculus)
- Euler's Formula (Complex Analysis)

## Web Interface Features

- **Form to Add Formulas:** Input fields for name, formula, description, and category
- **Real-time List:** Automatically updates when formulas are added/modified
- **Category Display:** Shows formula category as a badge
- **Warning System:** Red border and warning icon for formulas with short descriptions
- **Total Count:** Displays total number of formulas at the bottom

## Security Note

For production use, consider implementing proper authentication and authorization. The current setup uses Firestore in test mode, which allows unrestricted access.
