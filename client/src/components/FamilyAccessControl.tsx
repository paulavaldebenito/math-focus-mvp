import { useEffect, useState } from 'react';
import { getFamilyStatus } from '../api/endpoints.js';
import { Button } from './ui/Button.js';
import type { Lang } from '../lib/i18n.js';

export function FamilyAccessControl({ lang, unlocked, onRequestUnlock }: { lang: Lang; unlocked: boolean; onRequestUnlock?: () => void }) {
  const [hasPin, setHasPin] = useState<boolean | null>(null);
  useEffect(() => {
    if (unlocked || !onRequestUnlock) return;
    let active = true;
    getFamilyStatus().then(status => { if (active) setHasPin(status.hasPin); }).catch(() => {});
    return () => { active = false; };
  }, [unlocked, onRequestUnlock]);
  if (unlocked || !onRequestUnlock) return null;
  const label = lang === 'es' ? hasPin === false ? 'Crear PIN familiar' : hasPin === true ? 'Ingresar PIN familiar' : 'Configurar o ingresar PIN' : hasPin === false ? 'Create family PIN' : hasPin === true ? 'Enter family PIN' : 'Set up or enter PIN';
  return <section className="dash-section family-access" aria-label={lang === 'es' ? 'Acceso para adultos' : 'Adult access'}>
    <h2 className="dash-section-title">{lang === 'es' ? 'Acceso para adultos' : 'Adult access'}</h2>
    <p className="hint-text">{lang === 'es' ? 'El PIN protege los pagos y cambios de autorización.' : 'Your PIN protects payments and permission changes.'}</p>
    <Button className="btn-secondary" onClick={onRequestUnlock}><span aria-hidden="true">🔒 </span>{label}</Button>
  </section>;
}