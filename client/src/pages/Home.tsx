import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Bell, BarChart3, Users, Zap } from 'lucide-react';
import { Link } from 'wouter';

/**
 * الصفحة الرئيسية
 * عرض معلومات عن النظام والميزات الرئيسية
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* الهيدر */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-cyan-400">نظام التقارير</h1>
              <p className="text-xs text-gray-400">Prism Flux</p>
            </div>
          </div>
          <Link href="/daily-reports">
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold">
              الذهاب للتقارير
            </Button>
          </Link>
        </div>
      </header>

      {/* البطل الرئيسي */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            نظام إدارة التقارير اليومية
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            منصة متقدمة لإدارة التقارير اليومية للباحثين مع نظام إشعارات لحظية وصوتية متطورة
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/daily-reports">
              <Button className="bg-green-500 hover:bg-green-600 text-black font-bold px-8 py-3 text-lg">
                إرسال تقرير
              </Button>
            </Link>
            <Button variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 px-8 py-3 text-lg">
              معرفة المزيد
            </Button>
          </div>
        </div>

        {/* الميزات الرئيسية */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <Card className="bg-slate-800 border-slate-700 p-6 hover:border-cyan-500 transition-all hover:shadow-lg hover:shadow-cyan-500/20">
            <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-4">
              <Bell className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">إشعارات لحظية</h3>
            <p className="text-gray-400 text-sm">
              تلقي إشعارات فورية عند إرسال تقرير جديد مع صوت تنبيه واضح
            </p>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6 hover:border-green-500 transition-all hover:shadow-lg hover:shadow-green-500/20">
            <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-green-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">لوحة بيانات متقدمة</h3>
            <p className="text-gray-400 text-sm">
              عرض شامل لجميع التقارير مع إحصائيات مفصلة وتحليلات فورية
            </p>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6 hover:border-purple-500 transition-all hover:shadow-lg hover:shadow-purple-500/20">
            <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">مزامنة جماعية</h3>
            <p className="text-gray-400 text-sm">
              جميع المستخدمين يتلقون الإشعارات في نفس الوقت تلقائياً
            </p>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6 hover:border-yellow-500 transition-all hover:shadow-lg hover:shadow-yellow-500/20">
            <div className="w-12 h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">أداء عالي</h3>
            <p className="text-gray-400 text-sm">
              فحص دوري كل 15 ثانية مع تخزين محلي وتزامن بين العلامات
            </p>
          </Card>
        </div>

        {/* الميزات التفصيلية */}
        <section className="mb-20">
          <h3 className="text-3xl font-bold text-white mb-12 text-center">الميزات المتقدمة</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-8">
              <h4 className="text-xl font-bold text-cyan-400 mb-4">🔔 نظام الإشعارات المتطور</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>إشعارات فورية عند إرسال تقرير جديد</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>صوت تنبيه واضح وقابل للتحكم</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>عرض معلومات الباحث والمنطقة</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>تأثيرات بصرية احترافية</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-lg p-8">
              <h4 className="text-xl font-bold text-cyan-400 mb-4">📊 لوحة البيانات الشاملة</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>عرض جميع التقارير بتفاصيل كاملة</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>إحصائيات فورية ومعدلات إنجاز</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>بحث متقدم عن الباحثين</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>تحديث تلقائي للبيانات</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-lg p-8">
              <h4 className="text-xl font-bold text-cyan-400 mb-4">🔄 المزامنة الذكية</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>مزامنة تلقائية بين جميع المستخدمين</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>تخزين محلي للبيانات</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>تزامن بين علامات التبويب المختلفة</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>فحص دوري كل 15 ثانية</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-lg p-8">
              <h4 className="text-xl font-bold text-cyan-400 mb-4">🎯 سهولة الاستخدام</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>واجهة سهلة وحدسية</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>دعم اللغة العربية كاملاً</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>تصميم متجاوب يعمل على الجوال</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 font-bold">✓</span>
                  <span>أداء سريع وموثوق</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* الخطوات السريعة */}
        <section className="mb-20">
          <h3 className="text-3xl font-bold text-white mb-12 text-center">كيفية الاستخدام</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'انتقل إلى صفحة التقارير',
                description: 'افتح صفحة التقارير اليومية من القائمة الرئيسية',
              },
              {
                step: '2',
                title: 'أدخل بيانات التقرير',
                description: 'ملء نموذج التقرير بمعلومات الزيارات والإحصائيات',
              },
              {
                step: '3',
                title: 'أرسل التقرير',
                description: 'اضغط زر الإرسال وستتلقى إشعار فوري مع صوت تنبيه',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-800 border border-slate-700 rounded-lg p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA نهائي */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-lg p-12">
            <h3 className="text-3xl font-bold text-white mb-4">ابدأ الآن</h3>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">
              انضم إلى نظام التقارير المتقدم واستمتع بالإشعارات الفورية والتحديثات الحية
            </p>
            <Link href="/daily-reports">
              <Button className="bg-green-500 hover:bg-green-600 text-black font-bold px-8 py-3 text-lg">
                الذهاب للتقارير الآن
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* الفوتر */}
      <footer className="border-t border-slate-700 bg-slate-900/50 mt-20">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center text-gray-400">
          <p>© 2024 نظام إدارة التقارير اليومية - Prism Flux</p>
          <p className="text-sm mt-2">نظام متقدم مع إشعارات لحظية وصوتية</p>
        </div>
      </footer>
    </div>
  );
}
