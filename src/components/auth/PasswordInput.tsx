'use client';

import { useState, type ComponentProps } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function PasswordInput(props: ComponentProps<typeof Input>) {
  const [visible, setVisible] = useState(false);
  const field = props.id === 'confirmPassword' ? 'confirmación de contraseña' : 'contraseña';

  return (
    <div className="relative">
      <Input {...props} type={visible ? 'text' : 'password'} className="h-12 px-4 pr-14 md:text-base" />
      <button
        type="button"
        className="absolute right-0 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => setVisible(!visible)}
        aria-label={`${visible ? 'Ocultar' : 'Mostrar'} ${field}`}
        aria-controls={props.id}
      >
        {visible ? <EyeOff className="size-5" aria-hidden="true" /> : <Eye className="size-5" aria-hidden="true" />}
      </button>
    </div>
  );
}
