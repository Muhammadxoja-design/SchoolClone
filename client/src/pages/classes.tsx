import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Class } from "@shared/schema";
import { Plus, Users, GraduationCap } from "lucide-react";

export default function Classes() {
  const { data: classes = [], isLoading } = useQuery<Class[]>({
    queryKey: ["/api/classes"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-32 w-full" />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const selectedClass = classes[0]; // Default to first class for demo

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Classes List */}
      <div className="lg:col-span-2">
        <Card className="bg-white border border-slate-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-slate-800">
                Sinflar Ro'yxati
              </CardTitle>
              <Button className="bg-primary text-white hover:bg-primary/90" data-testid="add-class">
                <Plus className="w-4 h-4 mr-2" />
                Yangi sinf
              </Button>
            </div>
          </CardHeader>
          
          <CardContent>
            {classes.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-500">Sinflar topilmadi</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {classes.map((classItem) => (
                  <div 
                    key={classItem.id}
                    className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                    data-testid={`class-card-${classItem.id}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-lg font-semibold text-slate-800">
                        {classItem.name}
                      </h4>
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        {classItem.studentCount} o'quvchi
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-600 mb-2">
                      O'qituvchi: {classItem.teacherName}
                    </p>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>O'g'il: {classItem.maleCount}</span>
                      <span>Qiz: {classItem.femaleCount}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {/* Class Details Sidebar */}
      <div className="lg:col-span-1">
        <Card className="bg-white border border-slate-200 sticky top-6">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-800">
              Sinf Ma'lumotlari
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedClass ? (
              <>
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <GraduationCap className="text-primary text-2xl w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-semibold text-slate-800" data-testid="selected-class-name">
                    {selectedClass.name} Sinfi
                  </h4>
                  <p className="text-sm text-slate-500">
                    Sinf rahbari: {selectedClass.teacherName}
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Jami o'quvchilar:</span>
                    <span className="font-semibold text-slate-800" data-testid="class-total-students">
                      {selectedClass.studentCount}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">O'g'il bolalar:</span>
                    <span className="font-semibold text-slate-800" data-testid="class-male-count">
                      {selectedClass.maleCount}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Qiz bolalar:</span>
                    <span className="font-semibold text-slate-800" data-testid="class-female-count">
                      {selectedClass.femaleCount}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">O'rtacha yosh:</span>
                    <span className="font-semibold text-slate-800">7.2</span>
                  </div>
                </div>
                
                <div className="mt-6 space-y-2">
                  <Button className="w-full bg-primary text-white hover:bg-primary/90" data-testid="view-class-profile">
                    Sinf profilini ko'rish
                  </Button>
                  <Button variant="outline" className="w-full" data-testid="generate-class-report">
                    Hisobot yaratish
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-500">Sinf tanlanmagan</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
