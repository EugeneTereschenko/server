var num = 0;

const MIN_VAL = 0;
const MAX_VAL = 100;

const output = {
  result: {
    location: {},
    probes: {
      count: 0,
      coordinates: []
    }
  }
};

function formatCoordinates(probeArray) {
    return {
        x: probeArray[0],
        y: probeArray[1],
        z: probeArray[2]
    };
}

function createAsteroid() {
    pointX = Math.floor(Math.random() * 100);
    pointY = Math.floor(Math.random() * 100);
    pointZ = Math.floor(Math.random() * 100);
    const pointAsteroid = [pointX, pointY, pointZ];
    return pointAsteroid;
}

function createZond(pointX, pointY, pointZ) { 
    const pointZond = [pointX, pointY, pointZ];
    return pointZond;
}

function dictanceZondAndAsteroid(pointAsteroid, pointZond){
    const dx = pointAsteroid[0] - pointZond[0];
    const dy = pointAsteroid[1] - pointZond[1];
    const dz = pointAsteroid[2] - pointZond[2];
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}


function findAsteroidLocation() {
    let pointAsteroid = createAsteroid();
    output.result.asteroidLocation = formatCoordinates(pointAsteroid);

    let currentProbeZond = [0, 0, 0]; 
    num = 0;

    for (let axis = 0; axis < 3; axis++) {
        let low = MIN_VAL;
        let high = MAX_VAL;

        while (low < high) {
            let mid = Math.floor((low + high) / 2);
            
            currentProbeZond[axis] = mid;
            output.result.probes.coordinates.push(formatCoordinates(currentProbeZond));
            let distMid = dictanceZondAndAsteroid(pointAsteroid, currentProbeZond);
            num++;

            currentProbeZond[axis] = mid + 1;
            output.result.probes.coordinates.push(formatCoordinates(currentProbeZond));
            let distNext = dictanceZondAndAsteroid(pointAsteroid, currentProbeZond);
            num++;

            if (distNext < distMid) {
                low = mid + 1;
            } else {
                high = mid;
            }
        }
        
        currentProbeZond[axis] = low;
    }

        output.result.probes.count = num;

    console.log("Target Asteroid Location:", pointAsteroid);
    console.log(`Asteroid found at: [${currentProbeZond}]`);
    console.dir(output, { depth: null });
    return output;
}
findAsteroidLocation();



