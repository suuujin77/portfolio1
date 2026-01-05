/**
 * IP Strategy Premium Homepage
 * Minimal JavaScript - Tabs, Scroll Effects
 */

document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initHeaderScroll();
    initSmoothScroll();
    initProcessAnimation();
    initServiceModal();
    initScrollReveal();
});

/**
 * Service Detail Modal Data & Logic
 */
const serviceData = {
    patent: {
        label: 'PATENT',
        title: '특허등록 – 비용 · 절차 안내',
        fee: '출원 비용: 기술 난이도 및 분량에 따라 상이\n관납료: 출원 · 심사 · 등록 단계별 별도 발생\n총 비용: 상담 후 정확한 견적 안내',
        process: [
            '사전 상담 및 기술 검토',
            '선행기술 조사',
            '명세서 · 청구항 작성',
            '특허 출원',
            '심사 대응 및 보정',
            '등록 완료'
        ],
        note: '※ 기술 분야 · 청구항 수에 따라 달라질 수 있습니다.\n📌 기술의 보호 범위와 사업 활용 가능성을 함께 고려합니다.'
    },
    trademark: {
        label: 'TRADEMARK',
        title: '상표등록 – 비용 · 절차 안내',
        fee: '출원 비용: 출원 상표 및 지정 상품류 수에 따라 상이\n관납료: 상품류 수 기준으로 산정\n총 비용: 상담 후 안내',
        process: [
            '상표 사용 여부 및 등록 가능성 검토',
            '선행 상표 조사',
            '상표 출원',
            '심사 및 의견서 대응',
            '등록 결정 및 등록료 납부',
            '상표권 취득'
        ],
        note: '📌 브랜드 분쟁 예방을 위한 선제적 검토를 진행합니다.'
    },
    design: {
        label: 'DESIGN',
        title: '디자인등록 – 비용 · 절차 안내',
        fee: '출원 비용: 도면 수 · 디자인 복잡도에 따라 상이\n관납료: 출원 및 등록 단계별 발생\n총 비용: 상담 후 확정',
        process: [
            '디자인 보호 대상 검토',
            '도면 · 이미지 정리',
            '디자인 출원',
            '심사 대응',
            '등록 완료'
        ],
        note: '📌 제품 외형의 독점적 권리 확보를 목표로 합니다.'
    },
    copyright: {
        label: 'COPYRIGHT',
        title: '저작권등록 – 비용 · 절차 안내',
        fee: '대행 비용: 저작물 유형에 따라 상이\n관납료: 비교적 소액\n총 비용: 상담 후 안내',
        process: [
            '저작물 유형 및 권리자 확인',
            '등록 서류 준비',
            '저작권 등록 신청',
            '등록 완료'
        ],
        note: '📌 분쟁 발생 시 권리 입증 자료로 활용됩니다.'
    }
};

function initServiceModal() {
    const modal = document.getElementById('service-modal');
    if (!modal) return;

    const btns = document.querySelectorAll('.btn-fee-info');
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');

    const mLabel = document.getElementById('modal-service-label');
    const mTitle = document.getElementById('modal-service-title');
    const mFee = document.getElementById('modal-fee-content');
    const mProcess = document.getElementById('modal-process-content');
    const mNote = document.getElementById('modal-note');

    btns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const service = btn.dataset.service;
            const data = serviceData[service];

            if (data) {
                mLabel.textContent = data.label;
                mTitle.textContent = data.title;
                mFee.textContent = data.fee;

                // Build process list
                mProcess.innerHTML = '<ul>' + data.process.map((step, index) =>
                    `<li data-step="${index + 1}">${step}</li>`
                ).join('') + '</ul>';

                mNote.textContent = data.note;

                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scroll
            }
        });
    });

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
}

/**
 * Process Step Animation Loop
 */
function initProcessAnimation() {
    const steps = document.querySelectorAll('.timeline-step');
    let currentStep = 0;

    // Initial state
    if (steps.length > 0) {
        steps[0].classList.add('active');
    }

    setInterval(() => {
        steps.forEach(s => s.classList.remove('active'));
        currentStep = (currentStep + 1) % steps.length;
        steps[currentStep].classList.add('active');
    }, 1500);
}

/**
 * Tab Navigation
 */
function initTabs() {
    const buttons = document.querySelectorAll('.tab-btn');
    const panes = document.querySelectorAll('.tab-pane');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;

            buttons.forEach(b => b.classList.remove('active'));
            panes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(tabId)?.classList.add('active');
        });
    });
}

/**
 * Header Background on Scroll
 */
function initHeaderScroll() {
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/**
 * Smooth Scroll for Anchor Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);

            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPos = target.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPos,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll Reveal - Dynamic Scroll Response
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    function handleReveal() {
        const viewportHeight = window.innerHeight;

        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const elementTop = rect.top;

            // Animation range: start reveal when top enters viewport, 
            // complete reveal when it reaches 20% of viewport height from bottom
            const startPoint = viewportHeight;
            const endPoint = viewportHeight * 0.8;

            let progress = (startPoint - elementTop) / (startPoint - endPoint);
            progress = Math.max(0, Math.min(1, progress));

            // Set CSS variables for real-time CSS transition/mapping
            el.style.setProperty('--reveal-opacity', progress);
            el.style.setProperty('--reveal-progress', progress);

            // Add a class for state-based styling if needed
            if (progress > 0) {
                el.classList.add('reveal-active');
            } else {
                el.classList.remove('reveal-active');
            }
        });
    }

    window.addEventListener('scroll', handleReveal, { passive: true });
    window.addEventListener('resize', handleReveal);
    handleReveal(); // Initial check
}
