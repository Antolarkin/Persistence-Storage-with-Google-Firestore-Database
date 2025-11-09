const admin = require('firebase-admin');
const { db } = require('./config');

class FormulaManager {
  constructor() {
    this.collection = db.collection('formulas');
  }

  // Add a new formula
  async addFormula(formulaData) {
    try {
      const docRef = await this.collection.add({
        name: formulaData.name,
        formula: formulaData.formula,
        description: formulaData.description,
        category: formulaData.category,
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      });
      console.log('Formula added with ID:', docRef.id);
      return docRef.id;
    } catch (error) {
      console.error('Error adding formula:', error);
      throw error;
    }
  }

  // Get all formulas
  async getAllFormulas() {
    try {
      const snapshot = await this.collection.orderBy('createdAt', 'desc').get();
      const formulas = [];
      snapshot.forEach(doc => {
        formulas.push({ id: doc.id, ...doc.data() });
      });
      return formulas;
    } catch (error) {
      console.error('Error getting formulas:', error);
      throw error;
    }
  }

  // Get formulas by category
  async getFormulasByCategory(category) {
    try {
      const snapshot = await this.collection
        .where('category', '==', category)
        .get();
      const formulas = [];
      snapshot.forEach(doc => {
        formulas.push({ id: doc.id, ...doc.data() });
      });
      return formulas;
    } catch (error) {
      console.error('Error getting formulas by category:', error);
      throw error;
    }
  }

  // Search formulas by name or description
  async searchFormulas(query) {
    try {
      const snapshot = await this.collection.get();
      const formulas = [];
      snapshot.forEach(doc => {
        const data = doc.data();
        const name = data.name ? data.name.toLowerCase() : '';
        const description = data.description ? data.description.toLowerCase() : '';
        if (name.includes(query.toLowerCase()) ||
            description.includes(query.toLowerCase())) {
          formulas.push({ id: doc.id, ...data });
        }
      });
      return formulas;
    } catch (error) {
      console.error('Error searching formulas:', error);
      throw error;
    }
  }

  // Update a formula
  async updateFormula(id, updateData) {
    try {
      await this.collection.doc(id).update({
        ...updateData,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
      console.log('Formula updated:', id);
    } catch (error) {
      console.error('Error updating formula:', error);
      throw error;
    }
  }

  // Delete a formula
  async deleteFormula(id) {
    try {
      await this.collection.doc(id).delete();
      console.log('Formula deleted:', id);
    } catch (error) {
      console.error('Error deleting formula:', error);
      throw error;
    }
  }
}

module.exports = FormulaManager;
