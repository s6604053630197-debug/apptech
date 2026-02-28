// โหลด Content ทั้งหมด
document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById("overlay");
    const butOpen = document.getElementById("butOpen");
    const butClose = document.getElementById("butClose");
    
    // ตรวจสอบว่ามี element ครบไหม
    if (!overlay || !butOpen || !butClose) {
        console.error('Missing element(s):', { overlay, butOpen, butClose });
        return;
    }

    //  เปิด overlay
    butOpen.addEventListener('click', () => {
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    });

    //  ปิด overlay ด้วยปุ่ม
    butClose.addEventListener('click', (e) => {
        e.stopPropagation();
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    });

    // ปิด overlay เมื่อคลิกพื้นหลัง
    overlay.addEventListener('click', (e) => {
        // ตรวจสอบว่าคลิกนอกกล่อง overlay-box หรือไม่
        const box = e.target.closest('.overlay-box');
        if (!box) {
            overlay.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
});
