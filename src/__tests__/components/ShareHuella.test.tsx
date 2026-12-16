import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import ShareHuella from '@/components/brand/ShareHuella';

const share = jest.fn();
const writeText = jest.fn();

beforeEach(() => {
  window.history.replaceState(null, '', '/inicio?tab=explore&petId=privado#detalle');
  Object.defineProperty(navigator, 'share', { configurable: true, value: share });
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
  render(<ShareHuella />);
});

afterEach(() => {
  window.history.replaceState(null, '', '/');
  Reflect.deleteProperty(navigator, 'share');
  Reflect.deleteProperty(navigator, 'clipboard');
});

function clickShare() {
  fireEvent.click(screen.getByRole('button', { name: 'Compartir Huella' }));
}

it('invita únicamente con la URL pública, sin el id de mascota ni la sección actual', async () => {
  share.mockResolvedValueOnce(undefined);
  clickShare();
  await waitFor(() => expect(share).toHaveBeenCalledWith(expect.objectContaining({ url: window.location.origin + '/' })));
  expect(writeText).not.toHaveBeenCalled();
});

it('respeta la cancelación de la hoja de compartir', async () => {
  share.mockRejectedValueOnce(new DOMException('Cancelado', 'AbortError'));
  clickShare();
  await waitFor(() => expect(share).toHaveBeenCalledTimes(1));
  expect(writeText).not.toHaveBeenCalled();
});

it('copia el enlace en navegadores sin la función de compartir', async () => {
  Reflect.deleteProperty(navigator, 'share');
  writeText.mockResolvedValueOnce(undefined);
  clickShare();
  expect(await screen.findByText('Enlace copiado')).toBeVisible();
  expect(writeText).toHaveBeenCalledWith(window.location.origin + '/');
});

it('muestra el enlace si el navegador niega el acceso al portapapeles', async () => {
  share.mockRejectedValueOnce(new Error('No disponible'));
  writeText.mockRejectedValueOnce(new Error('Sin permiso'));
  clickShare();
  expect(await screen.findByRole('status')).toHaveTextContent(window.location.origin + '/');
  expect(screen.queryByText('Enlace copiado')).not.toBeInTheDocument();
});
