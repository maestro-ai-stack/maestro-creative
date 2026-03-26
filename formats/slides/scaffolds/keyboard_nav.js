/**
 * slides/scaffolds/keyboard_nav.js
 * Transform-based slide navigation — drop this into any presentation.
 *
 * Requires the CSS classes in base.css (.slide, .active, .exit-up).
 * DO NOT use scroll-snap + scrollTo: snap cancels smooth scroll mid-animation.
 */

const slides = [...document.querySelectorAll('.slide')];
let cur = 0, animating = false;

slides[0].classList.add('active');

function goTo(next) {
    if (animating || next === cur || next < 0 || next >= slides.length) return;
    animating = true;
    const prev = cur; cur = next;

    if (next > prev) {
        // Forward: prev exits upward (-100%), next enters from below (100%→0%)
        slides[prev].classList.add('exit-up');
        slides[prev].classList.remove('active');
        slides[next].classList.add('active');

    } else {
        // Backward: prev exits downward (0%→100%), next enters from above (-100%→0%)
        //
        // CRITICAL ORDER — must not add offsetHeight between steps 3 and 5:
        //   1. Disable transition
        //   2. Set inline transform to -100% (instant, no animation)
        //   3. offsetHeight → browser commits -100% as "current state"
        //   4. Restore transition (no reflow here)
        //   5. Clear inline overrides + add .active in ONE sync block
        //      Browser: previous=-100%, new=0% (from .active) → transition fires ✓
        //      If you reflow between 4 and 5, CSS default (100%) becomes prev state → wrong direction
        (slides[next] ).style.transition = 'none';
        (slides[next] ).style.transform  = 'translateY(-100%)';
        (slides[next] ).style.visibility = 'visible';
        (slides[next] ).offsetHeight;          // commit -100%
        (slides[next] ).style.transition = '';
        (slides[next] ).style.transform  = ''; // ← clear inline   } atomic:
        (slides[next] ).style.visibility = ''; // ← clear inline   } no reflow
        slides[next].classList.add('active'); //  CSS 0% wins    } between these
        slides[prev].classList.remove('active');
    }

    // Release lock after transition completes (matches CSS 0.48s + margin)
    setTimeout(() => { slides[prev].classList.remove('exit-up'); animating = false; }, 520);
}

document.addEventListener('keydown', e => {
    if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); goTo(cur + 1); }
    else if (['ArrowUp', 'PageUp'].includes(e.key))     { e.preventDefault(); goTo(cur - 1); }
    else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
    else if (e.key === 'End')  { e.preventDefault(); goTo(slides.length - 1); }
});
