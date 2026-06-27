document.addEventListener('DOMContentLoaded', () => {
    const giftCards = document.querySelectorAll('.gift-card');
    const selectedGiftInput = document.getElementById('selectedGift');
    const leadForm = document.getElementById('leadForm');
    const phoneInput = document.getElementById('phoneNumber');
    const submitBtn = document.getElementById('submitBtn');

    // 1. Gift Card Selection Logic
    giftCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove selection from all cards
            giftCards.forEach(c => c.classList.remove('selected'));
            
            // Add selection to clicked card
            card.classList.add('selected');
            
            // Update hidden input value
            const giftValue = card.getAttribute('data-gift');
            selectedGiftInput.value = giftValue;
            
            // Micro-interaction: scroll down to form smoothly
            const formSection = document.querySelector('.form-section');
            if (formSection) {
                formSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            
            // Focus on first input
            setTimeout(() => {
                document.getElementById('fullName').focus();
            }, 800);
        });
    });

    // 2. Mobile Phone Number Validation patterns (Egypt + GCC)
    function validatePhoneNumber(number) {
        // Clean spaces, dashes, brackets
        let cleanNum = number.replace(/[\s\-()]/g, '');

        // Convert double zeros prefix to +
        if (cleanNum.startsWith('00')) {
            cleanNum = '+' + cleanNum.slice(2);
        }

        const patterns = [
            /^(?:\+20)1\d{9}$/, // Egypt (+20)
            /^01\d{9}$/,       // Egypt local (01...)
            /^(?:\+966)5\d{8}$/, // KSA (+966)
            /^05\d{8}$/,       // KSA local (05...)
            /^(?:\+971)5\d{8}$/, // UAE (+971)
            /^(?:\+962)7\d{8}$/, // Jordan
            /^07\d{8}$/,
            /^(?:\+965)[569]\d{7}$/, // Kuwait
            /^[569]\d{7}$/,
            /^(?:\+974)[3567]\d{7}$/, // Qatar
            /^[3567]\d{7}$/,
            /^(?:\+973)[36]\d{7}$/, // Bahrain
            /^[36]\d{7}$/
        ];

        return patterns.some(regex => regex.test(cleanNum));
    }

    // 3. Form Submission Simulation
    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const phoneVal = phoneInput.value.trim();
        const selectedGift = selectedGiftInput.value;

        // Validation: Must select a gift first
        if (!selectedGift) {
            alert('الرجاء اختيار هدية أولاً من الأعلى قبل إرسال النموذج.');
            document.getElementById('gift-selector').scrollIntoView({ behavior: 'smooth' });
            return;
        }

        // Validation: Phone pattern check
        if (!validatePhoneNumber(phoneVal)) {
            phoneInput.style.borderColor = '#ef4444';
            alert('الرجاء إدخال رقم موبايل صحيح (مثال لمصر: 010xxxxxxxx أو +2010xxxxxxxx).');
            phoneInput.focus();
            return;
        } else {
            phoneInput.style.borderColor = 'var(--color-border)';
        }

        // Simulating submission animation (Premium UX feedback)
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>جاري تسجيل بياناتك...</span>`;

        setTimeout(() => {
            // Success state
            submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            submitBtn.style.boxShadow = '0 4px 14px rgba(16, 185, 129, 0.4)';
            submitBtn.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>تم التسجيل بنجاح!</span>`;
            
            // Create popup success message
            showSuccessModal(selectedGift);
            
            // Reset form after delay
            setTimeout(() => {
                leadForm.reset();
                giftCards.forEach(c => c.classList.remove('selected'));
                selectedGiftInput.value = '';
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                submitBtn.style.boxShadow = '';
                submitBtn.innerHTML = originalBtnText;
            }, 3000);

        }, 1500);
    });

    // 4. Custom Popup Modal for Premium confirmation
    function showSuccessModal(giftName) {
        // Translate gift name for display
        let giftArabic = '';
        switch(giftName) {
            case 'Free Website Development':
                giftArabic = 'تطوير موقع تعريفي مجاني';
                break;
            case 'Free E-Commerce Development':
                giftArabic = 'متجر إلكتروني متكامل مجاني';
                break;
            case 'Free Social Media Management':
                giftArabic = 'إدارة السوشيال ميديا مجاناً';
                break;
            case 'Free Corporate Identity Design':
                giftArabic = 'تصميم الهوية البصرية مجاناً';
                break;
            default:
                giftArabic = giftName;
        }

        const modal = document.createElement('div');
        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100%';
        modal.style.height = '100%';
        modal.style.backgroundColor = 'rgba(10, 17, 26, 0.9)';
        modal.style.backdropFilter = 'blur(10px)';
        modal.style.display = 'flex';
        modal.style.alignItems = 'center';
        modal.style.justifyContent = 'center';
        modal.style.zIndex = '1000';
        modal.style.opacity = '0';
        modal.style.transition = 'opacity 0.3s ease';

        const modalContent = document.createElement('div');
        modalContent.style.background = '#101b2b';
        modalContent.style.border = '1px solid var(--color-primary)';
        modalContent.style.padding = '40px';
        modalContent.style.borderRadius = '24px';
        modalContent.style.textAlign = 'center';
        modalContent.style.maxWidth = '500px';
        modalContent.style.width = '90%';
        modalContent.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.5)';
        modalContent.style.transform = 'scale(0.8)';
        modalContent.style.transition = 'transform 0.3s ease';

        modalContent.innerHTML = `
            <div style="font-size: 4rem; color: #10b981; margin-bottom: 20px;">
                <i class="fa-solid fa-circle-check"></i>
            </div>
            <h3 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 12px; font-family: 'Cairo';">مبروك! تم حجز هديتك</h3>
            <p style="color: var(--color-text-muted); font-size: 1rem; margin-bottom: 24px; font-family: 'Cairo';">
                لقد قمت بحجز <strong>(${giftArabic})</strong> بنجاح. سيتواصل معك مستشار من iCONSULT خلال ساعات لتأكيد حضورك وتثبيت العرض.
            </p>
            <button id="closeModalBtn" class="btn btn-primary" style="font-family: 'Cairo'; padding: 10px 30px;">شكراً لك</button>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'scale(1)';
        }, 10);

        // Close logic
        const closeBtn = modalContent.querySelector('#closeModalBtn');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'scale(0.8)';
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
});
