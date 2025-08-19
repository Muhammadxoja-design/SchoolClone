import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import GenderChart from "@/components/charts/gender-chart";
import StudentGrowthChart from "@/components/charts/student-growth-chart";
import { Statistics } from "@/lib/types";
import { Users, GraduationCap, UserCheck, Calendar } from "lucide-react";

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery<Statistics>({
    queryKey: ["/api/statistics"],
  });

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">Ma'lumotlar yuklanmadi</p>
      </div>
    );
  }

  const mockGrowthData = [2650, 2680, 2720, 2750, 2780, 2800, 2820, 2835, stats.totalStudents];
  const mockGrowthLabels = ["Yan", "Fev", "Mar", "Apr", "May", "Iyun", "Iyul", "Avg", "Sen"];

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white border border-slate-200" data-testid="total-students-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Jami O'quvchilar</p>
                <p className="text-3xl font-bold text-slate-800" data-testid="total-students">
                  {stats.totalStudents.toLocaleString()}
                </p>
                <p className="text-sm text-school-accent font-medium">Barcha sinflar</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Users className="text-primary text-xl w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white border border-slate-200" data-testid="total-classes-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Jami Sinflar</p>
                <p className="text-3xl font-bold text-slate-800" data-testid="total-classes">
                  {stats.totalClasses}
                </p>
                <p className="text-sm text-school-accent font-medium">Barcha yo'nalishlar</p>
              </div>
              <div className="w-12 h-12 bg-school-secondary/10 rounded-lg flex items-center justify-center">
                <GraduationCap className="text-school-secondary text-xl w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white border border-slate-200" data-testid="total-teachers-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">O'qituvchilar</p>
                <p className="text-3xl font-bold text-slate-800" data-testid="total-teachers">
                  {stats.totalTeachers}
                </p>
                <p className="text-sm text-slate-500">Faol o'qituvchilar</p>
              </div>
              <div className="w-12 h-12 bg-school-accent/10 rounded-lg flex items-center justify-center">
                <UserCheck className="text-school-accent text-xl w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white border border-slate-200" data-testid="attendance-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Davomat</p>
                <p className="text-3xl font-bold text-slate-800">94.2%</p>
                <p className="text-sm text-school-accent font-medium">Bugungi kun</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Calendar className="text-orange-500 text-xl w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white border border-slate-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-slate-800">
                Yillik O'quvchilar Soni
              </CardTitle>
              <select className="text-sm border border-slate-300 rounded-lg px-3 py-1">
                <option>2024</option>
                <option>2023</option>
                <option>2022</option>
              </select>
            </div>
          </CardHeader>
          <CardContent>
            <StudentGrowthChart data={mockGrowthData} labels={mockGrowthLabels} />
          </CardContent>
        </Card>
        
        <Card className="bg-white border border-slate-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-slate-800">
                Jins Bo'yicha Taqsimot
              </CardTitle>
              <button className="text-sm text-primary hover:text-primary-dark">
                Batafsil
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <GenderChart maleCount={stats.maleStudents} femaleCount={stats.femaleStudents} />
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card className="bg-white border border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-800">
            So'ngi Faoliyat
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Users className="text-primary w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-800">
                  Yangi o'quvchi qo'shildi - Abdullayev Jasur
                </p>
                <p className="text-xs text-slate-500">2 soat oldin</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-school-accent/10 rounded-full flex items-center justify-center">
                <GraduationCap className="text-school-accent w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-800">
                  5-A sinfi yangilandi
                </p>
                <p className="text-xs text-slate-500">4 soat oldin</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-school-secondary/10 rounded-full flex items-center justify-center">
                <i className="fas fa-file-alt text-school-secondary"></i>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-800">
                  Hisobot yaratildi
                </p>
                <p className="text-xs text-slate-500">1 kun oldin</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
