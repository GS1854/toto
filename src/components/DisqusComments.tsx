import React, { useEffect } from 'react';
import { MessageSquare } from 'lucide-react';

export const DisqusComments: React.FC = () => {
  useEffect(() => {
    try {
      (window as any).disqus_config = function (this: any) {
        this.page.url = window.location.href.split('#')[0];
        this.page.identifier = 'toto-singapore-pools';
      };

      if ((window as any).DISQUS) {
        try {
          (window as any).DISQUS.reset({
            reload: true,
            config: function (this: any) {
              this.page.url = window.location.href.split('#')[0];
              this.page.identifier = 'toto-singapore-pools';
            },
          });
        } catch (e) {
          console.warn('Disqus reset error:', e);
        }
      } else {
        const existingScript = document.getElementById('disqus-embed-script');
        if (!existingScript) {
          const s = document.createElement('script');
          s.id = 'disqus-embed-script';
          s.src = 'https://toto-18.disqus.com/embed.js';
          s.setAttribute('data-timestamp', (+new Date()).toString());
          s.async = true;
          s.onerror = (e) => {
            console.warn('Disqus script loading prevented or blocked:', e);
          };
          (document.head || document.body).appendChild(s);
        }
      }
    } catch (err) {
      console.warn('Disqus initialization caught:', err);
    }
  }, []);

  return (
    <section className="mt-12 border-t-2 border-slate-900 pt-8" id="disqus-comments-section">
      <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-slate-900 rounded-none flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl text-slate-900 font-extrabold uppercase tracking-tight">
              Community Discussion // 讨论交流
            </h2>
            <p className="text-xs text-slate-500 font-mono">
              Share lucky picks, draw discussions, and discuss Singapore Pools TOTO strategies
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 md:p-8 rounded-none border-2 border-slate-300 shadow-xs">
        <div id="disqus_thread" className="min-h-[200px]"></div>
        <noscript>
          Please enable JavaScript to view the{' '}
          <a href="https://disqus.com/?ref_noscript" className="text-indigo-600 underline">
            comments powered by Disqus.
          </a>
        </noscript>
      </div>
    </section>
  );
};
