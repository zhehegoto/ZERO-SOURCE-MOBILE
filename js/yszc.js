(function () {
    'use strict';

    function init() {
        var M = window.MOD;
        var contactBtn = document.getElementById('yszkContactBtn');
        if (contactBtn) {
            contactBtn.addEventListener('click', function () {
                if (M && M.haptic) M.haptic();
                if (window.MODFeedback) window.MODFeedback.open();
                else if (M && M.toast) M.toast('反馈功能加载中，请稍后重试');
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
