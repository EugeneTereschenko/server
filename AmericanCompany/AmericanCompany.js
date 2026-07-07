var Frontend = /** @class */ (function () {
    function Frontend(name, currentProject) {
        this.name = name;
        this.currentProject = currentProject;
    }
    Frontend.prototype.getCurrentProject = function () {
        return this.currentProject;
    };
    Frontend.prototype.getName = function () {
        return this.name;
    };
    return Frontend;
}());
var Backend = /** @class */ (function () {
    function Backend(name, currentProject) {
        this.name = name;
        this.currentProject = currentProject;
    }
    Backend.prototype.getCurrentProject = function () {
        return this.currentProject;
    };
    Backend.prototype.getName = function () {
        return this.name;
    };
    return Backend;
}());
var Company = /** @class */ (function () {
    function Company() {
        this.employees = [];
    }
    Company.prototype.add = function (employee) {
        this.employees.push(employee);
    };
    Company.prototype.getProjectList = function () {
        return this.employees.map(function (employee) { return employee.getCurrentProject(); });
    };
    Company.prototype.getNameList = function () {
        return this.employees.map(function (employee) { return employee.getName(); });
    };
    return Company;
}());
// Create objects of the Company class for AmericanCompany
var americanCompany = new Company();
// Create Frontend and Backend employees and add them to the Company
var frontendEmployee1 = new Frontend("FrontendEmployee1", "ProjectA");
var frontendEmployee2 = new Frontend("FrontendEmployee2", "ProjectB");
var backendEmployee1 = new Backend("BackendEmployee1", "ProjectC");
var backendEmployee2 = new Backend("BackendEmployee2", "ProjectD");
americanCompany.add(frontendEmployee1);
americanCompany.add(frontendEmployee2);
americanCompany.add(backendEmployee1);
americanCompany.add(backendEmployee2);
// Display the result of getProjectList and getNameList methods in the console for AmericanCompany
console.log("American Company Project List:", americanCompany.getProjectList());
console.log("American Company Name List:", americanCompany.getNameList());
