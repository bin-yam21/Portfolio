/**
 * Portfolio Interactivity
 * Emil Kowalski design-engineering principles applied:
 *  - ease-out for entering elements
 *  - spring-like magnetic buttons
 *  - interruptible transitions via CSS
 *  - no animations on keyboard-initiated actions
 */

document.addEventListener('DOMContentLoaded', () => {

    // ── 1. Scroll Reveal ──────────────────────────────────────────────
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    document.querySelectorAll('.scroll-reveal').forEach(el => scrollObserver.observe(el));


    // ── 2. Magnetic / Hover Buttons ───────────────────────────────────
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (!prefersReducedMotion && supportsHover) {
        document.querySelectorAll('.interactive-element').forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = (e.clientX - rect.left - rect.width  / 2) / rect.width  * 12;
                const y = (e.clientY - rect.top  - rect.height / 2) / rect.height * 12;
                el.style.transform = `translate(${x}px,${y}px) scale(1.02)`;
            });
            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
    }


    // ── 3. Ambient Glow Tracks Mouse ──────────────────────────────────
    const ambientGlow = document.querySelector('.ambient-glow');
    if (!prefersReducedMotion && ambientGlow) {
        let rafId;
        document.addEventListener('mousemove', (e) => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                const x = (e.clientX / window.innerWidth)  * 60 - 30;
                const y = (e.clientY / window.innerHeight) * 60 - 30;
                ambientGlow.style.transform = `translate(${x * 0.4}vw, ${y * 0.4}vh)`;
            });
        });
    }


    // ── 4. Navbar active-link highlight on scroll ─────────────────────
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.links a');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(a => {
                    a.style.color = a.getAttribute('href') === `#${id}`
                        ? 'var(--text-main)'
                        : '';
                });
            }
        });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => sectionObserver.observe(s));


    // ── 5. FAQ Accordion ──────────────────────────────────────────────
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item   = btn.closest('.faq-item');
            const isOpen = item.classList.contains('open');

            // Close all items first (accordion behaviour)
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('open');
                i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            // Open the clicked one if it was closed
            if (!isOpen) {
                item.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });


    // ── 6. Contact Chatbox Form ───────────────────────────────────────
    const form      = document.getElementById('contact-form');
    const sentBox   = document.getElementById('sent-messages');
    const sendBtn   = document.getElementById('chat-send-btn');
    const nameInput    = document.getElementById('chat-name');
    const emailInput   = document.getElementById('chat-email');
    const msgInput     = document.getElementById('chat-message');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name  = nameInput.value.trim();
            const email = emailInput.value.trim();
            const msg   = msgInput.value.trim();

            if (!name || !email || !msg) return;

            // Show the sent message bubble
            appendSentMessage(msg);

            // Open mailto with pre-filled content
            const subject  = encodeURIComponent(`Portfolio Contact from ${name}`);
            const body     = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
            const mailto   = `mailto:biniyam374@gmail.com?subject=${subject}&body=${body}`;
            window.location.href = mailto;

            // Visual feedback
            sendBtn.classList.add('sent');
            sendBtn.querySelector('.submit-text').textContent = 'Message Sent!';

            // Show reply bubble
            setTimeout(() => appendReplyMessage("Thanks for reaching out! I'll get back to you soon 🙌"), 700);

            // Reset form
            nameInput.value  = '';
            emailInput.value = '';
            msgInput.value   = '';

            setTimeout(() => {
                sendBtn.classList.remove('sent');
                sendBtn.querySelector('.submit-text').textContent = 'Send Message';
            }, 4000);
        });
    }

    function appendSentMessage(text) {
        const el = document.createElement('div');
        el.className = 'message sent';
        el.innerHTML = `<div class="bubble">${escHtml(text)}</div>`;
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        sentBox.appendChild(el);
        requestAnimationFrame(() => {
            el.style.transition = 'opacity 300ms ease, transform 300ms var(--ease-out-strong)';
            el.style.opacity    = '1';
            el.style.transform  = '';
        });
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function appendReplyMessage(text) {
        const el = document.createElement('div');
        el.className = 'message received';
        el.innerHTML = `<span class="chat-avatar">B</span><div class="bubble">${escHtml(text)}</div>`;
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        sentBox.appendChild(el);
        requestAnimationFrame(() => {
            el.style.transition = 'opacity 300ms ease, transform 300ms var(--ease-out-strong)';
            el.style.opacity    = '1';
            el.style.transform  = '';
        });
    }

    function escHtml(str) {
        const d = document.createElement('div');
        d.textContent = str;
        return d.innerHTML;
    }

});
