(function() {
    // Prevents the script from running multiple times on one page
    if (window.hasBeenInjected) return;
    window.hasBeenInjected = true;

    const originalOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function(method, url, async, user, password) {
        // Look for the specific network requests the AP player makes
        if (url.includes("deliveries") && url.includes("m3u8")) {
            // Convert the streaming link to a direct MP4 link
            let videoUrl = url.replace("m3u8", "mp4");
            const videoIndex = videoUrl.indexOf("mp4") + 3;
            videoUrl = videoUrl.slice(0, videoIndex);
            
            console.log("AP Video Downloader: Found link ->", videoUrl);

            // Opens the video in a new tab immediately
            window.open(videoUrl, "_blank");
        }
        
        // Let the original request finish so the video still plays in the original tab
        return originalOpen.apply(this, arguments);
    };
    
    console.log("AP Video Downloader Active");
})();