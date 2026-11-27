import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within, act } from '@testing-library/react';
import App from '../App';

describe('App - Multi-Tier Urban Air Quality Assistant', () => {
  it('renders the header with AirPure brand and navigation items', async () => {
    await act(async () => {
      render(<App />);
    });

    expect(screen.getByLabelText('AirPure Home')).toBeInTheDocument();
    
    // Check navigation items in Main Navigation landmark
    const nav = screen.getByRole('navigation', { name: 'Main Navigation' });
    expect(within(nav).getByText('Overview')).toBeInTheDocument();
    expect(within(nav).getByText('My Air Plan')).toBeInTheDocument();
    expect(within(nav).getByText('City Impact Lab')).toBeInTheDocument();
    expect(within(nav).getByText('Civic Reporter')).toBeInTheDocument();
  });

  it('renders the hero section with AQI content and Next Best Action', async () => {
    await act(async () => {
      render(<App />);
    });

    expect(screen.getByText("Today's Air. Your Next Move.")).toBeInTheDocument();
    expect(screen.getByText('Your Next Best Action')).toBeInTheDocument();
  });

  it('navigates cleanly between feature tabs', async () => {
    await act(async () => {
      render(<App />);
    });

    const nav = screen.getByRole('navigation', { name: 'Main Navigation' });

    // Click My Air Plan tab
    await act(async () => {
      const planTab = within(nav).getByText('My Air Plan');
      fireEvent.click(planTab);
    });

    expect(screen.getByRole('heading', { name: 'Your Daily Air Plan', level: 1 })).toBeInTheDocument();
    expect(screen.getByText('Small changes. Smarter timing. Cleaner breathing decisions.')).toBeInTheDocument();

    // Click City Impact Lab tab
    await act(async () => {
      const simTab = within(nav).getByText('City Impact Lab');
      fireEvent.click(simTab);
    });

    expect(screen.getByRole('heading', { name: 'City Impact Lab', level: 1 })).toBeInTheDocument();
    expect(screen.getByText('Individual action matters. Systemic change scales it.')).toBeInTheDocument();

    // Click Civic Reporter tab
    await act(async () => {
      const civicTab = within(nav).getByText('Civic Reporter');
      fireEvent.click(civicTab);
    });

    expect(screen.getByRole('heading', { name: 'Civic Pollution Reporter', level: 1 })).toBeInTheDocument();
    expect(screen.getByText('Turn what you observe into a formal request for action.')).toBeInTheDocument();
  });
});
