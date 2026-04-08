import React, { useState, FormEvent } from 'react';
import './form.css';

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'textarea';
  placeholder?: string;
  required?: boolean;
  validation?: (value: string) => string | null;
}

export interface FormProps {
  /** Form title */
  title?: string;
  /** Form fields configuration */
  fields: FormField[];
  /** Submit button text */
  submitText?: string;
  /** Callback on form submit */
  onSubmit: (data: Record<string, string>) => void;
  /** Show validation errors */
  showErrors?: boolean;
}

export const Form = ({
  title,
  fields,
  submitText = 'Submit',
  onSubmit,
  showErrors = true,
}: FormProps) => {
  const [formData, setFormData] = useState<Record<string, string>>(
    fields.reduce((acc, field) => ({ ...acc, [field.name]: '' }), {})
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (field: FormField, value: string): string | null => {
    if (field.required && !value.trim()) {
      return `${field.label} is required`;
    }

    if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return 'Please enter a valid email address';
      }
    }

    if (field.validation) {
      return field.validation(value);
    }

    return null;
  };

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));

    const field = fields.find((f) => f.name === name);
    if (field && touched[name]) {
      const error = validateField(field, value);
      setErrors((prev) => ({ ...prev, [name]: error || '' }));
    }
  };

  const handleBlur = (name: string) => {
    setTouched((prev) => ({ ...prev, [name]: true }));

    const field = fields.find((f) => f.name === name);
    if (field) {
      const error = validateField(field, formData[name]);
      setErrors((prev) => ({ ...prev, [name]: error || '' }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const newErrors: Record<string, string> = {};
    fields.forEach((field) => {
      const error = validateField(field, formData[field.name]);
      if (error) {
        newErrors[field.name] = error;
      }
    });

    setErrors(newErrors);
    setTouched(fields.reduce((acc, field) => ({ ...acc, [field.name]: true }), {}));

    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {title && <h2 className="form__title">{title}</h2>}

      {fields.map((field) => (
        <div key={field.name} className="form__field">
          <label htmlFor={field.name} className="form__label">
            {field.label}
            {field.required && <span className="form__required">*</span>}
          </label>

          {field.type === 'textarea' ? (
            <textarea
              id={field.name}
              name={field.name}
              className={`form__textarea ${
                showErrors && errors[field.name] && touched[field.name]
                  ? 'form__textarea--error'
                  : ''
              }`}
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={(e) => handleChange(field.name, e.target.value)}
              onBlur={() => handleBlur(field.name)}
              aria-invalid={!!errors[field.name] && touched[field.name]}
              aria-describedby={
                errors[field.name] && touched[field.name]
                  ? `${field.name}-error`
                  : undefined
              }
            />
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              className={`form__input ${
                showErrors && errors[field.name] && touched[field.name]
                  ? 'form__input--error'
                  : ''
              }`}
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={(e) => handleChange(field.name, e.target.value)}
              onBlur={() => handleBlur(field.name)}
              aria-invalid={!!errors[field.name] && touched[field.name]}
              aria-describedby={
                errors[field.name] && touched[field.name]
                  ? `${field.name}-error`
                  : undefined
              }
            />
          )}

          {showErrors && errors[field.name] && touched[field.name] && (
            <span
              id={`${field.name}-error`}
              className="form__error"
              role="alert"
            >
              {errors[field.name]}
            </span>
          )}
        </div>
      ))}

      <button type="submit" className="form__submit">
        {submitText}
      </button>
    </form>
  );
};
