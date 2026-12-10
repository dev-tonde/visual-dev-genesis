import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import ContactForm from '@/components/ContactForm';

const FIXTURE_NUMBER = '12025550123';
const open = vi.fn();
const fetch = vi.fn();

describe('Quick enquiry', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_WHATSAPP_NUMBER', FIXTURE_NUMBER);
    vi.stubGlobal('open', open);
    vi.stubGlobal('fetch', fetch);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it('reports both required fields and focuses the first invalid control', async () => {
    render(<ContactForm />);
    const name = screen.getByRole('textbox', { name: 'Your name' });
    const topic = screen.getByRole('combobox', { name: 'What would you like to discuss?' });

    expect(name).toBeRequired();
    expect(topic).toBeRequired();
    fireEvent.change(name, { target: { value: '   ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Continue to WhatsApp' }));

    expect(await screen.findByText('Enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Choose what you would like to discuss.')).toBeInTheDocument();
    expect(name).toHaveFocus();
    expect(open).not.toHaveBeenCalled();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('opens with an editable topic and clears the preselection on a normal visit', () => {
    const { rerender } = render(<ContactForm initialTopic="development" />);
    const topic = screen.getByRole('combobox');
    expect(topic).toHaveValue('development');
    fireEvent.change(topic, { target: { value: 'job' } });
    expect(topic).toHaveValue('job');
    rerender(<ContactForm />);
    expect(topic).toHaveValue('');
  });

  it.each([
    ['A job opportunity', 'I’d like to discuss a job opportunity with you.'],
    ['A front-end development project', 'I’d like to talk about a front-end project.'],
    [
      'Technical consultancy or a code review',
      'I’m looking for technical advice or a code review.',
    ],
    [
      'Project management or team leadership',
      'I’d like to discuss project management or team leadership.',
    ],
    ['Something else', 'I’d like to get in touch.'],
  ])(
    'opens an encoded draft for %s without submitting or confirming delivery',
    async (label, message) => {
      render(<ContactForm />);
      fireEvent.change(screen.getByRole('textbox', { name: 'Your name' }), {
        target: { value: "  Éli'ane  van Wyk " },
      });
      const option = screen.getByRole<HTMLOptionElement>('option', { name: label });
      fireEvent.change(screen.getByRole('combobox'), { target: { value: option.value } });
      fireEvent.click(screen.getByRole('button', { name: 'Continue to WhatsApp' }));

      await waitFor(() => expect(open).toHaveBeenCalledTimes(1));
      const [href, target, features] = open.mock.calls[0];
      const url = new URL(href);
      expect(url.origin).toBe('https://wa.me');
      expect(url.pathname).toBe(`/${FIXTURE_NUMBER}`);
      expect(url.searchParams.get('text')).toBe(`Hi Tonderai, I’m Éli'ane. ${message}`);
      expect(target).toBe('_blank');
      expect(features).toBe('noopener,noreferrer');
      expect(fetch).not.toHaveBeenCalled();
      expect(screen.queryByText(/message sent/i)).not.toBeInTheDocument();
    }
  );

  it.each(['', '+27814321220'])(
    'leaves the enquiry form unavailable for an empty or invalid number',
    (value) => {
      vi.stubEnv('VITE_WHATSAPP_NUMBER', value);
      render(<ContactForm />);
      expect(screen.getByText(/WhatsApp enquiries are currently unavailable/i)).toBeInTheDocument();
      expect(
        screen.queryByRole('button', { name: 'Continue to WhatsApp' })
      ).not.toBeInTheDocument();
    }
  );
});
