import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router';
import { expect, userEvent, within } from 'storybook/test';
import { WebsiteRoutes } from './WebsiteApp';
const meta = {
  title: 'Website/OTHER SPACE Routes', component: WebsiteRoutes, tags: ['autodocs'],
  parameters: { layout: 'fullscreen', a11y: { test: 'error' }, docs: { description: { component: 'Production routes in a MemoryRouter for isolated Storybook review. BrowserRouter is used by the actual website. Includes two fictional exhibitions, three fictional artists and two interactive artworks. Secondary route modules are lazy loaded. Shared component APIs and all seven explorations remain intact. Manual Still mode persists between client-side routes; system reduced motion always wins. Initial loads preserve skip-link order; subsequent navigation focuses main, sets the title and restores history scroll or the requested hash.' } } },
  decorators: [(Story) => <div className="website-story-preview"><Story /></div>],
} satisfies Meta<typeof WebsiteRoutes>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Exhibitions: Story = { render: () => <MemoryRouter initialEntries={['/exhibitions']}><WebsiteRoutes /></MemoryRouter> };
export const PleaseHold: Story = { render: () => <MemoryRouter initialEntries={['/exhibitions/please-hold']}><WebsiteRoutes /></MemoryRouter> };
export const BorrowedWeather: Story = { render: () => <MemoryRouter initialEntries={['/exhibitions/borrowed-weather']}><WebsiteRoutes /></MemoryRouter> };
export const Artists: Story = { render: () => <MemoryRouter initialEntries={['/artists']}><WebsiteRoutes /></MemoryRouter> };
export const InteractiveArtworks: Story = { render: () => <MemoryRouter initialEntries={['/artworks']}><WebsiteRoutes /></MemoryRouter> };
export const About: Story = { render: () => <MemoryRouter initialEntries={['/about']}><WebsiteRoutes /></MemoryRouter> };
export const Visit: Story = { render: () => <MemoryRouter initialEntries={['/visit']}><WebsiteRoutes /></MemoryRouter> };
export const NotFound: Story = { render: () => <MemoryRouter initialEntries={['/wrong-number']}><WebsiteRoutes /></MemoryRouter> };
export const UnknownExhibition: Story = { render: () => <MemoryRouter initialEntries={['/exhibitions/unknown']}><WebsiteRoutes /></MemoryRouter> };
export const NavigationAndStill: Story = { render: () => <MemoryRouter initialEntries={['/']}><WebsiteRoutes /></MemoryRouter>, play: async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  await userEvent.click(canvas.getByRole('checkbox', { name: 'Still mode' }));
  await userEvent.click(canvas.getByRole('link', { name: 'The work' }));
  await expect(await canvas.findByRole('heading', { level: 1, name: /Objects with/  })).toBeVisible();
  await expect(canvas.getByRole('checkbox', { name: 'Still mode' })).toBeChecked();
  await expect(canvas.getByRole('main')).toHaveFocus();
  await userEvent.click(canvas.getByRole('link', { name: 'Borrow a piece of sky ↗' }));
  await expect(await canvas.findByRole('button', { name: 'Let it go' })).toBeInTheDocument();
  await expect(canvas.getByRole('checkbox', { name: 'Still mode' })).toBeChecked();
} };
