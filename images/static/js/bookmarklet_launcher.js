
(function() {
    if (!window.bookmarklet) {
        var bookmarklet_js = document.createElement('script');

        bookmarklet_js.src = 'https://127.0.0.1:8000/static/js/bookmarklet.js?r=' + Math.random();

        bookmarklet_js.onload = function() {
            window.bookmarklet = true;
            bookmarkletLaunch();
        };

        document.body.appendChild(bookmarklet_js);
    }
    else {
        bookmarkletLaunch();
    }
})();
