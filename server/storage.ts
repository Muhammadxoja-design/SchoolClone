import { type Student, type InsertStudent, type Class, type InsertClass, type Teacher, type InsertTeacher } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Student operations
  getStudents(): Promise<Student[]>;
  getStudent(id: string): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  updateStudent(id: string, student: Partial<InsertStudent>): Promise<Student | undefined>;
  deleteStudent(id: string): Promise<boolean>;
  searchStudents(query: string): Promise<Student[]>;
  getStudentsByClass(className: string): Promise<Student[]>;

  // Class operations
  getClasses(): Promise<Class[]>;
  getClass(id: string): Promise<Class | undefined>;
  getClassByName(name: string): Promise<Class | undefined>;
  createClass(classData: InsertClass): Promise<Class>;
  updateClass(id: string, classData: Partial<InsertClass>): Promise<Class | undefined>;
  deleteClass(id: string): Promise<boolean>;

  // Teacher operations
  getTeachers(): Promise<Teacher[]>;
  getTeacher(id: string): Promise<Teacher | undefined>;
  createTeacher(teacher: InsertTeacher): Promise<Teacher>;
  updateTeacher(id: string, teacher: Partial<InsertTeacher>): Promise<Teacher | undefined>;
  deleteTeacher(id: string): Promise<boolean>;

  // Analytics
  getStatistics(): Promise<{
    totalStudents: number;
    totalClasses: number;
    totalTeachers: number;
    maleStudents: number;
    femaleStudents: number;
    classDistribution: { [key: string]: number };
  }>;
}

export class MemStorage implements IStorage {
  private students: Map<string, Student>;
  private classes: Map<string, Class>;
  private teachers: Map<string, Teacher>;

  constructor() {
    this.students = new Map();
    this.classes = new Map();
    this.teachers = new Map();
    this.initializeData();
  }

  private initializeData() {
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
      const classData: Class = {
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
      const teacher: Teacher = {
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
        const student: Student = {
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

  async getStudents(): Promise<Student[]> {
    return Array.from(this.students.values());
  }

  async getStudent(id: string): Promise<Student | undefined> {
    return this.students.get(id);
  }

  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const id = randomUUID();
    const student: Student = { 
      ...insertStudent, 
      id, 
      createdAt: new Date() 
    };
    this.students.set(id, student);
    return student;
  }

  async updateStudent(id: string, studentData: Partial<InsertStudent>): Promise<Student | undefined> {
    const student = this.students.get(id);
    if (!student) return undefined;
    
    const updatedStudent = { ...student, ...studentData };
    this.students.set(id, updatedStudent);
    return updatedStudent;
  }

  async deleteStudent(id: string): Promise<boolean> {
    return this.students.delete(id);
  }

  async searchStudents(query: string): Promise<Student[]> {
    const students = Array.from(this.students.values());
    return students.filter(student => 
      student.fullName.toLowerCase().includes(query.toLowerCase()) ||
      student.className.toLowerCase().includes(query.toLowerCase()) ||
      student.studentId?.toLowerCase().includes(query.toLowerCase())
    );
  }

  async getStudentsByClass(className: string): Promise<Student[]> {
    const students = Array.from(this.students.values());
    return students.filter(student => student.className === className);
  }

  async getClasses(): Promise<Class[]> {
    return Array.from(this.classes.values());
  }

  async getClass(id: string): Promise<Class | undefined> {
    return this.classes.get(id);
  }

  async getClassByName(name: string): Promise<Class | undefined> {
    return Array.from(this.classes.values()).find(c => c.name === name);
  }

  async createClass(insertClass: InsertClass): Promise<Class> {
    const id = randomUUID();
    const classData: Class = { 
      ...insertClass, 
      id, 
      createdAt: new Date() 
    };
    this.classes.set(id, classData);
    return classData;
  }

  async updateClass(id: string, classData: Partial<InsertClass>): Promise<Class | undefined> {
    const existingClass = this.classes.get(id);
    if (!existingClass) return undefined;
    
    const updatedClass = { ...existingClass, ...classData };
    this.classes.set(id, updatedClass);
    return updatedClass;
  }

  async deleteClass(id: string): Promise<boolean> {
    return this.classes.delete(id);
  }

  async getTeachers(): Promise<Teacher[]> {
    return Array.from(this.teachers.values());
  }

  async getTeacher(id: string): Promise<Teacher | undefined> {
    return this.teachers.get(id);
  }

  async createTeacher(insertTeacher: InsertTeacher): Promise<Teacher> {
    const id = randomUUID();
    const teacher: Teacher = { 
      ...insertTeacher, 
      id, 
      createdAt: new Date() 
    };
    this.teachers.set(id, teacher);
    return teacher;
  }

  async updateTeacher(id: string, teacherData: Partial<InsertTeacher>): Promise<Teacher | undefined> {
    const teacher = this.teachers.get(id);
    if (!teacher) return undefined;
    
    const updatedTeacher = { ...teacher, ...teacherData };
    this.teachers.set(id, updatedTeacher);
    return updatedTeacher;
  }

  async deleteTeacher(id: string): Promise<boolean> {
    return this.teachers.delete(id);
  }

  async getStatistics(): Promise<{
    totalStudents: number;
    totalClasses: number;
    totalTeachers: number;
    maleStudents: number;
    femaleStudents: number;
    classDistribution: { [key: string]: number };
  }> {
    const students = Array.from(this.students.values());
    const classes = Array.from(this.classes.values());
    const teachers = Array.from(this.teachers.values());

    const classDistribution: { [key: string]: number } = {};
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
