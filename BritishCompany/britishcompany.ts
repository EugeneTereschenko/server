class Employee {
    constructor(public name: string, public currentProject: string) {}

    getCurrentProject(): string {
        return this.currentProject;
    }

    getName(): string {
        return this.name;
    }
}

interface ILocation {
    addPerson(person: Employee): void;
    getPerson(index: number): Employee | null;
    getCount(): number;
}

class CompanyLocationArray implements ILocation {
    private employees: Employee[] = [];

    addPerson(person: Employee): void {
        this.employees.push(person);
    }

    getPerson(index: number): Employee | null {
        return this.employees[index] || null;
    }

    getCount(): number {
        return this.employees.length;
    }
}

class CompanyLocationLocalStorage implements ILocation {
    private localStorageKey: string = "companyEmployees";

    addPerson(person: Employee): void {
        const employees = this.getStoredEmployees();
        employees.push(person);
        this.saveEmployees(employees);
    }

    getPerson(index: number): Employee | null {
        const employees = this.getStoredEmployees();
        const employeeData = employees[index];

        if (employeeData) {
            return new Employee(employeeData.name, employeeData.currentProject);
        } else {
            return null;
        }
    }

    getCount(): number {
        const employees = this.getStoredEmployees();
        return employees.length;
    }

    private getStoredEmployees(): Employee[] {
        const storedEmployees = localStorage.getItem(this.localStorageKey);
        return storedEmployees ? JSON.parse(storedEmployees) : [];
    }

    private saveEmployees(employees: Employee[]): void {
        localStorage.setItem(this.localStorageKey, JSON.stringify(employees));
    }
}

class Company {
    constructor(private employees: ILocation) {}

    addEmployee(employee: Employee): void {
        this.employees.addPerson(employee);
    }

    getProjectList(): string[] {
        const employeeCount = this.employees.getCount();
        const projects: string[] = [];
        for (let i = 0; i < employeeCount; i++) {
            const employee = this.employees.getPerson(i);
            if (employee) {
                projects.push(employee.getCurrentProject());
            }
        }
        return projects;
    }

    getNameList(): string[] {
        const employeeCount = this.employees.getCount();
        const names: string[] = [];
        for (let i = 0; i < employeeCount; i++) {
            const employee = this.employees.getPerson(i);
            if (employee) {
                names.push(employee.getName());
            }
        }
        return names;
    }
}