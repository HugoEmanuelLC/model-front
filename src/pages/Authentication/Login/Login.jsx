import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { login } from '../../../services/auth.service'; // Ton service Axios
import { useAuth } from '../../../contexts/AuthContext'; // Importe ton hook
import { useNavigate } from 'react-router-dom';
import './Login.scss';

// 1. On définit le "Schéma" de validation (Le contrat)
const loginSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(6, "Minimum 6 caractères"),
});

const Login = () => {
    const { loginUser } = useAuth(); // Récupère la fonction du cerveau
  const navigate = useNavigate();

  // 2. Configuration du formulaire
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema)
  });

  // 3. Action lors de la soumission
  const onSubmit = async (data) => {
    try {
        const response = await login(data);
        console.log("Connecté !", response);
        // Ici tu pourrais appeler ton AuthContext pour enregistrer l'user
        
        // On enregistre l'user dans le contexte global
        loginUser(response.user);

        // On redirige vers le dashboard
        navigate('/dashboard');
    
    } catch (error) {
        alert("Identifiants incorrects");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Connexion</h1>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              className={errors.email ? 'error' : ''}
              {...register("email")} 
            />
            {errors.email && <p className="error-message">{errors.email.message}</p>}
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input 
              type="password" 
              className={errors.password ? 'error' : ''}
              {...register("password")} 
            />
            {errors.password && <p className="error-message">{errors.password.message}</p>}
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Chargement..." : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;