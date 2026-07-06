// App.js (simple ES6+ example)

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

    
async function getConversion(data) {
    const response = await fetch("/units.json");
    const conversions = await response.json();
    console.log(conversions);
    const key = `${data.convertTo}_to_${data.distance.unit}`;
        const key = `${data.distance.unit}_to_${data.convertTo}`;
    console.log(key);
    const factor = conversions[key];
    console.log(conversions[key]);
    return conversions[key];
}

function convertDistanceUnits(data) {
  // Implement this function
   //alert("From function convertDistanceUnits");
   
   //check what conversionValue conversions we have

   getConversion(data).then(conversionValue => {
      //console.log("conversionValue", conversionValue);
      let result = data.distance.value / conversionValue;
      //console.log(result.toFixed(2));
      const dynamicMeasurement = {
        unit: data.convertTo,
        value: result.toFixed(2)
        };
      //console.log(dynamicMeasurement);
      return dynamicMeasurement;
    });
  
  //return;
  //0.16404199475065617
}

function convertDistanceUnits(data) {
  const conversionValue = getConversion(data);
  const result = data.distance.value / conversionValue;
  return {
    unit: data.convertTo,
    value: parseFloat(result.toFixed(2)),
  };
}


export function startApp() {
  alert("Hello world");
  convertDistanceUnits(data);
  convertDistanceUnits(dataTwo);
  convertDistanceUnits(dataThree);
}

// If you are NOT using modules, you can also just do:
// alert("Hello world");
