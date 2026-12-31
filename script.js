const links = document.querySelectorAll('.page-menus a');

links.forEach(link => {
    window.addEventListener('pageshow', () => {
        links.forEach(link => link.classList.remove('is-selected', 'fade-out'));
    });

    link.addEventListener('click', function(e) {
        if (e.metaKey || e.ctrlKey) return;

        e.preventDefault();
        const destination = this.href;
        
        links.forEach(link => {
        if (link === this) {
            link.classList.add('is-selected');
        } else {
            link.classList.add('fade-out');
        }
        });

        setTimeout(() => {
        window.location.href = destination;
        }, 600);
    });
});