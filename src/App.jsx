import { useState } from 'react'

function App() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  })
  
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido'
    } else if (formData.nombre.trim().length < 2) {
      newErrors.nombre = 'El nombre debe tener al menos 2 caracteres'
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email) {
      newErrors.email = 'El email es requerido'
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Ingresa un email válido'
    }
    
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Mínimo 8 caracteres'
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = 'Al menos una mayúscula'
    } else if (!/[0-9]/.test(formData.password)) {
      newErrors.password = 'Al menos un número'
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden'
    }
    
    if (!formData.acceptTerms) {
      newErrors.acceptTerms = 'Debes aceptar los términos'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const getPasswordStrength = () => {
    let strength = 0
    if (formData.password.length >= 8) strength++
    if (formData.password.length >= 12) strength++
    if (/[A-Z]/.test(formData.password)) strength++
    if (/[a-z]/.test(formData.password)) strength++
    if (/[0-9]/.test(formData.password)) strength++
    if (/[^A-Za-z0-9]/.test(formData.password)) strength++
    return strength
  }

  const passwordStrength = getPasswordStrength()
  
  const getStrengthColor = () => {
    if (passwordStrength <= 2) return '#ef4444'
    if (passwordStrength <= 4) return '#f59e0b'
    return '#22c55e'
  }
  
  const getStrengthText = () => {
    if (passwordStrength <= 2) return 'Débil'
    if (passwordStrength <= 4) return 'Moderada'
    return 'Fuerte'
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    // Simular registro
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setSubmitSuccess(true)
  }

  if (submitSuccess) {
    return (
      <div style={styles.container}>
        <div style={styles.successCard}>
          <div style={styles.successIcon}>✓</div>
          <h2 style={styles.successTitle}>¡Registro Exitoso!</h2>
          <p style={styles.successText}>
            Tu cuenta ha sido creada correctamente. Te hemos enviado un email de verificación.
          </p>
          <button style={styles.submitButton} onClick={() => window.location.href = '/login'}>
            Ir a Iniciar Sesión
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <div style={styles.backgroundPattern}></div>
      
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.logoContainer}>
            <div style={styles.logo}>B</div>
          </div>
          <h1 style={styles.title}>La Base del Entendido</h1>
          <p style={styles.subtitle}>Crea tu cuenta para unirte a la comunidad</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Nombre */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Nombre completo</label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Juan Pérez"
              style={{...styles.input, ...(errors.nombre ? styles.inputError : {})}}
            />
            {errors.nombre && <span style={styles.errorText}>{errors.nombre}</span>}
          </div>

          {/* Email */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Correo electrónico</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="tu@email.com"
              style={{...styles.input, ...(errors.email ? styles.inputError : {})}}
            />
            {errors.email && <span style={styles.errorText}>{errors.email}</span>}
          </div>

          {/* Password */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Contraseña</label>
            <div style={styles.passwordContainer}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                style={{...styles.input, ...styles.passwordInput, ...(errors.password ? styles.inputError : {})}}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.togglePassword}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            
            {/* Password Strength */}
            {formData.password && (
              <div style={styles.strengthContainer}>
                <div style={styles.strengthBars}>
                  {[1,2,3,4,5,6].map(i => (
                    <div
                      key={i}
                      style={{
                        ...styles.strengthBar,
                        backgroundColor: i <= passwordStrength ? getStrengthColor() : '#374151',
                        flex: 1
                      }}
                    />
                  ))}
                </div>
                <span style={{...styles.strengthText, color: getStrengthColor()}}>
                  {getStrengthText()}
                </span>
              </div>
            )}
            
            {errors.password && <span style={styles.errorText}>{errors.password}</span>}
            
            {/* Password Requirements */}
            <div style={styles.requirements}>
              <div style={{...styles.requirement, color: formData.password.length >= 8 ? '#22c55e' : '#6b7280'}}>
                {formData.password.length >= 8 ? '✓' : '○'} 8+ caracteres
              </div>
              <div style={{...styles.requirement, color: /[A-Z]/.test(formData.password) ? '#22c55e' : '#6b7280'}}>
                {/[A-Z]/.test(formData.password) ? '✓' : '○'} Mayúscula
              </div>
              <div style={{...styles.requirement, color: /[0-9]/.test(formData.password) ? '#22c55e' : '#6b7280'}}>
                {/[0-9]/.test(formData.password) ? '✓' : '○'} Número
              </div>
            </div>
          </div>

          {/* Confirm Password */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Confirmar contraseña</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              style={{...styles.input, ...(errors.confirmPassword ? styles.inputError : {})}}
            />
            {formData.confirmPassword && formData.password === formData.confirmPassword && (
              <span style={styles.successText}>✓ Las contraseñas coinciden</span>
            )}
            {errors.confirmPassword && <span style={styles.errorText}>{errors.confirmPassword}</span>}
          </div>

          {/* Terms */}
          <div style={styles.checkboxGroup}>
            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                style={styles.checkbox}
              />
              <span style={styles.checkboxText}>
                Acepto los <a href="#" style={styles.link}>Términos de Servicio</a> y la <a href="#" style={styles.link}>Política de Privacidad</a>
              </span>
            </label>
            {errors.acceptTerms && <span style={styles.errorText}>{errors.acceptTerms}</span>}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              ...styles.submitButton,
              opacity: isSubmitting ? 0.7 : 1,
              cursor: isSubmitting ? 'not-allowed' : 'pointer'
            }}
          >
            {isSubmitting ? (
              <span style={styles.spinner}>⏳</span>
            ) : (
              'Crear Cuenta'
            )}
          </button>
        </form>

        {/* Footer */}
        <div style={styles.footer}>
          <span style={styles.footerText}>¿Ya tienes cuenta?</span>
          <a href="#" style={styles.footerLink}>Iniciar sesión</a>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #0f0f0f 100%)',
  },
  backgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(220, 38, 38, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(220, 38, 38, 0.1) 0%, transparent 50%)',
    pointerEvents: 'none',
  },
  card: {
    position: 'relative',
    width: '100%',
    maxWidth: '480px',
    background: 'rgba(17, 17, 17, 0.95)',
    borderRadius: '24px',
    padding: '40px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '32px',
  },
  logoContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  logo: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: '28px',
    fontWeight: 'bold',
    fontFamily: 'Playfair Display, serif',
    boxShadow: '0 8px 32px rgba(220, 38, 38, 0.4)',
  },
  title: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '28px',
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: '8px',
  },
  subtitle: {
    color: '#9ca3af',
    fontSize: '14px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    color: '#e5e7eb',
    fontSize: '14px',
    fontWeight: '500',
  },
  input: {
    width: '100%',
    padding: '14px 16px',
    borderRadius: '12px',
    border: '1px solid #374151',
    background: '#1f2937',
    color: '#ffffff',
    fontSize: '15px',
    outline: 'none',
    transition: 'all 0.2s',
  },
  inputError: {
    borderColor: '#ef4444',
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    paddingRight: '50px',
  },
  togglePassword: {
    position: 'absolute',
    right: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '18px',
  },
  strengthContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginTop: '8px',
  },
  strengthBars: {
    display: 'flex',
    gap: '4px',
    flex: 1,
  },
  strengthBar: {
    height: '4px',
    borderRadius: '2px',
    transition: 'background-color 0.3s',
  },
  strengthText: {
    fontSize: '12px',
    fontWeight: '500',
  },
  requirements: {
    display: 'flex',
    gap: '16px',
    marginTop: '8px',
    flexWrap: 'wrap',
  },
  requirement: {
    fontSize: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  checkboxGroup: {
    marginTop: '8px',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    cursor: 'pointer',
  },
  checkbox: {
    width: '18px',
    height: '18px',
    marginTop: '2px',
    accentColor: '#dc2626',
  },
  checkboxText: {
    color: '#9ca3af',
    fontSize: '13px',
    lineHeight: '1.5',
  },
  link: {
    color: '#dc2626',
    textDecoration: 'none',
  },
  submitButton: {
    width: '100%',
    padding: '16px',
    borderRadius: '12px',
    border: 'none',
    background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
    marginTop: '8px',
  },
  errorText: {
    color: '#ef4444',
    fontSize: '12px',
  },
  successText: {
    color: '#22c55e',
    fontSize: '12px',
  },
  footer: {
    textAlign: 'center',
    marginTop: '24px',
    paddingTop: '24px',
    borderTop: '1px solid #374151',
  },
  footerText: {
    color: '#9ca3af',
    fontSize: '14px',
  },
  footerLink: {
    color: '#dc2626',
    textDecoration: 'none',
    marginLeft: '8px',
    fontWeight: '500',
  },
  spinner: {
    display: 'inline-block',
  },
  successCard: {
    textAlign: 'center',
    padding: '60px 40px',
    background: 'rgba(17, 17, 17, 0.95)',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    maxWidth: '400px',
  },
  successIcon: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 24px',
    fontSize: '36px',
    color: 'white',
  },
  successTitle: {
    fontFamily: 'Playfair Display, serif',
    fontSize: '28px',
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: '12px',
  },
  successText: {
    color: '#9ca3af',
    fontSize: '14px',
    marginBottom: '24px',
    lineHeight: '1.6',
  },
}

export default App
