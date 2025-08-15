
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const body = document.body;

let isSidebarCollapsed = false;
let isMobile = window.innerWidth <= 768;


const overlay = document.createElement('div');
overlay.className = 'sidebar-overlay';
overlay.addEventListener('click', closeSidebar);
body.appendChild(overlay);


function initSidebar() {
    if (isMobile) {
        
        sidebar.classList.remove('collapsed');
        sidebar.style.left = '-280px';
    } else {
       
        sidebar.classList.remove('collapsed');
    }
}

function toggleSidebar() {
    if (isMobile) {
        if (sidebar.style.left === '0px' || sidebar.style.left === '') {
            closeSidebar();
        } else {
            openSidebar();
        }
    } else {
        isSidebarCollapsed = !isSidebarCollapsed;
        
        if (isSidebarCollapsed) {
            sidebar.classList.add('collapsed');
        } else {
            sidebar.classList.remove('collapsed');
        }
    }
}

function openSidebar() {
    sidebar.style.left = '0px';
    overlay.classList.add('active');
    body.style.overflow = 'hidden';
}

function closeSidebar() {
    if (isMobile) {
        sidebar.style.left = '-280px';
        overlay.classList.remove('active');
        body.style.overflow = '';
    }
}

function handleResize() {
    const wasMobile = isMobile;
    isMobile = window.innerWidth <= 768;
    
    if (wasMobile !== isMobile) {
        if (isMobile) {

            sidebar.classList.remove('collapsed');
            sidebar.style.left = '-280px';
            overlay.classList.remove('active');
            body.style.overflow = '';
        } else {
            sidebar.classList.remove('collapsed');
            sidebar.style.left = '';
            overlay.classList.remove('active');
            body.style.overflow = '';
        }
    }
}

sidebarToggle.addEventListener('click', toggleSidebar);

document.addEventListener('click', (e) => {
    if (isMobile && !sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
        closeSidebar();
    }
});

window.addEventListener('resize', handleResize);

document.addEventListener('DOMContentLoaded', initSidebar);

if (!isMobile) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
            if (!isSidebarCollapsed) {
                link.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            }
        });
        
        link.addEventListener('mouseleave', () => {
            link.style.backgroundColor = '';
        });
    });
}

