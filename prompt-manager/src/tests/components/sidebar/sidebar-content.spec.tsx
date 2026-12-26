import { SidebarContent } from '@/components/sidebar/sidebar-content/sidebar_content';
import { render, screen } from '@/lib/test-utils';
import userEvent from '@testing-library/user-event';
import { SidebarContentProps } from '@/@types/sidebar';

const pushMock = jest.fn();

let mockSearchParams = new URLSearchParams();

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
  useSearchParams: () => mockSearchParams,
}));

const initialPrompts = [
  {
    id: '1',
    name: 'Title 01',
    content: 'Content 01',
  },
];

const makeSut = (
  { prompts = initialPrompts }: SidebarContentProps = {} as SidebarContentProps
) => {
  return render(<SidebarContent prompts={prompts} />);
};

describe('SidebarContent', () => {
  const user = userEvent.setup();

  describe('base', () => {
    it('should render a new prompt button', () => {
      makeSut();

      // 'complementary' => The aside tag has an implicit ARIA role; check to see if the aside tag is being rendered in the sidebar-content component
      expect(screen.getByRole('complementary')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'New prompt' })).toBeVisible();
    });

    it('should render a list of prompts', () => {
      makeSut();

      expect(screen.getByText(initialPrompts[0].name)).toBeInTheDocument();
      expect(screen.getAllByRole('paragraph'));
    });

    it('should update the search field as you type', async () => {
      const text = 'AI';
      makeSut();

      const searchInput = screen.getByPlaceholderText('Search for prompts...');

      await user.type(searchInput, text);

      expect(searchInput).toHaveValue(text);
    });
  });

  describe('Collapse/Expand', () => {
    it('It should start in expanded view and display the minimize button', () => {
      makeSut();

      const aside = screen.getByRole('complementary');
      expect(aside).toBeVisible();

      const collapseButton = screen.getByRole('button', {
        name: 'Minimize sidebar',
      });
      expect(collapseButton).toBeVisible();
    });

    it('It should collapse and display the expand button', async () => {
      makeSut();

      const collapseButton = screen.getByRole('button', {
        name: 'Minimize sidebar',
      });
      expect(collapseButton).toBeVisible();

      await user.click(collapseButton);

      const expandButton = screen.queryByRole('button', {
        name: 'Expand the sidebar',
      });
      expect(expandButton).toBeInTheDocument();
    });
  });

  describe('New Prompt', () => {
    it('should navigate the user to the new prompt page', async () => {
      makeSut();

      const newButton = screen.getByRole('button', { name: 'New prompt' });

      await user.click(newButton);

      expect(pushMock).toHaveBeenCalledWith('/new');
    });
  });

  describe('Search', () => {
    it('should navigate using a URL encoded string when typing to clear', async () => {
      const text = 'A B'
      makeSut();

      const searchInput = screen.getByPlaceholderText('Search for prompts...');

      await user.type(searchInput, text);

      expect(pushMock).toHaveBeenCalled()
      const lastCall = pushMock.mock.calls.at(-1);
      expect(lastCall?.[0]).toBe('/?q=A%20B')

      await user.clear(searchInput)
      const lastClearCall = pushMock.mock.calls.at(-1);
      expect(lastClearCall?.[0]).toBe('/')
    });
  });

  it('should start search field with the search parameter', () => {
    const text = 'inicial'
    const searchParams = new URLSearchParams(`q=${text}`)
    mockSearchParams = searchParams;
    makeSut();

    const searchInput = screen.getByPlaceholderText('Search for prompts...');

    expect(searchInput).toHaveValue(text)
  })
});
