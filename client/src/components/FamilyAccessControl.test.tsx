import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FamilyAccessControl } from './FamilyAccessControl.js';
const mocks = vi.hoisted(() => ({ getFamilyStatus: vi.fn() }));
vi.mock('../api/endpoints.js', () => mocks);
describe('Discoverable family PIN setup', () => {
  beforeEach(() => vi.resetAllMocks());
  it('routes to setup when the server reports no PIN', async () => {
    mocks.getFamilyStatus.mockResolvedValue({ hasPin: false, unlocked: false });
    const onRequestUnlock = vi.fn();
    render(<FamilyAccessControl lang="es" unlocked={false} onRequestUnlock={onRequestUnlock}/>);
    await userEvent.setup().click(await screen.findByRole('button', { name: /Crear PIN familiar/ }));
    expect(onRequestUnlock).toHaveBeenCalledTimes(1);
  });
  it('routes to unlock when a PIN exists', async () => {
    mocks.getFamilyStatus.mockResolvedValue({ hasPin: true, unlocked: false });
    const onRequestUnlock = vi.fn();
    render(<FamilyAccessControl lang="es" unlocked={false} onRequestUnlock={onRequestUnlock}/>);
    await userEvent.setup().click(await screen.findByRole('button', { name: /Ingresar PIN familiar/ }));
    expect(onRequestUnlock).toHaveBeenCalledTimes(1);
  });
});
