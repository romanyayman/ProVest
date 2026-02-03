// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FaEye, FaEyeSlash, FaGoogle } from 'react-icons/fa';
// import './Register.css';

// const Register = () => {
//     const navigate = useNavigate();
//     const [role, setRole] = useState('Guest');
//     const [showPassword, setShowPassword] = useState(false);
//     const [password, setPassword] = useState('');

//     const requirements = [
//         { label: "At least 12 characters long", met: password.length >= 12 },
//         { label: "Contains a lowercase letter", met: /[a-z]/.test(password) },
//         { label: "Contains an uppercase letter", met: /[A-Z]/.test(password) },
//         { label: "Contains a number", met: /[0-9]/.test(password) },
//         { label: "Contains a special character (!@#$%^*)", met: /[^A-Za-z0-9]/.test(password) },
//     ];

//     return (
//         <div className="centered-page-wrapper">
//             <div className="centered-register-card">
//                 {/* الجزء العلوي: التنقل */}
//                 <div className="card-header">
//                     <button className="back-to-landing" onClick={() => navigate('/')}>
//                         &lt; Back To Landing Page
//                     </button>
//                     <div className="auth-switcher">
//                         <button className="switch-btn" onClick={() => navigate('/login')}>Sign In</button>
//                         <button className="switch-btn active">Create Account</button>
//                     </div>
//                 </div>

//                 {/* شريط التقدم */}
//                 <div className="progress-stepper">
//                     <div className="step-fill active"></div>
//                     <div className="step-fill"></div>
//                 </div>

//                 {/* العنوان */}
//                 <div className="welcome-heading">
//                     <h2><span>+</span> Create Your Account</h2>
//                     <p>Select your role</p>
//                 </div>

//                 {/* اختيار النوع - Roles */}
//                 <div className="roles-container">
//                     {[
//                         { id: 'Guest', icon: '👤', desc: 'Just exploring the platform.' },
//                         { id: 'Investor', icon: '', desc: 'Looking to invest in businesses.' },
//                         { id: 'Business Owner', icon: '🏢', desc: 'Looking to grow your business.' }
//                     ].map((item) => (
//                         <div 
//                             key={item.id} 
//                             className={`role-option ${role === item.id ? 'selected' : ''}`}
//                             onClick={() => setRole(item.id)}
//                         >
//                             <div className="select-indicator">{role === item.id && '✓'}</div>
//                             <span className="role-emoji">{item.icon}</span>
//                             <span className="role-name">{item.id}</span>
//                             <p className="role-desc">{item.desc}</p>
//                         </div>
//                     ))}
//                 </div>

//                 {/* نموذج البيانات */}
//                 <form className="registration-form" onSubmit={(e) => e.preventDefault()}>
//                     <div className="form-group">
//                         <label>Email</label>
//                         <input type="email" placeholder="example@domain.com" required />
//                     </div>

//                     <div className="form-group">
//                         <label>Password</label>
//                         <div className="password-input-box">
//                             <input 
//                                 type={showPassword ? "text" : "password"} 
//                                 value={password}
//                                 onChange={(e) => setPassword(e.target.value)}
//                                 placeholder="••••••••"
//                             />
//                             <button type="button" onClick={() => setShowPassword(!showPassword)}>
//                                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//                             </button>
//                         </div>
//                     </div>

//                     {/* شروط الباسورد - تظهر بشكل شبكي أنيق */}
//                     <ul className="password-rules-grid">
//                         {requirements.map((req, i) => (
//                             <li key={i} className={req.met ? 'rule-met' : 'rule-unmet'}>
//                                 {req.met ? '✓' : '×'} {req.label}
//                             </li>
//                         ))}
//                     </ul>

//                     <div className="form-buttons">
//                         <button type="submit" className="btn-create">Create Account</button>
//                         <button type="button" className="btn-back" onClick={() => navigate(-1)}>Back</button>
//                     </div>

//                     <div className="form-divider">
//                         <span>Or continue with</span>
//                     </div>

//                     <button type="button" className="btn-google-auth">
//                         <FaGoogle /> Google
//                     </button>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default Register;








// import React, { useState, useRef, useEffect } from 'react';
// import { LucideZap, LucideUploadCloud, LucideEye, LucideEyeOff } from 'lucide-react';
// import { useNavigate, useLocation } from 'react-router-dom'; // أضفنا useLocation
// import './Register.css';

// const Register = () => {
//   const navigate = useNavigate();
//   const location = useLocation(); // لمراقبة العنوان في المتصفح

//   // منطق ذكي: لو جاي من مسار /login افتح التاب بتاعه، لو /register افتح التاب بتاعه
//   const [authMode, setAuthMode] = useState('register');
  
//   // useEffect لمزامنة التاب مع الروابط لو المستخدم غير العنوان يدوي أو داس في النيفبار
//   useEffect(() => {
//     if (location.pathname === '/login') {
//       setAuthMode('sign-in');
//     } else {
//       setAuthMode('register');
//     }
//   }, [location.pathname]);

//   const [currentStep, setCurrentStep] = useState(1);
//   const [showPass, setShowPass] = useState(false);
//   const [showConfirmPass, setShowConfirmPass] = useState(false);
//   const [showValidation, setShowValidation] = useState(false);
  
//   const fileInputFrontRef = useRef(null);
//   const fileInputBackRef = useRef(null);

//   const [formData, setFormData] = useState({
//     role: 'investor', email: '', password: '', confirmPassword: '',
//     firstName: '', lastName: '', dobDay: '', dobMonth: '', dobYear: '', phone: '',
//     nationalId: '', idFront: null, idBack: null,
//     riskTolerance: '', invGoals: '', minInv: '', maxInv: '', accreditation: '', netWorth: '', annualIncome: ''
//   });

//   const [errors, setErrors] = useState({});

//   const getTotalSteps = () => {
//     if (formData.role === 'guest') return 2;
//     if (formData.role === 'business') return 3;
//     return 4; 
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     const numericFields = ['phone', 'nationalId', 'minInv', 'maxInv', 'netWorth', 'annualIncome'];
//     if (numericFields.includes(name) && value !== '' && !/^\d+$/.test(value)) return;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
//   };

//   const checks = {
//     length: formData.password.length >= 12,
//     lower: /[a-z]/.test(formData.password),
//     upper: /[A-Z]/.test(formData.password),
//     number: /\d/.test(formData.password),
//     special: /[!@#$%^&*]/.test(formData.password)
//   };

//   const validateStep = () => {
//     let newErrors = {};
//     if (currentStep === 1) {
//       if (!formData.email.includes('@')) newErrors.email = "Email is required";
//       if (!Object.values(checks).every(Boolean)) { newErrors.password = "Weak password"; setShowValidation(true); }
//       if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
//     } else if (currentStep === 2) {
//       if (!formData.firstName) newErrors.firstName = "Required";
//       if (!formData.lastName) newErrors.lastName = "Required";
//       if (formData.phone.length !== 11) newErrors.phone = "Must be 11 digits";
//     } else if (currentStep === 3) {
//       if (formData.nationalId.length !== 14) newErrors.nationalId = "Must be 14 digits";
//       if (!formData.idFront || !formData.idBack) newErrors.files = "Upload both sides";
//     }
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleNext = () => {
//     if (validateStep()) {
//       if (currentStep === getTotalSteps()) alert("Registration Successful!");
//       else setCurrentStep(prev => prev + 1);
//     }
//   };

//   return (
//     <div className="register-container">
//       <div className="header-section">
//         <LucideZap className="icon-lightning" size={32} />
//         <h2>{authMode === 'register' ? 'Create new account' : 'Sign in to your account'}</h2>
//       </div>

//       {/* زر العودة للـ Landing Page */}
//       <div className="back-to-landing" onClick={() => navigate('/')}>
//         <span>{"<"}</span> Back To Landing Page
//       </div>

//       <div className="tabs-container">
//         <div className={`tab ${authMode === 'sign-in' ? 'active' : ''}`} 
//              onClick={() => { setAuthMode('sign-in'); navigate('/login'); }}>Sign In</div>
//         <div className={`tab ${authMode === 'register' ? 'active' : ''}`} 
//              onClick={() => { setAuthMode('register'); setCurrentStep(1); navigate('/register'); }}>Create Account</div>
//       </div>

//       {authMode === 'register' ? (
//         <div className="auth-content step-fade">
//           <div className="stepper-bar">
//             {[...Array(getTotalSteps())].map((_, i) => (
//               <div key={i} className={`step-item ${currentStep >= i + 1 ? 'active' : ''}`} />
//             ))}
//           </div>
//           <p className="step-counter">Step {currentStep} of {getTotalSteps()}</p>

//           {/* STEP 1: Account Setup */}
//           {currentStep === 1 && (
//             <div className="step-fade">
//               <div className="role-header-card"><h3>+ Create Your Account</h3><p>Select your role</p></div>
//               <div className="role-wrapper">
//                 {[{id:'guest',t:'Guest',i:'✓'},{id:'investor',t:'Investor',i:'👥'},{id:'business',t:'Business Owner',i:'➕'}].map(r=>(
//                   <div key={r.id} className={`role-option ${formData.role === r.id ? 'selected' : ''}`} onClick={()=>setFormData({...formData, role:r.id})}>
//                     <div className="role-icon-box">{r.i}</div><strong>{r.t}</strong>
//                   </div>
//                 ))}
//               </div>
//               <div className="input-group">
//                 <label>Email</label>
//                 <input name="email" value={formData.email} onChange={handleChange} placeholder="example@domain.com" className={errors.email ? 'input-error' : ''} />
//                 {errors.email && <span className="error-text">*{errors.email}</span>}
//               </div>
//               <div className="input-group">
//                 <label>Password</label>
//                 <div className="pass-wrapper">
//                   <input name="password" type={showPass ? "text" : "password"} value={formData.password} onChange={handleChange} className={errors.password ? 'input-error' : ''} placeholder="••••••••" />
//                   <div className="eye-icon" onClick={()=>setShowPass(!showPass)}>{showPass ? <LucideEyeOff size={18}/> : <LucideEye size={18}/>}</div>
//                 </div>
//                 <ul className="validation-rules">
//                   <li className={checks.length ? 'met' : (showValidation ? 'unmet' : '')}>{checks.length ? '✓' : '✕'} At least 12 characters</li>
//                   <li className={checks.lower ? 'met' : (showValidation ? 'unmet' : '')}>{checks.lower ? '✓' : '✕'} Lowercase letter</li>
//                   <li className={checks.upper ? 'met' : (showValidation ? 'unmet' : '')}>{checks.upper ? '✓' : '✕'} Uppercase letter</li>
//                   <li className={checks.number ? 'met' : (showValidation ? 'unmet' : '')}>{checks.number ? '✓' : '✕'} A number</li>
//                   <li className={checks.special ? 'met' : (showValidation ? 'unmet' : '')}>{checks.special ? '✓' : '✕'} Special character</li>
//                 </ul>
//               </div>
//               <div className="input-group">
//                 <label>Confirm Password</label>
//                 <div className="pass-wrapper">
//                   <input name="confirmPassword" type={showConfirmPass ? "text" : "password"} value={formData.confirmPassword} onChange={handleChange} placeholder="Re-enter password" className={errors.confirmPassword ? 'input-error' : ''} />
//                   <div className="eye-icon" onClick={()=>setShowConfirmPass(!showConfirmPass)}>{showConfirmPass ? <LucideEyeOff size={18}/> : <LucideEye size={18}/>}</div>
//                 </div>
//                 {errors.confirmPassword && <span className="error-text">*{errors.confirmPassword}</span>}
//               </div>
//               <button className="btn-primary" onClick={handleNext}>Create Account</button>
//               <div className="divider"><span>Or continue with</span></div>
//               <button className="btn-google"><img src="https://www.google.com/favicon.ico" alt="G" /> Google Account</button>
//             </div>
//           )}

//           {currentStep === 2 && (
//             <div className="step-fade">
//               <h3 className="step-title">Personal Info.</h3>
//               <div className="name-row">
//                 <div className="input-group flex-1"><label>First Name</label><input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First name" /></div>
//                 <div className="input-group flex-1"><label>Last Name</label><input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last name" /></div>
//               </div>
//               <div className="input-group">
//                 <label>Date of Birth</label>
//                 <div className="dob-row">
//                   <select name="dobDay" onChange={handleChange} value={formData.dobDay}><option value="">Day</option>{[...Array(31)].map((_,i)=><option key={i+1} value={i+1}>{i+1}</option>)}</select>
//                   <select name="dobMonth" onChange={handleChange} value={formData.dobMonth}><option value="">Month</option>{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m,i)=><option key={i+1} value={i+1}>{m}</option>)}</select>
//                   <select name="dobYear" onChange={handleChange} value={formData.dobYear}><option value="">Year</option>{[...Array(60)].map((_,i)=><option key={i} value={2024-i}>{2024-i}</option>)}</select>
//                 </div>
//               </div>
//               <div className="input-group">
//                 <label>Phone Number</label>
//                 <input name="phone" maxLength="11" value={formData.phone} onChange={handleChange} placeholder="01XXXXXXXXX" className={errors.phone ? 'input-error' : ''} />
//                 {errors.phone && <span className="error-text">*{errors.phone}</span>}
//               </div>
//               <button className="btn-primary" onClick={handleNext}>Continue</button>
//               <button className="btn-secondary" onClick={()=>setCurrentStep(1)}>Back</button>
//             </div>
//           )}

//           {currentStep === 3 && (
//             <div className="step-fade">
//               <h3 className="step-title" style={{textAlign:'center'}}>Identity Verification</h3>
//               <div className="input-group">
//                 <label>National ID</label>
//                 <input name="nationalId" maxLength="14" value={formData.nationalId} onChange={handleChange} placeholder="14 Digits" className={errors.nationalId ? 'input-error' : ''} />
//                 {errors.nationalId && <span className="error-text">*{errors.nationalId}</span>}
//               </div>
//               <div className="upload-section">
//                 <div className={`upload-box ${formData.idFront ? 'done' : ''}`} onClick={()=>fileInputFrontRef.current.click()}>
//                   <LucideUploadCloud size={24}/> <p>Upload Front Side</p>
//                   <input type="file" ref={fileInputFrontRef} hidden onChange={(e)=>setFormData({...formData, idFront:e.target.files[0]})}/>
//                 </div>
//                 <div className={`upload-box ${formData.idBack ? 'done' : ''}`} style={{marginTop:'10px'}} onClick={()=>fileInputBackRef.current.click()}>
//                   <LucideUploadCloud size={24}/> <p>Upload Back Side</p>
//                   <input type="file" ref={fileInputBackRef} hidden onChange={(e)=>setFormData({...formData, idBack:e.target.files[0]})}/>
//                 </div>
//               </div>
//               <button className="btn-primary" style={{marginTop:'20px'}} onClick={handleNext}>{formData.role === 'business' ? 'Complete' : 'Continue'}</button>
//               <button className="btn-secondary" onClick={()=>setCurrentStep(2)}>Back</button>
//             </div>
//           )}

//           {currentStep === 4 && (
//             <div className="step-fade">
//               <h3 className="step-title" style={{textAlign:'center'}}>Investment Preferences</h3>
//               <div className="input-group">
//                 <label>Risk Tolerance</label>
//                 <select name="riskTolerance" value={formData.riskTolerance} onChange={handleChange}>
//                   <option value="">-- Select --</option>
//                   <option>Low</option><option>Medium</option><option>High</option>
//                 </select>
//               </div>
//               <div className="name-row">
//                 <div className="input-group flex-1"><label>Net Worth</label><input name="netWorth" value={formData.netWorth} onChange={handleChange} placeholder="e.g., 1000" /></div>
//                 <div className="input-group flex-1"><label>Annual Income</label><input name="annualIncome" value={formData.annualIncome} onChange={handleChange} placeholder="e.g., 50000" /></div>
//               </div>
//               <button className="btn-primary" onClick={handleNext}>Complete Registration</button>
//               <button className="btn-secondary" onClick={()=>setCurrentStep(3)}>Back</button>
//             </div>
//           )}
//         </div>
//       ) : (
//         /* Sign In UI */
//         <div className="auth-content step-fade">
//            <div className="welcome-header"><h3>Welcome back</h3><p>Enter your credentials to access your account</p></div>
//            <div className="input-group">
//              <label>Email</label>
//              <input placeholder="name@example.com" />
//            </div>
//            <div className="input-group">
//              <div className="label-row"><label>Password</label><span className="forgot-pass" style={{cursor:'pointer', color:'var(--primary)', fontSize:'12px'}}>Forgot password?</span></div>
//              <div className="pass-wrapper">
//                 <input type={showPass ? "text" : "password"} placeholder="••••••••" />
//                 <div className="eye-icon" onClick={()=>setShowPass(!showPass)}>{showPass ? <LucideEyeOff size={18}/> : <LucideEye size={18}/>}</div>
//              </div>
//            </div>
//            <button className="btn-primary">Sign in</button>
//            <div className="divider"><span>Or continue with</span></div>
//            <button className="btn-google"><img src="https://www.google.com/favicon.ico" alt="G" /> Google Account</button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Register;







































import React, { useState, useRef, useEffect } from 'react';
import { LucideZap, LucideUploadCloud, LucideEye, LucideEyeOff } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // 1. تحديد التاب (Login أو Register) بناءً على الرابط اللي جاي من الـ Navbar
  const [authMode, setAuthMode] = useState('register');
  const [isSubmitting, setIsSubmitting] = useState(false); // حالة التحميل

  useEffect(() => {
    if (location.pathname === '/login') {
      setAuthMode('sign-in');
    } else {
      setAuthMode('register');
    }
  }, [location.pathname]);

  const [currentStep, setCurrentStep] = useState(1);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  
  const fileInputFrontRef = useRef(null);
  const fileInputBackRef = useRef(null);

  const [formData, setFormData] = useState({
    role: 'investor', email: '', password: '', confirmPassword: '',
    firstName: '', lastName: '', dobDay: '', dobMonth: '', dobYear: '', phone: '',
    nationalId: '', idFront: null, idBack: null,
    riskTolerance: '', invGoals: '', minInv: '', maxInv: '', accreditation: '', netWorth: '', annualIncome: ''
  });

  const [errors, setErrors] = useState({});

  const getTotalSteps = () => {
    if (formData.role === 'guest') return 2;
    if (formData.role === 'business') return 3;
    return 4; 
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const numericFields = ['phone', 'nationalId', 'minInv', 'maxInv', 'netWorth', 'annualIncome'];
    if (numericFields.includes(name) && value !== '' && !/^\d+$/.test(value)) return;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const checks = {
    length: formData.password.length >= 12,
    lower: /[a-z]/.test(formData.password),
    upper: /[A-Z]/.test(formData.password),
    number: /\d/.test(formData.password),
    special: /[!@#$%^&*]/.test(formData.password)
  };

  const validateStep = () => {
    let newErrors = {};
    if (currentStep === 1) {
      if (!formData.email.includes('@')) newErrors.email = "Email is required";
      if (!Object.values(checks).every(Boolean)) { newErrors.password = "Weak password"; setShowValidation(true); }
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    } else if (currentStep === 2) {
      if (!formData.firstName) newErrors.firstName = "Required";
      if (!formData.lastName) newErrors.lastName = "Required";
      if (formData.phone.length !== 11) newErrors.phone = "Must be 11 digits";
    } else if (currentStep === 3) {
      if (formData.nationalId.length !== 14) newErrors.nationalId = "Must be 14 digits";
      if (!formData.idFront || !formData.idBack) newErrors.files = "Upload both sides";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 2. دالة الانتقال بين الخطوات أو الإرسال النهائي
  const handleNext = async () => {
    if (validateStep()) {
      if (currentStep === getTotalSteps()) {
        // لو دي آخر خطوة، ابدأ عملية الإرسال
        setIsSubmitting(true);
        console.log("Final Data to be sent:", formData);
        
        // محاكاة تحميل لمدة ثانيتين
        setTimeout(() => {
          setIsSubmitting(false);
          alert("Registration Successful!");
          navigate('/'); // الرجوع للرئيسية
        }, 2000);
      } else {
        setCurrentStep(prev => prev + 1);
      }
    }
  };

  return (
    <div className="register-container">
      <div className="header-section">
        <LucideZap className="icon-lightning" size={32} />
        <h2>{authMode === 'register' ? 'Create new account' : 'Sign in to your account'}</h2>
      </div>

      <div className="back-to-landing" onClick={() => navigate('/')}>
        <span>{"<"}</span> Back To Landing Page
      </div>

      <div className="tabs-container">
        <div className={`tab ${authMode === 'sign-in' ? 'active' : ''}`} 
             onClick={() => { setAuthMode('sign-in'); navigate('/login'); }}>Sign In</div>
        <div className={`tab ${authMode === 'register' ? 'active' : ''}`} 
             onClick={() => { setAuthMode('register'); setCurrentStep(1); navigate('/register'); }}>Create Account</div>
      </div>

      {authMode === 'register' ? (
        <div className="auth-content step-fade">
          <div className="stepper-bar">
            {[...Array(getTotalSteps())].map((_, i) => (
              <div key={i} className={`step-item ${currentStep >= i + 1 ? 'active' : ''}`} />
            ))}
          </div>
          <p className="step-counter">Step {currentStep} of {getTotalSteps()}</p>

          {/* STEP 1: Account Setup */}
          {currentStep === 1 && (
            <div className="step-fade">
              <div className="role-header-card"><h3>+ Create Your Account</h3><p>Select your role</p></div>
              <div className="role-wrapper">
                {[{id:'guest',t:'Guest',i:'✓'},{id:'investor',t:'Investor',i:'👥'},{id:'business',t:'Business Owner',i:'➕'}].map(r=>(
                  <div key={r.id} className={`role-option ${formData.role === r.id ? 'selected' : ''}`} onClick={()=>setFormData({...formData, role:r.id})}>
                    <div className="role-icon-box">{r.i}</div><strong>{r.t}</strong>
                  </div>
                ))}
              </div>
              <div className="input-group">
                <label>Email</label>
                <input name="email" value={formData.email} onChange={handleChange} placeholder="example@domain.com" className={errors.email ? 'input-error' : ''} />
                {errors.email && <span className="error-text">*{errors.email}</span>}
              </div>
              <div className="input-group">
                <label>Password</label>
                <div className="pass-wrapper">
                  <input name="password" type={showPass ? "text" : "password"} value={formData.password} onChange={handleChange} className={errors.password ? 'input-error' : ''} placeholder="••••••••" />
                  <div className="eye-icon" onClick={()=>setShowPass(!showPass)}>{showPass ? <LucideEyeOff size={18}/> : <LucideEye size={18}/>}</div>
                </div>
                <ul className="validation-rules">
                  <li className={checks.length ? 'met' : (showValidation ? 'unmet' : '')}>{checks.length ? '✓' : '✕'} At least 12 characters</li>
                  <li className={checks.lower ? 'met' : (showValidation ? 'unmet' : '')}>{checks.lower ? '✓' : '✕'} Lowercase letter</li>
                  <li className={checks.upper ? 'met' : (showValidation ? 'unmet' : '')}>{checks.upper ? '✓' : '✕'} Uppercase letter</li>
                  <li className={checks.number ? 'met' : (showValidation ? 'unmet' : '')}>{checks.number ? '✓' : '✕'} A number</li>
                  <li className={checks.special ? 'met' : (showValidation ? 'unmet' : '')}>{checks.special ? '✓' : '✕'} Special character</li>
                </ul>
              </div>
              <div className="input-group">
                <label>Confirm Password</label>
                <div className="pass-wrapper">
                  <input name="confirmPassword" type={showConfirmPass ? "text" : "password"} value={formData.confirmPassword} onChange={handleChange} placeholder="Re-enter password" className={errors.confirmPassword ? 'input-error' : ''} />
                  <div className="eye-icon" onClick={()=>setShowConfirmPass(!showConfirmPass)}>{showConfirmPass ? <LucideEyeOff size={18}/> : <LucideEye size={18}/>}</div>
                </div>
                {errors.confirmPassword && <span className="error-text">*{errors.confirmPassword}</span>}
              </div>
              <button className="btn-primary" onClick={handleNext}>Create Account</button>
            </div>
          )}

          {/* STEP 2: Personal Info */}
          {currentStep === 2 && (
            <div className="step-fade">
              <h3 className="step-title">Personal Info.</h3>
              <div className="name-row">
                <div className="input-group flex-1"><label>First Name</label><input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First name" /></div>
                <div className="input-group flex-1"><label>Last Name</label><input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last name" /></div>
              </div>
              <div className="input-group">
                <label>Phone Number</label>
                <input name="phone" maxLength="11" value={formData.phone} onChange={handleChange} placeholder="01XXXXXXXXX" className={errors.phone ? 'input-error' : ''} />
                {errors.phone && <span className="error-text">*{errors.phone}</span>}
              </div>
              <button className="btn-primary" onClick={handleNext}>Continue</button>
              <button className="btn-secondary" onClick={()=>setCurrentStep(1)}>Back</button>
            </div>
          )}

          {/* STEP 3 & 4 (موجودين في الكود السابق وهما بنفس المنطق) */}
          {currentStep === 3 && (
            <div className="step-fade">
              <h3 className="step-title" style={{textAlign:'center'}}>Identity Verification</h3>
              <div className="input-group">
                <label>National ID</label>
                <input name="nationalId" maxLength="14" value={formData.nationalId} onChange={handleChange} placeholder="14 Digits" className={errors.nationalId ? 'input-error' : ''} />
                {errors.nationalId && <span className="error-text">*{errors.nationalId}</span>}
              </div>
              <div className="upload-section">
                <div className={`upload-box ${formData.idFront ? 'done' : ''}`} onClick={()=>fileInputFrontRef.current.click()}>
                  <LucideUploadCloud size={24}/> <p>Upload Front Side</p>
                  <input type="file" ref={fileInputFrontRef} hidden onChange={(e)=>setFormData({...formData, idFront:e.target.files[0]})}/>
                </div>
              </div>
              <button className="btn-primary" style={{marginTop:'20px'}} onClick={handleNext} disabled={isSubmitting}>
                {isSubmitting ? "Processing..." : (formData.role === 'business' ? 'Submit' : 'Continue')}
              </button>
              <button className="btn-secondary" onClick={()=>setCurrentStep(2)}>Back</button>
            </div>
          )}

          {currentStep === 4 && (
            <div className="step-fade">
              <h3 className="step-title" style={{textAlign:'center'}}>Investment Preferences</h3>
              <div className="input-group">
                <label>Risk Tolerance</label>
                <select name="riskTolerance" value={formData.riskTolerance} onChange={handleChange}>
                  <option value="">-- Select --</option>
                  <option>Low</option><option>Medium</option><option>High</option>
                </select>
              </div>
              <button className="btn-primary" onClick={handleNext} disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Complete Registration"}
              </button>
              <button className="btn-secondary" onClick={()=>setCurrentStep(3)}>Back</button>
            </div>
          )}
        </div>
      ) : (
        /* Sign In UI */
        <div className="auth-content step-fade">
           <div className="welcome-header"><h3>Welcome back</h3></div>
           <div className="input-group"><label>Email</label><input placeholder="name@example.com" /></div>
           <div className="input-group">
             <div className="pass-wrapper">
                <input type={showPass ? "text" : "password"} placeholder="••••••••" />
                <div className="eye-icon" onClick={()=>setShowPass(!showPass)}>{showPass ? <LucideEyeOff size={18}/> : <LucideEye size={18}/>}</div>
             </div>
           </div>
           <button className="btn-primary">Sign in</button>
        </div>
      )}
    </div>
  );
};

export default Register;