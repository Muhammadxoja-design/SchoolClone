import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Teacher } from "@shared/schema";
import { PLACEHOLDER_IMAGES } from "@/lib/constants";
import { Search, Plus, Eye, Edit } from "lucide-react";
import { useState } from "react";

export default function Teachers() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: teachers = [], isLoading } = useQuery<Teacher[]>({
    queryKey: ["/api/teachers"],
  });

  const filteredTeachers = teachers.filter(teacher =>
    teacher.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.className?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <Card className="bg-white border border-slate-200">
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-64 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-white border border-slate-200">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <CardTitle className="text-lg font-semibold text-slate-800">
              O'qituvchilar Ro'yxati
            </CardTitle>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="O'qituvchi qidirish..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full sm:w-64"
                  data-testid="teacher-search"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              </div>
              <Button 
                className="bg-primary text-white hover:bg-primary/90"
                data-testid="add-teacher"
              >
                <Plus className="w-4 h-4 mr-2" />
                Yangi o'qituvchi
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          {filteredTeachers.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-500">O'qituvchilar topilmadi</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTeachers.map((teacher) => (
                <div 
                  key={teacher.id}
                  className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  data-testid={`teacher-card-${teacher.id}`}
                >
                  <div className="text-center">
                    <img 
                      className="h-16 w-16 rounded-full mx-auto mb-4 object-cover" 
                      src={PLACEHOLDER_IMAGES.TEACHER_FEMALE}
                      alt="Teacher photo"
                      data-testid={`teacher-photo-${teacher.id}`}
                    />
                    <h4 className="text-lg font-semibold text-slate-800 mb-1" data-testid={`teacher-name-${teacher.id}`}>
                      {teacher.fullName}
                    </h4>
                    <p className="text-sm text-slate-600 mb-2">Sinf rahbari</p>
                    {teacher.className && (
                      <Badge variant="secondary" className="bg-primary/10 text-primary mb-4">
                        {teacher.className} sinfi
                      </Badge>
                    )}
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Tajriba:</span>
                        <span className="font-medium" data-testid={`teacher-experience-${teacher.id}`}>
                          {teacher.experience} yil
                        </span>
                      </div>
                      {teacher.phone && (
                        <div className="flex items-center justify-between">
                          <span className="text-slate-600">Telefon:</span>
                          <span className="font-medium text-xs" data-testid={`teacher-phone-${teacher.id}`}>
                            {teacher.phone}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-4 flex space-x-2">
                      <Button 
                        size="sm"
                        className="flex-1 bg-primary text-white hover:bg-primary/90"
                        data-testid={`view-teacher-${teacher.id}`}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Ko'rish
                      </Button>
                      <Button 
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        data-testid={`edit-teacher-${teacher.id}`}
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Tahrirlash
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
