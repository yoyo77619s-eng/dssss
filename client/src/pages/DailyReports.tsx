import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Send, TrendingUp, AlertCircle } from 'lucide-react';

interface Report {
  date: string;
  researcherName: string;
  region: string;
  assignedVisits: number;
  completedVisits: number;
  excuses: number;
  remainingVisits: number;
  postponedVisits: number;
  outOfScope: number;
  technicalIssues: number;
  notes: string;
}

interface DashboardStats {
  totalReports: number;
  totalCompleted: number;
  totalTech: number;
  completionRate: string;
}

const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwukHQIigVpk5gTVpPq4FI_o3GC8LsjVdWVTn6-uN0NF7jlxGxWTwVGcEqJh3QXOeNi/exec';

/**
 * صفحة التقارير اليومية
 * تسمح للباحثين بإرسال تقاريرهم اليومية مع دعم الإشعارات الفورية
 */
export default function DailyReports() {
  const [activeTab, setActiveTab] = useState<'form' | 'dashboard'>('form');
  const [isLoading, setIsLoading] = useState(false);
  const [reports, setReports] = useState<Report[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalReports: 0,
    totalCompleted: 0,
    totalTech: 0,
    completionRate: '0%',
  });
  const [searchResearcher, setSearchResearcher] = useState('');
  const [formData, setFormData] = useState<Report>({
    date: new Date().toISOString().split('T')[0],
    researcherName: localStorage.getItem('lastResearcherName') || '',
    region: '',
    assignedVisits: 13,
    completedVisits: 0,
    excuses: 0,
    remainingVisits: 0,
    postponedVisits: 0,
    outOfScope: 0,
    technicalIssues: 0,
    notes: '',
  });

  /**
   * تحميل بيانات لوحة البيانات
   */
  const loadDashboardData = useCallback(async () => {
    try {
      const url = `${GOOGLE_APPS_SCRIPT_URL}?type=reports&t=${Date.now()}`;
      const response = await fetch(url);

      if (!response.ok) throw new Error('Failed to fetch reports');

      const data = await response.json();
      const reportsData = data.reports || [];

      // تطبيق البحث
      const filtered = reportsData.filter((r: Report) =>
        !searchResearcher ||
        (r.researcherName || '').toLowerCase().includes(searchResearcher.toLowerCase())
      );

      setReports(filtered);

      // حساب الإحصائيات
      let totalCompleted = 0;
      let totalTech = 0;

      filtered.forEach((r: Report) => {
        totalCompleted += parseInt(r.completedVisits?.toString() || '0');
        totalTech += parseInt(r.technicalIssues?.toString() || '0');
      });

      const completionRate = Math.round((totalCompleted / (filtered.length * 13)) * 100) || 0;

      setStats({
        totalReports: filtered.length,
        totalCompleted,
        totalTech,
        completionRate: `${completionRate}%`,
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  }, [searchResearcher]);

  /**
   * إرسال التقرير
   */
  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // التحقق من البيانات
      if (!formData.researcherName || !formData.region) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
      }

      // إرسال إلى Google Apps Script
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify(formData),
      });

      // حفظ اسم الباحث للمرة القادمة
      localStorage.setItem('lastResearcherName', formData.researcherName);

      // إعادة تعيين النموذج
      setFormData({
        date: new Date().toISOString().split('T')[0],
        researcherName: formData.researcherName,
        region: '',
        assignedVisits: 13,
        completedVisits: 0,
        excuses: 0,
        remainingVisits: 0,
        postponedVisits: 0,
        outOfScope: 0,
        technicalIssues: 0,
        notes: '',
      });

      // تحديث لوحة البيانات
      setTimeout(() => loadDashboardData(), 2000);

      alert('✅ تم إرسال التقرير بنجاح');
    } catch (error) {
      console.error('Error submitting report:', error);
      alert('❌ حدث خطأ أثناء إرسال التقرير');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * تحديث الحقول
   */
  const handleFieldChange = (field: keyof Report, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-4 md:p-8">
      {/* الرأس */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-cyan-400 mb-2">📊 التقارير اليومية</h1>
            <p className="text-gray-400">نظام إدارة التقارير اليومية للباحثين مع إشعارات لحظية</p>
          </div>
        </div>

        {/* أزرار التبويبات */}
        <div className="flex gap-4 mb-8">
          <Button
            onClick={() => setActiveTab('form')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              activeTab === 'form'
                ? 'bg-cyan-500 text-black'
                : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
            }`}
          >
            إرسال تقرير جديد
          </Button>
          <Button
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              activeTab === 'dashboard'
                ? 'bg-cyan-500 text-black'
                : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
            }`}
          >
            لوحة البيانات
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* نموذج الإرسال */}
        {activeTab === 'form' && (
          <Card className="bg-slate-900 border-slate-700 p-8">
            <form onSubmit={handleSubmitReport} className="space-y-6">
              {/* معلومات أساسية */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-cyan-400 mb-2">
                    اسم الباحث *
                  </label>
                  <Input
                    type="text"
                    value={formData.researcherName}
                    onChange={(e) => handleFieldChange('researcherName', e.target.value)}
                    className="bg-slate-800 border-slate-700 text-white"
                    placeholder="أدخل اسمك"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-cyan-400 mb-2">
                    المنطقة *
                  </label>
                  <Input
                    type="text"
                    value={formData.region}
                    onChange={(e) => handleFieldChange('region', e.target.value)}
                    className="bg-slate-800 border-slate-700 text-white"
                    placeholder="أدخل المنطقة"
                    required
                  />
                </div>
              </div>

              {/* التاريخ */}
              <div>
                <label className="block text-sm font-semibold text-cyan-400 mb-2">
                  التاريخ
                </label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleFieldChange('date', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>

              {/* الزيارات */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-cyan-400 mb-2">
                    المسندة
                  </label>
                  <Input
                    type="number"
                    value={formData.assignedVisits}
                    onChange={(e) => handleFieldChange('assignedVisits', parseInt(e.target.value))}
                    className="bg-slate-800 border-slate-700 text-white"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-green-400 mb-2">
                    المنفذة *
                  </label>
                  <Input
                    type="number"
                    value={formData.completedVisits}
                    onChange={(e) => handleFieldChange('completedVisits', parseInt(e.target.value))}
                    className="bg-slate-800 border-slate-700 text-white"
                    min="0"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-yellow-400 mb-2">
                    التعذرات
                  </label>
                  <Input
                    type="number"
                    value={formData.excuses}
                    onChange={(e) => handleFieldChange('excuses', parseInt(e.target.value))}
                    className="bg-slate-800 border-slate-700 text-white"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-red-400 mb-2">
                    مشاكل تقنية
                  </label>
                  <Input
                    type="number"
                    value={formData.technicalIssues}
                    onChange={(e) => handleFieldChange('technicalIssues', parseInt(e.target.value))}
                    className="bg-slate-800 border-slate-700 text-white"
                    min="0"
                  />
                </div>
              </div>

              {/* الملاحظات */}
              <div>
                <label className="block text-sm font-semibold text-cyan-400 mb-2">
                  الملاحظات
                </label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => handleFieldChange('notes', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="أضف أي ملاحظات إضافية..."
                  rows={4}
                />
              </div>

              {/* زر الإرسال */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-3 rounded-lg flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    جاري الإرسال...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    إرسال التقرير
                  </>
                )}
              </Button>
            </form>
          </Card>
        )}

        {/* لوحة البيانات */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* الإحصائيات */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="text-gray-400 text-sm mb-2">إجمالي التقارير</div>
                <div className="text-3xl font-bold text-cyan-400">{stats.totalReports}</div>
              </Card>
              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="text-gray-400 text-sm mb-2">إجمالي المنفذة</div>
                <div className="text-3xl font-bold text-green-400">{stats.totalCompleted}</div>
              </Card>
              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="text-gray-400 text-sm mb-2">معدل الإنجاز</div>
                <div className="text-3xl font-bold text-yellow-400">{stats.completionRate}</div>
              </Card>
              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="text-gray-400 text-sm mb-2">المشاكل التقنية</div>
                <div className="text-3xl font-bold text-red-400">{stats.totalTech}</div>
              </Card>
            </div>

            {/* البحث */}
            <div>
              <Input
                type="text"
                placeholder="ابحث عن باحث..."
                value={searchResearcher}
                onChange={(e) => setSearchResearcher(e.target.value)}
                className="bg-slate-800 border-slate-700 text-white"
              />
            </div>

            {/* جدول التقارير */}
            <Card className="bg-slate-900 border-slate-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-800 border-b border-slate-700">
                    <tr>
                      <th className="px-6 py-3 text-right text-cyan-400 font-semibold">الباحث</th>
                      <th className="px-6 py-3 text-center text-cyan-400 font-semibold">المنفذة</th>
                      <th className="px-6 py-3 text-center text-cyan-400 font-semibold">النسبة</th>
                      <th className="px-6 py-3 text-center text-cyan-400 font-semibold">المسندة</th>
                      <th className="px-6 py-3 text-center text-cyan-400 font-semibold">المؤجلة</th>
                      <th className="px-6 py-3 text-center text-cyan-400 font-semibold">التعذرات</th>
                      <th className="px-6 py-3 text-center text-cyan-400 font-semibold">خارج النطاق</th>
                      <th className="px-6 py-3 text-center text-cyan-400 font-semibold">المشاكل</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports.map((report, idx) => (
                      <tr key={idx} className="border-b border-slate-700 hover:bg-slate-800/50">
                        <td className="px-6 py-3 text-white font-semibold">{report.researcherName}</td>
                        <td className="px-6 py-3 text-center text-green-400">{report.completedVisits}</td>
                        <td className="px-6 py-3 text-center text-yellow-400">
                          {Math.round((report.completedVisits / 13) * 100)}%
                        </td>
                        <td className="px-6 py-3 text-center text-gray-300">{report.assignedVisits}</td>
                        <td className="px-6 py-3 text-center text-gray-300">{report.postponedVisits}</td>
                        <td className="px-6 py-3 text-center text-yellow-400">{report.excuses}</td>
                        <td className="px-6 py-3 text-center text-blue-400">{report.outOfScope}</td>
                        <td className="px-6 py-3 text-center text-red-400">{report.technicalIssues}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {reports.length === 0 && (
                <div className="p-8 text-center text-gray-400">
                  <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>لا توجد تقارير حالياً</p>
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
