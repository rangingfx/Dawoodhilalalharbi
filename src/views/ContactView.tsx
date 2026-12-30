/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { COMPANY_PROFILE } from '../data';
import { COMPANY_PROFILE_AR } from '../dataAr';
import { useLanguage } from '../context/LanguageContext';
import Breadcrumbs from '../components/Breadcrumbs';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, ShieldCheck } from 'lucide-react';

export default function ContactView() {
  const { lang, t } = useLanguage();
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    category: 'General Contracting',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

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
    if (!formData.company.trim()) {
      newErrors.company = t('Company/Entity name is required.', 'اسم الشركة أو الجهة مطلوب.');
    }
    if (!formData.email.trim()) {
      newErrors.email = t('Email address is required.', 'البريد الإلكتروني مطلوب.');
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = t('Please enter a valid email address format.', 'يرجى إدخال بريد إلكتروني صحيح.');
      }
    }
    if (!formData.phone.trim()) {
      newErrors.phone = t('Active phone or mobile is required.', 'رقم الهاتف أو الجوال مطلوب.');
    } else if (formData.phone.trim().length < 7) {
      newErrors.phone = t('Please enter a valid phone number.', 'يرجى إدخال رقم هاتف صحيح.');
    }
    if (!formData.message.trim()) {
      newErrors.message = t('Blueprint summary & specifications are required.', 'ملخص المشروع والمواصفات مطلوبة.');
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setInquirySubmitted(true);
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      category: 'General Contracting',
      message: ''
    });
    setErrors({});
  };

  const categories = [
    { value: 'General Contracting', label: t('General Contracting / Turnkey Building', 'المقاولات العامة / تسليم مفتاح') },
    { value: 'Civil Construction', label: t('Civil Structures & Concrete Rafts', 'الإنشاءات المدنية والأعمال الخرسانية') },
    { value: 'Infrastructure', label: t('Wet/Dry Infrastructure Systems', 'شبكات البنية التحتية والمرافق') },
    { value: 'Industrial Projects', label: t('Industrial Logistics & Slabs', 'المشاريع الصناعية والمستودعات') },
    { value: 'MEP Services', label: t('Central MEP, HVAC & Civil Defense', 'الأعمال الكهروميكانيكية والتكييف والدفاع المدني') },
    { value: 'Heavy Equipment Lease', label: t('Heavy Equipment Fleet Rental', 'تأجير المعدات الثقيلة') },
    { value: 'Value Engineering', label: t('Support Design / Value Estimations', 'هندسة القيمة والدراسات الفنية') },
    { value: 'Careers', label: t('Employment Recruitment Applications', 'طلبات التوظيف') }
  ];

  const address = lang === 'ar' ? COMPANY_PROFILE_AR.address : COMPANY_PROFILE.address;
  const branchAddress = lang === 'ar' ? COMPANY_PROFILE_AR.branchAddress : COMPANY_PROFILE.branchAddress;
  const hours = lang === 'ar' ? COMPANY_PROFILE_AR.hours : COMPANY_PROFILE.hours;

  return (
    <div className="bg-white min-h-screen text-brand-blue font-sans">

      <div className="bg-brand-blue pt-16 pb-12 relative overflow-hidden text-center text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop"
            alt={t("Riyadh skyline highway development construction focus", "مكاتب داود هلال الحربي في الرياض وجدة")}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/95 via-brand-blue-mid/90 to-brand-green-dark/80"></div>
        </div>
        <div className="relative z-10 space-y-3 px-4">
          <span className="text-emerald-300 text-xs font-bold uppercase tracking-widest font-heading block">
            {t('Partner Procurement', 'التواصل وطلبات العروض')}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading uppercase text-white">
            {t('CONTACT OUR KSA OFFICES', 'تواصل مع مكاتبنا في المملكة')}
          </h1>
          <p className="text-xs text-blue-100/90 max-w-xl mx-auto uppercase tracking-wide">
            {t('Request price lists, tender estimations, or physical machinery audits', 'اطلب عروض الأسعار أو دراسات المناقصات أو فحص المعدات')}
          </p>
        </div>
      </div>

      <Breadcrumbs paths={[{ label: t("Contact Offices & Map", "تواصل معنا") }]} />

      <section className="py-16 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            <div className="lg:col-span-5 space-y-8">

              <div className="space-y-4">
                <span className="text-brand-green text-xs font-bold uppercase tracking-widest font-heading block">
                  {t('Office Registry', 'بيانات المكاتب')}
                </span>
                <h3 className="text-2xl font-bold text-brand-blue font-heading uppercase leading-none">
                  {t('DAWOOD HILAL CONTRACTING OFFICES', 'مكاتب مؤسسة داود هلال الحربي')}
                </h3>
                <div className="h-0.5 bg-brand-green w-12 rounded"></div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t(
                    'Our team coordinates contracts and logistics from our main headquarters in Riyadh, with regional operations based in our Jeddah office.',
                    'ينسق فريقنا العقود والعمليات من مقرنا الرئيسي في الرياض، إضافة إلى فرع المنطقة الغربية في جدة.'
                  )}
                </p>
              </div>

              <div className="space-y-4 text-xs">

                <div className="p-5 border border-slate-200 bg-white rounded-xl space-y-3 shadow-sm">
                  <span className="text-[10px] text-brand-green font-bold uppercase tracking-widest block font-heading">
                    {t('Riyadh Headquarters (HQ)', 'المقر الرئيسي (الرياض)')}
                  </span>
                  <div className="flex items-start gap-2.5 text-slate-700">
                    <MapPin className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                    <span>{address}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-700">
                    <Phone className="w-4 h-4 text-brand-blue-light shrink-0" />
                    <span dir="ltr">{COMPANY_PROFILE.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-700">
                    <Mail className="w-4 h-4 text-brand-blue-light shrink-0" />
                    <span>{COMPANY_PROFILE.email}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-slate-700">
                    <Clock className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                    <span>{hours}</span>
                  </div>
                </div>

                <div className="p-5 border border-slate-200 bg-white rounded-xl space-y-3 shadow-sm">
                  <span className="text-[10px] text-brand-blue-light font-bold uppercase tracking-widest block font-heading">
                    {t('Western Province Branch (Jeddah)', 'فرع المنطقة الغربية (جدة)')}
                  </span>
                  <div className="flex items-start gap-2.5 text-slate-700">
                    <MapPin className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                    <span>{branchAddress}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-700">
                    <Phone className="w-4 h-4 text-brand-blue-light shrink-0" />
                    <span dir="ltr">{COMPANY_PROFILE.alternatePhone}</span>
                  </div>
                </div>

              </div>

              <div className="rounded-xl overflow-hidden shadow-md border border-slate-200 h-64 relative bg-slate-100">
                <iframe
                  title={t("Dawood Hilal Contracting Riyadh HQ Map Location", "موقع المقر الرئيسي لمؤسسة داود هلال الحربي في الرياض")}
                  src={COMPANY_PROFILE.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  className="border-0"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 start-0 w-full h-1.5 bg-brand-green"></div>

              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-5 h-5 text-brand-green" />
                <h4 className="text-brand-blue font-bold text-sm uppercase tracking-wide font-heading">
                  {t('TENDER PROCUREMENT SUBMITTER', 'نموذج تقديم طلب مشروع أو مناقصة')}
                </h4>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-6">
                {t(
                  'Fill out the required information below to submit a project inquiry. Our estimation engineers will review your files and contact you shortly.',
                  'يرجى تعبئة البيانات أدناه لإرسال استفسار مشروعك، وسيقوم مهندسو التسعير بمراجعة التفاصيل والتواصل معك قريباً.'
                )}
              </p>

              {inquirySubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 text-brand-blue text-xs p-6 rounded-xl text-center space-y-3 animate-in fade-in duration-300">
                  <div className="w-12 h-12 bg-brand-green text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h5 className="font-bold uppercase tracking-wide text-sm font-heading text-brand-green">
                    {t('Tender Inquiry Submitted!', 'تم إرسال طلبك بنجاح!')}
                  </h5>
                  <p className="text-[11px] leading-relaxed text-slate-600">
                    {lang === 'ar'
                      ? <>شكراً لتواصلك. تم تسجيل طلبك برقم مرجعي <strong className="text-brand-blue" dir="ltr">DHC-{Math.floor(Math.random() * 90000) + 10000}</strong> وسيتواصل معك فريق التسعير قريباً.</>
                      : <>Thank you for your inquiry. Your procurement request has been cataloged under code <strong className="text-brand-blue">DHC-{Math.floor(Math.random() * 90000) + 10000}</strong>. Our estimating office will contact you shortly.</>}
                  </p>
                </div>
              ) : (
                <form id="contact-form" onSubmit={handleInquirySubmit} noValidate className="space-y-4 text-xs">

                  {Object.keys(errors).length > 0 && (
                    <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-4 rounded-lg space-y-1 animate-in fade-in duration-300">
                      <p className="font-bold uppercase tracking-wider text-[11px]">
                        {t('Submission Blocked — Please satisfy the following criteria:', 'تعذر الإرسال — يرجى استكمال البيانات التالية:')}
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
                      <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">{t('Your Name *', 'الاسم الكامل *')}</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={e => handleFieldChange('name', e.target.value)}
                        placeholder={t('e.g. Eng. Khalid Al-Otaibi', 'مثال: م. خالد العتيبي')}
                        className={`w-full bg-brand-surface border rounded-lg p-3 outline-none text-xs text-brand-blue transition-all placeholder:text-slate-400 ${
                          errors.name ? 'border-red-400 focus:border-red-500 bg-red-50' : 'border-slate-200 focus:border-brand-green'
                        }`}
                      />
                      {errors.name && <p className="text-[10px] text-red-600 mt-1 font-sans font-medium">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">{t('Company / Entity Name *', 'اسم الشركة / الجهة *')}</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={e => handleFieldChange('company', e.target.value)}
                        placeholder={t('e.g. Saudi Real Estate Partners', 'مثال: شركة التطوير العقاري')}
                        className={`w-full bg-brand-surface border rounded-lg p-3 outline-none text-xs text-brand-blue transition-all placeholder:text-slate-400 ${
                          errors.company ? 'border-red-400 focus:border-red-500 bg-red-50' : 'border-slate-200 focus:border-brand-green'
                        }`}
                      />
                      {errors.company && <p className="text-[10px] text-red-600 mt-1 font-sans font-medium">{errors.company}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">{t('Email Address *', 'البريد الإلكتروني *')}</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => handleFieldChange('email', e.target.value)}
                        placeholder="khalid@realestate.com"
                        className={`w-full bg-brand-surface border rounded-lg p-3 outline-none text-xs text-brand-blue transition-all placeholder:text-slate-400 ${
                          errors.email ? 'border-red-400 focus:border-red-500 bg-red-50' : 'border-slate-200 focus:border-brand-green'
                        }`}
                      />
                      {errors.email && <p className="text-[10px] text-red-600 mt-1 font-sans font-medium">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">{t('Active Phone / Mobile *', 'رقم الهاتف / الجوال *')}</label>
                      <input
                        type="tel"
                        dir="ltr"
                        value={formData.phone}
                        onChange={e => handleFieldChange('phone', e.target.value)}
                        placeholder="+966 5X XXX XXXX"
                        className={`w-full bg-brand-surface border rounded-lg p-3 outline-none text-xs text-brand-blue transition-all placeholder:text-slate-400 ${
                          errors.phone ? 'border-red-400 focus:border-red-500 bg-red-50' : 'border-slate-200 focus:border-brand-green'
                        }`}
                      />
                      {errors.phone && <p className="text-[10px] text-red-600 mt-1 font-sans font-medium">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-brand-blue uppercase font-semibold block mb-1">{t('Inquiry Category *', 'نوع الطلب *')}</label>
                    <select
                      value={formData.category}
                      onChange={e => handleFieldChange('category', e.target.value)}
                      className="w-full bg-brand-surface border border-slate-200 rounded-lg p-3 outline-none focus:border-brand-green text-xs text-brand-blue"
                    >
                      {categories.map(cat => (
                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] text-brand-green uppercase font-semibold block mb-1">
                      {t('Blueprints Summary & Procurement Specifications *', 'ملخص المخططات ومواصفات المشروع *')}
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={e => handleFieldChange('message', e.target.value)}
                      placeholder={t(
                        'Please outline site specifications: aggregate dimensions, concrete depth requirements, equipment needs, or bidding timelines...',
                        'يرجى توضيح مواصفات الموقع، أبعاد الأعمال، الاحتياج من المعدات، والجدول الزمني المطلوب...'
                      )}
                      className={`w-full bg-brand-surface border rounded-lg p-3 outline-none text-xs text-brand-blue resize-none placeholder:text-slate-400 transition-all ${
                        errors.message ? 'border-red-400 focus:border-red-500 bg-red-50' : 'border-slate-200 focus:border-brand-green'
                      }`}
                    />
                    {errors.message && <p className="text-[10px] text-red-600 mt-1 font-sans font-medium">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-green hover:bg-brand-green-dark text-white font-bold py-4 rounded-lg text-[11px] uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{t('Send Bidding Documents', 'إرسال طلب العرض')}</span>
                  </button>

                </form>
              )}

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
