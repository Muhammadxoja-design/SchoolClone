export interface Statistics {
  totalStudents: number;
  totalClasses: number;
  totalTeachers: number;
  maleStudents: number;
  femaleStudents: number;
  classDistribution: { [key: string]: number };
}

export interface Activity {
  id: string;
  type: 'student' | 'class' | 'teacher' | 'report';
  message: string;
  timestamp: Date;
}

export interface ChartData {
  labels: string[];
  datasets: Array<{
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string;
    borderWidth?: number;
    tension?: number;
    fill?: boolean;
  }>;
}
