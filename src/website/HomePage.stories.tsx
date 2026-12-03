import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';
import { HomePage } from './HomePage';
import './pages.css';

const meta = {
  title: 'Website/OTHER SPACE Home',
  component: HomePage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    docs: {
      description: {
        component: 'Production Stage 1 of approved concept D — BEAUTIFULLY STRANGE. The original telephone artwork, palette, type and responsive composition are preserved. Answer the unexpected, choose any of three written replies, change the scale or hang up. Escape within the conversation returns focus to the trigger. Still mode and the live OS reduced-motion preference remove movement without removing the experience. This fictional gallery has no physical venue. No call is placed or data transmitted. The branded page keeps its approved light palette in either Storybook toolbar theme. Public Button, Checkbox, Container and Section APIs are unchanged.',
      },
    },
  },
  decorators: [(Story) => <div className="website-story-preview"><Story /></div>],
} satisfies Meta<typeof HomePage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Answer the unexpected' })).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.queryByRole('button', { name: 'I got lost' })).not.toBeInTheDocument();
    await expect(canvas.getByRole('slider', { name: 'Sculpture scale' })).toHaveAttribute('aria-valuetext', 'Slightly unreasonable, 0%');
  },
};

export const OpenConversation: Story = {
  parameters: { docs: { description: { story: 'The inline conversation leaves focus and reading order in the page; it does not become a modal.' } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Answer the unexpected' }));
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'Hello, stranger.' })).toBeVisible());
    await expect(canvas.getByRole('button', { name: 'Hang up' })).toHaveAttribute('aria-expanded', 'true');
  },
};

export const RepliesAndHangUp: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Answer the unexpected' }));
    for (const [reply, heading] of [
      ['I got lost', 'Good. Stay lost.'], ['Just looking', 'Looking is enough.'], ['Surprise me', 'A message for you.'],
    ]) {
      await userEvent.click(canvas.getByRole('button', { name: reply }));
      await waitFor(() => expect(canvas.getByRole('heading', { name: heading })).toBeVisible());
    }
    await userEvent.click(canvas.getByRole('button', { name: 'Hang up' }));
    await expect(canvas.queryByRole('button', { name: 'I got lost' })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Answer the unexpected' }));
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'Hello, stranger.' })).toBeVisible());
  },
};

export const KeyboardAndEscape: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Answer the unexpected' });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'I got lost' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  },
};

export const ScaleExtremes: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const slider = canvas.getByRole('slider', { name: 'Sculpture scale' });
    fireEvent.change(slider, { target: { value: '100' } });
    await expect(slider).toHaveAttribute('aria-valuetext', 'Very unreasonable, 100%');
    await expect(canvasElement.querySelector('.d-photo')).toHaveStyle('--sculpture-scale: 1.3');
    fireEvent.change(slider, { target: { value: '0' } });
    await expect(slider).toHaveAttribute('aria-valuetext', 'Slightly unreasonable, 0%');
  },
};

export const StillMode: Story = {
  parameters: { docs: { description: { story: 'Manual Still mode and the system preference use the same motion policy. Direct actions and scale changes remain available, with no travelling or wobble.' } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const control = canvas.getByRole('checkbox', { name: 'Still mode' });
    if (!(control as HTMLInputElement).checked) await userEvent.click(control);
    await expect(control).toBeChecked();
    await userEvent.click(canvas.getByRole('button', { name: 'Answer the unexpected' }));
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'Hello, stranger.' })).toBeVisible());
    const photo = canvasElement.querySelector('.d-photo')!;
    await expect(getComputedStyle(photo).animationName).toBe('none');
    await expect(getComputedStyle(photo).transitionDuration).toBe('0s');
  },
};

export const RapidReopen: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (let i = 0; i < 3; i++) {
      await userEvent.click(canvas.getByRole('button', { name: 'Answer the unexpected' }));
      await userEvent.click(canvas.getByRole('button', { name: 'Hang up' }));
    }
    await userEvent.click(canvas.getByRole('button', { name: 'Answer the unexpected' }));
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'Hello, stranger.' })).toBeVisible());
  },
};
