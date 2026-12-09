import { useRef, useState, type MouseEvent } from 'react';
import { Download, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import ThemeSwitch from '@/components/ThemeSwitch';
import { CommandPaletteTrigger } from '@/components/CommandPalette';
import { NAVIGATION_LINKS, SECTION_LABELS } from '@/config/navigation';
import { PROFILE } from '@/config/profile';
import { focusPageDestination, getSectionHref } from '@/hooks/useSectionNavigation';

const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigated = useRef(false);

  const closeAfterNavigation = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    navigated.current = true;
    setMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b bg-background/95 shadow-sm backdrop-blur">
      <div className="container mx-auto flex min-h-16 items-center justify-between gap-2 px-4">
        <Link
          to={getSectionHref('hero')}
          className="rounded-md text-lg font-bold text-primary sm:text-xl"
        >
          {PROFILE.fullName}
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
          {NAVIGATION_LINKS.map(({ to, label }) => (
            <Link key={to} to={to} className="rounded-md px-1.5 py-2 text-sm hover:text-primary">
              {label}
            </Link>
          ))}
          <CommandPaletteTrigger />
          <ThemeSwitch />
          <Button variant="outline" size="sm" asChild>
            <a href={PROFILE.cvHref} download={PROFILE.cvFileName}>
              <Download aria-hidden="true" /> Download CV (PDF)
            </a>
          </Button>
          <Button asChild className="gradient-primary">
            <Link to={getSectionHref('contact')}>{SECTION_LABELS.contact}</Link>
          </Button>
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <CommandPaletteTrigger mobile />
          <ThemeSwitch />
          <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open navigation menu">
                <Menu aria-hidden="true" />
              </Button>
            </DialogTrigger>
            <DialogContent
              className="max-w-sm"
              aria-describedby={undefined}
              onCloseAutoFocus={(event) => {
                if (navigated.current) {
                  event.preventDefault();
                  navigated.current = false;
                  if (document.activeElement === document.body) focusPageDestination();
                }
              }}
            >
              <DialogTitle>Navigation menu</DialogTitle>
              <nav aria-label="Main navigation" className="grid gap-1">
                {NAVIGATION_LINKS.map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={closeAfterNavigation}
                    className="rounded-md px-3 py-2 hover:bg-muted hover:text-primary"
                  >
                    {label}
                  </Link>
                ))}
                <Button variant="outline" asChild className="mt-3">
                  <a href={PROFILE.cvHref} download={PROFILE.cvFileName}>
                    <Download aria-hidden="true" /> Download CV (PDF)
                  </a>
                </Button>
                <Button asChild className="gradient-primary">
                  <Link onClick={closeAfterNavigation} to={getSectionHref('contact')}>
                    {SECTION_LABELS.contact}
                  </Link>
                </Button>
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
