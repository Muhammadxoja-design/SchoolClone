import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Student } from "@shared/schema";
import { PLACEHOLDER_IMAGES } from "@/lib/constants";
import { X, Edit, Printer } from "lucide-react";

interface StudentModalProps {
  student: Student | null;
  open: boolean;
  onClose: () => void;
  onEdit?: (student: Student) => void;
}

export default function StudentModal({ student, open, onClose, onEdit }: StudentModalProps) {
  if (!student) return null;

  const studentImage = student.gender === "Qiz" 
    ? PLACEHOLDER_IMAGES.STUDENT_FEMALE 
    : PLACEHOLDER_IMAGES.STUDENT_MALE;

  const handleEdit = () => {
    if (onEdit) {
      onEdit(student);
    }
    onClose();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl" data-testid="student-modal">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-semibold text-slate-800">
              O'quvchi Ma'lumotlari
            </DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose} data-testid="close-modal">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="p-6">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <img 
              className="w-32 h-32 rounded-xl object-cover mx-auto sm:mx-0" 
              src={studentImage}
              alt="Student photo"
              data-testid="student-photo"
            />
            
            <div className="flex-1">
              <h4 className="text-xl font-semibold text-slate-800 mb-2" data-testid="student-name">
                {student.fullName}
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-600">ID:</span>
                  <span className="font-medium ml-2" data-testid="student-id">
                    {student.studentId}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600">Sinf:</span>
                  <span className="font-medium ml-2" data-testid="student-class">
                    {student.className}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600">Jins:</span>
                  <span className="font-medium ml-2" data-testid="student-gender">
                    {student.gender}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600">Tug'ilgan sana:</span>
                  <span className="font-medium ml-2" data-testid="student-birthdate">
                    {student.birthDate}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600">Manzil:</span>
                  <span className="font-medium ml-2" data-testid="student-address">
                    {student.address}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600">Telefon:</span>
                  <span className="font-medium ml-2" data-testid="student-phone">
                    {student.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 flex space-x-4">
            <Button 
              onClick={handleEdit}
              className="bg-primary text-white px-6 py-2 hover:bg-primary/90"
              data-testid="edit-student"
            >
              <Edit className="w-4 h-4 mr-2" />
              Tahrirlash
            </Button>
            <Button 
              variant="outline"
              onClick={handlePrint}
              className="px-6 py-2"
              data-testid="print-profile"
            >
              <Printer className="w-4 h-4 mr-2" />
              Profil Chop Etish
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
