var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Employee = /** @class */ (function () {
    function Employee(name, currentProject) {
        this.name = name;
        this.currentProject = currentProject;
    }
    Employee.prototype.getCurrentProject = function () {
        return this.currentProject;
    };
    Employee.prototype.getName = function () {
        return this.name;
    };
    return Employee;
}());
var Frontend = /** @class */ (function (_super) {
    __extends(Frontend, _super);
    function Frontend(name, currentProject) {
        return _super.call(this, name, currentProject) || this;
    }
    return Frontend;
}(Employee));
var Backend = /** @class */ (function (_super) {
    __extends(Backend, _super);
    function Backend(name, currentProject) {
        return _super.call(this, name, currentProject) || this;
    }
    return Backend;
}(Employee));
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
// Create objects of the Company class
var europeCompany = new Company();
// Create Frontend and Backend employees and add them to the Company
var frontendEmployee1 = new Frontend("FrontendEmployee1", "ProjectA");
var frontendEmployee2 = new Frontend("FrontendEmployee2", "ProjectB");
var backendEmployee1 = new Backend("BackendEmployee1", "ProjectC");
var backendEmployee2 = new Backend("BackendEmployee2", "ProjectD");
europeCompany.add(frontendEmployee1);
europeCompany.add(frontendEmployee2);
europeCompany.add(backendEmployee1);
europeCompany.add(backendEmployee2);
// Display the result of getProjectList and getNameList methods in the console
console.log("Project List:", europeCompany.getProjectList());
console.log("Name List:", europeCompany.getNameList());
