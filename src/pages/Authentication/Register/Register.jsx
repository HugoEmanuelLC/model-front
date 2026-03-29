import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
// import { register as registerService } from '../../../services/auth.service'; // Ton service Axios
import { useAuth } from '../../../contexts/AuthContext'; // Importe ton hook
// import { useNavigate } from 'react-router-dom';
import './Register.scss';


const registerSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(6, "Minimum 6 caractères"),
    confirmPassword: z.string().min(6, "Minimum 6 caractères"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas"
});

const Register = () => {
const { registerUser } = useAuth(); // Récupère la fonction du cerveau
const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(registerSchema)
  });

    const onSubmit = async (data) => {
        try {
            console.log("Inscrit !", data);
            // Ici tu pourrais appeler ton service d'inscription
            const response = await registerUser(data);
            console.log("Réponse du serveur :", response);
            alert("Inscription réussie !");

        } catch (error) {
            alert("Erreur lors de l'inscription");
        }
    };

  return (
    <div className="register-container">
      <div className="register-card">
        <h1>Inscription</h1>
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
            <div className="form-group">
                <label>Confirmer le mot de passe</label>
                <input 
                    type="password"
                    className={errors.confirmPassword ? 'error' : ''}
                    {...register("confirmPassword")}
                />
                {errors.confirmPassword && <p className="error-message">{errors.confirmPassword.message}</p>}
            </div>
          <button type="submit" disabled={isSubmitting}>S'inscrire</button>
        </form>
      </div>
    </div>
  );
};

export default Register;




