interface IEmployee {
    getCurrentProject(): string;
    getName(): string;
  }
  
  class Frontend implements IEmployee {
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
  
  class Backend implements IEmployee {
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
  
  class Company {
    private employees: IEmployee[] = [];
  
    add(employee: IEmployee): void {
      this.employees.push(employee);
    }
  
    getProjectList(): string[] {
      return this.employees.map((employee) => employee.getCurrentProject());
    }
  
    getNameList(): string[] {
      return this.employees.map((employee) => employee.getName());
    }
  }
  
  // Create objects of the Company class for AmericanCompany
  const americanCompany = new Company();
  
  // Create Frontend and Backend employees and add them to the Company
  const frontendEmployee1 = new Frontend("FrontendEmployee1", "ProjectA");
  const frontendEmployee2 = new Frontend("FrontendEmployee2", "ProjectB");
  const backendEmployee1 = new Backend("BackendEmployee1", "ProjectC");
  const backendEmployee2 = new Backend("BackendEmployee2", "ProjectD");
  
  americanCompany.add(frontendEmployee1);
  americanCompany.add(frontendEmployee2);
  americanCompany.add(backendEmployee1);
  americanCompany.add(backendEmployee2);
  
  // Display the result of getProjectList and getNameList methods in the console for AmericanCompany
  console.log("American Company Project List:", americanCompany.getProjectList());
  console.log("American Company Name List:", americanCompany.getNameList());
  