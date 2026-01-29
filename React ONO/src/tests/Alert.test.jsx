import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Alert from '../components/alert/Alert';

describe('Alert Component', () => {
    it('renders the message correctly', () => {
        render(<Alert message="Are you sure?" onConfirm={vi.fn()} onCancel={vi.fn()} />);
        expect(screen.getByText(/Are you sure?/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Confirm/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Cancel/i })).toBeInTheDocument();
    });

    it('calls onConfirm when Confirm button is clicked', () => {
        const onConfirmMock = vi.fn();
        render(<Alert message="Confirm delete?" onConfirm={onConfirmMock} onCancel={vi.fn()} />);
        fireEvent.click(screen.getByRole('button', { name: /Confirm/i }));
        expect(onConfirmMock).toHaveBeenCalled();
    });

    it('calls onCancel when Cancel button is clicked', () => {
        const onCancelMock = vi.fn();
        render(<Alert message="Confirm delete?" onConfirm={vi.fn()} onCancel={onCancelMock} />);
        fireEvent.click(screen.getByRole('button', { name: /Cancel/i }));
        expect(onCancelMock).toHaveBeenCalled();
    });
});
