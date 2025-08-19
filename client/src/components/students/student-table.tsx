import { useState } from "react";
import { Student } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PLACEHOLDER_IMAGES } from "@/lib/constants";
import { Eye, Edit, Trash2 } from "lucide-react";

interface StudentTableProps {
  students: Student[];
  onView: (student: Student) => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

export default function StudentTable({ students, onView, onEdit, onDelete }: StudentTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  const totalPages = Math.ceil(students.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentStudents = students.slice(startIndex, endIndex);

  const getStudentImage = (gender: string) => {
    return gender === "Qiz" ? PLACEHOLDER_IMAGES.STUDENT_FEMALE : PLACEHOLDER_IMAGES.STUDENT_MALE;
  };

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead className="text-left">O'quvchi</TableHead>
              <TableHead className="text-left">Sinf</TableHead>
              <TableHead className="text-left">Jins</TableHead>
              <TableHead className="text-left">Tug'ilgan sana</TableHead>
              <TableHead className="text-left">Amallar</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentStudents.map((student) => (
              <TableRow key={student.id} className="hover:bg-slate-50" data-testid={`student-row-${student.id}`}>
                <TableCell>
                  <div className="flex items-center">
                    <img 
                      className="h-10 w-10 rounded-full object-cover" 
                      src={getStudentImage(student.gender)}
                      alt="Student photo"
                    />
                    <div className="ml-4">
                      <div className="text-sm font-medium text-slate-900" data-testid={`student-name-${student.id}`}>
                        {student.fullName}
                      </div>
                      <div className="text-sm text-slate-500">
                        ID: {student.studentId}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {student.className}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-slate-900">
                  {student.gender}
                </TableCell>
                <TableCell className="text-sm text-slate-900">
                  {student.birthDate}
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onView(student)}
                      className="text-primary hover:text-primary/80"
                      data-testid={`view-student-${student.id}`}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Ko'rish
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(student)}
                      className="text-school-secondary hover:text-school-secondary/80"
                      data-testid={`edit-student-${student.id}`}
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      Tahrirlash
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(student)}
                      className="text-red-600 hover:text-red-700"
                      data-testid={`delete-student-${student.id}`}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      O'chirish
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      {/* Pagination */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200">
        <div className="text-sm text-slate-500">
          {startIndex + 1}-dan {Math.min(endIndex, students.length)}-gacha, jami {students.length} ta
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            data-testid="pagination-prev"
          >
            Oldingi
          </Button>
          
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
            const page = i + 1;
            return (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(page)}
                data-testid={`pagination-${page}`}
              >
                {page}
              </Button>
            );
          })}
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            data-testid="pagination-next"
          >
            Keyingi
          </Button>
        </div>
      </div>
    </div>
  );
}
