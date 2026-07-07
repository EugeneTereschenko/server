class Employee {
    private name: string;
    private currentProject: string;
  
    constructor(name: string, currentProject: string) {
      this.name = name;
      this.currentProject = currentProject;
    }
  
    getCurrentProject(): string {
      return this.currentProject;
    }
  
    getName(): string {
      return this.name;
    }
}
  
class Frontend extends Employee {
    constructor(name: string, currentProject: string) {
      super(name, currentProject);
    }
}
  
class Backend extends Employee {
    constructor(name: string, currentProject: string) {
      super(name, currentProject);
    }
}
  
class Company {
    private employees: Employee[] = [];
  
    add(employee: Employee): void {
      this.employees.push(employee);
    }
  
    getProjectList(): string[] {
      return this.employees.map((employee) => employee.getCurrentProject());
    }
  
    getNameList(): string[] {
      return this.employees.map((employee) => employee.getName());
    }
}
  
  // Create objects of the Company class
const europeCompany = new Company();
  
  // Create Frontend and Backend employees and add them to the Company
const frontendEmployee1 = new Frontend("FrontendEmployee1", "ProjectA");
const frontendEmployee2 = new Frontend("FrontendEmployee2", "ProjectB");
const backendEmployee1 = new Backend("BackendEmployee1", "ProjectC");
const backendEmployee2 = new Backend("BackendEmployee2", "ProjectD");
  
europeCompany.add(frontendEmployee1);
europeCompany.add(frontendEmployee2);
europeCompany.add(backendEmployee1);
europeCompany.add(backendEmployee2);
  
  // Display the result of getProjectList and getNameList methods in the console
console.log("Project List:", europeCompany.getProjectList());
console.log("Name List:", europeCompany.getNameList());
  