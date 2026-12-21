// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Served from GitHub Pages at https://bradleyburgesscc.github.io/linux-learning/
// Internal links in the content are relative so they work under this base path.
export default defineConfig({
  site: 'https://bradleyburgesscc.github.io',
  base: '/linux-learning',
  integrations: [
    starlight({
      title: 'Down the Stack',
      description:
        'An 18-month, ~6 hours/week curriculum: C, Linux internals, networking, Go, and platform engineering, plus microcontrollers on the side.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/bradleyburgesscc/linux-learning' },
      ],
      customCss: ['./src/styles/custom.css'],
      head: [
        // Makes markdown task lists clickable and remembers them in localStorage.
        { tag: 'script', attrs: { src: '/linux-learning/progress.js', defer: true } },
      ],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'Overview', slug: 'index' },
            { label: 'How to use this guide', slug: 'start/how-to-use' },
            { label: 'Roadmap at a glance', slug: 'start/roadmap' },
          ],
        },
        { label: 'Main path', items: [{ autogenerate: { directory: 'phases' } }] },
        { label: 'Parallel tracks', items: [{ autogenerate: { directory: 'tracks' } }] },
        { label: 'Beyond month 18', items: [{ autogenerate: { directory: 'beyond' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
      ],
    }),
  ],
});
