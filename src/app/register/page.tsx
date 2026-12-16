import AccountLayout from '@/components/auth/AccountLayout';
import RegisterForm from '@/components/auth/RegisterForm';

export const metadata = { title: 'Crear cuenta' };

export default function RegisterPage() {
  return (
    <AccountLayout
      title="Creá tu cuenta"
      description="Sumarte es gratis. También podés participar si todavía no tenés mascota."
      image="/images/community-dog.webp"
    >
      <RegisterForm />
    </AccountLayout>
  );
}
