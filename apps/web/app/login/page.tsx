"use client";

import { useState } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  return <main className="login-page"><div className="login-art"><span className="brand-mark">n</span><h1>Ordena tu dinero,<br /><em>vive más tranquilo.</em></h1><p>Un espacio compartido para tomar mejores decisiones financieras juntos.</p><div className="login-note">✦ &nbsp; Diseñado para hogares que crecen juntos</div></div><div className="login-form"><div className="login-brand"><span className="brand-mark">n</span><b>Nido</b></div><div className="login-copy"><p className="eyebrow">BIENVENIDO DE VUELTA</p><h2>Inicia sesión</h2><p>Accede a tus espacios financieros compartidos.</p></div><label>Correo electrónico<input type="email" placeholder="tu@correo.com" /></label><label>Contraseña<div className="password-input"><input type={showPassword ? "text" : "password"} placeholder="••••••••" /><button onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label><div className="login-options"><label><input type="checkbox" /> Recordarme</label><button>¿Olvidaste tu contraseña?</button></div><button className="primary login-button">Entrar <ArrowRight size={16} /></button><p className="login-footer">¿Aún no tienes una cuenta? <span>Solicita acceso al administrador</span></p></div></main>;
}
