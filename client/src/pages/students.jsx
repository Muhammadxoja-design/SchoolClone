import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import StudentTable from "@/components/students/student-table";
import StudentModal from "@/components/students/student-modal";
import { apiRequest } from "@/lib/queryClient";
import { Search, Plus } from "lucide-react";

export default function Students() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch students with filters
  const { data: students = [], isLoading } = useQuery({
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
    mutationFn: async (studentId) => {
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

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleEditStudent = (student) => {
    // TODO: Implement edit functionality
    toast({
      title: "Tahrirlash",
      description: "Tahrirlash funksiyasi tez orada qo'shiladi",
    });
  };

  const handleDeleteStudent = (student) => {
    if (window.confirm(`${student.fullName}ni o'chirishni tasdiqlaysizmi?`)) {
      deleteStudentMutation.mutate(student.id);
    }
  };

  const handleCreateStudent = () => {
    setSelectedStudent(null);
    setIsModalOpen(true);
  };

  const filteredStudents = students;

  return (
    <div className="space-y-6">
      {/* Header with actions */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">O'quvchilar</h1>
          <p className="text-slate-600 mt-1">
            Jami {students.length} ta o'quvchi
          </p>
        </div>
        <Button 
          onClick={handleCreateStudent}
          className="bg-primary hover:bg-primary-dark"
          data-testid="add-student-button"
        >
          <Plus className="w-4 h-4 mr-2" />
          Yangi o'quvchi
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Qidirish va filterlash</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Ism, familiya yoki ID bo'yicha qidiring..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="student-search-input"
                />
              </div>
            </div>
            <div className="w-48">
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger data-testid="class-filter-select">
                  <SelectValue placeholder="Sinfni tanlang" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Barcha sinflar</SelectItem>
                  {classes.map((classItem) => (
                    <SelectItem key={classItem.id} value={classItem.name}>
                      {classItem.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardContent className="p-0">
          <StudentTable
            students={filteredStudents}
            isLoading={isLoading}
            onView={handleViewStudent}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
          />
        </CardContent>
      </Card>

      {/* Student Modal */}
      <StudentModal
        student={selectedStudent}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={() => {
          queryClient.invalidateQueries({ queryKey: ["/api/students"] });
          setIsModalOpen(false);
        }}
      />
    </div>
  );
}