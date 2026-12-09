import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchGitHubRepos } from '@/lib/github';

describe('Public repository showcase', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('only returns approved public repositories and uses the approved demo URLs', async () => {
    const approved = {
      name: 'visual-dev-genesis',
      html_url: 'https://github.com/dev-tonde/visual-dev-genesis',
      homepage: 'https://unapproved.example',
      private: false,
      fork: false,
    };
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          approved,
          { ...approved, private: true },
          { ...approved, private: undefined },
          { ...approved, html_url: 'https://github.com/another-user/visual-dev-genesis' },
          {
            ...approved,
            name: 'other-work',
            html_url: 'https://github.com/dev-tonde/other-work',
            topics: ['featured'],
          },
        ],
      })
    );

    expect(await fetchGitHubRepos()).toEqual([{ ...approved, homepage: 'https://iamtonde.co.za' }]);
  });
});
