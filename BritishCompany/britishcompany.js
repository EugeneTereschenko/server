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
var CompanyLocationArray = /** @class */ (function () {
    function CompanyLocationArray() {
        this.employees = [];
    }
    CompanyLocationArray.prototype.addPerson = function (person) {
        this.employees.push(person);
    };
    CompanyLocationArray.prototype.getPerson = function (index) {
        return this.employees[index] || null;
    };
    CompanyLocationArray.prototype.getCount = function () {
        return this.employees.length;
    };
    return CompanyLocationArray;
}());
var CompanyLocationLocalStorage = /** @class */ (function () {
    function CompanyLocationLocalStorage() {
        this.localStorageKey = "companyEmployees";
    }
    CompanyLocationLocalStorage.prototype.addPerson = function (person) {
        var employees = this.getStoredEmployees();
        employees.push(person);
        this.saveEmployees(employees);
    };
    CompanyLocationLocalStorage.prototype.getPerson = function (index) {
        var employees = this.getStoredEmployees();
        var employeeData = employees[index];
        if (employeeData) {
            return new Employee(employeeData.name, employeeData.currentProject);
        }
        else {
            return null;
        }
    };
    CompanyLocationLocalStorage.prototype.getCount = function () {
        var employees = this.getStoredEmployees();
        return employees.length;
    };
    CompanyLocationLocalStorage.prototype.getStoredEmployees = function () {
        var storedEmployees = localStorage.getItem(this.localStorageKey);
        return storedEmployees ? JSON.parse(storedEmployees) : [];
    };
    CompanyLocationLocalStorage.prototype.saveEmployees = function (employees) {
        localStorage.setItem(this.localStorageKey, JSON.stringify(employees));
    };
    return CompanyLocationLocalStorage;
}());
var Company = /** @class */ (function () {
    function Company(employees) {
        this.employees = employees;
    }
    Company.prototype.addEmployee = function (employee) {
        this.employees.addPerson(employee);
    };
    Company.prototype.getProjectList = function () {
        var employeeCount = this.employees.getCount();
        var projects = [];
        for (var i = 0; i < employeeCount; i++) {
            var employee = this.employees.getPerson(i);
            if (employee) {
                projects.push(employee.getCurrentProject());
            }
        }
        return projects;
    };
    Company.prototype.getNameList = function () {
        var employeeCount = this.employees.getCount();
        var names = [];
        for (var i = 0; i < employeeCount; i++) {
            var employee = this.employees.getPerson(i);
            if (employee) {
                names.push(employee.getName());
            }
        }
        return names;
    };
    return Company;
}());
