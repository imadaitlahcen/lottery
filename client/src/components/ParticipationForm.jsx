import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Loader2, CheckCircle } from 'lucide-react';

const InputField = ({ label, name, type = 'text', placeholder, value, onChange, error }) => (
  <div className="relative space-y-3 group">
    <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500 group-focus-within:text-white transition-colors">
      {label}
    </label>
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full min-h-11 bg-zinc-950 border border-zinc-800 px-4 py-3 text-base font-light text-white placeholder:text-zinc-700 focus:outline-none focus:border-white transition-all duration-300"
    />
    {error && <p className="text-red-500 text-[10px] font-bold uppercase mt-2 tracking-widest">{error}</p>}
  </div>
);

const ParticipationForm = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    honeypot: '',
    acceptTerms: false,
  });

  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});
  const [serverMessage, setServerMessage] = useState('');
  const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/$/, '');

  const validate = () => {
    const newErrors = {};
    if (formData.firstName.length < 2) newErrors.firstName = t('form.errors.first_name');
    if (formData.lastName.length < 2) newErrors.lastName = t('form.errors.last_name');
    if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      newErrors.email = t('form.errors.email');
    }
    if (!/^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/.test(formData.phone)) {
      newErrors.phone = t('form.errors.phone');
    }
    if (!formData.acceptTerms) newErrors.acceptTerms = t('form.errors.terms');
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    setServerMessage('');

    try {
      const response = await axios.post(`${apiBaseUrl}/api/v1/participants`, formData);
      if (response.data.success) {
        setStatus('success');
      }
    } catch (error) {
      setStatus('error');
      setServerMessage(error.response?.data?.message || t('form.errors.server'));
    }
  };

  if (status === 'success') {
    return (
      <div className="max-w-2xl mx-auto my-32 bg-zinc-900 border border-zinc-800 p-20 text-center animate-in zoom-in duration-700">
        <div className="w-16 h-16 border border-white flex items-center justify-center mx-auto mb-10">
          <CheckCircle className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-3xl font-bold text-white mb-6 uppercase tracking-tighter">{t('form.success.title')}</h3>
        <p className="text-zinc-500 font-light leading-relaxed max-w-sm mx-auto">
          {t('form.success.message')}
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-12 bg-white text-black px-10 py-4 font-bold uppercase text-[10px] tracking-[0.2em] hover:bg-zinc-200 transition-colors"
        >
          {t('form.success.cta')}
        </button>
      </div>
    );
  }

  return (
    <section id="participation-form" className="py-32 bg-black border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-0 border border-zinc-900 overflow-hidden">
          
          {/* Editorial Sidebar */}
          <div className="lg:col-span-2 p-6 sm:p-10 lg:p-12 bg-zinc-900 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-800">
            <div className="space-y-10">
              <h2 className="text-3xl sm:text-4xl font-bold leading-[0.95] tracking-tight uppercase">{t('form.sidebar_title')}</h2>
              <p className="text-zinc-400 text-base sm:text-lg font-light leading-relaxed">
                {t('form.sidebar_subtitle')}
              </p>
              <div className="space-y-4 pt-4">
                {t('form.features', { returnObjects: true }).map((item) => (
                  <div key={item} className="flex items-center gap-4 text-zinc-400">
                    <div className="w-4 h-[1px] bg-zinc-700"></div>
                    <span className="font-bold text-[10px] uppercase tracking-[0.2em]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-700 mt-20">
              {t('form.footer_rights')}
            </div>
          </div>

          {/* Form Content */}
          <div className="lg:col-span-3 p-6 sm:p-10 lg:p-12 bg-black">
            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="hidden" aria-hidden="true">
                <input type="text" name="honeypot" value={formData.honeypot} onChange={handleChange} tabIndex="-1" autoComplete="off" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                <InputField
                  label={t('form.labels.first_name')}
                  name="firstName"
                  placeholder={t('form.placeholders.first_name')}
                  value={formData.firstName}
                  onChange={handleChange}
                  error={errors.firstName}
                />
                <InputField
                  label={t('form.labels.last_name')}
                  name="lastName"
                  placeholder={t('form.placeholders.last_name')}
                  value={formData.lastName}
                  onChange={handleChange}
                  error={errors.lastName}
                />
              </div>

              <InputField
                label={t('form.labels.email')}
                name="email"
                type="email"
                placeholder={t('form.placeholders.email')}
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />
              <InputField
                label={t('form.labels.phone')}
                name="phone"
                type="tel"
                placeholder={t('form.placeholders.phone')}
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />

              <div className="flex items-start gap-4 cursor-pointer group">
                <div className="relative mt-1">
                  <input
                    type="checkbox"
                    id="acceptTerms"
                    name="acceptTerms"
                    checked={formData.acceptTerms}
                    onChange={handleChange}
                    className="peer hidden"
                  />
                  <div className="w-6 h-6 border border-zinc-700 peer-checked:bg-white peer-checked:border-white transition-all duration-200"></div>
                </div>
                <label htmlFor="acceptTerms" className="text-xs text-zinc-400 font-light leading-relaxed cursor-pointer group-hover:text-zinc-200 transition-colors tracking-wide">
                  {t('form.terms')}
                </label>
              </div>
              {errors.acceptTerms && <p className="text-red-500 text-[10px] font-bold uppercase mt-1 tracking-widest">{errors.acceptTerms}</p>}

              {status === 'error' && (
                <div className="p-6 border border-red-900/50 text-red-500 animate-in fade-in">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em]">{serverMessage}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full min-h-11 bg-white text-black font-bold uppercase tracking-[0.3em] text-[10px] py-4 transition-all hover:bg-zinc-200 disabled:opacity-30 active:scale-[0.99]"
              >
                <span className="flex items-center justify-center gap-4">
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {t('form.processing')}
                    </>
                  ) : (
                    t('form.submit')
                  )}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParticipationForm;
