import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('PetPulse Application Integration', () => {
  it('renders the dashboard with active companion details and daily care preview', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Max' })).toBeInTheDocument();
    expect(screen.getAllByText(/Golden Retriever/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Today's Daily Care Plan")).toBeInTheDocument();
  });

  it('navigates to Daily Care & Routine and allows logging a walk', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Daily Care & Routine/i }));
    expect(await screen.findByText(/Max's Daily Care Regimen/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Log Walk/i }));
    expect(await screen.findByText(/Record Outdoor Walk & Exercise/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Save Walk Entry/i }));
    expect(await screen.findByText(/2\.0 km/i)).toBeInTheDocument();
  });

  it('navigates to Nutrition & Triage and tests food search and symptom triage', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Nutrition & Triage/i }));
    expect(await screen.findByText(/Metabolic Energy Calculator/i)).toBeInTheDocument();

    // Switch to Toxic Food Index and search
    await user.click(screen.getByRole('button', { name: /Toxic Food Index/i }));
    const searchInput = await screen.findByPlaceholderText(/Search food/i);
    await user.type(searchInput, 'Xylitol');

    expect(screen.getByText(/Xylitol \(Birch Sweetener\)/i)).toBeInTheDocument();
    expect(screen.queryByText(/Fresh Blueberries/i)).not.toBeInTheDocument();

    // Switch to Symptom Triage
    await user.click(screen.getByRole('button', { name: /^Symptom Triage$/i }));
    expect(await screen.findByText(/Veterinary Triage Assessment/i)).toBeInTheDocument();
    expect(screen.getByText(/EMERGENCY: Immediate ER/i)).toBeInTheDocument();
  });

  it('opens Command Palette via Ctrl+K and switches companion', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.keyboard('{Control>}k{/Control}');
    const paletteInput = await screen.findByPlaceholderText(/Type to search pets, vaccines/i);
    expect(paletteInput).toBeInTheDocument();

    await user.type(paletteInput, 'Luna');
    const option = await screen.findByText(/Switch to Luna/i);
    await user.click(option);

    const heading = await screen.findByRole('heading', { name: 'Luna' });
    expect(heading).toBeInTheDocument();
  });

  it('opens the Digital ID Pass modal from the Hero card', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Digital ID Pass/i }));
    const badge = await screen.findByText(/Official Companion Health ID/i);
    expect(within(badge.closest('.printable-card')).getByText(/National Companion Registry/i)).toBeInTheDocument();
  });

  it('navigates through Passport, Booking Wizard, Collar QR, Analytics, and Emergency ER tabs', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Passport & Records
    await user.click(screen.getByRole('button', { name: /Passport & Records/i }));
    expect(await screen.findByText(/Vaccination & Immunization Ledger/i)).toBeInTheDocument();
    expect(screen.getByText(/Clinical Encounters & Medical Log/i)).toBeInTheDocument();

    // Booking Wizard
    await user.click(screen.getByRole('button', { name: /^Book Appointment/i }));
    expect(await screen.findByText(/Step 1: Select Required Care Service/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Continue to Specialist/i }));
    expect(await screen.findByText(/Step 2: Choose Attending Veterinarian/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Select Date & Time/i }));
    await user.click(screen.getByRole('button', { name: /Review Booking/i }));
    await user.click(screen.getByRole('button', { name: /Confirm & Save Appointment/i }));
    expect(await screen.findByText(/Upcoming & Confirmed Bookings/i)).toBeInTheDocument();

    // Collar Smart Tag
    await user.click(screen.getByRole('button', { name: /Collar Smart Tag/i }));
    expect(await screen.findByText(/Lost & Found Rescue Portal Simulator/i)).toBeInTheDocument();

    // Health & Weight Charts
    await user.click(screen.getByRole('button', { name: /Health & Weight Charts/i }));
    expect(await screen.findByText(/Weight Progression & Breed Ideal Benchmark/i)).toBeInTheDocument();
    expect(screen.getByText(/Petcare Expenditure Visualizer/i)).toBeInTheDocument();

    // 24/7 Emergency ER & First Aid Guide
    await user.click(screen.getByRole('button', { name: /24\/7 Emergency ER/i }));
    expect(await screen.findByText(/Trauma Centers & 24\/7 Hospital Locator/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /First Aid Protocols/i }));
    expect(await screen.findByText(/Veterinary Emergency First Aid Protocols/i)).toBeInTheDocument();
  });
});
