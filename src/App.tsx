import { motion } from 'motion/react';
import React, { useState } from 'react';
import { 
  User, 
  Smartphone, 
  Users, 
  GraduationCap, 
  MapPin, 
  Calendar, 
  Building2,
  ChevronDown,
  ArrowLeft,
  CheckCircle,
  RefreshCw,
  MessageCircle
} from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({
    fullName: '',
    studentPhone: '',
    guardianPhone: '',
    stage: 'ثانوية عامة',
    location: 'المحلة الكبرى'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorVisible, setErrorVisible] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorVisible('');

    // Phone validation
    const phoneRegex = /^01\d{9}$/;
    if (!phoneRegex.test(formData.studentPhone)) {
      setErrorVisible('رقم الطالب يجب أن يكون 11 رقماً ويبدأ بـ 01');
      return;
    }
    if (!phoneRegex.test(formData.guardianPhone)) {
      setErrorVisible('رقم ولي الأمر يجب أن يكون 11 رقماً ويبدأ بـ 01');
      return;
    }

    setIsSubmitting(true);

    // Mapping displayed form values to the strings expected by the API
    const stageMap: Record<string, string> = {
      'ثانوية عامة': '0',
      'بكالوريا': '1',
      'ثانوية لغات': '2'
    };

    const branchMap: Record<string, string> = {
      'المحلة الكبرى': 'ElMahala',
      'محلة زياد': 'MahalatZyad'
    };

    const payload = {
      name: formData.fullName,
      phone: formData.studentPhone,
      guardianPhone: formData.guardianPhone,
      stage: stageMap[formData.stage.trim()] || "0",
      branch: branchMap[formData.location.trim()] || "0"
    };

    try {
      const response = await fetch('/api/submit-student', {
        method: 'POST',
        headers: {
          'accept': '*/*',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const text = await response.text();
        let apiData;
        try {
          apiData = JSON.parse(text);
        } catch (e) {
          apiData = null;
        }

        if (apiData && typeof apiData === 'object' && apiData.succeeded === false) {
          if (apiData.message === "Phone number already exists") {
            setErrorVisible('هذا الرقم تم الحجز به بالفعل');
          } else {
            setErrorVisible(apiData.message || 'حدث خطأ أثناء الإرسال');
          }
          setIsSubmitting(false);
          return;
        }

        setShowSuccess(true);
        setFormData({
          fullName: '',
          studentPhone: '',
          guardianPhone: '',
          stage: 'ثانوية عامة',
          location: 'المحلة الكبرى'
        });
        // Scroll to success message
        const registrationSection = document.getElementById('registration');
        if (registrationSection) {
          registrationSection.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        const errorText = await response.text();
        console.error('API Error:', errorText);
        
        try {
          const errorData = JSON.parse(errorText);
          if (errorData.message === "Phone number already exists" || errorData.succeeded === false) {
             setErrorVisible(errorData.message === "Phone number already exists" ? 'هذا الرقم تم الحجز به بالفعل' : errorData.message);
          } else {
            setErrorVisible('حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.');
          }
        } catch (e) {
          setErrorVisible('حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.');
        }
      }
    } catch (error) {
      console.error('Fetch Error:', error);
      alert('تعذر الاتصال بالخادم. تأكد من اتصالك بالإنترنت أو حاول لاحقاً.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen font-sans" dir="rtl" id="app-root">
      <main className="space-y-12">
        {/* Hero Section */}
        <section className="relative w-full bg-primary flex flex-col md:block" id="hero">
          <div className="relative w-full h-[85vh] md:h-[95vh] overflow-hidden bg-[#e0c4b8]">
            <motion.img 
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              alt="أستاذ فيزياء" 
              className="w-full h-full object-contain md:object-cover md:object-top" 
              src="https://lh3.googleusercontent.com/aida/ADBb0ujQJNwQ_lUyBxBW7f-Yfl491KRYiP6eENgWSdIuadw4kGuWyQz4RDy7FODxaV5d5WauUbzpiF-G4Qxl9ypbHuJ8KA9IGzvL3UncjEKTHu1US5hNouDRJmpgKhcyYVP-vI-O5EwdK0FcvaX6QVLKwxhmuSIZW3o1pu7A5r9gZEIK7Jc-Qy6Kk6hF5Oej43VfNjMXccZGCouLjDl-XTO5JeF_pjNrWoZu3evEUB1OZKifrkhSAag2dPcLff0"
            />
            <div className="absolute inset-0 hero-gradient flex flex-col justify-end md:justify-center p-6 md:p-24 text-white text-center">
              <div className="max-w-7xl mx-auto w-full pb-8 md:pb-0">
                <motion.h1 
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="text-4xl md:text-8xl font-bold mb-4 tracking-tight drop-shadow-lg"
                >
استاذ الفيزياء                </motion.h1>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-xl md:text-3xl opacity-90 font-medium font-display"
                >
                  ثانوية عامة - بكالوريا - ثانوية لغات
                </motion.p>
              </div>
            </div>
          </div>
        </section>

        <div className="px-4 md:px-6 max-w-7xl mx-auto space-y-24">
          {/* Registration Section */}
          <motion.section 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="relative" 
            id="registration"
          >
            <div className="absolute inset-0 bg-primary/5 -skew-y-1 md:-skew-y-2 rounded-[2rem] md:rounded-[4rem] -z-10"></div>
            <div className="max-w-4xl mx-auto">
              <div className="bg-surface-container-lowest p-6 md:p-16 rounded-2xl shadow-xl border-t-[6px] border-primary">
                <div className="text-center mb-8 md:mb-12">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-3">تسجيل البيانات</h2>
                  <p className="text-on-surface-variant font-medium text-sm md:text-base">انضم الآن إلى رحلة التفوق في الفيزياء</p>
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: 100 }}
                    className="h-1.5 bg-primary-container mx-auto rounded-full mt-4"
                  ></motion.div>
                </div>

                {showSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-10 md:py-20 text-center space-y-6"
                  >
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-12 h-12 md:w-16 md:h-16 text-green-600" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl md:text-3xl font-bold text-on-surface">تم الإرسال بنجاح!</h3>
                      <p className="text-on-surface-variant text-lg">شكراً لتسجيلك، سنتواصل معك قريباً جداً.</p>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowSuccess(false)}
                      className="flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container-high text-primary font-bold hover:bg-surface-container-highest transition-colors"
                    >
                      <RefreshCw className="w-5 h-5" />
                      <span>تسجيل طالب آخر</span>
                    </motion.button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                    {errorVisible && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-red-100 border-r-4 border-red-500 text-red-700 font-bold rounded-lg text-sm md:text-base"
                      >
                        {errorVisible}
                      </motion.div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                      {/* Full Name */}
                    <div className="space-y-2">
                      <label className="block text-sm md:text-base font-bold text-on-surface-variant mr-2">الاسم ثلاثي</label>
                      <div className="relative">
                        <User className="absolute right-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                        <input 
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                          className="w-full pr-12 pl-4 py-4 md:py-5 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary transition-all placeholder:text-outline text-base md:text-lg" 
                          placeholder="أدخل اسمك الكامل" 
                          type="text"
                        />
                      </div>
                    </div>

                    {/* Student Phone */}
                    <div className="space-y-2">
                      <label className="block text-sm md:text-base font-bold text-on-surface-variant mr-2">رقم الطالب</label>
                      <div className="relative">
                        <Smartphone className="absolute right-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                        <input 
                          required
                          dir="ltr"
                          maxLength={11}
                          value={formData.studentPhone}
                          onChange={(e) => setFormData({...formData, studentPhone: e.target.value})}
                          className="w-full pr-12 pl-4 py-4 md:py-5 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary transition-all placeholder:text-outline text-base md:text-lg text-left" 
                          placeholder="01xxxxxxxxx" 
                          type="tel"
                        />
                      </div>
                    </div>

                    {/* Guardian Phone */}
                    <div className="space-y-2">
                      <label className="block text-sm md:text-base font-bold text-on-surface-variant mr-2">رقم ولي الأمر</label>
                      <div className="relative">
                        <Users className="absolute right-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                        <input 
                          required
                          dir="ltr"
                          maxLength={11}
                          value={formData.guardianPhone}
                          onChange={(e) => setFormData({...formData, guardianPhone: e.target.value})}
                          className="w-full pr-12 pl-4 py-4 md:py-5 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary transition-all placeholder:text-outline text-base md:text-lg text-left" 
                          placeholder="01xxxxxxxxx" 
                          type="tel"
                        />
                      </div>
                    </div>

                    {/* Stage Selection */}
                    <div className="space-y-2">
                      <label className="block text-sm md:text-base font-bold text-on-surface-variant mr-2">اختيار المرحلة</label>
                      <div className="relative">
                        <GraduationCap className="absolute right-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5 pointer-events-none" />
                        <select 
                          value={formData.stage}
                          onChange={(e) => setFormData({...formData, stage: e.target.value})}
                          className="w-full pr-12 pl-10 py-4 md:py-5 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary transition-all appearance-none text-on-surface-variant text-base md:text-lg"
                        >
                          <option>ثانوية عامة</option>
                          <option>بكالوريا</option>
                          <option>ثانوية لغات</option>
                        </select>
                        <ChevronDown className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Location Selection */}
                  <div className="space-y-2">
                    <label className="block text-sm md:text-base font-bold text-on-surface-variant mr-2">اختيار المقر</label>
                    <div className="relative">
                      <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5 pointer-events-none" />
                      <select 
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        className="w-full pr-12 pl-10 py-4 md:py-5 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary transition-all appearance-none text-on-surface-variant text-base md:text-lg"
                      >
                        <option>المحلة الكبرى</option>
                        <option>محلة زياد</option>
                      </select>
                      <ChevronDown className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5 pointer-events-none" />
                    </div>
                  </div>

                  <div className="pt-4 md:pt-6">
                    <motion.button 
                      whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                      whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                      disabled={isSubmitting}
                      className={`w-full py-5 md:py-6 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold text-lg md:text-xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 group ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`} 
                      type="submit"
                    >
                      <span>{isSubmitting ? 'جاري الإرسال...' : 'إرسال بيانات التسجيل'}</span>
                      {!isSubmitting && <ArrowLeft className="w-6 h-6 transition-transform group-hover:-translate-x-2" />}
                    </motion.button>
                  </div>
                </form>
                )}
              </div>
            </div>
          </motion.section>

          {/* Locations & Schedules Section */}
          <section className="pb-16 md:pb-24 space-y-8 md:space-y-12" id="locations">
            <div className="text-center px-4">
              <h3 className="text-2xl md:text-3xl font-bold text-primary">تأكيد الحجز ومواعيد المقرات</h3>
              <p className="text-on-surface-variant mt-2 text-base md:text-lg">اختر المقر لاستعراض الخريطة والمواعيد المتاحة</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* Location 1: Mahalla El-Kobra */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-surface-container-lowest rounded-2xl overflow-hidden group shadow-md hover:shadow-2xl transition-all duration-500 border border-outline/10 flex flex-col"
              >
                <div className="p-5 md:p-6 bg-primary text-on-primary flex justify-between items-center">
                  <h4 className="text-lg md:text-xl font-bold">المحلة الكبرى</h4>
                  <Building2 className="w-6 h-6" />
                </div>
                <div className="p-6 md:p-8 space-y-6 flex-grow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Calendar className="text-primary w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm text-outline font-bold">المواعيد الأسبوعية</p>
                      <p className="text-on-surface font-bold text-base md:text-lg underline decoration-primary/30 underline-offset-4">سبت -اثنين -اربعاء -من 1 الي 7 مساء </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="text-primary w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm text-outline font-bold">العنوان التفصيلي</p>
                      <p className="text-on-surface text-sm md:text-base leading-relaxed">محب شارع مسجد السعد</p>
                    </div>
                  </div>
                  <a 
                    href="https://maps.app.goo.gl/YhjdSHq2ctFHEdef9?g_st=iw" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="h-48 rounded-xl overflow-hidden relative border border-outline/10 mt-auto block cursor-pointer group/map"
                  >
                    <img 
                      className="w-full h-full object-cover group-hover/map:scale-110 transition-transform duration-1000" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGXA58yLrsiSbF657YEdH-5GQEIPoEKDTqewygLurRWS9YOCgVagVxnbqsDVZcQ5iIgQ6VPPfIaA7Ve2AkxUkIYY6IYjgIoGO0BxAbpb_Cij5y9JrlZ-7DM0DjWhQUUYosghStnfbp-4MGSoYqxFr5wLEwhBWddz4AN3RRE40AtKe2rPUGTUpTc0z74XVLxzAX07HfdydQJj-icsj_Gx81Vv6qcAFVPA6Aidvcz-oXpF4aVWbJSAqqf6bvE9PayCDZ2d3Xx17dQUQk"
                      alt="Map for Mahalla El-Kobra"
                    />
                    <div className="absolute inset-0 bg-primary/10 flex items-center justify-center opacity-0 group-hover/map:opacity-100 transition-opacity">
                      <span className="bg-white/90 text-primary px-4 py-2 rounded-full font-bold text-sm">فتح في الخرائط</span>
                    </div>
                  </a>
                </div>
              </motion.div>

              {/* Location 2: Mahalla Ziyad */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-surface-container-lowest rounded-2xl overflow-hidden group shadow-md hover:shadow-2xl transition-all duration-500 border border-outline/10 flex flex-col"
              >
                <div className="p-5 md:p-6 bg-secondary text-on-primary flex justify-between items-center">
                  <h4 className="text-lg md:text-xl font-bold">محلة زياد</h4>
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="p-6 md:p-8 space-y-6 flex-grow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                      <Calendar className="text-secondary w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm text-outline font-bold">المواعيد الأسبوعية</p>
                      <p className="text-on-surface font-bold text-base md:text-lg underline decoration-secondary/30 underline-offset-4">احد- ثلاثاء -خميس- من 12 الي 8 مساء</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                      <MapPin className="text-secondary w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm text-outline font-bold">العنوان التفصيلي</p>
                      <p className="text-on-surface text-sm md:text-base leading-relaxed">شارع بنك ناصر</p>
                    </div>
                  </div>
                  <a 
                    href="https://maps.app.goo.gl/GRxReNDmZAfcmNzk6?g_st=iw" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="h-48 rounded-xl overflow-hidden relative border border-outline/10 mt-auto block cursor-pointer group/map"
                  >
                    <img 
                      className="w-full h-full object-cover group-hover/map:scale-110 transition-transform duration-1000" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBP-pvrV5UBXG9f5yYpkAwp-NX8Cgv2meJ_AgOac8ffb_DRSp6yWIcaTlN-kU1RSsYvnL_A4Lj4EJJcewTPh2ByoNXNn-tZSx528pQgqDGEQH3Cd0GKhZkEaDERgqezC7xJsqrOv_NrXatMwteW0lmzsi-VXK93GEHZwz9bQ4h6kgKylqiN42v3LAnQ8f4z8MDuJn3obnYsMohePyI3hKqY-7jDyYLEKHB4EuWBEIlElNymyAe5g18A_rxVf9yDRIJbwhx-9UusGCun"
                      alt="Map for Mahalla Ziyad"
                    />
                    <div className="absolute inset-0 bg-secondary/10 flex items-center justify-center opacity-0 group-hover/map:opacity-100 transition-opacity">
                      <span className="bg-white/90 text-secondary px-4 py-2 rounded-full font-bold text-sm">فتح في الخرائط</span>
                    </div>
                  </a>
                </div>
              </motion.div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="bg-primary text-on-primary py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-right">
              <h5 className="text-2xl font-bold mb-2"> استاذ الفيزياء</h5>
              <p className="opacity-70">طريقك نحو التفوق والتميز في علم الفيزياء</p>
            </div>
            <div className="flex gap-4">
              <a 
                href="tel:01016878837"
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer group relative"
                title="اتصل بنا: 01016878837"
              >
                <Smartphone className="w-5 h-5" />
                <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-all bg-white text-primary text-xs py-1 px-2 rounded font-sans dir-ltr">
                  01016878837
                </span>
              </a>
              <a 
                href="https://wa.me/201016878837"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-[#25D366] flex items-center justify-center hover:bg-[#20ba5a] transition-all transform hover:scale-110 cursor-pointer group relative shadow-lg overflow-hidden"
                title="تواصل معنا عبر whatsapp"

              >
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                  alt="WhatsApp"
                  className="w-8 h-8 pointer-events-none"
                />
                <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-all bg-white text-primary text-xs py-1 px-2 rounded font-sans whitespace-nowrap shadow-xl">
                  تواصل معنا عبر whatsapp
                </span>
              </a>
            </div>
            <p className="text-sm opacity-60 font-sans mt-8" style={{ wordSpacing: '0.1em' }}>
              © {new Date().getFullYear()} جميع الحقوق محفوظة لدي الأستاذ محمد دراج
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
