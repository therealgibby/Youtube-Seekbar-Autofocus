function focusVideoPlayer() {
	const selectors = [
		"video",
		".video-stream",
		".html5-video-player video",
		"#movie_player video",
	];

	for (const selector of selectors) {
		const videoElement = document.querySelector(selector);
		if (videoElement) {
			videoElement.focus();
			return true;
		}
	}
	return false;
}

function waitForVideo() {
	if (focusVideoPlayer()) {
		return;
	}

	const observer = new MutationObserver((_) => {
		if (focusVideoPlayer()) {
			observer.disconnect();
		}
	});

	observer.observe(document.body, {
		childList: true,
		subtree: true,
	});

	setTimeout(() => {
		observer.disconnect();
	}, 3000);
}

if (location.pathname === "/watch") {
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", waitForVideo);
	} else {
		waitForVideo();
	}
}

// handle youtube spa url changes
document.addEventListener("yt-navigate-start", () => {
	if (location.pathname === "/watch") {
		waitForVideo();
	}
});

document.addEventListener("visibilitychange", () => {
	if (!document.hidden && location.pathname === "/watch") {
		waitForVideo();
	}
});

window.addEventListener("focus", () => {
	if (location.pathname === "/watch") {
		waitForVideo();
	}
});

window.addEventListener("pageshow", () => {
	if (location.pathname === "/watch") {
		waitForVideo();
	}
});
