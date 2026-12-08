# YouTube Frontend

VidTube is a static YouTube-style interface built with HTML, CSS and JavaScript. The home feed has a collapsible desktop sidebar. Each tutorial card opens the same watch page, where the mockup shows the publisher, comments and related videos. The VidTube link takes you back to the feed.

[Open the live demo on Vercel](https://adityagit-vidtube-frontend.vercel.app)

## Preview locally

Open the root `index.html` in a browser, or run the following command from the repository root with Python 3 installed.

```sh
python -m http.server 8000
```

Visit [the home feed](http://localhost:8000/) or [the watch page](http://localhost:8000/youtube/playvideo.html). Both pages use local assets and run without a build step.

## Source layout

| Path | Purpose |
| --- | --- |
| [index.html](index.html) | Opens the home feed when the repository root is served. |
| [youtube/index.html](youtube/index.html) | Home feed, sidebar and tutorial cards. |
| [youtube/playvideo.html](youtube/playvideo.html) | Watch-page layout, video preview and related cards. |
| [youtube/style.css](youtube/style.css) | Shared styles and responsive layouts for both pages. |
| [youtube/script.js](youtube/script.js) | Toggles the desktop sidebar and updates its expanded state. |
| [youtube/images/](youtube/images/) | Local screenshots, thumbnails and publisher artwork. |

## Demo content

Search, subscriptions, comments and engagement counts are examples in the HTML. The original tutorial recording is missing from the repository, so the watch page displays a poster. To enable playback with your own recording, add `youtube/videos/5.mp4`, set `src="videos/5.mp4"` and `controls` on the watch page’s `<video>` element, and remove the recording-unavailable caption.
