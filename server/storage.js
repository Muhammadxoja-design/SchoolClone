import { randomUUID } from "crypto";

export class MemStorage {
  constructor() {
    this.students = new Map();
    this.classes = new Map();
    this.teachers = new Map();
    this.initializeData();
  }

  initializeData() {
    // Initialize with JSON data
    const jsonData = {
      "1-A": {
        "Teacher": "Oripova Nilufar",
        "1": "ABDUJALILOV ABDULAZIZ AKRAMJON O`G`LI",
        "2": "ABDULLAXONOV SAYIDRO`ZIMUHAMMADXON AZIZILLOXON O`G`LI",
        "3": "AKBAROVA OMINABEGIM AKRAMSHER QIZI",
        "4": "AKRAMALIYEVA KUMUSHOY ZUXRIDIN QIZI",
        "5": "ALIXANOV UBAYDULLA KAMOLIDDIN O`G`LI"
      },
      "1-B": {
        "Teacher": "Karimova Nafisa",
        "1": "ABDITOLIPOVA AZIMAXON JAMSHITBEK QIZI",
        "2": "ABDURAXIMOVA OMINAXON ABDUMUTALIB QIZI",
        "3": "ABDURAZAKOV MUHAMMADNAZAR XAYRULLO O`G`LI",
        "4": "ABDUXOSHIMOVA SIDDIQA XUSNIDDIN QIZI",
        "5": "AXMADJONOV MUHAMMADJON ABDUQAHHOR O`G`LI"
      }
    };

    // Create classes from JSON data
    Object.entries(jsonData).forEach(([className, data]) => {
      const teacherName = data.Teacher;
      const students = Object.entries(data).filter(([key]) => key !== "Teacher");
      
      const classId = randomUUID();
      const classData = {
        id: classId,
        name: className,
        teacherName,
        studentCount: students.length,
        maleCount: students.filter(([, name]) => name.includes("O`G`LI")).length,
        femaleCount: students.filter(([, name]) => name.includes("QIZI")).length,
        createdAt: new Date()
      };
      this.classes.set(classId, classData);

      // Create teacher
      const teacherId = randomUUID();
      const teacher = {
        id: teacherId,
        fullName: teacherName,
        className,
        experience: Math.floor(Math.random() * 15) + 3,
        phone: `+998 90 ${Math.floor(Math.random() * 900) + 100} ${Math.floor(Math.random() * 90) + 10} ${Math.floor(Math.random() * 90) + 10}`,
        createdAt: new Date()
      };
      this.teachers.set(teacherId, teacher);

      // Create students
      students.forEach(([, fullName]) => {
        const studentId = randomUUID();
        const isGirl = fullName.includes("QIZI");
        const student = {
          id: studentId,
          fullName,
          className,
          gender: isGirl ? "Qiz" : "O'g'il",
          birthDate: `${Math.floor(Math.random() * 28) + 1}.${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}.2017`,
          phone: `+998 90 ${Math.floor(Math.random() * 900) + 100} ${Math.floor(Math.random() * 90) + 10} ${Math.floor(Math.random() * 90) + 10}`,
          address: "Toshkent sh.",
          studentId: `2024${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}`,
          createdAt: new Date()
        };
        this.students.set(studentId, student);
      });
    });
  }

  async getStudents() {
    return Array.from(this.students.values());
  }

  async getStudent(id) {
    return this.students.get(id);
  }

  async createStudent(insertStudent) {
    const id = randomUUID();
    const student = { 
      ...insertStudent, 
      id, 
      createdAt: new Date() 
    };
    this.students.set(id, student);
    return student;
  }

  async updateStudent(id, studentData) {
    const student = this.students.get(id);
    if (!student) return undefined;
    
    const updatedStudent = { ...student, ...studentData };
    this.students.set(id, updatedStudent);
    return updatedStudent;
  }

  async deleteStudent(id) {
    return this.students.delete(id);
  }

  async searchStudents(query) {
    const students = Array.from(this.students.values());
    return students.filter(student => 
      student.fullName.toLowerCase().includes(query.toLowerCase()) ||
      student.className.toLowerCase().includes(query.toLowerCase()) ||
      student.studentId?.toLowerCase().includes(query.toLowerCase())
    );
  }

  async getStudentsByClass(className) {
    const students = Array.from(this.students.values());
    return students.filter(student => student.className === className);
  }

  async getClasses() {
    return Array.from(this.classes.values());
  }

  async getClass(id) {
    return this.classes.get(id);
  }

  async getClassByName(name) {
    return Array.from(this.classes.values()).find(c => c.name === name);
  }

  async createClass(insertClass) {
    const id = randomUUID();
    const classData = { 
      ...insertClass, 
      id, 
      createdAt: new Date() 
    };
    this.classes.set(id, classData);
    return classData;
  }

  async updateClass(id, classData) {
    const existingClass = this.classes.get(id);
    if (!existingClass) return undefined;
    
    const updatedClass = { ...existingClass, ...classData };
    this.classes.set(id, updatedClass);
    return updatedClass;
  }

  async deleteClass(id) {
    return this.classes.delete(id);
  }

  async getTeachers() {
    return Array.from(this.teachers.values());
  }

  async getTeacher(id) {
    return this.teachers.get(id);
  }

  async createTeacher(insertTeacher) {
    const id = randomUUID();
    const teacher = { 
      ...insertTeacher, 
      id, 
      createdAt: new Date() 
    };
    this.teachers.set(id, teacher);
    return teacher;
  }

  async updateTeacher(id, teacherData) {
    const teacher = this.teachers.get(id);
    if (!teacher) return undefined;
    
    const updatedTeacher = { ...teacher, ...teacherData };
    this.teachers.set(id, updatedTeacher);
    return updatedTeacher;
  }

  async deleteTeacher(id) {
    return this.teachers.delete(id);
  }

  async getStatistics() {
    const students = Array.from(this.students.values());
    const classes = Array.from(this.classes.values());
    const teachers = Array.from(this.teachers.values());

    const classDistribution = {};
    students.forEach(student => {
      const grade = student.className.split('-')[0];
      classDistribution[grade] = (classDistribution[grade] || 0) + 1;
    });

    return {
      totalStudents: students.length,
      totalClasses: classes.length,
      totalTeachers: teachers.length,
      maleStudents: students.filter(s => s.gender === "O'g'il").length,
      femaleStudents: students.filter(s => s.gender === "Qiz").length,
      classDistribution
    };
  }
}

export const storage = new MemStorage();