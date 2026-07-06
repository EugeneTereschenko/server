const fs = require("fs");
const path = require("path");

const data = {
  distance: {
    unit: "m",
    value: 0.5,
  },
  convertTo: "ft",
};

const dataTwo = {
  distance: {
    unit: "mm",
    value: 500,
  },
  convertTo: "ft",
};

const dataThree = {
  distance: {
    unit: "mm",
    value: 500,
  },
  convertTo: "in",
};

const dataFour = {
  distance: {
    unit: "mm",
    value: 500,
  },
  convertTo: "gk",
};

const dataFive = {
  distance: {
    unit: "",
    value: 500,
  },
  convertTo: "",
};

function getConversion(fromUnit, toUnit) {
    const file = fs.readFileSync(path.join(__dirname, "units.json"), "utf8");
    const conversions = JSON.parse(file);
    
    let factor = 0;
    if (conversions[fromUnit]?.[toUnit]) {
        factor = conversions[toUnit][fromUnit];
    }
        
    if (conversions[toUnit]?.[fromUnit]) {
        factor = 1 / conversions[toUnit][fromUnit];
    }
    
    if (factor == 0) {
        throw new Error("Invalid structure data");
    } else {
        return factor;
    }
}


function convertDistanceUnits(data) {

    const { distance, convertTo: toUnit } = data;
    if (!distance || !toUnit) throw new Error("Invalid structure data");
    
    const { unit: fromUnit, value } = distance;

    const conversionValue = getConversion(fromUnit, toUnit);
    
    const result = data.distance.value * conversionValue;
    
    if (result) {
        return {
            unit: data.convertTo,
            value: parseFloat(result.toFixed(2)),
        };
    }
}


module.exports = {
  convertDistanceUnits,
};
