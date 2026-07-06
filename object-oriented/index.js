/*
let baseSalary = 30_000;
let overtime = 10;
let rate = 20;

function getWage(baseSalary, overtime, rate) {
    return baseSalary + (overTime * rate);
}

let employee = {
    baseSalary: 30_000,
    overtime: 10,
    rate: 20,
    getWage: function() {
        return this.baseSalary + (this.overtime * this.rate);
    }
};

console.log(employee.getWage());

*/
/*
function createCircle(radius) {
    return {
        radius: 1,
        location: {
            x: 1,
            y: 1
            },
        draw: function() {
            console.log('draw');
        }
    };
}

const circle = createCircle(1);

circle.draw();
*/
// Constructor Function

function Circle(radius) {
    console.log('this', this);
    this.radius = radius;
    
    let defaultLocation = { x: 0, y: 0};
    
    this.getDefaultLocation = function() {
        return defaultLocation;
    };
    
    this.draw = function() {
        console.log('draw');
    };
    
    Object.defineProperty(this, 'defaultLocation', {
        get: function() {
            return defaultLocation;
        },
        set: function(value) {
        if (!value.x || !value.y)
            throw new Error('Invalid location.');
        
            defaultLocation = value;
        }
    });
    
}

Circle.call({}, 1);
Circle.apply({}, [1, 2, 3]);

const another = new Circle(1);
another.defaultLocation = 1;
another.draw();

let x = { value: 10 };
let y = x;
x.value = 20;


function Stopwatch() {
    let startTime, endTime, running, duration = 0;
    
    this.start = function() {
        if (running)
            throw new Error('Stopwatch has already started.');
        running = true;
        startTime = new Date();
    };
    
    this.stop = function() {
        if (!running)
            throw new Error('Stopwatch is not started.');
        running = false;
        endTime = new Date();
        const seconds = (endTime.getTime() - startTime.getTime()) / 1000;
        duration += seconds;
    };
    
    this.reset = function() {
        startTime = null;
        endTime = null;
        running = false;
        duration = 0;
    };
    
    Object.defineProperty(this, 'duration', {
        
    });

}




