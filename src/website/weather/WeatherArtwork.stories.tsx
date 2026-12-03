import type { ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, userEvent, within } from 'storybook/test';
import { MotionProvider } from '../MotionProvider';
import { SiteUtility } from '../SiteChrome';
import { useMotionPreference } from '../useMotionPreference';
import { WeatherArtwork } from './WeatherArtwork';
import '../website.css';
import '../pages.css';
function WeatherFrame({ children }: { children: ReactNode }) {
  const { still } = useMotionPreference();
  return <div className="other-space" data-still={still}><SiteUtility /><main id="main"><h1 className="r-sr-only">Borrowed Weather preview</h1>{children}</main></div>;
}
const meta = {
  title: 'Website/Borrowed Weather', component: WeatherArtwork, tags: ['autodocs'],
  parameters: { layout: 'fullscreen', a11y: { test: 'error' }, docs: { description: { component: 'Feature-local second interactive artwork. Render inside MotionProvider and the branded .other-space root, as shown in the story decorators. WebsiteRoutes demonstrates production composition. Human-approved B Floating Controls keeps a large desktop scene with a loan-slip control label. Mobile retains its original composition. The desktop cloud uses right-hand negative space and a narrower travel range; this is intentional responsive art direction. Resize reflow settles immediately so an old offset cannot clip at a breakpoint. User choices still animate normally. Release a cloud, choose the wind, or return to calm. Pure reducer and position rules are separate from presentation. The animation follows a deliberate choice; Still mode and OS reduced motion make changes instant. Native button and range controls support keyboard and touch without dragging. Both original image layers and prompts are recorded in weather-artwork.json. Fictional artist June Vale is a narrative role, not a real authorship credit. No network weather service or AI integration.' } } },
  decorators: [(Story) => <div className="website-story-preview"><MotionProvider><WeatherFrame><Story /></WeatherFrame></MotionProvider></div>],
} satisfies Meta<typeof WeatherArtwork>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Waiting: Story = {};
export const ReleaseAndReturn: Story = { play: async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  await userEvent.click(canvas.getByRole('button', { name: 'Let it go' }));
  await expect(canvasElement.querySelector('.weather-status')).toHaveTextContent('The cloud is free');
  fireEvent.change(canvas.getByRole('slider', { name: 'Wind direction' }), { target: { value: '100' } });
  await expect(canvas.getByRole('slider')).toHaveAttribute('aria-valuetext', '100% east');
  await userEvent.click(canvas.getByRole('button', { name: 'Bring it back' }));
  await expect(canvas.getByRole('slider')).toHaveValue('0');
  await expect(canvasElement.querySelector('.weather-status')).toHaveTextContent('A cloud on loan');
} };
export const Keyboard: Story = { play: async ({ canvasElement }) => {
  const canvas = within(canvasElement); canvas.getByRole('button', { name: 'Let it go' }).focus();
  await userEvent.keyboard('{Enter}'); await userEvent.tab(); fireEvent.change(canvas.getByRole('slider'), { target: { value: '100' } });
  await expect(canvas.getByRole('slider')).toHaveFocus();
  await expect(canvas.getByRole('slider')).toHaveValue('100');
} };
export const StillMode: Story = { play: async ({ canvasElement }) => {
  const canvas = within(canvasElement); await userEvent.click(canvas.getByRole('checkbox', { name: 'Still mode' }));
  await userEvent.click(canvas.getByRole('button', { name: 'Let it go' }));
  const cloud = canvasElement.querySelector('.weather-cloud');
  await expect(cloud).toHaveStyle({ transitionDuration: '0s' });
  await expect(canvas.getByText(/Still mode: every change is instant/)).toBeVisible();
} };

export const WindBeforeRelease: Story = { play: async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  const wind = canvas.getByRole('slider', { name: 'Wind direction' });
  fireEvent.change(wind, { target: { value: '-100' } });
  await userEvent.click(canvas.getByRole('button', { name: 'Let it go' }));
  await expect(wind).toHaveValue('-100');
  await expect(wind).toHaveAttribute('aria-valuetext', '100% west');
  fireEvent.change(wind, { target: { value: '100' } });
  await expect(wind).toHaveAttribute('aria-valuetext', '100% east');
  await userEvent.click(canvas.getByRole('button', { name: 'Bring it back' }));
  await expect(wind).toHaveValue('0');
} };
