import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { signIn } from 'next-auth/react';
import RegisterForm from '@/components/auth/RegisterForm';

const mockReplace = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({ replace: mockReplace, refresh: jest.fn() }),
}));
jest.mock('next-auth/react', () => ({ signIn: jest.fn() }));
jest.mock('sonner', () => ({ toast: { success: jest.fn() } }));

const credentials = { email: 'sol@example.test', password: 'Mascota123' };

async function fillForm(password = credentials.password, confirmation = password) {
  const user = userEvent.setup();
  render(<RegisterForm />);
  await user.type(screen.getByLabelText('Nombre completo'), '  Sol  ');
  await user.type(screen.getByLabelText('Correo electrónico'), credentials.email);
  await user.type(screen.getByLabelText('Contraseña'), password);
  await user.type(screen.getByLabelText('Confirmar contraseña'), confirmation);
  expect(fetch).not.toHaveBeenCalled();
  await user.click(screen.getByRole('button', { name: 'Crear cuenta' }));
}

afterEach(() => {
  window.history.replaceState(null, '', '/');
});

it('muestra los requisitos incumplidos junto al campo y enfoca el primer error', async () => {
  await fillForm('mascotita', 'diferente');
  const input = screen.getByLabelText('Contraseña');
  await waitFor(() => expect(input).toHaveFocus());
  expect(input).toHaveAccessibleDescription(/al menos una mayúscula/);
  expect(screen.getByLabelText('Confirmar contraseña')).toHaveAccessibleDescription('Las contraseñas no coinciden');
  expect(fetch).not.toHaveBeenCalled();
});

it('consulta el correo solo al enviar y permite corregir uno duplicado', async () => {
  (fetch as jest.Mock).mockResolvedValueOnce({
    ok: false, json: async () => ({ code: 'EMAIL_TAKEN', error: 'Este correo ya está registrado.' }),
  });
  await fillForm();
  expect(await screen.findByRole('alert')).toHaveTextContent('Este correo ya está registrado.');
  expect(screen.getByLabelText('Correo electrónico')).toHaveFocus();
  expect(signIn).not.toHaveBeenCalled();
});

it('abre la sección elegida después del alta sin reenviar la confirmación ni exponer el correo en la URL', async () => {
  window.history.replaceState(null, '', '/register?callbackUrl=%2Fhogares-de-transito');
  (fetch as jest.Mock).mockResolvedValueOnce({ ok: true, json: async () => ({ success: true }) });
  (signIn as jest.Mock).mockResolvedValueOnce({ ok: true, error: null });
  await fillForm();
  await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/hogares-de-transito'));
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(fetch).toHaveBeenCalledWith('/api/register', expect.objectContaining({
    method: 'POST', body: JSON.stringify({ name: 'Sol', ...credentials }),
  }));
  expect(signIn).toHaveBeenCalledWith('credentials', { ...credentials, redirect: false });
});

it('deriva a ingreso si falla la sesión y descarta los destinos externos', async () => {
  window.history.replaceState(null, '', '/register?callbackUrl=%2F%2Fejemplo.com');
  (fetch as jest.Mock).mockResolvedValueOnce({ ok: true, json: async () => ({ success: true }) });
  (signIn as jest.Mock).mockRejectedValueOnce(new Error('sin conexión'));
  await fillForm();
  await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/login?callbackUrl=%2Finicio'));
  expect(fetch).toHaveBeenCalledTimes(1);
});
