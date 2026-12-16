import AccountLayout from '@/components/auth/AccountLayout';
import LoginForm from '@/components/auth/LoginForm';

export const metadata = { title: 'Iniciar sesión' };

export default function LoginPage() {
  return (
    <AccountLayout
      title="Iniciá sesión"
      description="Ingresá con el correo que usaste para crear tu cuenta."
      image="/images/login-dog.jpg"
    >
      <LoginForm />
    </AccountLayout>
  );
}
