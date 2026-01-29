import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Item from '../components/item/Item';

describe('Item Component', () => {
    const mockMission = {
        id: 1,
        text: 'Test Mission',
        finish: false,
        isShow: true
    };

    it('renders mission text and status correctly', () => {
        render(<Item mission={mockMission} changeStatus={vi.fn()} deleteMission={vi.fn()} editMission={vi.fn()} />);
        expect(screen.getByText(/Test Mission/i)).toBeInTheDocument();
        expect(screen.getByText(/Not Finished/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Finish/i })).toBeInTheDocument();
    });

    it('renders finished state correctly', () => {
        const finishedMission = { ...mockMission, finish: true };
        render(<Item mission={finishedMission} changeStatus={vi.fn()} deleteMission={vi.fn()} editMission={vi.fn()} />);
        const li = screen.getByRole('listitem');
        expect(li.className).toContain('finished');
        expect(screen.getByText(/Finished/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Undo/i })).toBeInTheDocument();
    });

    it('calls changeStatus when status button is clicked', () => {
        const changeStatusMock = vi.fn();
        render(<Item mission={mockMission} changeStatus={changeStatusMock} deleteMission={vi.fn()} editMission={vi.fn()} />);
        fireEvent.click(screen.getByRole('button', { name: /Finish/i }));
        expect(changeStatusMock).toHaveBeenCalledWith(1);
    });

    it('calls deleteMission when delete button is clicked', () => {
        const deleteMissionMock = vi.fn();
        render(<Item mission={mockMission} changeStatus={vi.fn()} deleteMission={deleteMissionMock} editMission={vi.fn()} />);
        fireEvent.click(screen.getByRole('button', { name: /Delete/i }));
        expect(deleteMissionMock).toHaveBeenCalledWith(1);
    });

    it('opens modal when edit button is clicked', () => {
        render(<Item mission={mockMission} changeStatus={vi.fn()} deleteMission={vi.fn()} editMission={vi.fn()} />);
        fireEvent.click(screen.getByRole('button', { name: /Edit/i }));
        expect(screen.queryByRole('textbox')).toBeInTheDocument();
    });
});
