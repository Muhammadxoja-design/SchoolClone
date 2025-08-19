import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import ClassDistributionChart from "@/components/charts/class-distribution-chart";
import StudentGrowthChart from "@/components/charts/student-growth-chart";
import { Statistics } from "@/lib/types";
import { Download } from "lucide-react";

export default function Analytics() {
  const { data: stats, isLoading } = useQuery<Statistics>({
    queryKey: ["/api/statistics"],
  });

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">Statistika ma'lumotlari yuklanmadi</p>
      </div>
    );
  }

  // Mock data for yearly growth
  const yearlyGrowthData = [2400, 2520, 2650, 2750, stats.totalStudents];
  const yearlyGrowthLabels = ['2020', '2021', '2022', '2023', '2024'];

  return (
    <div className="space-y-8">
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white border border-slate-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-slate-800">
                Sinf bo'yicha Taqsimot
              </CardTitle>
              <Select defaultValue="all">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Barcha sinflar</SelectItem>
                  <SelectItem value="1">1-sinflar</SelectItem>
                  <SelectItem value="2">2-sinflar</SelectItem>
                  <SelectItem value="3">3-sinflar</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <ClassDistributionChart data={stats.classDistribution} />
          </CardContent>
        </Card>
        
        <Card className="bg-white border border-slate-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-slate-800">
                Yillik O'sish
              </CardTitle>
              <Button variant="outline" size="sm" data-testid="export-yearly-growth">
                <Download className="w-4 h-4 mr-2" />
                Excel yuklash
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <StudentGrowthChart data={yearlyGrowthData} labels={yearlyGrowthLabels} />
          </CardContent>
        </Card>
      </div>
      
      {/* Detailed Statistics */}
      <Card className="bg-white border border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-800">
            Batafsil Statistika
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2" data-testid="detailed-male-count">
                {stats.maleStudents.toLocaleString()}
              </div>
              <div className="text-sm text-slate-600">O'g'il bolalar</div>
              <div className="text-xs text-school-accent mt-1">
                {Math.round((stats.maleStudents / stats.totalStudents) * 100)}% jami o'quvchilardan
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-school-secondary mb-2" data-testid="detailed-female-count">
                {stats.femaleStudents.toLocaleString()}
              </div>
              <div className="text-sm text-slate-600">Qiz bolalar</div>
              <div className="text-xs text-school-accent mt-1">
                {Math.round((stats.femaleStudents / stats.totalStudents) * 100)}% jami o'quvchilardan
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-school-accent mb-2">94.2%</div>
              <div className="text-sm text-slate-600">O'rtacha davomat</div>
              <div className="text-xs text-red-500 mt-1">-1.3% o'tgan oyga nisbatan</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Class Distribution Table */}
      <Card className="bg-white border border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-800">
            Sinf bo'yicha batafsil ma'lumot
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Sinf
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    O'quvchilar soni
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Foiz
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {Object.entries(stats.classDistribution)
                  .sort(([a], [b]) => parseInt(a) - parseInt(b))
                  .map(([grade, count]) => (
                    <tr key={grade} data-testid={`grade-row-${grade}`}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                        {grade}-sinf
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                        {count.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                        {Math.round((count / stats.totalStudents) * 100)}%
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
