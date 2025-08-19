import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Download, Share, FileText, FileSpreadsheet, PieChart } from "lucide-react";

interface Report {
  id: string;
  title: string;
  type: 'pdf' | 'excel' | 'chart';
  createdAt: string;
  description: string;
}

const mockReports: Report[] = [
  {
    id: '1',
    title: "O'quvchilar ro'yxati 2024",
    type: 'pdf',
    createdAt: "15 dekabr 2024",
    description: "Barcha o'quvchilarning to'liq ro'yxati"
  },
  {
    id: '2',
    title: "Sinf statistikasi",
    type: 'excel',
    createdAt: "10 dekabr 2024",
    description: "Sinflar bo'yicha batafsil statistik ma'lumotlar"
  },
  {
    id: '3',
    title: "Oylik hisobot - Noyabr",
    type: 'chart',
    createdAt: "30 noyabr 2024",
    description: "Noyabr oyi uchun umumiy hisobot"
  }
];

export default function Reports() {
  const [reportType, setReportType] = useState("");
  const [reportPeriod, setReportPeriod] = useState("");
  const [reportFormat, setReportFormat] = useState("");
  
  const { toast } = useToast();

  const getReportIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FileText className="text-primary w-5 h-5" />;
      case 'excel':
        return <FileSpreadsheet className="text-school-accent w-5 h-5" />;
      case 'chart':
        return <PieChart className="text-school-secondary w-5 h-5" />;
      default:
        return <FileText className="text-slate-400 w-5 h-5" />;
    }
  };

  const getReportIconBg = (type: string) => {
    switch (type) {
      case 'pdf':
        return 'bg-primary/10';
      case 'excel':
        return 'bg-school-accent/10';
      case 'chart':
        return 'bg-school-secondary/10';
      default:
        return 'bg-slate-100';
    }
  };

  const handleDownloadReport = (reportId: string) => {
    toast({
      title: "Yuklab olish",
      description: "Hisobot yuklab olinmoqda...",
    });
  };

  const handleShareReport = (reportId: string) => {
    toast({
      title: "Ulashish",
      description: "Hisobot ulashish havolasi yaratildi",
    });
  };

  const handleGenerateReport = () => {
    if (!reportType || !reportPeriod || !reportFormat) {
      toast({
        title: "Xato",
        description: "Barcha maydonlarni to'ldiring",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Hisobot yaratilmoqda",
      description: "Yangi hisobot tez orada tayyor bo'ladi",
    });

    // Reset form
    setReportType("");
    setReportPeriod("");
    setReportFormat("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card className="bg-white border border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-800">
              Hisobotlar
            </CardTitle>
          </CardHeader>
          <CardContent>
            {mockReports.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-500">Hisobotlar topilmadi</p>
              </div>
            ) : (
              <div className="space-y-4">
                {mockReports.map((report) => (
                  <div 
                    key={report.id}
                    className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:shadow-sm transition-shadow"
                    data-testid={`report-item-${report.id}`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 ${getReportIconBg(report.type)} rounded-lg flex items-center justify-center`}>
                        {getReportIcon(report.type)}
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-800" data-testid={`report-title-${report.id}`}>
                          {report.title}
                        </h4>
                        <p className="text-sm text-slate-500">
                          {report.description}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          Yaratilgan: {report.createdAt}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDownloadReport(report.id)}
                        className="text-primary hover:text-primary/80"
                        data-testid={`download-report-${report.id}`}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleShareReport(report.id)}
                        className="text-slate-400 hover:text-slate-600"
                        data-testid={`share-report-${report.id}`}
                      >
                        <Share className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      <div className="lg:col-span-1">
        <Card className="bg-white border border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-800">
              Yangi Hisobot Yaratish
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Hisobot turi
                </label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger data-testid="report-type-select">
                    <SelectValue placeholder="Hisobot turini tanlang" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="students">O'quvchilar ro'yxati</SelectItem>
                    <SelectItem value="classes">Sinf statistikasi</SelectItem>
                    <SelectItem value="attendance">Davomat hisoboti</SelectItem>
                    <SelectItem value="teachers">O'qituvchilar ma'lumoti</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Davr
                </label>
                <Select value={reportPeriod} onValueChange={setReportPeriod}>
                  <SelectTrigger data-testid="report-period-select">
                    <SelectValue placeholder="Davrni tanlang" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current-month">Joriy oy</SelectItem>
                    <SelectItem value="last-month">O'tgan oy</SelectItem>
                    <SelectItem value="current-year">Joriy yil</SelectItem>
                    <SelectItem value="last-year">O'tgan yil</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Format
                </label>
                <Select value={reportFormat} onValueChange={setReportFormat}>
                  <SelectTrigger data-testid="report-format-select">
                    <SelectValue placeholder="Formatni tanlang" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="excel">Excel</SelectItem>
                    <SelectItem value="word">Word</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Button 
                onClick={handleGenerateReport}
                className="w-full bg-primary text-white hover:bg-primary/90"
                data-testid="generate-report"
              >
                Hisobot Yaratish
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
