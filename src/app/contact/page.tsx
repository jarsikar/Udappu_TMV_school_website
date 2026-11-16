'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { mockSiteSettings } from '@/data/mockData';
import { useLiveSiteSettings } from '@/sanity/client';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  ChevronRight,
  Building,
  UserCheck,
  Compass,
  FileText,
  Download,
} from 'lucide-react';

export default function ContactPage() {
  const { language, t } = useLanguage();
  const { settings } = useLiveSiteSettings();

  const phone = settings.phone?.trim() ? settings.phone : mockSiteSettings.phone;
  const email = settings.email?.trim() ? settings.email : mockSiteSettings.email;
  const address_ta = settings.address_ta?.trim() ? settings.address_ta : mockSiteSettings.address_ta;
  const address_en = settings.address_en?.trim() ? settings.address_en : mockSiteSettings.address_en;
  const schoolName_ta = settings.schoolName_ta?.trim() ? settings.schoolName_ta : mockSiteSettings.schoolName_ta;
  const schoolName_en = settings.schoolName_en?.trim() ? settings.schoolName_en : mockSiteSettings.schoolName_en;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Admissions',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      alert(language === 'ta' ? 'தயவுசெய்து அனைத்து விவரங்களையும் நிரப்பவும்.' : 'Please fill in all required fields.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-[#FAF8F5] min-h-screen pb-20">
      {/* 1. Page Hero Banner */}
      <section className="relative py-16 bg-gradient-to-br from-[#3B000E] via-[#5A0016] to-[#800020] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <nav className="inline-flex items-center gap-2 text-xs text-amber-200/80 mb-4 bg-black/30 px-3.5 py-1.5 rounded-full border border-amber-500/20 backdrop-blur-xs">
            <Link href="/" className="hover:text-amber-300">
              {t('navHome')}
            </Link>
            <ChevronRight className="w-3 h-3 text-amber-400" />
            <span className="text-white font-medium">{t('navContact')}</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3 drop-shadow-md">
            {t('contactPageTitle')}
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-amber-100/90 leading-relaxed font-normal">
            {t('contactSubtitle')}
          </p>
        </div>
      </section>

      {/* 2. Main Contact Info Grid & Inquiry Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Office Contacts & Timings (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Main School Info Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-maroon-100 text-[#800020] flex items-center justify-center">
                  <Building className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#800020]">
                    {language === 'ta' ? schoolName_ta : schoolName_en}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {language === 'ta' ? '1903 இல் ஸ்தாபிக்கப்பட்டது • 1C வகை பாடசாலை (7.8 ஏக்கர்)' : 'Est. 1903 • Type 1C School (7.8 Acres)'}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">
                      {language === 'ta' ? 'பாடசாலை அமைவிடம்:' : 'Postal Address:'}
                    </span>
                    <span>
                      {language === 'ta' ? address_ta : address_en}
                    </span>
                    <div className="text-slate-500 text-xs mt-0.5 font-mono">
                      {language === 'ta' ? 'முந்தல் பிரதேச செயலகம் • கிராம அலுவலர் பிரிவு: 594, உடப்பு' : 'Mundel DS • GN Division: 594, Udappu'}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">
                      {t('phoneLabel')}:
                    </span>
                    <a
                      href={`tel:${phone}`}
                      className="text-slate-800 font-medium hover:text-[#800020] transition-colors"
                    >
                      {phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">
                      {t('emailLabel')}:
                    </span>
                    <a href={`mailto:${email}`} className="hover:text-[#800020] font-mono text-xs">
                      {email}
                    </a>
                    <div className="text-slate-500 text-xs mt-0.5 font-mono">
                      Census No: 18136 • School ID: 05323
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Timings Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-4">
              <div className="flex items-center gap-2.5 text-amber-800 font-bold text-sm">
                <Clock className="w-5 h-5 text-amber-600" />
                <h3>{t('schoolOfficeHoursTitle')}</h3>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-slate-600">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-800">
                    {language === 'ta' ? 'திங்கள் - வெள்ளி:' : 'Monday - Friday:'}
                  </span>
                  <span>7:30 AM - 1:30 PM</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-800">
                    {language === 'ta' ? 'பெற்றோர் சந்திப்பு நேரம்:' : 'Parent Visiting Hours:'}
                  </span>
                  <span>8:30 AM - 12:30 PM</span>
                </div>
                <div className="flex justify-between py-1 text-red-600">
                  <span className="font-semibold">
                    {language === 'ta' ? 'சனி, ஞாயிறு & விடுமுறை:' : 'Weekends & Holidays:'}
                  </span>
                  <span>{language === 'ta' ? 'விடுமுறை' : 'Closed'}</span>
                </div>
              </div>
            </div>

            {/* Key Personnel Card */}
            <div className="bg-amber-50/70 rounded-3xl p-6 border border-amber-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wider">
                <UserCheck className="w-4 h-4 text-amber-700" />
                <span>{t('directContactsTitle')}</span>
              </div>
              <ul className="text-xs text-slate-700 space-y-1.5">
                <li>• <strong>{t('principalOffice')}:</strong> Room 101, Main Admin Block</li>
                <li>• <strong>{t('vicePrincipalOffice')}:</strong> Room 104, Collegiate Wing</li>
                <li>• <strong>{t('administrativeOffice')}:</strong> Student Records & Certificates</li>
              </ul>
            </div>

            {/* Grade 1 Application Download Card */}
            <div className="bg-gradient-to-br from-[#800020] to-[#5A0016] text-white rounded-3xl p-6 shadow-md border border-amber-500/40 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <FileText className="w-4 h-4 text-amber-400" />
                <span>{language === 'ta' ? 'மாணவர் சேர்க்கை 2026' : 'Admissions 2026'}</span>
              </div>
              <h4 className="font-extrabold text-sm sm:text-base text-white">
                {language === 'ta' ? 'தரம் 1 மாணவர் சேர்க்கை விண்ணப்பப் படிவம்' : 'Grade 1 Student Admission Application Form'}
              </h4>
              <p className="text-xs text-amber-100/80 leading-relaxed">
                {language === 'ta'
                  ? '2026 ஆம் கல்வியாண்டுக்கான தரம் 1 சேர்க்கை விண்ணப்பப் படிவத்தினை பதிவிறக்கம் செய்து பூர்த்தி செய்து பாடசாலை அலுவலகத்தில் சமர்ப்பிக்கவும்.'
                  : 'Download the official Grade 1 admission application PDF, complete the required details, and submit it to the school office.'}
              </p>
              <a
                href="/grade1-application.pdf"
                download="P_Udappu_TMV_Grade1_Application.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all mt-1"
              >
                <Download className="w-4 h-4 text-slate-950" />
                <span>{language === 'ta' ? 'விண்ணப்பப் படிவத்தைப் பதிவிறக்குக (PDF)' : 'Download Application (PDF)'}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200/80">
              
              {submitted ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in">
                  <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    {language === 'ta' ? 'செய்தி வெற்றிகரமாக அனுப்பப்பட்டது!' : 'Inquiry Submitted Successfully!'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    {t('messageSentSuccess')}
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        subject: 'Admissions',
                        message: '',
                      });
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#800020] text-white text-xs font-bold hover:bg-[#5A0016] transition-all cursor-pointer shadow-md"
                  >
                    <span>{language === 'ta' ? 'மற்றொரு செய்தி அனுப்ப' : 'Send Another Inquiry'}</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-extrabold text-[#800020] tracking-tight mb-1">
                      {t('contactFormTitle')}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500">
                      {language === 'ta'
                        ? 'அனைத்து வினவல்களுக்கும் 24 மணித்தியாலங்களுக்குள் பதிலளிக்கப்படும்.'
                        : 'Our administrative desk responds to all messages within 24 working hours.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {t('fullNameLabel')} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={t('fullNamePlaceholder')}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-[#800020] focus:bg-white transition-all"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {t('phoneNumberLabel')} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder={t('phonePlaceholder')}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-[#800020] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {t('emailAddressLabel')}
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={t('emailPlaceholder')}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-[#800020] focus:bg-white transition-all"
                      />
                    </div>

                    {/* Subject Selector */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {t('subjectLabel')} <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-[#800020] focus:bg-white transition-all cursor-pointer"
                      >
                        <option value="Admissions">{t('subjectAdmissions')}</option>
                        <option value="Academic">{t('subjectAcademic')}</option>
                        <option value="Certificates">{t('subjectCertificates')}</option>
                        <option value="General">{t('subjectGeneral')}</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {t('messageLabel')} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t('messagePlaceholder')}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-[#800020] focus:bg-white transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-xl hover:shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-slate-950" />
                    <span>{t('submitMessageBtn')}</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>

      {/* 3. Campus Location & Interactive Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200">
          <div className="p-6 sm:p-8 bg-gradient-to-r from-maroon-50 to-amber-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#800020] uppercase tracking-wider mb-1">
                <Compass className="w-4 h-4 text-amber-600" />
                <span>{language === 'ta' ? 'அமைவிடம்' : 'Location Map'}</span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">
                {t('locationCoordinatesTitle')}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                {language === 'ta'
                  ? 'பிரதான வீதி, உடப்பு • முந்தல் பிரதேச செயலகப் பிரிவு, புத்தளம்'
                  : 'Main Street, Udappu • Mundel DS Division, Puttalam'}
              </p>
            </div>

            <a
              href="https://maps.app.goo.gl/5p49uk27s4yYvQ3G9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#800020] text-white text-xs font-bold hover:bg-[#5A0016] shadow-md transition-all self-start sm:self-auto"
            >
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>{language === 'ta' ? 'கூகிள் வரைபடத்தில் திறக்க' : 'Open in Google Maps'}</span>
            </a>
          </div>

          {/* Embedded Google Maps Frame */}
          <div className="w-full h-80 sm:h-96 bg-slate-100">
            <iframe
              src="https://www.google.com/maps?q=Udappu+Tamil+Maha+Vidyalayam+Udappu&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Udappu Tamil Maha Vidyalayam Google Maps"
              className="w-full h-full"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
