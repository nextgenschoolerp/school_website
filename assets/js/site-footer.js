/**
 * Knowva Systems — shared site footer.
 *
 * Single source of truth for the footer on every page. Each page contains:
 *   <div id="site-footer" data-root="../"></div>        (data-root = path back to the site root)
 *   <script src="{root}assets/js/site-footer.js"></script>
 *
 * Footer links use the root path supplied by each page.
 */
(function () {
  "use strict";
  var COPYRIGHT_YEAR = new Date().getFullYear();

  function buildFooter(root) {
    return `<!-- Footer  -->
<footer id="ks-end" class="bg-surface-container-low text-on-surface font-sans border-t border-outline-variant/45">
  <div class="max-w-7xl mx-auto px-6 lg:px-12">
    <div class="ks-layout grid grid-cols-2 gap-x-6 gap-y-9 py-12 md:grid-cols-3 lg:grid-cols-12 lg:py-16">
      <div class="ks-start col-span-2 md:col-span-3 lg:col-span-6">
        <p class="text-xs font-bold uppercase tracking-[0.16em] text-primary">School ERP pricing</p>
        <h2 class="mt-4 text-3xl sm:text-5xl font-bold leading-[1.08] tracking-[-0.045em]">What would it cost<br>for <span class="text-primary">your school?</span></h2>
        <div class="ks-actions mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a class="inline-flex items-center justify-center gap-3 rounded-full bg-on-surface px-5 py-3 text-sm font-semibold text-white hover:bg-navy-dark" href="${root}pages/pricing.html">Estimate annual cost <span aria-hidden="true">&#8599;</span></a>
          <a class="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-on-primary hover:bg-primary-hover" href="${root}pages/demo.html">Book a Demo <span aria-hidden="true">&#8594;</span></a>
        </div>
      </div>
      <nav aria-label="Footer School ERP" class="lg:col-span-2">
        <h3 class="text-sm font-bold">School ERP</h3>
        <ul class="mt-5 grid gap-3 text-sm text-on-surface-variant">
          <li><a class="hover:text-primary hover:underline underline-offset-4" href="${root}pages/product.html">All modules</a></li>
          <li><a class="hover:text-primary hover:underline underline-offset-4" href="${root}pages/solutions.html">Staff solutions</a></li>
          <li><a class="hover:text-primary hover:underline underline-offset-4" href="${root}pages/capabilities.html">Multi-campus ERP</a></li>
          <li><a class="hover:text-primary hover:underline underline-offset-4" href="${root}pages/security.html">Data security</a></li>
        </ul>
      </nav>
      <nav aria-label="Footer Get started" class="lg:col-span-2">
        <h3 class="text-sm font-bold">Get started</h3>
        <ul class="mt-5 grid gap-3 text-sm text-on-surface-variant">
          <li><a class="hover:text-primary hover:underline underline-offset-4" href="${root}pages/parent-app.html">Mobile app</a></li>
          <li><a class="hover:text-primary hover:underline underline-offset-4" href="${root}pages/pricing.html">Compare plans</a></li>
          <li><a class="hover:text-primary hover:underline underline-offset-4" href="${root}pages/demo.html">Book a demo</a></li>
          <li><a class="hover:text-primary hover:underline underline-offset-4" href="${root}#faq">FAQs</a></li>
        </ul>
      </nav>
      <nav aria-label="Footer Knowva Systems" class="col-span-2 md:col-span-1 lg:col-span-2">
        <h3 class="text-sm font-bold">Knowva Systems</h3>
        <ul class="mt-5 grid gap-3 text-sm text-on-surface-variant">
          <li><a class="hover:text-primary hover:underline underline-offset-4" href="${root}pages/about.html">About us</a></li>
          <li><a class="hover:text-primary hover:underline underline-offset-4" href="${root}pages/resources.html">Resources</a></li>
          <li><a class="hover:text-primary hover:underline underline-offset-4" href="${root}pages/demo.html">Talk to our team</a></li>
          <li><a class="hover:text-primary hover:underline underline-offset-4" href="${root}pages/privacy.html">Privacy policy</a></li>
        </ul>
      </nav>
    </div>
    // <a class="block" href="${root}index.html" aria-label="Knowva Systems home">
    //   <svg viewBox="0 0 1184 208" class="block w-full" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    //     <text x="-7" y="202" fill="#161b2d" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="210" font-weight="800" letter-spacing="-12" textLength="737" lengthAdjust="spacingAndGlyphs">Knowva</text>
    //     <circle cx="984" cy="118" r="89" fill="#ffbc74"/>
    //     <g fill="none" stroke="#bd5117" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    //       <path d="M774 50l88-29-30 47-11-16-47-2 88-29-41 31-6 15 10-9" fill="#f3f2ff"/>
    //       <path d="M778 57c-94 38 76 50 48 15-20-23-78 66-26 101" stroke-dasharray="5 8"/>
    //       <path d="M984 77V13m0 2q12-7 25 0t24 0v24q-12 7-24 0t-25 0" fill="#bd5117"/>
    //       <path d="M803 204v-79h350v79z" fill="#f3f2ff"/>
    //       <path d="M797 125h360M798 157h357"/>
    //       <path d="M920 204V113l64-44 64 44v91z" fill="#f3f2ff"/>
    //       <path d="M910 119l74-51 74 51M953 204v-33a31 31 0 0 1 62 0v33M984 141v63"/>
    //       <circle cx="984" cy="110" r="16"/><path d="M984 100v11l7 4"/>
    //       <path stroke-width="9" stroke-linecap="butt" d="M823 135v13m0 22v17M849 135v13m0 22v17M875 135v13m0 22v17M901 135v13m0 22v17M1066 135v13m0 22v17M1092 135v13m0 22v17M1118 135v13m0 22v17M1144 135v13m0 22v17"/>
    //       <g transform="translate(791 204)"><rect x="-20" y="-105" width="40" height="79" rx="20" fill="#fac394"/><path d="M0 0v-77m0 25-10-10m10 21 10-10"/></g><g transform="translate(1152 204)"><rect x="-20" y="-105" width="40" height="79" rx="20" fill="#fac394"/><path d="M0 0v-77m0 25-10-10m10 21 10-10"/></g>
    //       <path d="M747 204h435"/>
    //     </g>
    //   </svg>
    // </a>
    <div class="ks-base flex flex-wrap justify-between items-center gap-4 py-5 text-xs text-on-surface-variant">
      <span>&copy; ${COPYRIGHT_YEAR} Knowva Systems. All rights reserved.</span>
      <span class="hidden sm:inline">School ERP · Made for schools in India</span>
      <!-- <a class="font-bold hover:underline" href="#top">Back to top ↑</a> -->
    </div>
  </div>
</footer>`;
  }

  function init() {
    var mount = document.getElementById("site-footer");
    if (!mount) return;
    var root = mount.getAttribute("data-root") || "";
    mount.innerHTML = buildFooter(root);
  }

  // Runs synchronously where the footer sits in the page.
  init();
})();
