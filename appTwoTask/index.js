// ==========================================
// 1. ISOLATED MODULES (PROCESSORS)
// ==========================================
const modules = {
  include: (records, rules) => {
    return records.filter(item => 
      rules.every(rule => 
        Object.entries(rule).every(([key, val]) => item[key] === val)
      )
    );
  },

  exclude: (records, rules) => {
    return records.filter(item => {
      const matchesAnyExclude = rules.some(rule => 
        Object.entries(rule).every(([key, val]) => item[key] === val)
      );
      return !matchesAnyExclude;
    });
  },

  sort_by: (records, rules) => {
    if (!rules || rules.length === 0) return records;
    const sortByField = rules[0];
    return [...records].sort((a, b) => {
      if (a[sortByField] < b[sortByField]) return -1;
      if (a[sortByField] > b[sortByField]) return 1;
      return 0;
    });
  },
  
  sortBy: function(records, rules) {
    return this.sort_by(records, rules);
  }
};

// ==========================================
// 2. CORE ENGINE (PIPELINE ORCHESTRATOR)
// ==========================================
function filterData(data, conditions) {
  let result = Array.isArray(data) ? data : (data.data || []);
  let conditionObj = conditions?.condition || conditions || data.condition || {};

  // Purely dynamic: Loops through whatever keys are passed in the configuration
  Object.entries(conditionObj).forEach(([ruleKey, ruleValue]) => {
    if (typeof modules[ruleKey] === 'function') {
      result = modules[ruleKey](result, ruleValue);
    }
  });

  console.log(JSON.stringify(result, null, 2));
  return result;
}

// ==========================================
// 3. DATA & CORRECTED TEST CASES
// ==========================================
const dataJson = `{"data": [{"name": "John", "email": "john2@mail.com"}, {"name": "John", "email": "john1@mail.com"}, {"name": "Jane", "email": "jane@mail.com"}]}`;
const conditionsJson = `{"condition": {"include": [{"name": "John"}], "sort_by": ["email"]}}`;
const dataTwoJson = `{"data": [{"user": "mike@mail.com", "rating": 20, "disabled": false}, {"user": "greg@mail.com", "rating": 14, "disabled": false}, {"user": "john@mail.com", "rating": 25, "disabled": true}], "condition": {"exclude": [{"disabled": true}], "sort_by": ["rating"]}}`;

const data = JSON.parse(dataJson);
const conditions = JSON.parse(conditionsJson);
const dataTwo = JSON.parse(dataTwoJson);

const dataThree = [
  { name: "John", email: "john2@mail.com" },
  { name: "John", email: "john1@mail.com" },
  { name: "Jane", email: "jane@mail.com" },
]; 

console.log("--- Test 1 (data + conditions) ---");
filterData(data, conditions);

console.log("\n--- Test 2 (dataThree manual conditions) ---");
filterData(dataThree, {
  include: [{ name: "John" }],
  sortBy: ["email"],
});

console.log("\n--- Test 3 (Corrected: using 'user' key matching dataTwo fields) ---");
// Changed 'name' to 'user' so it matches dataTwo structure, 'less' is safely ignored
filterData(dataTwo, {
  include: [{ user: "john@mail.com" }],
  less: ["email"], 
});
