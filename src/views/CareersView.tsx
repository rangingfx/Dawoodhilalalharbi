/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { CAREERS_DATA } from '../data';
import { CAREERS_AR } from '../dataAr';
import { useLanguage } from '../context/LanguageContext';
import Breadcrumbs from '../components/Breadcrumbs';
import { Briefcase, MapPin, CheckCircle, Send, FileText, ChevronRight } from 'lucide-react';

export default function CareersView() {
  const { lang, t } = useLanguage();
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    sceNumber: '',
    experience: '3-5 Years',
    letter: '',
    resumeText: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleApply = (jobId: string) => {
    setSelectedJobId(jobId);
    setApplicationSubmitted(false);
    window.scrollTo({
      top: document.getElementById('application-form-block')?.offsetTop || 350,
      behavior: 'smooth'
    });
  };

  const handleFieldChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = t('Full name is required.', 'الاسم الكامل مطلوب.');
    }
    if (!formData.email.trim()) {
      newErrors.email = t('Email address is required.', 'البريد الإلكتروني مطلوب.');
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = t(
          'Please enter a valid email address format.',
          'يرجى إدخال صيغة بريد إلكتروني صحيحة.'
        );
      }
    }
    if (!formData.phone.trim()) {
      newErrors.phone = t('Mobile phone is required.', 'رقم الجوال مطلوب.');
    } else if (formData.phone.trim().length < 7) {
      newErrors.phone = t('Please enter a valid phone number.', 'يرجى إدخال رقم هاتف صحيح.');
    }
    if (!formData.resumeText.trim()) {
      newErrors.resumeText = t(
        'Plain text resume (CV) details are required.',
        'تفاصيل السيرة الذاتية مطلوبة.'
      );
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      document.getElementById('careers-form')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setApplicationSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      sceNumber: '',
      experience: '3-5 Years',
      letter: '',
      resumeText: ''
    });
    setErrors({});
  };

  const getLocalizedJob = (job: (typeof CAREERS_DATA)[number]) => {
    const ar = lang === 'ar' ? CAREERS_AR[job.id] : undefined;
    return ar ? { ...job, ...ar } : job;
  };

  const activeJobRaw = CAREERS_DATA.find(j => j.id === selectedJobId) || CAREERS_DATA[0];
  const activeJob = getLocalizedJob(activeJobRaw);

  return (
    <div className="bg-white min-h-screen text-brand-blue font-sans">

      {/* Header Banner */}
      <div className="bg-brand-blue pt-16 pb-12 relative overflow-hidden text-center text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop"
            alt={t('Saudi engineers discussing site blueprint', 'مهندسون سعوديون يناقشون مخططات الموقع')}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/95 via-brand-blue-mid/90 to-brand-green-dark/80"></div>
        </div>
        <div className="relative z-10 space-y-3 px-4">
          <span className="text-emerald-300 text-xs font-bold uppercase tracking-widest font-heading block">
            {t('Saudi National Growth', 'تطوير الكفاءات الوطنية')}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            {t('CAREER OPPORTUNITIES', 'الفرص الوظيفية')}
          </h1>
          <p className="text-xs text-blue-100/90 max-w-xl mx-auto uppercase tracking-wide">
            {t(
              "Build KSA's Giga infrastructure with a Grade 1 Classified Firm",
              'ساهم في بناء مشاريع البنية التحتية الكبرى في المملكة مع شركة مصنفة درجة أولى'
            )}
          </p>
        </div>
      </div>

      <Breadcrumbs paths={[{ label: t('Careers & Recruitment', 'الوظائف والتوظيف') }]} />

      {/* 1. Overview */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-7 space-y-6">
              <span className="text-brand-green text-xs font-bold uppercase tracking-widest font-heading block">
                {t('Saudization & Technical Talent', 'التوطين والمواهب الهندسية')}
              </span>
              <h2 className="text-3xl font-extrabold text-brand-blue font-heading uppercase leading-tight">
                {t(
                  'LAUNCH YOUR CIVIL OR SURVEYING CAREER WITH US',
                  'ابدأ مسيرتك المهنية في الهندسة المدنية والمساحة معنا'
                )}
              </h2>
              <div className="h-1 w-12 bg-brand-green rounded"></div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {t(
                  'At Dawood Hilal, we value technical precision, field safety, and continuous professional growth. In alignment with Saudi Vision 2030, we actively recruit and support local Saudi national engineers, safety inspectors, and heavy-machinery managers.',
                  'في مؤسسة داود هلال، نقدر الدقة الفنية والسلامة الميدانية والتطوير المهني المستمر. وتماشياً مع رؤية المملكة 2030، نحرص على استقطاب ودعم المهندسين السعوديين ومفتشي السلامة ومديري المعدات الثقيلة.'
                )}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
                <div className="flex items-start gap-2.5 text-brand-blue font-medium">
                  <CheckCircle className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                  <span>{t('Approved training for Saudi Council Engineers (SCE)', 'تدريب معتمد لمنتسبي الهيئة السعودية للمهندسين (SCE)')}</span>
                </div>
                <div className="flex items-start gap-2.5 text-brand-blue font-medium">
                  <CheckCircle className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                  <span>{t('Inclusion in NEOM and Giga-Project infrastructure teams', 'فرصة الانضمام لفرق بنية نيوم والمشاريع الكبرى')}</span>
                </div>
                <div className="flex items-start gap-2.5 text-brand-blue font-medium">
                  <CheckCircle className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                  <span>{t('Top safety and health training (NEBOSH & ISO)', 'برامج تدريبية متقدمة في السلامة والصحة (NEBOSH و ISO)')}</span>
                </div>
                <div className="flex items-start gap-2.5 text-brand-blue font-medium">
                  <CheckCircle className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                  <span>{t('Competitive compensation packages and insurance', 'رواتب تنافسية ومزايا وتأمين طبي شامل')}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-brand-surface border border-slate-200 p-6 rounded-2xl text-center space-y-4">
              <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 text-brand-green rounded-full flex items-center justify-center mx-auto">
                <Briefcase className="w-5 h-5" />
              </div>
              <h4 className="text-brand-blue font-bold text-sm uppercase font-heading">
                {t('Spontaneous Application', 'التقديم العام (بنك المواهب)')}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t(
                  "Don't see a current listing matching your specialization? Send your information, Saudi Council Registry, and cover details directly to our HR database.",
                  'لم تجد شاغراً حالياً يطابق تخصصك؟ أرسل بياناتك ورقم عضوية الهيئة السعودية للمهندسين وسيرتك الذاتية مباشرة إلى قاعدة بيانات الموارد البشرية لدينا.'
                )}
              </p>
              <button
                onClick={() => handleApply('spontaneous')}
                className="bg-brand-green hover:bg-brand-green-dark text-white font-bold text-xs uppercase px-5 py-2.5 rounded-lg transition shadow-sm cursor-pointer"
              >
                {t('Send General Application', 'إرسال طلب توظيف عام')}
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Job Listings & Application Form */}
      <section className="py-16 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            {/* Left Column: Active Job Listings */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-xs text-brand-green font-bold uppercase tracking-widest font-heading mb-4">
                {t(`Active Listings (${CAREERS_DATA.length})`, `الوظائف المتاحة (${CAREERS_DATA.length})`)}
              </h3>

              <div className="space-y-4">
                {CAREERS_DATA.map(rawJob => {
                  const job = getLocalizedJob(rawJob);
                  return (
                    <div
                      key={job.id}
                      className={`border rounded-xl p-5 hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer bg-white ${
                        selectedJobId === job.id ? 'border-brand-green ring-1 ring-brand-green/30 shadow-md' : 'border-slate-200 hover:border-brand-green/40'
                      }`}
                      onClick={() => setSelectedJobId(job.id)}
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                          <span>{job.department}</span>
                          <span className="text-brand-blue-light font-mono font-bold text-[10px] tracking-wide">{job.type}</span>
                        </div>

                        <h4 className="text-brand-blue text-base font-bold uppercase font-heading">
                          {job.title}
                        </h4>

                        <div className="text-xs text-slate-600 flex items-center gap-2.5 flex-wrap">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-brand-green shrink-0" />
                            <span>{job.location}</span>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{job.experience}</span>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                        <span className="text-slate-500">
                          {t('Click to view role requirements', 'اضغط لعرض متطلبات الوظيفة')}
                        </span>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleApply(job.id); }}
                          className="text-brand-green font-bold uppercase flex items-center gap-1 hover:text-brand-blue-light transition cursor-pointer"
                        >
                          <span>{t('Apply Now', 'قدّم الآن')}</span>
                          <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Role Details & Form */}
            <div id="application-form-block" className="lg:col-span-6 space-y-6">

              <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 start-0 w-full h-1.5 bg-brand-green"></div>

                <div className="pb-4 border-b border-slate-200">
                  <div className="text-[10px] text-brand-green font-semibold uppercase tracking-widest">
                    {t('Role details', 'تفاصيل الوظيفة')}
                  </div>
                  <h3 className="text-brand-blue text-lg font-bold uppercase font-heading mt-1">
                    {selectedJobId === 'spontaneous'
                      ? t('Spontaneous General Application', 'طلب توظيف عام')
                      : activeJob.title}
                  </h3>
                  <span className="text-[11px] text-slate-500 block mt-1">
                    {selectedJobId === 'spontaneous'
                      ? t('HR Talent Pool Database', 'قاعدة بيانات الموارد البشرية')
                      : activeJob.department}{' '}
                    ·{' '}
                    {selectedJobId === 'spontaneous'
                      ? t('Riyadh / Jeddah', 'الرياض / جدة')
                      : activeJob.location}
                  </span>
                </div>

                {selectedJobId !== 'spontaneous' && (
                  <div className="py-4 space-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] text-brand-blue-light font-semibold uppercase block">
                        {t('Core Responsibilities:', 'المسؤوليات الرئيسية:')}
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-600 list-disc ps-4">
                        {activeJob.description.map((desc, idx) => (
                          <li key={idx}>{desc}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <span className="text-[10px] text-brand-green font-semibold uppercase block">
                        {t('Prerequisite Specifications:', 'المتطلبات الأساسية:')}
                      </span>
                      <ul className="space-y-1.5 text-xs text-brand-blue list-disc ps-4">
                        {activeJob.requirements.map((req, idx) => (
                          <li key={idx} className="font-medium">{req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="w-4 h-4 text-brand-green" />
                    <h4 className="text-brand-blue font-bold text-xs uppercase tracking-wide font-heading">
                      {t('Submit Employment Inquiry', 'تقديم طلب التوظيف')}
                    </h4>
                  </div>

                  {applicationSubmitted ? (
                    <div className="bg-emerald-50 border border-emerald-200 text-brand-blue text-xs p-5 rounded-xl text-center space-y-2 animate-in fade-in duration-300">
                      <div className="w-10 h-10 bg-brand-green text-white rounded-full flex items-center justify-center mx-auto shadow">
                        <CheckCircle className="w-5 h-5" />
                      </div>
                      <h5 className="font-bold uppercase tracking-wide text-brand-green">
                        {t('Submission Success!', 'تم إرسال الطلب بنجاح!')}
                      </h5>
                      <p className="text-[11px] leading-relaxed text-slate-600">
                        {t(
                          'Thank you for applying. Your layout profile has been recorded inside our recruitment database. Our HR coordinators will contact you should your qualifications match project needs.',
                          'شكراً لتقديمك. تم تسجيل بياناتك في قاعدة بيانات التوظيف لدينا، وسيتواصل معك فريق الموارد البشرية عند تطابق مؤهلاتك مع احتياجات المشاريع.'
                        )}
                      </p>
                    </div>
                  ) : (
                    <form id="careers-form" onSubmit={handleFormSubmit} noValidate className="space-y-4 text-xs">

                      {Object.keys(errors).length > 0 && (
                        <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-4 rounded-lg space-y-1 animate-in fade-in duration-300">
                          <p className="font-bold uppercase tracking-wider text-[11px]">
                            {t(
                              'Application Blocked — Please satisfy the following criteria:',
                              'يرجى استيفاء المتطلبات التالية لإكمال الطلب:'
                            )}
                          </p>
                          <ul className="list-disc ps-4 text-[10px] space-y-0.5 font-sans">
                            {Object.values(errors).map((err, i) => (
                              <li key={i}>{err}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">
                            {t('Full Name *', 'الاسم الكامل *')}
                          </label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => handleFieldChange('name', e.target.value)}
                            placeholder={t('e.g. Eng. Khalid Mansour', 'مثال: م. خالد منصور')}
                            className={`w-full bg-brand-surface border rounded-lg p-2.5 outline-none text-brand-blue text-xs transition-all placeholder:text-slate-400 ${
                              errors.name ? 'border-red-400 focus:border-red-500 bg-red-50' : 'border-slate-200 focus:border-brand-green'
                            }`}
                          />
                          {errors.name && (
                            <p className="text-[10px] text-red-600 mt-1 font-sans font-medium">{errors.name}</p>
                          )}
                        </div>
                        <div>
                          <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">
                            {t('Email Address *', 'البريد الإلكتروني *')}
                          </label>
                          <input
                            type="email"
                            dir="ltr"
                            value={formData.email}
                            onChange={(e) => handleFieldChange('email', e.target.value)}
                            placeholder="khalid@example.com"
                            className={`w-full bg-brand-surface border rounded-lg p-2.5 outline-none text-brand-blue text-xs transition-all placeholder:text-slate-400 text-start ${
                              errors.email ? 'border-red-400 focus:border-red-500 bg-red-50' : 'border-slate-200 focus:border-brand-green'
                            }`}
                          />
                          {errors.email && (
                            <p className="text-[10px] text-red-600 mt-1 font-sans font-medium">{errors.email}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">
                            {t('Mobile Phone *', 'رقم الجوال *')}
                          </label>
                          <input
                            type="tel"
                            dir="ltr"
                            value={formData.phone}
                            onChange={(e) => handleFieldChange('phone', e.target.value)}
                            placeholder="+966 5X XXX XXXX"
                            className={`w-full bg-brand-surface border rounded-lg p-2.5 outline-none text-brand-blue text-xs transition-all placeholder:text-slate-400 text-start ${
                              errors.phone ? 'border-red-400 focus:border-red-500 bg-red-50' : 'border-slate-200 focus:border-brand-green'
                            }`}
                          />
                          {errors.phone && (
                            <p className="text-[10px] text-red-600 mt-1 font-sans font-medium">{errors.phone}</p>
                          )}
                        </div>
                        <div>
                          <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">
                            {t('Saudi Council of Engineers ID (SCE)', 'رقم عضوية الهيئة السعودية للمهندسين (SCE)')}
                          </label>
                          <input
                            type="text"
                            dir="ltr"
                            value={formData.sceNumber}
                            onChange={(e) => handleFieldChange('sceNumber', e.target.value)}
                            placeholder="e.g. Reg-104859"
                            className="w-full bg-brand-surface border border-slate-200 rounded-lg p-2.5 outline-none focus:border-brand-green text-brand-blue text-xs placeholder:text-slate-400 text-start"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">
                          {t('Years of active KSA Site Experience *', 'سنوات الخبرة الميدانية داخل المملكة *')}
                        </label>
                        <select
                          value={formData.experience}
                          onChange={(e) => handleFieldChange('experience', e.target.value)}
                          className="w-full bg-brand-surface border border-slate-200 rounded-lg p-2.5 outline-none focus:border-brand-green text-brand-blue text-xs"
                        >
                          <option value="Below 3 Years">{t('Below 3 Years', 'أقل من 3 سنوات')}</option>
                          <option value="3-5 Years">{t('3-5 Years', '3 - 5 سنوات')}</option>
                          <option value="5-10 Years">{t('5-10 Years', '5 - 10 سنوات')}</option>
                          <option value="Above 10 Years">{t('Above 10 Years', 'أكثر من 10 سنوات')}</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">
                          {t('Brief Statement & Qualifications Summary', 'ملخص المؤهلات والخبرات')}
                        </label>
                        <textarea
                          rows={3}
                          value={formData.letter}
                          onChange={(e) => handleFieldChange('letter', e.target.value)}
                          placeholder={t(
                            'Briefly state key projects (Riyadh metro, high-rise frames, infrastructure ductbanks) supervised...',
                            'اذكر بإيجاز أبرز المشاريع التي أشرفت عليها (مترو الرياض، الأبراج، شبكات البنية التحتية)...'
                          )}
                          className="w-full bg-brand-surface border border-slate-200 rounded-lg p-2.5 outline-none focus:border-brand-green text-brand-blue text-xs resize-none placeholder:text-slate-400"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">
                          {t('Paste Resume (CV) Plain Text Details *', 'نص السيرة الذاتية (CV) *')}
                        </label>
                        <textarea
                          rows={4}
                          value={formData.resumeText}
                          onChange={(e) => handleFieldChange('resumeText', e.target.value)}
                          placeholder={t(
                            'Paste educational degrees, work chronology details, NEBOSH stats here...',
                            'الصق المؤهلات العلمية والخبرات العملية وشهادات السلامة هنا...'
                          )}
                          className={`w-full bg-brand-surface border rounded-lg p-2.5 outline-none text-brand-blue text-xs font-mono resize-none placeholder:text-slate-400 transition-all ${
                            errors.resumeText ? 'border-red-400 focus:border-red-500 bg-red-50' : 'border-slate-200 focus:border-brand-green'
                          }`}
                        />
                        {errors.resumeText && (
                          <p className="text-[10px] text-red-600 mt-1 font-sans font-medium">{errors.resumeText}</p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-brand-green hover:bg-brand-green-dark text-white font-bold py-3.5 rounded-lg text-[11px] uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                      >
                        <Send className="w-3.5 h-3.5 rtl:rotate-180" />
                        <span>{t('Send Application', 'إرسال الطلب')}</span>
                      </button>

                    </form>
                  )}

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
