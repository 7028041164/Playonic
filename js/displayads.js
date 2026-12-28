
(function () {
    const container = document.currentScript.parentElement;

    // Prevent duplicate ad insertion
    if (container.querySelector(".adsbygoogle")) return;

    const ad = document.createElement("ins");
    ad.className = "adsbygoogle";
    ad.style.display = "inline-block";
    ad.style.width = "728px";
    ad.style.height = "90px";
    ad.setAttribute("data-ad-client", "ca-pub-2164789176164171");
    ad.setAttribute("data-ad-slot", "4811467100");

    container.appendChild(ad);

    function initializeAd() {
        if (!window.adsbygoogle) {
            setTimeout(initializeAd, 250);
            return;
        }

        try {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (error) {
            console.error("AdSense initialization failed:", error);
        }
    }

    initializeAd();
})();




