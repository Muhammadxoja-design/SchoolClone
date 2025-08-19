import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import StudentTable from "@/components/students/student-table";
import StudentModal from "@/components/students/student-modal";
import { Student } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Search, Plus } from "lucide-react";

export default function Students() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch students with filters
  const { data: students = [], isLoading } = useQuery<Student[]>({
    queryKey: ["/api/students", { search: searchQuery, className: selectedClass }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (selectedClass) params.append('className', selectedClass);
      
      const response = await fetch(`/api/students?${params}`);
      if (!response.ok) throw new Error('Failed to fetch students');
      return response.json();
    },
  });

  // Fetch classes for filter
  const { data: classes = [] } = useQuery({
    queryKey: ["/api/classes"],
  });

  // Delete student mutation
  const deleteStudentMutation = useMutation({
    mutationFn: async (studentId: string) => {
      await apiRequest("DELETE", `/api/students/${studentId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/students"] });
      toast({
        title: "Muvaffaqiyat",
        description: "O'quvchi o'chirildi",
      });
    },
    onError: () => {
      toast({
        title: "Xato",
        description: "O'quvchini o'chirishda xato yuz berdi",
        variant: "destructive",
      });
    },
  });

  const handleViewStudent = (student: Student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleEditStudent = (student: Student) => {
    // TODO: Implement edit functionality
    toast({
      title: "Tahrirlash",
      description: "Tahrirlash funksiyasi tez orada qo'shiladi",
    });
  };

  const handleDeleteStudent = (student: Student) => {
    if (confirm(`Haqiqatan ham ${student.fullName}ni o'chirmoqchimisiz?`)) {
      deleteStudentMutation.mutate(student.id);
    }
  };

  const handleAddStudent = () => {
    // TODO: Implement add student functionality
    toast({
      title: "Yangi o'quvchi",
      description: "Yangi o'quvchi qo'shish funksiyasi tez orada qo'shiladi",
    });
  };

  return (
    <div className="space-y-6">
      <Card className="bg-white border border-slate-200">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <CardTitle className="text-lg font-semibold text-slate-800">
              O'quvchilar Ro'yxati
            </CardTitle>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="O'quvchi qidirish..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full sm:w-64"
                  data-testid="student-search"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              </div>
              
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger className="w-full sm:w-48" data-testid="class-filter">
                  <SelectValue placeholder="Barcha sinflar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Barcha sinflar</SelectItem>
                  {classes.map((classItem: any) => (
                    <SelectItem key={classItem.id} value={classItem.name}>
                      {classItem.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Button 
                onClick={handleAddStudent}
                className="bg-primary text-white hover:bg-primary/90"
                data-testid="add-student"
              >
                <Plus className="w-4 h-4 mr-2" />
                Yangi o'quvchi
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 text-center">
              <p className="text-slate-500">Yuklanmoqda...</p>
            </div>
          ) : students.length === 0 ? (
            <div className="p-6 text-center">
              <p className="text-slate-500">O'quvchilar topilmadi</p>
            </div>
          ) : (
            <StudentTable
              students={students}
              onView={handleViewStudent}
              onEdit={handleEditStudent}
              onDelete={handleDeleteStudent}
            />
          )}
        </CardContent>
      </Card>

      <StudentModal
        student={selectedStudent}
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedStudent(null);
        }}
        onEdit={handleEditStudent}
      />
    </div>
  );
}
