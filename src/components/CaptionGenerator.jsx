// src/components/CaptionGenerator.jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import './CaptionGenerator.css';

const schema = z.object({
  businessType: z.string().min(2, 'Business type is required'),
  marketingGoal: z.string().min(2, 'Marketing goal is required'),
});

const btPresets = ['Tech startup', 'Cafe', 'Fitness studio', 'E-commerce'];
const goalPresets = ['Promote new product', 'Announce sale', 'Drive signups', 'Brand awareness'];

export default function CaptionGenerator({ onGenerate, pending = false }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: { businessType: '', marketingGoal: '' },
  });

  const businessType = watch('businessType');
  const marketingGoal = watch('marketingGoal');

  // Load persisted values on mount
  React.useEffect(() => {
    const saved = localStorage.getItem('mk-form');
    if (saved) {
      try {
        const { businessType, marketingGoal } = JSON.parse(saved);
        if (businessType) setValue('businessType', businessType);
        if (marketingGoal) setValue('marketingGoal', marketingGoal);
      } catch {}
    }
  }, [setValue]);

  const submit = (values) => {
    // Persist for convenience
    localStorage.setItem('mk-form', JSON.stringify(values));
    onGenerate?.({
      businessType: values.businessType.trim(),
      marketingGoal: values.marketingGoal.trim(),
    });
  };

  return (
    <div className="mk-main">
      {/* Polite live region for inline form messages */}
      <div className="sr-only" aria-live="polite" aria-atomic="true" />

      <form className="mk-form" onSubmit={handleSubmit(submit)} noValidate>
        <div className="field">
          <label htmlFor="businessType">Business Type</label>
          <input
            id="businessType"
            type="text"
            placeholder="Tech startup"
            aria-invalid={!!errors.businessType}
            {...register('businessType')}
          />
          <div className="meta">
            <span className="count">{businessType.length}/80</span>
          </div>
          {errors.businessType && (
            <span className="error" role="alert">
              {errors.businessType.message}
            </span>
          )}
          <div className="presets">
            {btPresets.map((p) => (
              <button
                key={p}
                type="button"
                className="chip"
                onClick={() => setValue('businessType', p, { shouldValidate: true })}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label htmlFor="marketingGoal">Marketing Goal</label>
          <input
            id="marketingGoal"
            type="text"
            placeholder="promote new product"
            aria-invalid={!!errors.marketingGoal}
            {...register('marketingGoal')}
          />
          <div className="meta">
            <span className="count">{marketingGoal.length}/120</span>
          </div>
          {errors.marketingGoal && (
            <span className="error" role="alert">
              {errors.marketingGoal.message}
            </span>
          )}
          <div className="presets">
            {goalPresets.map((p) => (
              <button
                key={p}
                type="button"
                className="chip"
                onClick={() => setValue('marketingGoal', p, { shouldValidate: true })}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="mk-button"
          disabled={!isValid || pending}
          aria-busy={pending ? 'true' : 'false'}
          aria-live="off"
        >
          {pending ? <span className="spinner" aria-hidden="true" /> : 'Generate Captions'}
        </button>
      </form>
    </div>
  );
}
